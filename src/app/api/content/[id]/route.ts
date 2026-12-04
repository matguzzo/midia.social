import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

async function getMemberAndContent(supabase: Awaited<ReturnType<typeof createClient>>, contentId: string) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Não autenticado.", status: 401 as const };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: member } = await (supabase as any)
    .from("members")
    .select("id, is_admin, status")
    .eq("auth_user_id", user.id)
    .single();

  if (!member || member.status !== "verified") {
    return { error: "Acesso negado.", status: 403 as const };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: credit } = await (supabase as any)
    .from("member_content_credits")
    .select("id")
    .eq("content_id", contentId)
    .eq("member_id", member.id)
    .maybeSingle();

  const isOwner = !!credit;
  const isAdmin = !!member.is_admin;

  if (!isOwner && !isAdmin) {
    return { error: "Acesso negado.", status: 403 as const };
  }

  return { memberId: member.id as string, isAdmin };
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();

  const result = await getMemberAndContent(supabase, id);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).from("content").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: "Erro ao remover." }, { status: 500 });
  }

  return new NextResponse(null, { status: 204 });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();

  const result = await getMemberAndContent(supabase, id);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  // Fields allowed for direct update on the content row
  const allowedDirect = ["title", "description", "year", "content_type", "source_url", "area", "autor", "fichamento"];
  const update: Record<string, unknown> = {};
  for (const key of allowedDirect) {
    if (key in body) update[key] = body[key];
  }

  // Handle discipline_ids: replace all existing junction rows
  const hasDisciplineIds = "discipline_ids" in body;
  const disciplineIds = hasDisciplineIds
    ? (body.discipline_ids as string[])
    : null;

  if (Object.keys(update).length === 0 && !hasDisciplineIds) {
    return NextResponse.json({ error: "Nenhum campo para atualizar." }, { status: 400 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  if (Object.keys(update).length > 0) {
    const { error: updateErr } = await db
      .from("content")
      .update(update)
      .eq("id", id);

    if (updateErr) {
      return NextResponse.json({ error: "Erro ao atualizar." }, { status: 500 });
    }
  }

  if (hasDisciplineIds && disciplineIds !== null) {
    // Delete all existing discipline associations then re-insert
    const { error: delErr } = await db
      .from("content_disciplines")
      .delete()
      .eq("content_id", id);
    if (delErr) {
      return NextResponse.json({ error: "Erro ao atualizar disciplinas." }, { status: 500 });
    }

    if (disciplineIds.length > 0) {
      const { error: insErr } = await db
        .from("content_disciplines")
        .insert(disciplineIds.map((did: string) => ({ content_id: id, discipline_id: did })));
      if (insErr) {
        return NextResponse.json({ error: "Erro ao associar disciplinas." }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ ok: true });
}
