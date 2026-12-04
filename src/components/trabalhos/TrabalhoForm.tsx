"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

function generateTempId() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

interface Discipline {
  id: string;
  title: string;
}

interface MemberRef {
  id: string;
  full_name: string;
  display_name: string | null;
  cohort_year: number;
  is_claimed?: boolean;
}

interface CreditEntry {
  member_id: string;
  member_label: string;
  role: string;
  is_claimed?: boolean;
}

interface InitialData {
  title: string;
  description: string;
  year: string;
  disciplineId: string;
  projetoUrl: string;
  mediaType: string;
  status: string;
  thumbnailUrl: string;
  credits: Array<{ member_id: string; role: string | null }>;
}

interface TrabalhoFormProps {
  disciplines: Discipline[];
  currentMember: MemberRef;
  initialData?: InitialData;
  trabalhoId?: string;
}

export default function TrabalhoForm({
  disciplines,
  currentMember,
  initialData,
  trabalhoId,
}: TrabalhoFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const isEditMode = !!trabalhoId;

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [year, setYear] = useState(initialData?.year ?? "");
  const [disciplineId, setDisciplineId] = useState(initialData?.disciplineId ?? "");
  const [projetoUrl, setProjetoUrl] = useState(initialData?.projetoUrl ?? "");
  const [mediaType, setMediaType] = useState(initialData?.mediaType ?? "");
  const [status, setStatus] = useState(initialData?.status ?? "");
  const [thumbnailUrl, setThumbnailUrl] = useState(initialData?.thumbnailUrl ?? "");
  const [thumbnailUploading, setThumbnailUploading] = useState(false);
  const [thumbnailError, setThumbnailError] = useState<string | null>(null);
  const thumbnailRef = useRef<HTMLInputElement>(null);
  const tempTrabalhoId = useRef<string>(trabalhoId ?? generateTempId());

  // Build initial credits list
  const defaultCredits: CreditEntry[] = initialData?.credits?.length
    ? initialData.credits.map((c) => ({
        member_id: c.member_id,
        member_label: c.member_id === currentMember.id
          ? (currentMember.display_name ?? currentMember.full_name)
          : c.member_id,
        role: c.role ?? "",
      }))
    : [
        {
          member_id: currentMember.id,
          member_label: currentMember.display_name ?? currentMember.full_name,
          role: "",
        },
      ];
  const [credits, setCredits] = useState<CreditEntry[]>(defaultCredits);

  // Member search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<MemberRef[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeCreditIndex, setActiveCreditIndex] = useState<number | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Close search on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced member search
  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }
    searchTimeout.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/members/search?q=${encodeURIComponent(searchQuery)}`
        );
        if (!res.ok) throw new Error();
        const data: MemberRef[] = await res.json();
        // Filter out already-credited members
        const creditedIds = new Set(credits.map((c) => c.member_id));
        setSearchResults(data.filter((m) => !creditedIds.has(m.id)));
        setSearchOpen(true);
      } catch {
        setSearchResults([]);
      }
    }, 300);
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [searchQuery, credits]);

  function addCredit(member: MemberRef) {
    const newCredit: CreditEntry = {
      member_id: member.id,
      member_label: member.display_name ?? member.full_name,
      role: "",
      is_claimed: member.is_claimed,
    };
    setCredits([...credits, newCredit]);
    setSearchQuery("");
    setSearchResults([]);
    setSearchOpen(false);
  }

  function removeCredit(index: number) {
    // Prevent removing the current user credit (index 0) unless there are others
    if (index === 0 && credits.length > 1) {
      setCredits(credits.filter((_, i) => i !== index));
    } else if (index !== 0) {
      setCredits(credits.filter((_, i) => i !== index));
    }
  }

  function updateCreditRole(index: number, role: string) {
    setCredits(
      credits.map((c, i) => (i === index ? { ...c, role } : c))
    );
  }

  async function handleThumbnailChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setThumbnailError(null);
    setThumbnailUploading(true);

    const ext = file.name.split(".").pop();
    const path = `${tempTrabalhoId.current}.${ext}`;
    const uploadClient = createClient();

    const { error: uploadError } = await uploadClient.storage
      .from("thumbnails")
      .upload(path, file, { upsert: true });

    if (uploadError) {
      setThumbnailError("Erro ao enviar imagem.");
      setThumbnailUploading(false);
      return;
    }

    const { data: urlData } = uploadClient.storage
      .from("thumbnails")
      .getPublicUrl(path);

    setThumbnailUrl(urlData.publicUrl);
    setThumbnailUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("O título é obrigatório.");
      return;
    }

    setSubmitting(true);

    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      year: year ? parseInt(year, 10) : null,
      discipline_id: disciplineId || null,
      projeto_url: projetoUrl.trim() || null,
      media_type: mediaType || null,
      status: status || null,
      thumbnail_url: thumbnailUrl.trim() || null,
      credits: credits
        .filter((c) => c.member_id)
        .map((c) => ({
          member_id: c.member_id,
          role: c.role.trim() || null,
        })),
    };

    try {
      const url = isEditMode
        ? `/api/trabalhos/${trabalhoId}`
        : "/api/trabalhos";
      const method = isEditMode ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Erro ao enviar trabalho.");
      }

      if (isEditMode) {
        router.push(`/projetos/${trabalhoId}`);
      } else {
        router.push("/projetos");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Error */}
      {error && (
        <div
          className="text-sm px-4 py-3"
          style={{
            backgroundColor: "var(--nokia-error-dim)",
            border: "4px solid var(--nokia-error)",
            color: "var(--nokia-error)",
          }}
        >
          {error}
        </div>
      )}

      {/* Título */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
        >
          Título <span style={{ color: "var(--nokia-error)" }}>*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Documentário Sentinelas da Serra"
          required
          className="nokia-input"
        />
      </div>

      {/* Descrição */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
        >
          Descrição
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Breve descrição do trabalho, contexto, objetivos..."
          rows={3}
          className="nokia-input resize-none"
        />
      </div>

      {/* Ano */}
      <div>
        <label
          htmlFor="year"
          className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
        >
          Ano
        </label>
        <input
          id="year"
          type="number"
          min={1970}
          max={new Date().getFullYear()}
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Ex: 2024"
          className="nokia-input"
        />
      </div>

      {/* Disciplina */}
      <div>
        <label
          htmlFor="discipline"
          className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
        >
          Disciplina
        </label>
        <select
          id="discipline"
          value={disciplineId}
          onChange={(e) => setDisciplineId(e.target.value)}
          className="nokia-input"
        >
          <option value="">Selecione...</option>
          {disciplines.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
      </div>

      {/* Tipo de mídia + Status */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="media_type"
            className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
          >
            Tipo
          </label>
          <select
            id="media_type"
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
            className="nokia-input"
          >
            <option value="">Selecione...</option>
            {["audiovisual", "imagem", "áudio", "novas mídias", "performance", "texto", "outro"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="status"
            className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
          >
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="nokia-input"
          >
            <option value="">Selecione...</option>
            {["ideia", "em andamento", "concluído", "abandonado"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* URL do projeto */}
      <div>
        <label
          htmlFor="projeto_url"
          className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
        >
          Link do projeto
        </label>
        <input
          id="projeto_url"
          type="url"
          value={projetoUrl}
          onChange={(e) => setProjetoUrl(e.target.value)}
          placeholder="https://vimeo.com/…, https://…"
          className="nokia-input"
        />
      </div>

      {/* Thumbnail upload */}
      <div>
        <label
          htmlFor="thumbnail_url"
          className="block text-sm font-medium text-nokia-text-secondary mb-1.5"
        >
          Thumbnail (imagem)
        </label>
        <input
          ref={thumbnailRef}
          id="thumbnail_url"
          type="file"
          accept="image/*"
          onChange={handleThumbnailChange}
          disabled={thumbnailUploading}
          className="nokia-input"
        />
        {thumbnailUploading && (
          <p className="mt-1 text-xs text-nokia-text-muted">Enviando imagem…</p>
        )}
        {thumbnailError && (
          <p className="mt-1 text-xs" style={{ color: "var(--nokia-error)" }}>
            {thumbnailError}
          </p>
        )}
        {thumbnailUrl && !thumbnailUploading && (
          <img
            src={thumbnailUrl}
            alt="Thumbnail"
            className="mt-2 max-h-32 object-cover"
          />
        )}
      </div>

      {/* Créditos */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-nokia-text-secondary">
            Créditos
          </label>
          <span className="text-xs text-nokia-text-muted">
            Você já está incluído automaticamente
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {credits.map((credit, index) => (
            <div key={`${credit.member_id}-${index}`} className="flex gap-2">
              <div
                className="flex-1 px-3 py-2 text-sm flex items-center min-w-0"
                style={{
                  backgroundColor: "var(--nokia-surface)",
                  border: "4px solid var(--nokia-border)",
                  color: credit.is_claimed === false
                    ? "var(--nokia-text-muted)"
                    : "var(--nokia-text)",
                }}
              >
                <span className={`truncate ${credit.is_claimed === false ? "italic" : ""}`}>
                  {credit.member_label}
                </span>
                {index === 0 && (
                  <span
                    className="ml-2 shrink-0 text-xs px-1.5 py-0.5"
                    style={{
                      backgroundColor: "var(--nokia-primary-dim)",
                      border: "2px solid var(--nokia-primary)",
                      color: "var(--nokia-accent)",
                    }}
                  >
                    você
                  </span>
                )}
                {credit.is_claimed === false && (
                  <span className="ml-2 shrink-0 text-xs text-nokia-text-muted">(não ativado)</span>
                )}
              </div>
              <input
                type="text"
                value={credit.role}
                onChange={(e) => updateCreditRole(index, e.target.value)}
                placeholder="Função (ex: Diretor)"
                className="nokia-input w-40 shrink-0"
              />
              {index !== 0 && (
                <button
                  type="button"
                  onClick={() => removeCredit(index)}
                  className="shrink-0 px-2 py-2 text-nokia-text-muted"
                  style={{
                    backgroundColor: "var(--nokia-surface)",
                    border: "4px solid var(--nokia-border)",
                    color: "var(--nokia-text-muted)",
                  }}
                  aria-label="Remover"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Add member search */}
        <div className="mt-2 relative" ref={searchRef}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => searchQuery.trim() && setSearchOpen(true)}
            placeholder="Buscar membro para adicionar..."
            className="nokia-input"
          />

          {searchOpen && searchResults.length > 0 && (
            <div
              className="absolute top-full left-0 right-0 mt-1 z-10 max-h-48 overflow-y-auto"
              style={{
                backgroundColor: "var(--nokia-surface)",
                border: "4px solid var(--nokia-border)",
              }}
            >
              {searchResults.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => {
                    addCredit(member);
                    setActiveCreditIndex(null);
                  }}
                  className={`w-full text-left px-3 py-2.5 text-sm border-b last:border-0 ${
                    member.is_claimed === false
                      ? "text-nokia-text-muted"
                      : "text-nokia-text-secondary"
                  }`}
                  style={{
                    backgroundColor: "var(--nokia-surface)",
                    borderBottom: "2px solid var(--nokia-border)",
                  }}
                >
                  <span className={`font-medium ${member.is_claimed === false ? "italic" : ""}`}>
                    {member.full_name}
                  </span>
                  {member.display_name && member.display_name !== member.full_name && (
                    <span className="ml-2 text-nokia-text-muted"> ({member.display_name})</span>
                  )}
                  <span className="ml-2 text-nokia-text-muted text-xs">
                    Turma {member.cohort_year}
                  </span>
                  {member.is_claimed === false && (
                    <span className="ml-2 text-xs text-nokia-text-muted">(não ativado)</span>
                  )}
                </button>
              ))}
            </div>
          )}

          {searchOpen && searchQuery.trim() && searchResults.length === 0 && (
            <div
              className="absolute top-full left-0 right-0 mt-1 z-10 px-3 py-2.5 text-sm text-nokia-text-muted"
              style={{
                backgroundColor: "var(--nokia-surface)",
                border: "4px solid var(--nokia-border)",
              }}
            >
              Nenhum membro encontrado.
            </div>
          )}
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <a
          href={isEditMode ? `/projetos/${trabalhoId}` : "/projetos"}
          className="nokia-btn-ghost"
        >
          Cancelar
        </a>
        <button
          type="submit"
          disabled={submitting}
          className="nokia-btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting
            ? isEditMode ? "Salvando..." : "Enviando..."
            : isEditMode ? "Salvar alterações" : "Publicar projeto"}
        </button>
      </div>
    </form>
  );
}
