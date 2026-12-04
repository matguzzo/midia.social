"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

export default function FeedRemoveButton({ eventId }: { eventId: string }) {
  const router = useRouter();
  const [removing, setRemoving] = useState(false);

  async function handleRemove() {
    setRemoving(true);
    try {
      const res = await fetch("/api/admin/feed-event", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId }),
      });
      if (res.ok) {
        router.refresh();
      } else {
        setRemoving(false);
      }
    } catch {
      setRemoving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={removing}
      className="p-1 text-nokia-text-muted disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label="Remover evento"
      style={{ color: "var(--nokia-text-muted)" }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.color = "var(--nokia-error)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.color = "var(--nokia-text-muted)")
      }
    >
      <X size={13} strokeWidth={1.75} />
      <span className="text-xs ml-0.5">remover</span>
    </button>
  );
}
