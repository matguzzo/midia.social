"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

interface Discipline {
  id: string;
  title: string;
}

interface Professor {
  id: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  discipline_ids: string[];
}

function Initials({ name }: { name: string }) {
  const parts = name.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? parts[0][0] + parts[parts.length - 1][0]
      : parts[0].slice(0, 2);
  return <>{initials.toUpperCase()}</>;
}

interface Props {
  professors: Professor[];
  disciplines: Discipline[];
}

export default function ProfessoresFilter({ professors, disciplines }: Props) {
  const [disciplina, setDisciplina] = useState("");

  const filtered = useMemo(() => {
    if (!disciplina) return professors;
    return professors.filter((p) => p.discipline_ids.includes(disciplina));
  }, [professors, disciplina]);

  return (
    <>
      {disciplines.length > 0 && (
        <div className="mb-6">
          <select
            value={disciplina}
            onChange={(e) => setDisciplina(e.target.value)}
            className="nokia-input"
            style={{ width: "auto", minWidth: "200px" }}
            aria-label="Disciplina"
          >
            <option value="">Todas as disciplinas</option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-nokia-text-muted">
          <p className="text-lg">Nenhum professor encontrado.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <Link
              key={p.id}
              href={`/professores/${p.id}`}
              className="bg-nokia-surface border-4 border-nokia-border p-5 flex items-start gap-4 hover:border-nokia-border-strong hover:bg-nokia-raised transition-colors"
            >
              <div className="shrink-0 w-12 h-12 rounded-full bg-nokia-surface-raised border-2 border-nokia-border-strong flex items-center justify-center overflow-hidden">
                {p.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.avatar_url}
                    alt={p.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm text-nokia-accent">
                    <Initials name={p.full_name} />
                  </span>
                )}
              </div>

              <div className="min-w-0 flex flex-col gap-1">
                <h2 className="text-sm text-nokia-text leading-snug truncate">
                  {p.full_name}
                </h2>
                {p.bio && (
                  <p className="text-xs text-nokia-text-secondary leading-relaxed line-clamp-3">
                    {p.bio}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
