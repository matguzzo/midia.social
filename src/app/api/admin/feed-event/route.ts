import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

/**
 * DELETE /api/admin/feed-event
 * Body: { eventId: string }
 * Deletes a feed_events row by id.
 * Requires caller to be admin.
 */
export async function DELETE(req: NextRequest) {
  try {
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
    let body: { eventId?: string };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
    }

    const { eventId } = body;

    if (!eventId) {
      return NextResponse.json({ error: "eventId é obrigatório." }, { status: 400 });
    }

    // 4. Delete feed event
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from("feed_events")
      .delete()
      .eq("id", eventId);

    if (error) {
      console.error("[feed-event] delete error:", error);
      return NextResponse.json({ error: "Erro ao deletar evento do feed." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[feed-event] unhandled error:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
