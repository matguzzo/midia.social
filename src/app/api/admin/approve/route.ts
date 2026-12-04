import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";
import { sendApprovalEmail } from "@/lib/email";

/**
 * POST /api/admin/approve
 * Body: { memberId: string }
 * Sets member status to 'verified', verified_at = now().
 * Requires caller is admin.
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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = supabase as any;

    // 4. Fetch member for email + existence check
    // contact_email is used for the approval email to avoid auth.admin API
    const { data: member } = await db
      .from("members")
      .select("auth_user_id, full_name, contact_email")
      .eq("id", memberId)
      .single();

    if (!member) {
      return NextResponse.json({ error: "Membro não encontrado." }, { status: 404 });
    }

    // 5. Update to verified (RLS: Admins can update member status)
    const { error, count } = await db
      .from("members")
      .update({
        status: "verified",
        verified_at: new Date().toISOString(),
      })
      .eq("id", memberId)
      .select("id", { count: "exact", head: true });

    if (error) {
      console.error("[approve] update error:", error);
      return NextResponse.json({ error: "Erro ao aprovar membro." }, { status: 500 });
    }

    if (count === 0) {
      return NextResponse.json({ error: "Membro não encontrado." }, { status: 404 });
    }

    // 6. Clean up stale duplicates: other pending rows with the same auth_user_id
    if (member.auth_user_id) {
      const { error: cleanupError } = await db
        .from("members")
        .delete()
        .eq("auth_user_id", member.auth_user_id)
        .eq("status", "pending")
        .neq("id", memberId);

      if (cleanupError) {
        console.error("[approve] duplicate cleanup error:", cleanupError);
        // Non-fatal — approval succeeded, log and continue
      }
    }

    // 7. Feed event
    await db.from("feed_events").insert({
      event_type: "new_member",
      member_id: memberId,
      content_id: null,
    });

    // 8. Send approval email (best-effort, uses contact_email from members row)
    try {
      const email = member.contact_email;
      if (email) {
        await sendApprovalEmail({
          to: email,
          memberName: member.full_name,
        });
      }
    } catch (emailError) {
      console.error("[approve] Failed to send approval email:", emailError);
    }

    return NextResponse.json({ success: true, memberId });
  } catch (err) {
    console.error("[approve] unhandled error:", err);
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
