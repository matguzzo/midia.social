import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

interface DisciplineLink {
  year: number;
  disciplines: { id: string; title: string; semester: number | null } | null;
}

interface Professor {
  id: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  contact_email: string | null;
  website: string | null;
  discipline_professors: DisciplineLink[];
}

function Initials({ name }: { name: string }) {
  const parts = name.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? parts[0][0] + parts[parts.length - 1][0]
      : parts[0].slice(0, 2);
  return <>{initials.toUpperCase()}</>;
}

export default async function ProfessorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: raw } = await (supabase as any)
    .from("professors")
    .select(
      `id, full_name, bio, avatar_url, contact_email, website,
       discipline_professors ( year, disciplines ( id, title, semester ) )`
    )
    .eq("id", id)
    .single();

  if (!raw) notFound();
  const p = raw as Professor;

  // Group discipline links by year
  const byYear = p.discipline_professors.reduce<
    Record<number, { id: string; title: string; semester: number | null }[]>
  >((acc, dp) => {
    if (!dp.disciplines) return acc;
    acc[dp.year] = acc[dp.year] ?? [];
    acc[dp.year].push(dp.disciplines);
    return acc;
  }, {});

  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Hero */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-6 mb-4 flex items-start gap-5">
        <div className="shrink-0 w-20 h-20 rounded-full bg-nokia-surface-raised border-2 border-nokia-border-strong flex items-center justify-center overflow-hidden">
          {p.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.avatar_url} alt={p.full_name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-lg text-nokia-accent">
              <Initials name={p.full_name} />
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl text-nokia-text mb-1">{p.full_name}</h1>
          {p.bio && (
            <p className="text-sm text-nokia-text-secondary leading-relaxed whitespace-pre-wrap mt-2">
              {p.bio}
            </p>
          )}
          <div className="flex flex-col gap-1 mt-3">
            {p.contact_email && (
              <a
                href={`mailto:${p.contact_email}`}
                className="text-xs text-nokia-accent hover:underline"
              >
                {p.contact_email}
              </a>
            )}
            {p.website && (
              <a
                href={p.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-nokia-accent hover:underline"
              >
                {p.website}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Disciplinas por ano */}
      {years.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Disciplinas
          </h2>
          <div className="flex flex-col gap-4">
            {years.map((year) => (
              <div key={year}>
                <p className="text-xs font-semibold text-nokia-text-muted mb-1">{year}</p>
                <div className="flex flex-col gap-1 pl-3 border-l-2 border-nokia-border">
                  {byYear[year].map((disc) => (
                    <Link
                      key={disc.id}
                      href={`/disciplinas/${disc.id}`}
                      className="text-sm text-nokia-accent hover:underline"
                    >
                      {disc.title}
                      {disc.semester ? ` (${disc.semester}º sem.)` : ""}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
