"use client";

import { useState, useMemo } from "react";
import { Plus, X } from "lucide-react";
import ContentCard, { type ContentWithCredits } from "./ContentCard";
import ContentUploadForm from "./ContentUploadForm";

interface Discipline {
  id: string;
  title: string;
}

interface Props {
  items: ContentWithCredits[];
  currentMemberId: string;
  isAdmin?: boolean;
  disciplines?: Discipline[];
}

const AREA_CANONICAL: { value: string; label: string }[] = [
  { value: "semiotica", label: "Semiótica" },
  { value: "cinema", label: "Cinema" },
  { value: "estudos_culturais", label: "Estudos Culturais" },
  { value: "filosofia_tecnica", label: "Filosofia da Técnica" },
];

const AREA_EMERGENT: { value: string; label: string }[] = [
  { value: "cultura_visual", label: "Cultura Visual" },
  { value: "cinema_latino", label: "Cinema Latino-Am." },
  { value: "genero_raca", label: "Gênero e Raça" },
  { value: "midias_digitais", label: "Mídias Digitais" },
];

export default function LibraryFilters({
  items: initialItems,
  currentMemberId,
  isAdmin,
  disciplines = [],
}: Props) {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [disciplina, setDisciplina] = useState<string>("all");
  const [area, setArea] = useState<string>("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editItem, setEditItem] = useState<ContentWithCredits | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (search && !item.title.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (disciplina !== "all") {
        if (!item.content_disciplines?.some((cd) => cd.discipline_id === disciplina)) return false;
      }
      if (area !== "all" && item.area !== area) return false;
      return true;
    });
  }, [items, search, disciplina, area]);

  function handleDelete(id: string) {
    if (!confirm("Remover esta obra da biblioteca?")) return;
    fetch(`/api/content/${id}`, { method: "DELETE" }).then((res) => {
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
      }
    });
  }

  function handleEdit(item: ContentWithCredits) {
    setEditItem(item);
  }

  function handleAddSuccess() {
    setIsAddOpen(false);
    window.location.reload();
  }

  function handleEditSuccess() {
    setEditItem(null);
    window.location.reload();
  }

  const hasActiveFilters = search || disciplina !== "all" || area !== "all";

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-col gap-3 mb-6">
        <input
          type="text"
          placeholder="Buscar por título…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="nokia-input w-full"
        />

        <div className="flex gap-3 flex-wrap">
          {disciplines.length > 0 && (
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
          )}

          {hasActiveFilters && (
            <button
              onClick={() => {
                setSearch("");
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

        {/* Area pills */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1.5">
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "11px",
                letterSpacing: "0.08em",
                color: "var(--nokia-text-muted)",
                textTransform: "uppercase",
              }}
            >
              Canônicas
            </span>
            <div className="flex flex-wrap gap-2">
              {AREA_CANONICAL.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => setArea(area === a.value ? "all" : a.value)}
                  className={area === a.value ? "nokia-btn-primary" : "nokia-btn-ghost"}
                  style={{ fontSize: "14px", padding: "4px 12px" }}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "11px",
                letterSpacing: "0.08em",
                color: "var(--nokia-text-muted)",
                textTransform: "uppercase",
              }}
            >
              Emergentes
            </span>
            <div className="flex flex-wrap gap-2">
              {AREA_EMERGENT.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => setArea(area === a.value ? "all" : a.value)}
                  className={area === a.value ? "nokia-btn-primary" : "nokia-btn-ghost"}
                  style={{ fontSize: "14px", padding: "4px 12px" }}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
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

      {/* Content grid */}
      {filtered.length === 0 && !hasActiveFilters ? (
        <div className="text-center py-20">
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "var(--nokia-text-muted)",
            }}
          >
            Nenhuma obra na biblioteca ainda.
          </p>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
              color: "var(--nokia-text-muted)",
              marginTop: "8px",
            }}
          >
            Clique em &ldquo;+&rdquo; para adicionar a primeira.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "var(--nokia-text-muted)",
            }}
          >
            Nenhum resultado para os filtros selecionados.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              currentMemberId={currentMemberId}
              isAdmin={isAdmin}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Floating add button */}
      <button
        onClick={() => setIsAddOpen(true)}
        aria-label="Adicionar obra"
        className="fixed bottom-24 right-5 md:bottom-8 md:right-8 z-40 w-14 h-14 flex items-center justify-center"
        style={{
          backgroundColor: "var(--nokia-primary)",
          border: "4px solid var(--nokia-primary)",
        }}
      >
        <Plus size={24} className="text-white" strokeWidth={2.5} />
      </button>

      {/* Add modal */}
      {isAddOpen && (
        <Modal onClose={() => setIsAddOpen(false)} title="Adicionar obra">
          <ContentUploadForm
            currentMemberId={currentMemberId}
            disciplines={disciplines}
            onClose={() => setIsAddOpen(false)}
            onSuccess={handleAddSuccess}
          />
        </Modal>
      )}

      {/* Edit modal */}
      {editItem && (
        <Modal onClose={() => setEditItem(null)} title="Editar obra">
          <ContentEditForm
            item={editItem}
            disciplines={disciplines}
            onClose={() => setEditItem(null)}
            onSuccess={handleEditSuccess}
          />
        </Modal>
      )}
    </>
  );
}

function Modal({
  children,
  onClose,
  title,
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="relative z-10 w-full max-w-lg overflow-hidden max-h-[90dvh] flex flex-col"
        style={{
          backgroundColor: "var(--nokia-surface)",
          border: "4px solid var(--nokia-border)",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-4 shrink-0"
          style={{ borderBottom: "4px solid var(--nokia-border)" }}
        >
          <h2
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "20px",
              color: "var(--nokia-text)",
            }}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{ color: "var(--nokia-text-muted)" }}
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

function ContentEditForm({
  item,
  disciplines,
  onClose,
  onSuccess,
}: {
  item: ContentWithCredits;
  disciplines: Discipline[];
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [title, setTitle] = useState(item.title);
  const [sourceUrl, setSourceUrl] = useState(item.source_url ?? "");
  const [disciplineIds, setDisciplineIds] = useState<string[]>(
    item.content_disciplines?.map((cd) => cd.discipline_id) ?? []
  );
  const [area, setArea] = useState(item.area ?? "");
  const [autor, setAutor] = useState(item.autor ?? "");
  const [fichamento, setFichamento] = useState(item.fichamento ?? "");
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
    const res = await fetch(`/api/content/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title.trim(),
        source_url: sourceUrl.trim() || null,
        discipline_ids: disciplineIds,
        area: area || null,
        autor: autor.trim() || null,
        fichamento: fichamento.trim() || null,
      }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Erro ao salvar.");
      setSubmitting(false);
      return;
    }
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Título <span style={{ color: "var(--nokia-error)" }}>*</span>
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="nokia-input"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Autor
        </label>
        <input
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Ex: Stuart Hall…"
          className="nokia-input"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
          Link externo
        </label>
        <input
          type="url"
          value={sourceUrl}
          onChange={(e) => setSourceUrl(e.target.value)}
          placeholder="https://…"
          className="nokia-input"
        />
      </div>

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
          {[...AREA_CANONICAL, ...AREA_EMERGENT].map((a) => (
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
          {submitting ? "Salvando…" : "Salvar"}
        </button>
      </div>
    </form>
  );
}
