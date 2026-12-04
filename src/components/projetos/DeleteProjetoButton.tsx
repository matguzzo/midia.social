"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function DeleteProjetoButton({ trabalhoId }: { trabalhoId: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/trabalhos/${trabalhoId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.push("/projetos");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error ?? "Erro ao excluir projeto.");
        setDeleting(false);
        setConfirming(false);
      }
    } catch {
      setError("Erro ao excluir projeto.");
      setDeleting(false);
      setConfirming(false);
    }
  }

  if (confirming) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm" style={{ color: "var(--nokia-error)" }}>
          Tem certeza? Esta ação não pode ser desfeita.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="nokia-btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "var(--nokia-error)", borderColor: "var(--nokia-error)" }}
          >
            {deleting ? "Excluindo..." : "Sim, excluir"}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            disabled={deleting}
            className="nokia-btn-ghost disabled:opacity-50"
          >
            Cancelar
          </button>
        </div>
        {error && (
          <p className="text-xs" style={{ color: "var(--nokia-error)" }}>{error}</p>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="flex items-center gap-2 text-sm"
      style={{ color: "var(--nokia-text-muted)" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--nokia-error)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--nokia-text-muted)")}
    >
      <Trash2 size={14} strokeWidth={1.75} />
      Excluir projeto
    </button>
  );
}
