"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";

const AREAS: { value: string; label: string }[] = [
  { value: "semiotica", label: "Semiótica" },
  { value: "cinema", label: "Cinema" },
  { value: "estudos_culturais", label: "Estudos Culturais" },
  { value: "filosofia_tecnica", label: "Filosofia da Técnica" },
  { value: "cultura_visual", label: "Cultura Visual" },
  { value: "cinema_latino", label: "Cinema Latino-Am." },
  { value: "genero_raca", label: "Gênero e Raça" },
  { value: "midias_digitais", label: "Mídias Digitais" },
];

const MEIO_OPTIONS = [
  "artigo",
  "livro",
  "capítulo",
  "TCC",
  "tese",
  "vídeo",
  "outro",
];

const YEARS = Array.from({ length: 23 }, (_, i) => 2026 - i);

interface Discipline {
  id: string;
  title: string;
}

interface Props {
  currentMemberId: string;
  disciplines?: Discipline[];
  onClose: () => void;
  onSuccess: () => void;
}

export default function ContentUploadForm({
  currentMemberId,
  disciplines = [],
  onClose,
  onSuccess,
}: Props) {
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState<number>(2026);
  const [contentType, setContentType] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [disciplineIds, setDisciplineIds] = useState<string[]>([]);
  const [area, setArea] = useState("");
  const [autor, setAutor] = useState("");
  const [fichamento, setFichamento] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleDiscipline(id: string) {
    setDisciplineIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("O título é obrigatório.");
      return;
    }

    setSubmitting(true);

    try {
      // 1. Insert content row (no discipline_id, no status)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: contentRow, error: contentErr } = await (supabase as any)
        .from("content")
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          year,
          content_type: contentType || "publication",
          source_url: sourceUrl.trim() || null,
          area: area || null,
          autor: autor.trim() || null,
          fichamento: fichamento.trim() || null,
        })
        .select("id")
        .single();
      if (contentErr) throw new Error("Erro ao salvar obra.");

      const contentId = (contentRow as { id: string }).id;

      // 2. Insert content_disciplines rows for each selected discipline
      if (disciplineIds.length > 0) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error: discErr } = await (supabase as any)
          .from("content_disciplines")
          .insert(disciplineIds.map((did) => ({ content_id: contentId, discipline_id: did })));
        if (discErr) throw new Error("Erro ao associar disciplinas.");
      }

      // 3. Insert feed event
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any).from("feed_events").insert({
        event_type: "new_content",
        member_id: currentMemberId,
        content_id: contentId,
      });

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Título <span style={{ color: "var(--nokia-error)" }}>*</span>
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nome da obra…"
          className="nokia-input"
        />
      </div>

      {/* Autor */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Autor
        </label>
        <input
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Ex: Stuart Hall, Jesús Martín-Barbero…"
          className="nokia-input"
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Resumo
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descreva a obra…"
          rows={3}
          className="nokia-input resize-none"
        />
      </div>

      {/* Fichamento */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Fichamento
        </label>
        <textarea
          value={fichamento}
          onChange={(e) => setFichamento(e.target.value)}
          placeholder="Anotações, citações, comentários sobre a obra…"
          rows={4}
          className="nokia-input resize-none"
        />
      </div>

      {/* Year + Meio — row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
            Ano
          </label>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="nokia-input"
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
            Meio
          </label>
          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            className="nokia-input"
          >
            <option value="">Sem meio</option>
            {MEIO_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Source URL */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Link externo
        </label>
        <input
          type="url"
          value={sourceUrl}
          onChange={(e) => setSourceUrl(e.target.value)}
          placeholder="https://vimeo.com/…, https://…"
          className="nokia-input"
        />
      </div>

      {/* Disciplinas — multi-select as toggle pills */}
      {disciplines.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
            Disciplinas
          </label>
          <div className="flex flex-wrap gap-2">
            {disciplines.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => toggleDiscipline(d.id)}
                className={disciplineIds.includes(d.id) ? "nokia-btn-primary" : "nokia-btn-ghost"}
                style={{ fontSize: "13px", padding: "4px 10px" }}
              >
                {d.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Area */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Área temática
        </label>
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="nokia-input"
        >
          <option value="">Sem área</option>
          {AREAS.map((a) => (
            <option key={a.value} value={a.value}>
              {a.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p
          className="text-sm px-4 py-3"
          style={{
            backgroundColor: "var(--nokia-error-dim)",
            border: "4px solid var(--nokia-error)",
            color: "var(--nokia-error)",
          }}
        >
          {error}
        </p>
      )}

      <div
        className="flex gap-3 justify-end pt-2"
        style={{ borderTop: "4px solid var(--nokia-border)" }}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          className="nokia-btn-ghost"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="nokia-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? "Salvando…" : "Salvar obra"}
        </button>
      </div>
    </form>
  );
}
