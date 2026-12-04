import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import LibraryFilters from "@/components/content/LibraryFilters";
import type { ContentWithCredits } from "@/components/content/ContentCard";

interface Discipline {
  id: string;
  title: string;
}

export default async function LibraryPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: memberRow } = await (supabase as any)
    .from("members")
    .select("id, is_admin")
    .eq("auth_user_id", user.id)
    .single() as { data: { id: string; is_admin: boolean } | null };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawContent } = await (supabase as any)
    .from("content")
    .select(
      `
      id,
      title,
      description,
      year,
      content_type,
      thumbnail_url,
      source_url,
      area,
      autor,
      fichamento,
      created_at,
      updated_at,
      content_disciplines ( discipline_id, disciplines ( id, title ) ),
      member_content_credits (
        id,
        role,
        members (
          id,
          full_name,
          display_name
        )
      )
    `
    )
    .order("year", { ascending: false })
    .order("created_at", { ascending: false });

  const items = (rawContent as ContentWithCredits[]) ?? [];

  const { data: rawDisciplines } = await supabase
    .from("disciplines")
    .select("id, title")
    .order("title", { ascending: true });
  const disciplines = (rawDisciplines as Discipline[]) ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold text-nokia-text mb-6">Biblioteca</h1>
      <LibraryFilters
        items={items}
        currentMemberId={memberRow?.id ?? ""}
        isAdmin={memberRow?.is_admin ?? false}
        disciplines={disciplines}
      />
    </div>
  );
}
