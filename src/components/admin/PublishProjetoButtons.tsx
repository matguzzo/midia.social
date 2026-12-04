"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, EyeOff } from "lucide-react";

export default function PublishProjetoButtons({ projetoId }: { projetoId: string }) {
  const router = useRouter();
  const [pending, setPending] = useState<"publish" | "hide" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleAction(action: "publish" | "hide") {
    setPending(action);
    setError(null);
    try {
      const res = await fetch("/api/admin/publish-projeto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trabalhoId: projetoId, action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Erro desconhecido.");
        setPending(null);
        return;
      }
      // Refresh server component data — removes the moderated card
      router.refresh();
    } catch {
      setError("Erro de conexão.");
      setPending(null);
    }
  }

  return (
    <div className="flex md:flex-col gap-2 shrink-0">
      {error && (
        <p className="text-xs mb-1" style={{ color: "var(--nokia-error)" }}>
          {error}
        </p>
      )}
      <button
        onClick={() => handleAction("publish")}
        disabled={pending !== null}
        className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          backgroundColor: "var(--nokia-success)",
          border: "4px solid",
          borderTopColor: "var(--nokia-success)",
          borderLeftColor: "var(--nokia-success)",
          borderRightColor: "#008822",
          borderBottomColor: "#008822",
          color: "var(--nokia-text)",
        }}
      >
        <CheckCircle size={15} />
        {pending === "publish" ? "Publicando…" : "Publicar"}
      </button>
      <button
        onClick={() => handleAction("hide")}
        disabled={pending !== null}
        className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          backgroundColor: "var(--nokia-raised)",
          border: "4px solid var(--nokia-border)",
          borderTopColor: "var(--nokia-raised)",
          borderLeftColor: "var(--nokia-raised)",
          borderRightColor: "var(--nokia-border-strong)",
          borderBottomColor: "var(--nokia-border-strong)",
          color: "var(--nokia-text)",
        }}
      >
        <EyeOff size={15} />
        {pending === "hide" ? "Ocultando…" : "Ocultar"}
      </button>
    </div>
  );
}
