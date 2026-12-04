"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase";

interface UnclaimedMember {
  id: string;
  full_name: string;
  display_name: string | null;
  cohort_year: number;
}

interface InviteClassmatesModalProps {
  memberId: string;
  cohortYear: number;
  hasSeenInviteModal: boolean;
}

export default function InviteClassmatesModal({
  memberId,
  cohortYear,
  hasSeenInviteModal,
}: InviteClassmatesModalProps) {
  const [open, setOpen] = useState(false);
  const [classmates, setClassmates] = useState<UnclaimedMember[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hasSeenInviteModal) return;

    // Fetch up to 6 unclaimed members from the same cohort
    async function fetchClassmates() {
      setLoading(true);
      try {
        const supabase = createClient();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data } = await (supabase as any)
          .from("members")
          .select("id, full_name, display_name, cohort_year")
          .is("auth_user_id", null)
          .eq("cohort_year", cohortYear)
          .neq("id", memberId)
          .limit(6);

        if (data && data.length > 0) {
          setClassmates(data);
          setOpen(true);
        }
      } catch (err) {
        console.error("[InviteClassmatesModal] error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchClassmates();
  }, [hasSeenInviteModal, cohortYear, memberId]);

  async function handleDismiss() {
    setOpen(false);
    // Mark as seen in the database
    try {
      const supabase = createClient();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any)
        .from("members")
        .update({ has_seen_invite_modal: true })
        .eq("id", memberId);
    } catch (err) {
      console.error("[InviteClassmatesModal] failed to update:", err);
    }
  }

  function handleSkip() {
    setOpen(false);
    // Mark as seen in the database
    try {
      const supabase = createClient();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (supabase as any)
        .from("members")
        .update({ has_seen_invite_modal: true })
        .eq("id", memberId);
    } catch (err) {
      console.error("[InviteClassmatesModal] failed to update:", err);
    }
  }

  function handleInvite(member: UnclaimedMember) {
    const name = member.display_name ?? member.full_name;
    const whatsappUrl = `whatsapp://send?text=Oi, ${name}! A rede de ex-alunos da Midialogia tá no ar. Seu perfil já tá lá, só falta ativar: https://midialogia.social/register?ref=${member.id}`;
    window.open(whatsappUrl, "_blank");
    setDismissed((prev) => new Set([...prev, member.id]));
  }

  function handleNotKnow(member: UnclaimedMember) {
    setDismissed((prev) => new Set([...prev, member.id]));
  }

  const visibleClassmates = classmates.filter((c) => !dismissed.has(c.id));

  if (!open || loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
        onClick={handleSkip}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: "var(--nokia-surface)",
          border: "4px solid var(--nokia-border)",
        }}
      >
        {/* Header */}
        <div
          className="p-6"
          style={{ borderBottom: "4px solid var(--nokia-border)" }}
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-nokia-text">
                Bem-vindo à Mídia Social! 🎉
              </h2>
              <p className="text-nokia-text-secondary mt-2">
                Você conhece essas pessoas da turma de {cohortYear}?
              </p>
            </div>
            <button
              onClick={handleSkip}
              className="text-nokia-text-muted hover:text-nokia-text text-2xl leading-none ml-4"
              aria-label="Fechar"
            >
              ×
            </button>
          </div>
        </div>

        {/* Classmate list */}
        <div className="p-6 space-y-3">
          {visibleClassmates.length === 0 ? (
            <p className="text-nokia-text-muted text-center py-4">
              Nenhum colega encontrado para esta turma.
            </p>
          ) : (
            visibleClassmates.map((member) => {
              const name = member.display_name ?? member.full_name;
              return (
                <div
                  key={member.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center gap-3"
                  style={{
                    backgroundColor: "var(--nokia-bg)",
                    border: "4px solid var(--nokia-border)",
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-nokia-text font-medium truncate">{name}</p>
                    <p className="text-nokia-text-muted text-xs mt-0.5">
                      Turma {member.cohort_year}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleInvite(member)}
                      className="px-3 py-1.5 text-xs"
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
                      Convidar pelo WhatsApp
                    </button>
                    <button
                      onClick={() => handleNotKnow(member)}
                      className="px-3 py-1.5 text-xs text-nokia-text-muted"
                      style={{
                        backgroundColor: "var(--nokia-surface)",
                        border: "4px solid var(--nokia-border)",
                        color: "var(--nokia-text-muted)",
                      }}
                    >
                      Não conheço
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div
          className="p-6 flex justify-end"
          style={{ borderTop: "4px solid var(--nokia-border)" }}
        >
          <button
            onClick={handleSkip}
            className="nokia-btn-ghost"
          >
            Pular
          </button>
        </div>
      </div>
    </div>
  );
}
