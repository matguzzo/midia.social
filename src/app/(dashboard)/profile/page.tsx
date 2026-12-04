import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import { getInitials } from "@/lib/utils";
import ProfileForm from "@/components/profile/ProfileForm";
import SignOutButton from "@/components/auth/SignOutButton";
import type { Member, Content } from "@/lib/types";
import { ExternalLink, Mail } from "lucide-react";

const contentTypeLabel: Record<string, string> = {
  film: "Filme",
  photo: "Fotografia",
  audio: "Áudio",
  publication: "Publicação",
  new_media: "Novas Mídias",
  performance: "Performance",
};

export default async function OwnProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: rawMember } = await supabase
    .from("members")
    .select("*")
    .eq("auth_user_id", user.id)
    .single();

  if (!rawMember) redirect("/login");

  const m = rawMember as unknown as Member;
  const name = m.display_name ?? m.full_name;
  const initials = getInitials(name);
  const isEditing = edit === "1";

  type CreditRow = { id: string; role: string; content: Content | null };
  const { data: rawCredits } = await supabase
    .from("member_content_credits")
    .select("*, content(*)")
    .eq("member_id", m.id);
  const credits = rawCredits as unknown as CreditRow[] | null;

  type TrabalhoCredit = {
    trabalho_id: string;
    role: string | null;
    trabalhos: { id: string; title: string; year: number | null; trabalho_types: { name: string } | null } | null;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawTrabalhos } = await (supabase as any)
    .from("trabalho_credits")
    .select("trabalho_id, role, trabalhos ( id, title, year, trabalho_types ( name ) )")
    .eq("member_id", m.id);
  const trabalhosCredits = rawTrabalhos as TrabalhoCredit[] | null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div
        className="bg-nokia-surface border-4 border-nokia-border p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5"
      >
        {m.avatar_url ? (
          <img
            src={m.avatar_url}
            alt={name}
            className="w-24 h-24 object-cover shrink-0"
            style={{ borderRadius: "50%" }}
          />
        ) : (
          <div
            className="w-24 h-24 flex items-center justify-center text-2xl font-bold text-white shrink-0"
            style={{ backgroundColor: "var(--nokia-primary)" }}
          >
            {initials}
          </div>
        )}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <h1 className="text-2xl font-semibold text-nokia-text">{name}</h1>
          {m.pronouns && (
            <p className="text-nokia-text-muted text-sm">{m.pronouns}</p>
          )}
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-3 gap-y-1 mt-2">
            <span className="text-nokia-text-muted text-sm">Turma {m.cohort_year}</span>
            {m.current_role && (
              <span className="text-nokia-text-muted text-sm">· {m.current_role}</span>
            )}
            {m.current_organization && (
              <span className="text-nokia-text-muted text-sm">
                · {m.current_organization}
              </span>
            )}
            {m.current_location && (
              <span className="text-nokia-text-muted text-sm">
                · {m.current_location}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <a
              href={isEditing ? "/profile" : "/profile?edit=1"}
              className="nokia-btn-primary"
            >
              {isEditing ? "Cancelar edição" : "Editar perfil"}
            </a>
            <SignOutButton />
          </div>
        </div>
      </div>

      {/* Edit form */}
      {isEditing && (
        <div
          className="bg-nokia-surface border-4 border-nokia-border p-6 mt-4"
        >
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-4">
            Editar perfil
          </h2>
          <ProfileForm member={m} />
        </div>
      )}

      {/* Bio */}
      {!isEditing && m.bio && (
        <div
          className="bg-nokia-surface border-4 border-nokia-border p-5 mt-4"
        >
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-2">
            Sobre
          </h2>
          <p className="text-nokia-text-secondary text-sm leading-relaxed whitespace-pre-wrap">
            {m.bio}
          </p>
        </div>
      )}

      {/* Links */}
      {!isEditing &&
        (m.portfolio_url || m.linkedin_url || m.contact_email) && (
          <div
            className="bg-nokia-surface border-4 border-nokia-border p-5 mt-4 flex flex-col gap-2"
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-1">
              Contato &amp; Links
            </h2>
            {m.portfolio_url && (
              <a
                href={m.portfolio_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-nokia-accent text-sm"
              >
                <ExternalLink size={14} />
                Portfólio
              </a>
            )}
            {m.linkedin_url && (
              <a
                href={m.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-nokia-accent text-sm"
              >
                <ExternalLink size={14} />
                LinkedIn
              </a>
            )}
            {m.contact_email && (
              <a
                href={`mailto:${m.contact_email}`}
                className="flex items-center gap-2 text-nokia-accent text-sm"
              >
                <Mail size={14} />
                {m.contact_email}
              </a>
            )}
          </div>
        )}

      {/* Meus Trabalhos */}
      {!isEditing && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted">
              Projetos
            </h2>
            <Link href="/projetos/novo" className="nokia-btn-primary text-xs">
              Adicionar trabalho
            </Link>
          </div>
          {trabalhosCredits && trabalhosCredits.length > 0 ? (
            <div className="flex flex-col gap-2">
              {trabalhosCredits.map((tc) => {
                const t = tc.trabalhos;
                if (!t) return null;
                return (
                  <Link
                    key={tc.trabalho_id}
                    href={`/projetos/${tc.trabalho_id}`}
                    className="flex items-start justify-between gap-3 hover:text-nokia-accent"
                  >
                    <div>
                      <p className="text-nokia-text text-sm">{t.title}</p>
                      <p className="text-nokia-text-muted text-xs">
                        {t.trabalho_types?.name ?? "Trabalho"}
                        {t.year ? ` · ${t.year}` : ""}
                      </p>
                    </div>
                    {tc.role && (
                      <span className="text-nokia-text-muted text-xs shrink-0">{tc.role}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-nokia-text-muted text-sm">Nenhum trabalho cadastrado ainda.</p>
          )}
        </div>
      )}

      {/* Credits */}
      {!isEditing && credits && credits.length > 0 && (
        <div
          className="bg-nokia-surface border-4 border-nokia-border p-5 mt-4"
        >
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Biblioteca
          </h2>
          <div className="flex flex-col gap-2">
            {credits.map((credit) => {
              const c = credit.content;
              if (!c) return null;
              return (
                <div
                  key={credit.id}
                  className="flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-nokia-text text-sm">{c.title}</p>
                    <p className="text-nokia-text-muted text-xs">
                      {contentTypeLabel[c.content_type] ?? c.content_type}
                      {c.year ? ` · ${c.year}` : ""}
                    </p>
                  </div>
                  {credit.role && (
                    <span className="text-nokia-text-muted text-xs shrink-0">
                      {credit.role}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
