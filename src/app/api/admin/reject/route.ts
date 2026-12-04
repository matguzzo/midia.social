import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

/**
 * POST /api/admin/reject
 * Body: { memberId: string }
 * Sets member status to 'rejected'.
 * Requires caller is admin.
 */
export async function POST(req: NextRequest) {
  const supabase = await createClient();

  // 1. Auth
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // 2. Admin check
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: caller } = await (supabase as any)
    .from("members")
    .select("is_admin")
    .eq("auth_user_id", user.id)
    .single();

  if (!caller?.is_admin) {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }

  // 3. Parse body
  let body: { memberId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const { memberId } = body;
  if (!memberId) {
    return NextResponse.json({ error: "memberId é obrigatório." }, { status: 400 });
  }

  // 4. Update status to rejected (RLS: Admins can update member status)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from("members")
    .update({ status: "rejected" })
    .eq("id", memberId);

  if (error) {
    console.error("[reject] update error:", error);
    return NextResponse.json({ error: "Erro ao rejeitar membro." }, { status: 500 });
  }

  return NextResponse.json({ success: true, memberId });
}
