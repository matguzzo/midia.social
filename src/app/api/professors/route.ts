import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("professors")
    .select("id, full_name, bio, avatar_url, contact_email, website, created_at")
    .order("full_name", { ascending: true });

  if (error) {
    console.error("[professors] fetch error:", error);
    return NextResponse.json({ error: "Erro ao buscar professores." }, { status: 500 });
  }

  return NextResponse.json(data);
}
