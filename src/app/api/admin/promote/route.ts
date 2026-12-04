import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  // 1. Authenticate the caller
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // 2. Verify caller is admin
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: callerMember } = await (supabase as any)
    .from("members")
    .select("is_admin")
    .eq("auth_user_id", user.id)
    .single();

  if (!callerMember?.is_admin) {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }

  // 3. Parse body
  let body: { member_id?: string; is_admin?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const { member_id, is_admin } = body;

  if (!member_id || typeof is_admin !== "boolean") {
    return NextResponse.json(
      { error: "Campos obrigatórios: member_id (string), is_admin (boolean)." },
      { status: 400 }
    );
  }

  // Prevent self-demotion (optional safety guard)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: targetMember } = await (supabase as any)
    .from("members")
    .select("id, auth_user_id")
    .eq("id", member_id)
    .single();

  if (!targetMember) {
    return NextResponse.json(
      { error: "Membro não encontrado." },
      { status: 404 }
    );
  }

  if (targetMember.auth_user_id === user.id && !is_admin) {
    return NextResponse.json(
      { error: "Não é possível remover seus próprios privilégios de admin." },
      { status: 400 }
    );
  }

  // 4. Update is_admin (RLS: Admins can update member status)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from("members")
    .update({ is_admin })
    .eq("id", member_id);

  if (error) {
    console.error("[promote] update error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar permissões." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    member_id,
    is_admin,
  });
}
