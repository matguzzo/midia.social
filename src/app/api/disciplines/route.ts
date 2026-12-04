import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("disciplines")
    .select(
      `
      id,
      title,
      description,
      semester,
      year_introduced,
      year_discontinued,
      discipline_professors (
        professor_id
      )
    `
    )
    .order("semester", { ascending: true })
    .order("title", { ascending: true });

  if (error) {
    console.error("[disciplines] fetch error:", error);
    return NextResponse.json({ error: "Erro ao buscar disciplinas." }, { status: 500 });
  }

  return NextResponse.json(data);
}
