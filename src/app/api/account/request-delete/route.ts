import { createClient } from "@/lib/supabase";

// POST /api/account/request-delete
export async function POST(request: Request) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: "Não autenticado." }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const reason: string = body.reason ?? "";

    // Get member id from auth_user_id
    const { data: member, error: memberError } = await (supabase as any)
      .from("members")
      .select("id")
      .eq("auth_user_id", user.id)
      .single();

    if (memberError || !member) {
      return Response.json({ error: "Membro não encontrado." }, { status: 404 });
    }

    // Insert deletion request
    const { error: insertError } = await (supabase as any)
      .from("account_deletion_requests")
      .insert({
        user_id: user.id,
        status: "pending",
        requested_at: new Date().toISOString(),
      });

    if (insertError) {
      console.error("[request-delete] insert error:", insertError);
      return Response.json({ error: "Erro ao criar pedido de exclusão." }, { status: 500 });
    }

    return Response.json({ success: true, message: "Pedido enviado ao admin." });
  } catch (err) {
    console.error("[request-delete] unexpected error:", err);
    return Response.json({ error: "Erro interno." }, { status: 500 });
  }
}
