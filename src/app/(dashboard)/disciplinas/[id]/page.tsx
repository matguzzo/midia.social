import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

interface DisciplineProf {
  year: number;
  professors: { id: string; full_name: string } | null;
}

interface Reading {
  id: string;
  title: string;
  author: string | null;
  url: string | null;
  type: string | null;
}

interface Discipline {
  id: string;
  title: string;
  description: string | null;
  syllabus: string | null;
  semester: number | null;
  year_introduced: number | null;
  year_discontinued: number | null;
  discipline_professors: DisciplineProf[];
  discipline_readings: Reading[];
}

interface Trabalho {
  id: string;
  title: string;
  year: number | null;
  trabalho_types: { name: string } | null;
}

export default async function DisciplinaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  const { data: raw } = await db
    .from("disciplines")
    .select(
      `id, title, description, syllabus, semester, year_introduced, year_discontinued,
       discipline_professors ( year, professors ( id, full_name ) ),
       discipline_readings ( id, title, author, url, type )`
    )
    .eq("id", id)
    .single();

  if (!raw) notFound();
  const d = raw as Discipline;

  const { data: rawTrabalhos } = await db
    .from("trabalhos")
    .select("id, title, year, trabalho_types ( name )")
    .eq("discipline_id", id)
    .order("year", { ascending: false });
  const trabalhos = (rawTrabalhos as Trabalho[]) ?? [];

  // Group professors by year
  const byYear = d.discipline_professors.reduce<Record<number, string[]>>(
    (acc, dp) => {
      if (!dp.professors) return acc;
      acc[dp.year] = acc[dp.year] ?? [];
      acc[dp.year].push(dp.professors.full_name);
      return acc;
    },
    {}
  );

  // Unique professors
  const uniqueProfessors = Array.from(
    new Map(
      d.discipline_professors
        .filter((dp) => dp.professors)
        .map((dp) => [dp.professors!.id, dp.professors!])
    ).values()
  );

  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Hero */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-6 mb-4">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h1 className="text-xl text-nokia-text">{d.title}</h1>
          {d.semester && (
            <span className="shrink-0 text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-accent">
              {d.semester}º sem.
            </span>
          )}
        </div>
        {(d.year_introduced || d.year_discontinued) && (
          <p className="text-xs text-nokia-text-muted mb-3">
            {d.year_discontinued
              ? `${d.year_introduced}–${d.year_discontinued}`
              : `desde ${d.year_introduced}`}
          </p>
        )}
        {d.description && (
          <p className="text-sm text-nokia-text-secondary leading-relaxed whitespace-pre-wrap">
            {d.description}
          </p>
        )}
        {d.syllabus && (
          <div className="mt-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-1">
              Ementa
            </h2>
            <p className="text-sm text-nokia-text-secondary leading-relaxed whitespace-pre-wrap">
              {d.syllabus}
            </p>
          </div>
        )}
      </div>

      {/* Professores */}
      {uniqueProfessors.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5 mb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Professores
          </h2>
          <div className="flex flex-col gap-1">
            {uniqueProfessors.map((p) => (
              <Link
                key={p.id}
                href={`/professores/${p.id}`}
                className="text-sm text-nokia-accent hover:underline"
              >
                {p.full_name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Trabalhos */}
      {trabalhos.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5 mb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Projetos
          </h2>
          <div className="flex flex-col gap-2">
            {trabalhos.map((t) => (
              <Link
                key={t.id}
                href={`/projetos/${t.id}`}
                className="flex items-center justify-between gap-3 hover:text-nokia-accent"
              >
                <span className="text-sm text-nokia-text">{t.title}</span>
                <span className="text-xs text-nokia-text-muted shrink-0">
                  {t.trabalho_types?.name ?? ""}
                  {t.year ? ` · ${t.year}` : ""}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Leituras */}
      {d.discipline_readings.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5 mb-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Leituras
          </h2>
          <div className="flex flex-col gap-2">
            {d.discipline_readings.map((r) => (
              <div key={r.id}>
                {r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-nokia-accent hover:underline"
                  >
                    {r.title}
                  </a>
                ) : (
                  <span className="text-sm text-nokia-text">{r.title}</span>
                )}
                {r.author && (
                  <p className="text-xs text-nokia-text-muted">{r.author}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Histórico */}
      {years.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Histórico
          </h2>
          <div className="flex flex-col gap-1">
            {years.map((year) => (
              <div key={year} className="text-sm text-nokia-text-secondary">
                <span className="text-nokia-text font-medium">{year}</span>
                {" — "}
                {byYear[year].join(", ")}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
