import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

/**
 * GET /api/trabalho-types
 * Returns approved trabalho types.
 */
export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("trabalho_types")
    .select("id, name")
    .eq("approved", true)
    .order("name");

  if (error) {
    console.error("[trabalho-types] error:", error);
    return NextResponse.json({ error: "Erro ao buscar tipos." }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}
