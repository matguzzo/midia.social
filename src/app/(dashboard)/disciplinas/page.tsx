import Link from "next/link";
import { createClient } from "@/lib/supabase-server";

interface Discipline {
  id: string;
  title: string;
  description: string | null;
  semester: number | null;
  year_introduced: number | null;
  year_discontinued: number | null;
  discipline_professors: { professor_id: string }[];
}

export default async function DisciplinasPage() {
  let disciplines: Discipline[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("disciplines")
      .select(
        `id, title, description, semester, year_introduced, year_discontinued,
         discipline_professors ( professor_id )`
      )
      .order("semester", { ascending: true })
      .order("title", { ascending: true });
    disciplines = (data as Discipline[]) ?? [];
  } catch {
    disciplines = [];
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-xl text-nokia-text border-b-4 border-nokia-accent pb-2 mb-8">
        Disciplinas
      </h1>

      {disciplines.length === 0 ? (
        <div className="text-center py-16 text-nokia-text-muted">
          <p className="text-lg">Nenhuma disciplina cadastrada ainda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {disciplines.map((d) => (
            <Link
              key={d.id}
              href={`/disciplinas/${d.id}`}
              className="bg-nokia-surface border-4 border-nokia-border p-5 flex flex-col gap-3 hover:border-nokia-border-strong hover:bg-nokia-raised transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-sm text-nokia-text leading-snug flex-1">
                  {d.title}
                </h2>
                {d.semester && (
                  <span className="shrink-0 text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-accent">
                    {d.semester}º sem.
                  </span>
                )}
              </div>

              {d.description && (
                <p className="text-xs text-nokia-text-secondary leading-relaxed line-clamp-3">
                  {d.description}
                </p>
              )}

              <div className="mt-auto flex items-center gap-3 text-xs text-nokia-text-muted">
                {d.year_introduced && (
                  <span>
                    {d.year_discontinued
                      ? `${d.year_introduced}–${d.year_discontinued}`
                      : `desde ${d.year_introduced}`}
                  </span>
                )}
                {d.discipline_professors.length > 0 && (
                  <span>{d.discipline_professors.length} prof.</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
