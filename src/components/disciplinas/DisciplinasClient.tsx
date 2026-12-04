"use client";

import { useState, useMemo } from "react";

interface Discipline {
  id: string;
  title: string;
  description: string | null;
  semester: number | null;
  year_introduced: number | null;
  year_discontinued: number | null;
  discipline_professors: { professor_id: string }[];
}

// Areas are derived from common midialogia discipline groupings.
function inferArea(title: string): string {
  const lower = title.toLowerCase();
  if (/narrativa|roteiro|scrip|escrita/i.test(lower)) return "Narrativa";
  if (/produção|producao|filmagem|gravação|gravacao|edição|edit/i.test(lower))
    return "Produção";
  if (/teoria|história|historia|comunicação|comunicacao.*teor/i.test(lower))
    return "Teoria";
  if (/audio|sonora|som|música|musica|podcast|rádio|radio/i.test(lower))
    return "Áudio";
  if (/imagem|visual|fotografia|foto|cor|luz/i.test(lower)) return "Imagem";
  if (/jornalismo|reportagem|entrevista|redação|redac/i.test(lower))
    return "Jornalismo";
  if (/digit|lab|novas?.*míd|new.*media|interat/i.test(lower))
    return "Mídia Digital";
  return "Outros";
}

const AREAS = [
  "Narrativa",
  "Produção",
  "Teoria",
  "Áudio",
  "Imagem",
  "Jornalismo",
  "Mídia Digital",
  "Outros",
];

export default function DisciplinasClient({
  disciplines,
}: {
  disciplines: Discipline[];
}) {
  const [area, setArea] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return disciplines.filter((d) => {
      if (search && !d.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (area !== "all") {
        const disciplineArea = inferArea(d.title);
        if (disciplineArea !== area) return false;
      }
      return true;
    });
  }, [disciplines, search, area]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: "28px",
          color: "var(--nokia-text)",
          marginBottom: "24px",
        }}
      >
        Disciplinas
      </h1>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Buscar disciplina…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="nokia-input flex-1 min-w-0"
        />
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="nokia-input"
          style={{ width: "auto", minWidth: "180px" }}
          aria-label="Área"
        >
          <option value="all">Todas as áreas</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        {(area !== "all" || search) && (
          <button
            onClick={() => { setArea("all"); setSearch(""); }}
            className="nokia-btn-ghost"
            style={{ fontSize: "16px", padding: "6px 14px" }}
          >
            Limpar
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "20px",
              color: "var(--nokia-text-muted)",
            }}
          >
            {search || area !== "all"
              ? "Nenhuma disciplina encontrada."
              : "Nenhuma disciplina cadastrada ainda."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((d) => (
            <div
              key={d.id}
              className="nokia-card flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <h2
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: "18px",
                    color: "var(--nokia-text)",
                    lineHeight: "1.3",
                  }}
                >
                  {d.title}
                </h2>
                {d.semester && (
                  <span className="nokia-semester-badge shrink-0">
                    {d.semester}º sem.
                  </span>
                )}
              </div>

              {d.description && (
                <p
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: "14px",
                    color: "var(--nokia-text-secondary)",
                    lineHeight: "1.5",
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {d.description}
                </p>
              )}

              <div
                className="mt-auto flex items-center gap-3"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "14px",
                  color: "var(--nokia-text-muted)",
                }}
              >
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
                <span style={{ color: "var(--nokia-text-muted)" }}>
                  █ {inferArea(d.title)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
