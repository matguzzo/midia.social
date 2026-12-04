import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase-server";

const AREA_LABELS: Record<string, string> = {
  semiotica: "Semiótica",
  cinema: "Cinema",
  estudos_culturais: "Estudos Culturais",
  filosofia_tecnica: "Filosofia da Técnica",
  cultura_visual: "Cultura Visual",
  cinema_latino: "Cinema Latino-Am.",
  genero_raca: "Gênero e Raça",
  midias_digitais: "Mídias Digitais",
};

interface CreditMember {
  id: string;
  full_name: string;
  display_name: string | null;
}

interface Credit {
  role: string | null;
  members: CreditMember | null;
}

interface DisciplineJunction {
  discipline_id: string;
  disciplines: { id: string; title: string } | null;
}

interface ContentDetail {
  id: string;
  title: string;
  description: string | null;
  year: number | null;
  content_type: string | null;
  source_url: string | null;
  area: string | null;
  autor: string | null;
  fichamento: string | null;
  content_disciplines: DisciplineJunction[];
  member_content_credits: Credit[];
}

export default async function ContentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  const { data: raw } = await db
    .from("content")
    .select(
      `id, title, description, year, content_type, source_url, area, autor, fichamento,
       content_disciplines ( discipline_id, disciplines ( id, title ) ),
       member_content_credits ( role, members ( id, full_name, display_name ) )`
    )
    .eq("id", id)
    .single();

  if (!raw) notFound();
  const item = raw as ContentDetail;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Back link */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/library"
          className="p-2 text-nokia-text-muted hover:text-nokia-text"
          style={{ border: "4px solid var(--nokia-border)" }}
          aria-label="Voltar"
        >
          <ArrowLeft size={18} />
        </Link>
        <span
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "14px",
            color: "var(--nokia-text-muted)",
          }}
        >
          Biblioteca
        </span>
      </div>

      {/* Main card */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-6 mb-4">
        <h1 className="text-xl text-nokia-text mb-1">{item.title}</h1>

        {/* Autor */}
        {item.autor && (
          <p className="text-sm text-nokia-text-secondary mb-3">{item.autor}</p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {item.content_type && (
            <span className="text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-text-secondary">
              {item.content_type}
            </span>
          )}
          {item.area && AREA_LABELS[item.area] && (
            <span className="text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-text-secondary">
              {AREA_LABELS[item.area]}
            </span>
          )}
          {item.content_disciplines.map((cd) =>
            cd.disciplines ? (
              <Link
                key={cd.discipline_id}
                href={`/disciplinas/${cd.disciplines.id}`}
                className="text-xs px-2 py-1 bg-nokia-surface-raised border-2 border-nokia-border text-nokia-text-secondary hover:border-nokia-accent hover:text-nokia-accent transition-colors"
              >
                {cd.disciplines.title}
              </Link>
            ) : null
          )}
          {item.year && (
            <span className="text-xs text-nokia-text-muted self-center">
              {item.year}
            </span>
          )}
        </div>

        {/* Description / Resumo */}
        {item.description && (
          <p className="text-sm text-nokia-text-secondary leading-relaxed whitespace-pre-wrap mb-4">
            {item.description}
          </p>
        )}

        {/* Fichamento */}
        {item.fichamento && (
          <div className="mb-4">
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--nokia-text-muted)" }}
            >
              Fichamento
            </p>
            <p className="text-sm text-nokia-text-secondary leading-relaxed whitespace-pre-wrap">
              {item.fichamento}
            </p>
          </div>
        )}

        {/* Source link */}
        {item.source_url && (
          <a
            href={item.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="nokia-btn-ghost inline-flex items-center gap-1.5 text-sm"
          >
            Ver fonte →
          </a>
        )}
      </div>

      {/* Credits */}
      {item.member_content_credits.length > 0 && (
        <div className="bg-nokia-surface border-4 border-nokia-border p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-nokia-text-muted mb-3">
            Créditos
          </h2>
          <div className="flex flex-col gap-2">
            {item.member_content_credits.map((credit, i) => {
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
