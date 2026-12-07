"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

interface DisciplineRef {
  id: string;
  title: string;
}

interface TrabalhoDisc {
  discipline_id: string;
  disciplines: DisciplineRef | null;
}

interface MemberRef {
  id: string;
  full_name: string;
  display_name: string | null;
}

interface TrabalhoType {
  id: string;
  name: string;
  approved: boolean;
}

export interface Projeto {
  id: string;
  title: string;
  description: string | null;
  year: number | null;
  thumbnail_url: string | null;
  media_type: string | null;
  status: string | null;
  published: boolean;
  created_at: string;
  trabalho_types: TrabalhoType | null;
  trabalho_disciplines: TrabalhoDisc[];
  members: MemberRef | null;
}

const STATUS_LABELS: Record<string, { label: string; style: React.CSSProperties }> = {
  "ideia": {
    label: "ideia",
    style: { backgroundColor: "rgba(255,204,0,0.15)", border: "2px solid var(--nokia-warning)", color: "var(--nokia-warning)" },
  },
  "em andamento": {
    label: "em andamento",
    style: { backgroundColor: "rgba(0,119,200,0.15)", border: "2px solid var(--nokia-primary)", color: "var(--nokia-primary)" },
  },
  "concluído": {
    label: "concluído",
    style: { backgroundColor: "rgba(0,204,68,0.15)", border: "2px solid var(--nokia-success)", color: "var(--nokia-success)" },
  },
  "abandonado": {
    label: "abandonado",
    style: { backgroundColor: "rgba(80,80,80,0.2)", border: "2px solid var(--nokia-border-strong)", color: "var(--nokia-text-muted)" },
  },
};

interface Props {
  projetos: Projeto[];
  currentMemberId?: string;
}

export default function ProjetosClient({ projetos, currentMemberId }: Props) {
  const [cohort, setCohort] = useState("");
  const [ano, setAno] = useState("");
  const [mediaType, setMediaType] = useState("");
  const [disciplina, setDisciplina] = useState("");

  const cohortYears = useMemo(() => {
    const years = new Set<number>();
    projetos.forEach((p) => {
      p.members && years.add(0); // placeholder — cohort_year not in member join
    });
    // cohort_year not available in this join; filter omitted until added
    return [] as number[];
  }, [projetos]);
  void cohortYears;

  const anos = useMemo(() => {
    const years = [...new Set(projetos.map((p) => p.year).filter((y): y is number => !!y))].sort((a, b) => b - a);
    return years;
  }, [projetos]);

  const mediaTypes = useMemo(() => {
    const types = [...new Set(projetos.map((p) => p.media_type).filter((t): t is string => !!t))].sort();
    return types;
  }, [projetos]);

  const disciplines = useMemo(() => {
    const map = new Map<string, string>();
    projetos.forEach((p) => {
      p.trabalho_disciplines?.forEach((td) => {
        if (td.disciplines) map.set(td.disciplines.id, td.disciplines.title);
      });
    });
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));
  }, [projetos]);

  const filtered = useMemo(() => {
    return projetos.filter((p) => {
      if (ano && String(p.year) !== ano) return false;
      if (mediaType && p.media_type !== mediaType) return false;
      if (disciplina) {
        const hasDiscipline = p.trabalho_disciplines?.some(
          (td) => td.disciplines?.id === disciplina
        );
        if (!hasDiscipline) return false;
      }
      return true;
    });
  }, [projetos, ano, mediaType, disciplina]);

  const hasFilters = ano || mediaType || disciplina;

  return (
    <>
      {/* Filter bar */}
      <div className="flex gap-3 flex-wrap mb-6">
        <select
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          className="nokia-input"
          style={{ width: "auto", minWidth: "120px" }}
        >
          <option value="">Todos os anos</option>
          {anos.map((y) => (
            <option key={y} value={String(y)}>{y}</option>
          ))}
        </select>

        {mediaTypes.length > 0 && (
          <select
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
            className="nokia-input"
            style={{ width: "auto", minWidth: "160px" }}
          >
            <option value="">Todos os tipos</option>
            {mediaTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        )}

        {disciplines.length > 0 && (
          <select
            value={disciplina}
            onChange={(e) => setDisciplina(e.target.value)}
            className="nokia-input"
            style={{ width: "auto", minWidth: "180px" }}
          >
            <option value="">Todas as disciplinas</option>
            {disciplines.map(([id, title]) => (
              <option key={id} value={id}>{title}</option>
            ))}
          </select>
        )}

        {hasFilters && (
          <button
            onClick={() => { setAno(""); setMediaType(""); setDisciplina(""); }}
            className="nokia-btn-ghost"
            style={{ fontSize: "16px", padding: "6px 14px" }}
          >
            Limpar
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-nokia-text-muted">
          <p className="text-lg">Nenhum projeto encontrado.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((t) => {
            const creator = t.members;
            const displayName = creator?.display_name ?? creator?.full_name ?? null;
            const primaryDisc = t.trabalho_disciplines?.[0]?.disciplines;
            const statusInfo = t.status ? STATUS_LABELS[t.status] : null;

            return (
              <Link
                key={t.id}
                href={`/projetos/${t.id}`}
                className="bg-nokia-surface border-4 border-nokia-border flex flex-col overflow-hidden hover:border-nokia-border-strong hover:bg-nokia-raised transition-colors"
              >
                {/* Thumbnail, edge to edge */}
                {t.thumbnail_url && (
                  <div className="aspect-video overflow-hidden border-b-4 border-nokia-border bg-nokia-raised">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.thumbnail_url}
                      alt={t.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm text-nokia-text leading-snug flex-1">
                    {t.title}
                  </h2>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {t.published === false && t.members?.id === currentMemberId && (
                      <span
                        className="text-xs px-2 py-0.5"
                        style={{
                          backgroundColor: "rgba(255, 204, 0, 0.15)",
                          border: "2px solid var(--nokia-warning)",
                          color: "var(--nokia-warning)",
                        }}
                      >
                        pendente
                      </span>
                    )}
                    {t.year && (
                      <span className="text-xs text-nokia-text-muted">
                        {t.year}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {t.media_type && (
                    <span className="text-xs px-2 py-1 bg-nokia-accent-dim/30 border-2 border-nokia-accent text-nokia-accent">
                      {t.media_type}
                    </span>
                  )}
                  {t.trabalho_types && !t.media_type && (
                    <span className="text-xs px-2 py-1 bg-nokia-accent-dim/30 border-2 border-nokia-accent text-nokia-accent">
                      {t.trabalho_types.name}
                    </span>
                  )}
                  {primaryDisc && (
                    <span className="text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-text-secondary">
                      {primaryDisc.title}
                    </span>
                  )}
                  {statusInfo && (
                    <span className="text-xs px-2 py-1" style={statusInfo.style}>
                      {statusInfo.label}
                    </span>
                  )}
                </div>

                {displayName && (
                  <p className="text-xs text-nokia-text-muted">por {displayName}</p>
                )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
