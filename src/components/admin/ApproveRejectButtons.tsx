"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, XCircle } from "lucide-react";

export default function ApproveRejectButtons({ memberId }: { memberId: string }) {
  const router = useRouter();
  const [pending, setPending] = useState<"approve" | "reject" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleAction(action: "approve" | "reject") {
    setPending(action);
    setError(null);
    try {
      const endpoint = action === "approve" ? "/api/admin/approve" : "/api/admin/reject";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Erro desconhecido.");
        setPending(null);
        return;
      }
      // Refresh server component data — removes the approved/rejected card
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
        onClick={() => handleAction("approve")}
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
        {pending === "approve" ? "Aprovando…" : "Aprovar"}
      </button>
      <button
        onClick={() => handleAction("reject")}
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
        <XCircle size={15} />
        {pending === "reject" ? "Rejeitando…" : "Rejeitar"}
      </button>
    </div>
  );
}
