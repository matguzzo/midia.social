import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("trabalhos")
    .select(
      `
      id,
      title,
      description,
      year,
      thumbnail_url,
      media_type,
      status,
      created_at,
      trabalho_disciplines ( discipline_id, disciplines ( id, title ) ),
      members!trabalhos_created_by_fkey ( id, full_name, display_name ),
      trabalho_credits (
        role,
        members ( id, full_name, display_name )
      )
    `
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[trabalhos] fetch error:", error);
    return NextResponse.json({ error: "Erro ao buscar trabalhos." }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: member } = await (supabase as any)
    .from("members")
    .select("id, status, is_admin")
    .eq("auth_user_id", user.id)
    .single();

  if (!member || member.status !== "verified") {
    return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  }

  let body: {
    title?: string;
    description?: string;
    year?: number;
    discipline_id?: string;
    media_type?: string;
    status?: string;
    thumbnail_url?: string;
    projeto_url?: string;
    credits?: Array<{ member_id: string; role: string }>;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido." }, { status: 400 });
  }

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Título obrigatório." }, { status: 400 });
  }

  // 1. Insert the trabalho
  // Admins publish immediately; regular members start unpublished (pending moderation).
  const isAdmin = member.is_admin === true;
  const now = new Date().toISOString();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: trabalho, error: trabalhoError } = await (supabase as any)
    .from("trabalhos")
    .insert({
      title: body.title.trim(),
      description: body.description ?? null,
      year: body.year ?? null,
      media_type: body.media_type ?? null,
      status: body.status ?? null,
      thumbnail_url: body.thumbnail_url ?? null,
      projeto_url: body.projeto_url ?? null,
      created_by: member.id,
      published: isAdmin,
      published_at: isAdmin ? now : null,
    })
    .select()
    .single();

  if (trabalhoError) {
    console.error("[trabalhos] insert error:", trabalhoError);
    return NextResponse.json({ error: "Erro ao criar trabalho." }, { status: 500 });
  }

  // 2. Insert discipline into junction table (single discipline_id from form)
  if (body.discipline_id) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error: discError } = await (supabase as any)
      .from("trabalho_disciplines")
      .insert({ trabalho_id: trabalho.id, discipline_id: body.discipline_id });

    if (discError) {
      console.error("[trabalhos] discipline insert error:", discError);
    }
  }

  // 3. Insert trabalho_credits if provided
  if (body.credits && body.credits.length > 0) {
    const creditRows = body.credits.map((c) => ({
      trabalho_id: trabalho.id,
      member_id: c.member_id,
      role: c.role || null,
    }));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error: creditsError } = await (supabase as any)
      .from("trabalho_credits")
      .insert(creditRows);

    if (creditsError) {
      console.error("[trabalhos] credits insert error:", creditsError);
    }
  }

  // 4. Insert feed event only for admins (who publish immediately).
  // Regular members' feed events are inserted when an admin publishes the trabalho.
  if (isAdmin) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from("feed_events").insert({
      event_type: "new_content",
      member_id: member.id,
      content_id: null,
    });
  }

  return NextResponse.json(trabalho, { status: 201 });
}
