"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
// Local type definition matching the server page
interface TrabalhoType {
  id: string;
  name: string;
}

interface Discipline {
  id: string;
  title: string;
}

interface MemberRef {
  id: string;
  full_name: string;
  display_name: string | null;
}

interface TrabalhoCredit {
  member: MemberRef | null;
}

interface Trabalho {
  id: string;
  title: string;
  year: number | null;
  area: string | null;
  trabalho_types: TrabalhoType | null;
  disciplines: Discipline | null;
  members: MemberRef | null;
  trabalho_credits: TrabalhoCredit[];
}

// Meio (type) filter options
const MEIOS = [
  { value: "all", label: "Todos" },
  { value: "audiovisual", label: "Audiovisual" },
  { value: "imagem", label: "Imagem" },
  { value: "novas_midias", label: "Novas Midias" },
  { value: "audio", label: "Audio" },
  { value: "texto", label: "Texto" },
  { value: "performance", label: "Performance" },
] as const;

type MeioValue = (typeof MEIOS)[number]["value"];

function meioMatches(typeName: string | null, meio: MeioValue): boolean {
  if (meio === "all") return true;
  if (!typeName) return false;
  const lower = typeName.toLowerCase();

  switch (meio) {
    case "audiovisual":
      return (
        lower.includes("audiovisual") ||
        lower.includes("video") ||
        lower.includes("filme") ||
        lower.includes("film") ||
        lower.includes("tv") ||
        lower.includes("documentario") ||
        lower.includes("documentary") ||
        lower.includes("cinema")
      );
    case "imagem":
      return (
        lower.includes("imagem") ||
        lower.includes("foto") ||
        lower.includes("photo") ||
        lower.includes("fotografia") ||
        lower.includes("visual")
      );
    case "novas_midias":
      return (
        lower.includes("nova") ||
        lower.includes("new_media") ||
        lower.includes("digital") ||
        lower.includes("interativ") ||
        lower.includes("midia")
      );
    case "audio":
      return (
        lower.includes("audio") ||
        lower.includes("podcast") ||
        lower.includes("radio") ||
        lower.includes("som") ||
        lower.includes("sonor")
      );
    case "texto":
      return (
        lower.includes("texto") ||
        lower.includes("artigo") ||
        lower.includes("publicac") ||
        lower.includes("publication") ||
        lower.includes("text") ||
        lower.includes("tcc") ||
        lower.includes("tese") ||
        lower.includes("dissertac")
      );
    case "performance":
      return lower.includes("performance") || lower.includes("teatro") || lower.includes("cena");
    default:
      return true;
  }
}

export default function TrabalhosClient({
  trabalhos,
  disciplines = [],
}: {
  trabalhos: Trabalho[];
  disciplines?: Discipline[];
}) {
  const [activeMeio, setActiveMeio] = useState<MeioValue>("all");
  const [area, setArea] = useState<string>("all");
  const [disciplina, setDisciplina] = useState<string>("all");

  // Derive unique areas from trabalhos
  const areas = useMemo(() => {
    const set = new Set<string>();
    for (const t of trabalhos) {
      if (t.area) set.add(t.area);
    }
    return Array.from(set).sort();
  }, [trabalhos]);

  const filtered = useMemo(() => {
    return trabalhos.filter((t) => {
      if (!meioMatches(t.trabalho_types?.name ?? null, activeMeio)) return false;
      if (area !== "all" && t.area !== area) return false;
      if (disciplina !== "all" && t.disciplines?.id !== disciplina) return false;
      return true;
    });
  }, [trabalhos, activeMeio, area, disciplina]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "28px",
            color: "var(--nokia-text)",
          }}
        >
          Projetos
        </h1>
        <Link href="/projetos/novo" className="nokia-btn-primary">
          Adicionar projeto
        </Link>
      </div>

      {/* Meio filter -- button group */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {MEIOS.map((m) => (
          <button
            key={m.value}
            onClick={() => setActiveMeio(m.value)}
            className={
              activeMeio === m.value ? "nokia-btn-primary" : "nokia-btn-ghost"
            }
            style={{ fontSize: "16px", padding: "6px 14px" }}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Area + Disciplina dropdowns */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="nokia-input"
          style={{ width: "auto", minWidth: "180px" }}
        >
          <option value="all">Todas as areas</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        {disciplines.length > 0 && (
          <select
            value={disciplina}
            onChange={(e) => setDisciplina(e.target.value)}
            className="nokia-input"
            style={{ width: "auto", minWidth: "200px" }}
          >
            <option value="all">Todas as disciplinas</option>
            {disciplines.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>
        )}

        {(activeMeio !== "all" || area !== "all" || disciplina !== "all") && (
          <button
            onClick={() => {
              setActiveMeio("all");
              setArea("all");
              setDisciplina("all");
            }}
            className="nokia-btn-ghost"
            style={{ fontSize: "16px", padding: "6px 14px" }}
          >
            Limpar filtros
          </button>
        )}
      </div>

      {/* Results */}
      {(activeMeio !== "all" || area !== "all" || disciplina !== "all") && (
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "14px",
            color: "var(--nokia-text-muted)",
            marginBottom: "12px",
          }}
        >
          {filtered.length === 0
            ? "Nenhum resultado."
            : `${filtered.length} resultado${filtered.length !== 1 ? "s" : ""}`}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "20px",
              color: "var(--nokia-text-muted)",
            }}
          >
            {activeMeio === "all" && area === "all" && disciplina === "all"
              ? "Nenhum projeto cadastrado ainda."
              : "Nenhum projeto nesta categoria."}
          </p>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "var(--nokia-text-muted)",
              marginTop: "8px",
            }}
          >
            Seja o primeiro a{" "}
            <Link
              href="/projetos/novo"
              style={{ color: "var(--nokia-accent)", textDecoration: "underline" }}
            >
              adicionar um projeto
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((t) => {
            const creator = t.members;
            const displayName =
              creator?.display_name ?? creator?.full_name ?? null;

            return (
              <div key={t.id} className="nokia-card flex-col gap-3">
                <div className="flex items-start justify-between gap-2 w-full">
                  <h2
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: "18px",
                      color: "var(--nokia-text)",
                      lineHeight: "1.3",
                    }}
                  >
                    {t.title}
                  </h2>
                  {t.year && (
                    <span
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: "14px",
                        color: "var(--nokia-text-muted)",
                        flexShrink: 0,
                      }}
                    >
                      {t.year}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {t.trabalho_types && (
                    <span className="nokia-type-badge">
                      {t.trabalho_types.name}
                    </span>
                  )}
                  {t.disciplines && (
                    <span className="nokia-semester-badge">
                      {t.disciplines.title}
                    </span>
                  )}
                </div>

                {displayName && (
                  <p
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: "14px",
                      color: "var(--nokia-text-muted)",
                    }}
                  >
                    por {displayName}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
