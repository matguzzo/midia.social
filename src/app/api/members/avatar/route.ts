import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

const MAX_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  // Get current authenticated user
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // Parse FormData
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Formato inválido." }, { status: 400 });
  }

  const file = formData.get("avatar") as File | null;
  if (!file) {
    return NextResponse.json({ error: "Nenhum ficheiro enviado." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Tipo de ficheiro não permitido. Use JPEG, PNG, WebP ou GIF." }, { status: 400 });
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ error: "O ficheiro é demasiado grande. Máximo: 2 MB." }, { status: 400 });
  }

  // Look up member by auth_user_id
  const { data: member, error: memberError } = await (supabase
    .from("members") as ReturnType<typeof supabase.from>)
    .select("id")
    .eq("auth_user_id", user.id)
    .maybeSingle() as { data: { id: string } | null; error: null };

  if (memberError || !member) {
    return NextResponse.json({ error: "Membro não encontrado." }, { status: 404 });
  }

  // Upload to Supabase Storage: avatars/{member_id}.{ext}
  const ext = file.type === "image/png" ? "png"
    : file.type === "image/webp" ? "webp"
    : file.type === "image/gif" ? "gif"
    : "jpg";
  const path = `${member.id}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, buffer, {
      contentType: file.type,
      upsert: true,
    });

  if (uploadError) {
    console.error("[avatar upload] Storage error:", uploadError);
    return NextResponse.json({ error: "Erro ao carregar imagem." }, { status: 500 });
  }

  // Get public URL
  const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
  const avatarUrl = urlData.publicUrl;

  // Update members record
  const { error: updateError } = await (supabase
    .from("members") as ReturnType<typeof supabase.from>)
    .update({ avatar_url: avatarUrl, updated_at: new Date().toISOString() } as Record<string, string>)
    .eq("id", member.id);

  if (updateError) {
    console.error("[avatar upload] DB update error:", updateError);
    return NextResponse.json({ error: "Erro ao guardar avatar." }, { status: 500 });
  }

  return NextResponse.json({ avatar_url: avatarUrl }, { status: 200 });
}
