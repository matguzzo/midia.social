import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import Nav from "@/components/shared/Nav";
import OnboardingModalWrapper from "@/components/onboarding/OnboardingModalWrapper";
import type { MemberStatus } from "@/lib/types";

type MemberRow = {
  status: MemberStatus;
  full_name: string;
  display_name: string | null;
  id: string;
  cohort_year: number;
  has_seen_invite_modal: boolean;
  is_admin: boolean;
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawMember } = await (supabase as any)
    .from("members")
    .select("id, status, full_name, display_name, cohort_year, has_seen_invite_modal, is_admin")
    .eq("auth_user_id", user.id)
    .single();

  const member = rawMember as MemberRow | null;

  if (!member) {
    redirect("/pending");
  }

  if (member.status === "rejected") {
    redirect("/rejected");
  }

  if (member.status === "pending") {
    return (
      <div className="min-h-screen bg-nokia-bg flex items-center justify-center p-6">
        <div
          className="max-w-md w-full p-8 text-center"
          style={{
            backgroundColor: "var(--nokia-surface)",
            border: "4px solid var(--nokia-border)",
          }}
        >
          <div
            className="w-16 h-16 flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "var(--nokia-primary)" }}
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-nokia-text mb-3">
            Cadastro em análise
          </h1>
          <p className="text-nokia-text-secondary leading-relaxed">
            Seu cadastro está em análise. Você será notificado quando aprovado.
          </p>
          <p className="text-nokia-text-muted text-sm mt-4">
            Olá,{" "}
            <span className="text-nokia-text-secondary">
              {member?.display_name ?? member?.full_name}
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-nokia-bg text-nokia-text">
      {/* Onboarding modal for newly verified members */}
      {member.status === "verified" && !member.has_seen_invite_modal && (
        <OnboardingModalWrapper
          memberId={member.id}
          cohortYear={member.cohort_year}
          hasSeenInviteModal={member.has_seen_invite_modal}
        />
      )}
      <Nav isAdmin={member.is_admin} />
      <main className="pb-[calc(5rem_+_env(safe-area-inset-bottom))] md:pb-0 md:pt-16">{children}</main>
    </div>
  );
}
