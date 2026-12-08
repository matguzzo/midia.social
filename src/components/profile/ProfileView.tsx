import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { getInitials } from "@/lib/utils";
import SignOutButton from "@/components/auth/SignOutButton";
import type { Member, Content } from "@/lib/types";
import type { ProfileProject } from "@/lib/profile-projects";

const contentTypeLabel: Record<string, string> = {
  film: "Filme",
  photo: "Fotografia",
  audio: "Áudio",
  publication: "Publicação",
  new_media: "Novas Mídias",
  performance: "Performance",
};

const pixel = { fontFamily: "'Press Start 2P', monospace" } as const;

type CreditRow = { id: string; role: string; content: Content | null };

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-nokia-text-secondary mb-4"
      style={{ ...pixel, fontSize: "11px", letterSpacing: "0.06em" }}
    >
      {children}
    </h2>
  );
}

export default function ProfileView({
  member: m,
  projects,
  credits,
  isOwn,
}: {
  member: Member;
  projects: ProfileProject[];
  credits: CreditRow[];
  isOwn: boolean;
}) {
  const name = m.display_name ?? m.full_name;

  const props = [
    { k: "Turma", v: m.cohort_year ? String(m.cohort_year) : null },
    { k: "Função", v: m.current_role },
    { k: "Afiliação", v: m.current_organization },
    { k: "Cidade", v: m.current_location },
  ].filter((p): p is { k: string; v: string } => !!p.v);

  const links = [
    m.portfolio_url && { href: m.portfolio_url, label: "Portfólio", icon: "ext" },
    m.linkedin_url && { href: m.linkedin_url, label: "LinkedIn", icon: "ext" },
    m.contact_email && { href: `mailto:${m.contact_email}`, label: m.contact_email, icon: "mail" },
  ].filter(Boolean) as { href: string; label: string; icon: "ext" | "mail" }[];

  return (
    <div className="max-w-3xl mx-auto sm:px-4 sm:py-6">
      {/* Cover: the photo is shown whole; a blurred copy fills the background */}
      <div className="relative overflow-hidden bg-nokia-surface sm:border-4 sm:border-b-0 sm:border-nokia-border">
        {m.avatar_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={m.avatar_url}
            alt=""
            aria-hidden
            className="absolute w-full h-full object-cover"
            style={{ inset: 0, transform: "scale(1.3)", filter: "blur(28px) saturate(1.2)", opacity: 0.55 }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 80%, var(--nokia-surface) 100%)",
          }}
        />

        {isOwn && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex items-stretch gap-2">
            <Link href="/profile?edit=1" className="nokia-btn-primary">
              Editar perfil
            </Link>
            <SignOutButton className="nokia-btn-ghost" style={{ backgroundColor: "rgba(0,0,0,0.6)" }} />
          </div>
        )}

        <div className="relative flex flex-col items-center text-center gap-5 px-5 pt-16 pb-6 sm:flex-row sm:items-end sm:text-left sm:gap-7 sm:p-7">
          {m.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={m.avatar_url}
              alt={name}
              className="w-56 h-56 sm:w-48 sm:h-48 object-cover border-4 border-nokia-border-strong shrink-0"
            />
          ) : (
            <div
              className="w-56 h-56 sm:w-48 sm:h-48 flex items-center justify-center text-nokia-text border-4 border-nokia-border-strong shrink-0"
              style={{ ...pixel, backgroundColor: "var(--nokia-primary)", fontSize: "44px" }}
            >
              {getInitials(name)}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-nokia-text leading-none" style={{ fontSize: "clamp(36px, 7vw, 48px)" }}>
              {name}
            </h1>
            {m.pronouns && <p className="text-nokia-text-secondary mt-1">{m.pronouns}</p>}
          </div>
        </div>
      </div>

      {/* Properties */}
      {props.length > 0 && (
        <div
          className="grid grid-cols-2 sm:grid-cols-none sm:grid-flow-col sm:auto-cols-fr border-y-4 sm:border-4 border-nokia-border"
          style={{ gap: "4px", backgroundColor: "var(--nokia-border)" }}
        >
          {props.map((p) => (
            <div key={p.k} className="bg-nokia-surface px-4 py-3 min-w-0">
              <p className="text-nokia-text-muted mb-1.5" style={{ ...pixel, fontSize: "8px", letterSpacing: "0.08em" }}>
                {p.k.toUpperCase()}
              </p>
              <p className="text-nokia-text leading-tight break-words">{p.v}</p>
            </div>
          ))}
        </div>
      )}

      {/* About + links */}
      {(m.bio || links.length > 0) && (
        <section className="bg-nokia-surface border-y-4 sm:border-4 border-nokia-border p-5 sm:p-6 mt-3 sm:mt-4">
          {m.bio && (
            <>
              <SectionTitle>SOBRE</SectionTitle>
              <p className="text-nokia-text-secondary leading-relaxed whitespace-pre-wrap">{m.bio}</p>
            </>
          )}
          {links.length > 0 && (
            <div className={`flex flex-wrap gap-2 ${m.bio ? "mt-5" : ""}`}>
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.icon === "ext" ? "_blank" : undefined}
                  rel={l.icon === "ext" ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 px-3 py-1.5 border-4 border-nokia-border hover:border-nokia-border-strong text-nokia-accent"
                >
                  {l.icon === "mail" ? <Mail size={14} /> : <ExternalLink size={14} />}
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Projects */}
      {(projects.length > 0 || isOwn) && (
        <section className="bg-nokia-surface border-y-4 sm:border-4 border-nokia-border p-5 sm:p-6 mt-3 sm:mt-4">
          <SectionTitle>PROJETOS</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((p) => (
              <Link
                key={p.id}
                href={`/projetos/${p.id}`}
                className="border-4 border-nokia-border hover:border-nokia-border-strong overflow-hidden flex flex-col"
              >
                <div className="aspect-video border-b-4 border-nokia-border bg-nokia-raised">
                  {p.thumbnail_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.thumbnail_url} alt={p.title} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="px-3 py-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-nokia-text truncate">{p.title}</p>
                    {p.year && <span className="text-nokia-text-muted text-xs shrink-0">{p.year}</span>}
                  </div>
                  <p className="text-nokia-text-muted text-xs truncate">
                    {[p.media_type, p.role, isOwn && !p.published ? "pendente" : null]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </Link>
            ))}
            {isOwn && (
              <Link
                href="/projetos/novo"
                className="border-4 border-dashed border-nokia-border hover:border-nokia-border-strong text-nokia-text-muted hover:text-nokia-text flex items-center justify-center min-h-40"
              >
                + adicionar projeto
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Library credits */}
      {credits.length > 0 && (
        <section className="bg-nokia-surface border-y-4 sm:border-4 border-nokia-border p-5 sm:p-6 mt-3 sm:mt-4">
          <SectionTitle>BIBLIOTECA</SectionTitle>
          <div className="flex flex-col gap-2">
            {credits.map((credit) => {
              const c = credit.content;
              if (!c) return null;
              return (
                <div key={credit.id} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-nokia-text text-sm">{c.title}</p>
                    <p className="text-nokia-text-muted text-xs">
                      {contentTypeLabel[c.content_type] ?? c.content_type}
                      {c.year ? ` · ${c.year}` : ""}
                    </p>
                  </div>
                  {credit.role && <span className="text-nokia-text-muted text-xs shrink-0">{credit.role}</span>}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
