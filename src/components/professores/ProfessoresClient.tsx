"use client";

import { useState, useMemo } from "react";
import ProfessorCard from "@/components/roster/ProfessorCard";

interface Discipline {
  id: string;
  title: string;
}

interface Professor {
  id: string;
  full_name: string;
  bio: string | null;
  avatar_url: string | null;
  professor_disciplines?: {
    disciplines: { id: string; title: string } | null;
  }[];
}

// Reuse same area inference from DisciplinasClient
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

export default function ProfessoresClient({
  professors,
  disciplines,
}: {
  professors: Professor[];
  disciplines: Discipline[];
}) {
  const [disciplina, setDisciplina] = useState<string>("all");
  const [area, setArea] = useState<string>("all");

  const filtered = useMemo(() => {
    return professors.filter((p) => {
      if (disciplina !== "all") {
        const hasDiscipline = p.professor_disciplines?.some(
          (pd) => pd.disciplines?.id === disciplina
        );
        if (!hasDiscipline) return false;
      }

      if (area !== "all") {
        const professorAreas = (p.professor_disciplines ?? [])
          .map((pd) => pd.disciplines?.title ?? "")
          .filter(Boolean)
          .map(inferArea);
        if (!professorAreas.includes(area)) return false;
      }

      return true;
    });
  }, [professors, disciplina, area]);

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
        Professores
      </h1>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={disciplina}
          onChange={(e) => setDisciplina(e.target.value)}
          className="nokia-input"
          style={{ width: "auto", minWidth: "200px" }}
          aria-label="Disciplina"
        >
          <option value="all">Todas as disciplinas</option>
          {disciplines.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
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
        {(disciplina !== "all" || area !== "all") && (
          <button
            onClick={() => {
              setDisciplina("all");
              setArea("all");
            }}
            className="nokia-btn-ghost"
            style={{ fontSize: "16px", padding: "6px 14px" }}
          >
            Limpar filtros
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
            Nenhum professor encontrado.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <ProfessorCard key={p.id} professor={p} />
          ))}
        </div>
      )}
    </div>
  );
}
