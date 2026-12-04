import { createClient } from "@/lib/supabase-server";
import ProfessoresFilter from "@/components/professores/ProfessoresFilter";

interface DisciplineLink {
  disciplines: { id: string; title: string } | null;
}

interface ProfessorRaw {
  id: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  discipline_professors: DisciplineLink[];
}

export default async function ProfessoresPage() {
  let professors: ProfessorRaw[] = [];

  try {
    const supabase = await createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await (supabase as any)
      .from("professors")
      .select("id, full_name, bio, avatar_url, discipline_professors ( disciplines ( id, title ) )")
      .order("full_name", { ascending: true });
    professors = (data as ProfessorRaw[]) ?? [];
  } catch {
    professors = [];
  }

  // Build discipline list from join data (unique, sorted)
  const disciplineMap = new Map<string, string>();
  for (const p of professors) {
    for (const dp of p.discipline_professors ?? []) {
      if (dp.disciplines) {
        disciplineMap.set(dp.disciplines.id, dp.disciplines.title);
      }
    }
  }
  const disciplines = [...disciplineMap.entries()]
    .sort((a, b) => a[1].localeCompare(b[1], "pt-BR"))
    .map(([id, title]) => ({ id, title }));

  // Flatten to props shape
  const professorsForFilter = professors.map((p) => ({
    id: p.id,
    full_name: p.full_name,
    bio: p.bio,
    avatar_url: p.avatar_url,
    discipline_ids: (p.discipline_professors ?? [])
      .map((dp) => dp.disciplines?.id)
      .filter((id): id is string => !!id),
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-xl text-nokia-text border-b-4 border-nokia-accent pb-2 mb-8">
        Professores
      </h1>

      {professors.length === 0 ? (
        <div className="text-center py-16 text-nokia-text-muted">
          <p className="text-lg">Nenhum professor cadastrado ainda.</p>
        </div>
      ) : (
        <ProfessoresFilter professors={professorsForFilter} disciplines={disciplines} />
      )}
    </div>
  );
}
