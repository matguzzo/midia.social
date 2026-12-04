import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

/**
 * POST /api/admin/publish-projeto
 * Body: { trabalhoId: string, action: "publish" | "hide" }
 * Publishes or hides a trabalho. Inserts/omits feed event accordingly.
 * Requires caller to be admin.
 */
export async function POST(req: NextRequest) {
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
    let body: { trabalhoId?: string; action?: string };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
    }

    const { trabalhoId, action } = body;

    if (!trabalhoId) {
      return NextResponse.json({ error: "trabalhoId é obrigatório." }, { status: 400 });
    }
    if (action !== "publish" && action !== "hide") {
      return NextResponse.json(
        { error: "Ação inválida. Use \"publish\" ou \"hide\"." },
        { status: 400 }
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = supabase as any;

    if (action === "publish") {
      const now = new Date().toISOString();

      // 4a. Fetch trabalho to get created_by for feed event
      const { data: trabalho, error: fetchError } = await db
        .from("trabalhos")
        .select("id, created_by")
        .eq("id", trabalhoId)
        .single();

      if (fetchError || !trabalho) {
        return NextResponse.json({ error: "Trabalho não encontrado." }, { status: 404 });
      }

      // 4b. Set published = true, clear needs_review
      const { error: updateError } = await db
        .from("trabalhos")
        .update({ published: true, published_at: now, needs_review: false })
        .eq("id", trabalhoId);

      if (updateError) {
        console.error("[publish-projeto] update error:", updateError);
        return NextResponse.json({ error: "Erro ao publicar trabalho." }, { status: 500 });
      }

      // 4c. Insert feed event — fires on both first publish and re-publish after edit
      const { error: feedError } = await db.from("feed_events").insert({
        event_type: "new_content",
        member_id: trabalho.created_by,
        content_id: null,
      });

      if (feedError) {
        console.error("[publish-projeto] feed event error:", feedError);
        // Non-fatal — publication succeeded, log and continue
      }
    } else {
      // action === "hide"

      // 5. Set published = false, clear needs_review
      const { error: updateError } = await db
        .from("trabalhos")
        .update({ published: false, published_at: null, needs_review: false })
        .eq("id", trabalhoId);

      if (updateError) {
        console.error("[publish-projeto] hide error:", updateError);
        return NextResponse.json({ error: "Erro ao ocultar trabalho." }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[publish-projeto] unhandled error:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
