import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

interface MemberRef {
  id: string;
  full_name: string;
  display_name: string | null;
}

interface TrabalhoCredit {
  role: string | null;
  members: MemberRef | null;
}

interface TrabalhoDisc {
  discipline_id: string;
  disciplines: { id: string; title: string } | null;
}

interface Trabalho {
  id: string;
  title: string;
  description: string | null;
  year: number | null;
  projeto_url: string | null;
  thumbnail_url: string | null;
  media_type: string | null;
  status: string | null;
  created_by: string | null;
  trabalho_disciplines: TrabalhoDisc[];
  trabalho_credits: TrabalhoCredit[];
}

export default async function TrabalhoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  const { data: raw } = await db
    .from("trabalhos")
    .select(
      `id, title, description, year, projeto_url, thumbnail_url, media_type, status, created_by,
       trabalho_disciplines ( discipline_id, disciplines ( id, title ) ),
       trabalho_credits ( role, members ( id, full_name, display_name ) )`
    )
    .eq("id", id)
    .single();

  if (!raw) notFound();
  const t = raw as Trabalho;

  // Fetch current user for edit permission check
  const { data: { user } } = await supabase.auth.getUser();
  let currentMemberId: string | null = null;
  let isAdmin = false;
  if (user) {
    const { data: memberRow } = await db
      .from("members")
      .select("id, is_admin")
      .eq("auth_user_id", user.id)
      .single();
    currentMemberId = memberRow?.id ?? null;
    isAdmin = memberRow?.is_admin === true;
  }

  const creditMemberIds = new Set(
    t.trabalho_credits.map((c) => c.members?.id).filter(Boolean)
  );
  const canEdit =
    isAdmin ||
    (currentMemberId !== null && currentMemberId === t.created_by) ||
    (currentMemberId !== null && creditMemberIds.has(currentMemberId));

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Hero */}
      <div className="bg-nokia-surface border-4 border-nokia-border mb-4 overflow-hidden">
        {t.thumbnail_url && (
          <img
            src={t.thumbnail_url}
            alt={t.title}
            className="w-full object-cover"
            style={{ maxHeight: "360px" }}
          />
        )}
        <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h1 className="text-xl text-nokia-text flex-1">{t.title}</h1>
          <div className="flex items-center gap-2 shrink-0">
            {t.year && (
              <span className="text-xs text-nokia-text-muted">{t.year}</span>
            )}
            {canEdit && (
              <Link href={`/projetos/${t.id}/editar`} className="nokia-btn-primary text-xs">
                Editar
              </Link>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {t.media_type && (
            <span className="text-xs px-2 py-1 bg-nokia-accent-dim/30 border-2 border-nokia-accent text-nokia-accent">
              {t.media_type}
            </span>
          )}
          {t.trabalho_disciplines?.map((td) =>
            td.disciplines ? (
              <Link
                key={td.discipline_id}
                href={`/disciplinas/${td.disciplines.id}`}
                className="text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-text-secondary hover:border-nokia-accent hover:text-nokia-accent transition-colors"
              >
                {td.disciplines.title}
              </Link>
            ) : null
          )}
        </div>
        {t.description && (
          <p className="text-sm text-nokia-text-secondary leading-relaxed whitespace-pre-wrap">
            {t.description}
          </p>
        )}
        {t.projeto_url && (
          <a
            href={t.projeto_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-3 text-sm text-nokia-accent hover:underline"
          >
            Ver projeto →
          </a>
        )}
        </div>
      </div>

      {/* Créditos */}
      {t.trabalho_credits.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Créditos
          </h2>
          <div className="flex flex-col gap-2">
            {t.trabalho_credits.map((credit, i) => {
              const member = credit.members;
              if (!member) return null;
              const name = member.display_name ?? member.full_name;
              return (
                <div key={i} className="flex items-center justify-between gap-3">
                  <Link
                    href={`/profile/${member.id}`}
                    className="text-sm text-nokia-accent hover:underline"
                  >
                    {name}
                  </Link>
                  {credit.role && (
                    <span className="text-xs text-nokia-text-muted shrink-0">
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
