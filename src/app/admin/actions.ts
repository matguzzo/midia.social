"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase-admin";
import { createClient } from "@/lib/supabase-server";
import { sendApprovalEmail } from "@/lib/email";

/** Verify caller is an admin. Returns the auth user object. Throws if not. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function assertAdmin(): Promise<any> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Não autenticado.");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: member } = await (supabase as any)
    .from("members")
    .select("is_admin")
    .eq("auth_user_id", user.id)
    .single();

  if (!member?.is_admin) throw new Error("Acesso negado.");
  return user;
}

/** Approve a pending member and send confirmation email. */
export async function approveMember(formData: FormData) {
  const adminUser = await assertAdmin();

  const memberId = formData.get("memberId") as string;
  if (!memberId) throw new Error("ID de membro inválido.");

  const admin = createAdminClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = admin as any;

  // 1. Fetch member details (auth_user_id + full_name)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: member } = await (db as any)
    .from("members")
    .select("auth_user_id, full_name")
    .eq("id", memberId)
    .single();

  if (!member) throw new Error("Membro não encontrado.");

  // 2. Update status to verified
  const { error } = await db
    .from("members")
    .update({
      status: "verified",
      verified_at: new Date().toISOString(),
    })
    .eq("id", memberId);

  if (error) throw new Error("Erro ao aprovar membro.");

  // 3. Feed event: new_member
  await db.from("feed_events").insert({
    event_type: "new_member",
    member_id: memberId,
    content_id: null,
  });

  // 4. Send approval email (best-effort — non-blocking)
  try {
    const { data: userData } = await db.auth.admin.getUserById(
      member.auth_user_id
    );
    const email = userData?.user?.email;
    if (email) {
      await sendApprovalEmail({
        to: email,
        memberName: member.full_name,
      });
    }
  } catch (emailError) {
    // Log but don't fail the approval if email sending fails
    console.error("[approveMember] Failed to send approval email:", emailError);
  }

  revalidatePath("/admin/verification");
  revalidatePath("/admin");
  revalidatePath("/feed");
}

/** Reject a pending member. */
export async function rejectMember(formData: FormData) {
  await assertAdmin();

  const memberId = formData.get("memberId") as string;
  if (!memberId) throw new Error("ID de membro inválido.");

  const admin = createAdminClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (admin as any)
    .from("members")
    .update({ status: "rejected" })
    .eq("id", memberId);

  if (error) throw new Error("Erro ao rejeitar membro.");

  revalidatePath("/admin/verification");
  revalidatePath("/admin");
}

/** Delete a content entry (and its credits, if cascade is not set). */
export async function deleteContent(formData: FormData) {
  await assertAdmin();

  const contentId = formData.get("contentId") as string;
  if (!contentId) throw new Error("ID de conteúdo inválido.");

  const admin = createAdminClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = admin as any;

  // Delete credits first (in case no cascade FK)
  await db
    .from("member_content_credits")
    .delete()
    .eq("content_id", contentId);

  // Delete feed events referencing this content
  await db.from("feed_events").delete().eq("content_id", contentId);

  // Delete content row
  const { error } = await db.from("content").delete().eq("id", contentId);
  if (error) throw new Error("Erro ao excluir conteúdo.");

  revalidatePath("/admin/content");
  revalidatePath("/library");
}
