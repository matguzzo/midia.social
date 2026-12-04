import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  // Protected routes (require authentication + verified status)
  const protectedPaths = [
    "/feed",
    "/roster",
    "/profile",
    "/projetos",
    "/disciplinas",
    "/professores",
    "/library",
    "/admin",
  ];
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  if (isProtected && !user) {
    // Not logged in — redirect to landing page (login form)
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (isProtected && user) {
    // Check member status from database
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: member, error: memberError } = await (supabase as any)
      .from("members")
      .select("status")
      .eq("auth_user_id", user.id)
      .maybeSingle();

    if (memberError) {
      // DB query failed — deny access rather than granting it silently
      console.error("[middleware] Failed to query member status:", memberError.message);
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.search = "?error=server";
      return NextResponse.redirect(url);
    }

    if (!member) {
      // Fallback: create member row if auth user exists but member doesn't.
      // Covers cases where /api/auth/callback was not reached (e.g. email confirmation redirect).
      const full_name = user.user_metadata?.full_name ?? user.email ?? "";
      const cohort_year = user.user_metadata?.cohort_year ?? 0;
      await (supabase as any).from("members").insert({
        auth_user_id: user.id,
        full_name,
        cohort_year,
        contact_email: user.email,
        status: "pending",
      }).maybeSingle();

      const { data: memberAfterInsert } = await (supabase as any)
        .from("members")
        .select("status")
        .eq("auth_user_id", user.id)
        .maybeSingle();

      if (!memberAfterInsert || memberAfterInsert.status === "pending") {
        const url = request.nextUrl.clone();
        url.pathname = "/pending";
        return NextResponse.redirect(url);
      }
      if (memberAfterInsert.status === "rejected") {
        const url = request.nextUrl.clone();
        url.pathname = "/rejected";
        return NextResponse.redirect(url);
      }
      // status === "verified" — allow through (shouldn't happen for a brand-new row, but safe)
    } else if (member.status === "pending") {
      const url = request.nextUrl.clone();
      url.pathname = "/pending";
      return NextResponse.redirect(url);
    } else if (member.status === "rejected") {
      const url = request.nextUrl.clone();
      url.pathname = "/rejected";
      return NextResponse.redirect(url);
    }
    // status === "verified" — allow through
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
