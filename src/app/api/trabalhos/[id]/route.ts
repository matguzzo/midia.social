import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

/**
 * PATCH /api/trabalhos/[id]
 * Body (all fields optional): title, description, year, media_type, status,
 *   thumbnail_url, projeto_url, discipline_id
 *
 * Auth: verified member only.
 * Permission: caller must be creator, a credited member, or an admin.
 *
 * If caller is NOT admin and trabalho is currently published:
 *   → set published = false, needs_review = true (re-enters admin queue)
 * If caller is NOT admin and trabalho is already unpublished:
 *   → update fields only, leave published = false
 * If caller IS admin:
 *   → update fields freely, do not touch published / needs_review
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: trabalhoId } = await params;
    const supabase = await createClient();

    // 1. Auth
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = supabase as any;

    // 2. Fetch caller's member record
    const { data: caller } = await db
      .from("members")
      .select("id, status, is_admin")
      .eq("auth_user_id", user.id)
      .single();

    if (!caller || caller.status !== "verified") {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    // 3. Fetch the target trabalho (SELECT RLS now includes credit members)
    const { data: trabalho, error: fetchError } = await db
      .from("trabalhos")
      .select("id, created_by, published, needs_review")
      .eq("id", trabalhoId)
      .single();

    if (fetchError || !trabalho) {
      return NextResponse.json({ error: "Trabalho não encontrado." }, { status: 404 });
    }

    // 4. Permission check
    const isAdmin = caller.is_admin === true;
    const isCreator = trabalho.created_by === caller.id;

    let isCredited = false;
    if (!isAdmin && !isCreator) {
      const { data: credit } = await db
        .from("trabalho_credits")
        .select("trabalho_id")
        .eq("trabalho_id", trabalhoId)
        .eq("member_id", caller.id)
        .maybeSingle();

      isCredited = credit !== null;
    }

    if (!isAdmin && !isCreator && !isCredited) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    // 5. Parse body
    let body: {
      title?: string;
      description?: string;
      year?: number;
      media_type?: string;
      status?: string;
      thumbnail_url?: string;
      projeto_url?: string;
      discipline_id?: string | null;
    };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
    }

    // 6. Build update payload — only include explicitly provided fields
    const updatePayload: Record<string, unknown> = {};

    if (body.title !== undefined) updatePayload.title = body.title.trim();
    if (body.description !== undefined) updatePayload.description = body.description ?? null;
    if (body.year !== undefined) updatePayload.year = body.year ?? null;
    if (body.media_type !== undefined) updatePayload.media_type = body.media_type ?? null;
    if (body.status !== undefined) updatePayload.status = body.status ?? null;
    if (body.thumbnail_url !== undefined) updatePayload.thumbnail_url = body.thumbnail_url ?? null;
    if (body.projeto_url !== undefined) updatePayload.projeto_url = body.projeto_url ?? null;

    // 7. Visibility rules for non-admin editors
    if (!isAdmin) {
      if (trabalho.published === true) {
        // Re-editing a published trabalho → send back to admin queue
        updatePayload.published = false;
        updatePayload.needs_review = true;
      }
      // If already unpublished, leave published = false as-is (no change needed)
    }
    // Admin: never touch published / needs_review here

    // 8. Execute update
    const { data: updated, error: updateError } = await db
      .from("trabalhos")
      .update(updatePayload)
      .eq("id", trabalhoId)
      .select()
      .single();

    if (updateError) {
      console.error("[PATCH trabalhos] update error:", updateError);
      return NextResponse.json({ error: "Erro ao atualizar trabalho." }, { status: 500 });
    }

    // 9. Handle discipline_id — upsert into trabalho_disciplines
    //    discipline_id key present in body → replace; absent → leave untouched
    if ("discipline_id" in body) {
      // Delete all existing discipline links for this trabalho
      await db
        .from("trabalho_disciplines")
        .delete()
        .eq("trabalho_id", trabalhoId);

      // Insert new one if provided
      if (body.discipline_id) {
        const { error: discError } = await db
          .from("trabalho_disciplines")
          .insert({ trabalho_id: trabalhoId, discipline_id: body.discipline_id });

        if (discError) {
          console.error("[PATCH trabalhos] discipline upsert error:", discError);
          // Non-fatal — main update succeeded
        }
      }
    }

    return NextResponse.json(updated);
  } catch (err) {
    console.error("[PATCH trabalhos] unhandled error:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}

/**
 * DELETE /api/trabalhos/[id]
 * Permanently deletes a project.
 * Permission: creator or admin only (credit members cannot delete).
 * Cascades: trabalho_disciplines, trabalho_credits, and feed_events are
 * deleted first (or rely on ON DELETE CASCADE if configured).
 */
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: trabalhoId } = await params;
    const supabase = await createClient();

    // 1. Auth
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = supabase as any;

    // 2. Fetch caller
    const { data: caller } = await db
      .from("members")
      .select("id, status, is_admin")
      .eq("auth_user_id", user.id)
      .single();

    if (!caller || caller.status !== "verified") {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    // 3. Fetch the trabalho to check ownership
    const { data: trabalho, error: fetchError } = await db
      .from("trabalhos")
      .select("id, created_by")
      .eq("id", trabalhoId)
      .single();

    if (fetchError || !trabalho) {
      return NextResponse.json({ error: "Trabalho não encontrado." }, { status: 404 });
    }

    // 4. Permission: creator or admin only
    const isAdmin = caller.is_admin === true;
    const isCreator = trabalho.created_by === caller.id;

    if (!isAdmin && !isCreator) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    // 5. Delete related rows first (guard against missing CASCADE)
    await db.from("trabalho_disciplines").delete().eq("trabalho_id", trabalhoId);
    await db.from("trabalho_credits").delete().eq("trabalho_id", trabalhoId);
    await db.from("feed_events").delete().eq("trabalho_id", trabalhoId);

    // 6. Delete the trabalho itself
    const { error: deleteError } = await db
      .from("trabalhos")
      .delete()
      .eq("id", trabalhoId);

    if (deleteError) {
      console.error("[DELETE trabalhos] delete error:", deleteError);
      return NextResponse.json({ error: "Erro ao excluir projeto." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE trabalhos] unhandled error:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
