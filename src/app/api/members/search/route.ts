import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

/**
 * GET /api/members/search?q=query
 * Returns members (verified + unclaimed) matching the search query.
 * Unclaimed members are returned with a special flag.
 * Requires authentication.
 */
export async function GET(req: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const q = req.nextUrl.searchParams.get("q") ?? "";

  if (!q.trim()) {
    return NextResponse.json([]);
  }

  // Search both verified members AND unclaimed vestibular entries
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("members")
    .select("id, full_name, display_name, cohort_year, auth_user_id, status")
    .or(`full_name.ilike.%${q}%,display_name.ilike.%${q}%`)
    .limit(20);

  if (error) {
    console.error("[members/search] error:", error);
    return NextResponse.json(
      { error: "Erro ao buscar membros." },
      { status: 500 }
    );
  }

  // Add is_claimed flag
  const result = (data ?? []).map((m: {
    id: string;
    full_name: string;
    display_name: string | null;
    cohort_year: number;
    auth_user_id: string | null;
    status: string;
  }) => ({
    id: m.id,
    full_name: m.full_name,
    display_name: m.display_name,
    cohort_year: m.cohort_year,
    is_claimed: !!m.auth_user_id,
  }));

  return NextResponse.json(result);
}
