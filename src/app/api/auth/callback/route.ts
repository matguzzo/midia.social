import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  // Use NEXT_PUBLIC_SITE_URL so redirects go to the public domain, not the
  // internal Docker address (localhost:3000) that requestUrl.origin resolves to
  // when the app is behind a reverse proxy.
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? requestUrl.origin;

  if (!code) {
    return NextResponse.redirect(new URL("/?error=no_code", siteUrl), { status: 303 });
  }

  try {
    const supabase = await createClient();

    // Exchange auth code for session and set cookies
    const { error: sessionError } = await supabase.auth.exchangeCodeForSession(code);
    if (sessionError) {
      console.error("Session exchange error:", sessionError);
      return NextResponse.redirect(new URL("/?error=auth_failed", siteUrl), { status: 303 });
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      console.error("Get user error:", userError);
      return NextResponse.redirect(new URL("/?error=auth_failed", siteUrl), { status: 303 });
    }

    const full_name = user.user_metadata?.full_name ?? "";
    const cohort_year = user.user_metadata?.cohort_year ?? null;

    // 1. Check if a member row already exists for this auth user.
    // The UNIQUE constraint on auth_user_id guarantees maybeSingle() never errors
    // due to multiple rows — duplicates are prevented at the database level.
    const { data: existingMember } = await (supabase as any)
      .from("members")
      .select("id, status")
      .eq("auth_user_id", user.id)
      .maybeSingle();

    let member_id: string | null = null;

    if (existingMember) {
      // 2. Row already exists — use it directly.
      member_id = existingMember.id;
    } else {
      // Try matching vestibular_list by full_name + cohort_year
      let vestibularMatch = null;
      if (full_name && cohort_year) {
        const { data: vMatch } = await (supabase as any)
          .from("vestibular_list")
          .select("id")
          .ilike("full_name", full_name.trim())
          .eq("cohort_year", cohort_year)
          .maybeSingle();
        vestibularMatch = vMatch;
      }

      // 3. INSERT with ON CONFLICT DO NOTHING so concurrent requests don't create duplicates.
      // RLS INSERT policy "Allow insert during registration" requires auth_user_id = auth.uid().
      // This is satisfied because exchangeCodeForSession() established the session above.
      await (supabase as any)
        .from("members")
        .insert([{
          auth_user_id: user.id,
          full_name: full_name || "—",
          cohort_year,
          status: "pending",
        }], { onConflict: "auth_user_id", ignoreDuplicates: true });

      // 4. SELECT again — gets the row whether this request won the race or another did.
      const { data: resolvedMember } = await (supabase as any)
        .from("members")
        .select("id")
        .eq("auth_user_id", user.id)
        .maybeSingle();
      member_id = resolvedMember?.id ?? null;

      // vestibularMatch is available here for future use (e.g. fast-tracking verification)
      void vestibularMatch;
    }

    // Update profile fields from registration form (optional data)
    const profileData = user.user_metadata?.profile_data;
    if (profileData && member_id) {
      await (supabase as any)
        .from("members")
        .update({
          current_location: profileData.current_location || null,
          current_role: profileData.current_role || null,
          current_organization: profileData.current_organization || null,
          bio: profileData.bio || null,
          portfolio_url: profileData.portfolio_url || null,
          linkedin_url: profileData.linkedin_url || null,
        })
        .eq("id", member_id);
    }

    // Create initial trabalho if Step 3 was filled
    const trabalhoData = user.user_metadata?.first_contribution;
    if (trabalhoData && member_id) {
      const { data: allTypes } = await (supabase as any).from("trabalho_types").select("*");
      const matchedType = allTypes?.find(
        (t: { name: string }) => t.name.toLowerCase() === trabalhoData.type.toLowerCase()
      );
      if (matchedType) {
        await (supabase as any).from("trabalhos").insert([{
          title: trabalhoData.title,
          description: trabalhoData.description || null,
          year: parseInt(trabalhoData.year),
          disciplina: trabalhoData.disciplina || null,
          member_id,
          type_id: matchedType.id,
        }]);
      }
    }

    return NextResponse.redirect(new URL("/pending", siteUrl), { status: 303 });
  } catch (error) {
    console.error("Auth callback error:", error);
    return NextResponse.redirect(new URL("/?error=callback_failed", siteUrl), { status: 303 });
  }
}
