import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import { CheckCircle } from "lucide-react";
import PublishProjetoButtons from "@/components/admin/PublishProjetoButtons";

type UnpublishedProjeto = {
  id: string;
  title: string;
  media_type: string | null;
  year: number | null;
  created_at: string;
  needs_review: boolean;
  members: {
    full_name: string;
    display_name: string | null;
  } | null;
};

export default async function AdminProjetosPage() {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  const { data: rawProjetos } = await db
    .from("trabalhos")
    .select(
      `id, title, media_type, year, created_at, needs_review,
       members!trabalhos_created_by_fkey ( full_name, display_name )`
    )
    .or("published.eq.false,needs_review.eq.true")
    .order("created_at", { ascending: true });

  const projetos = (rawProjetos as UnpublishedProjeto[]) ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link
        href="/admin"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: "18px",
          color: "var(--nokia-text-muted)",
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          marginBottom: "16px",
        }}
      >
        ← Voltar ao painel
      </Link>
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-xl font-semibold text-nokia-text">
          Moderação de projetos
        </h1>
        {projetos.length > 0 && (
          <span
            className="text-xs font-semibold px-2.5 py-0.5"
            style={{
              backgroundColor: "rgba(255, 204, 0, 0.15)",
              border: "2px solid var(--nokia-warning)",
              color: "var(--nokia-warning)",
            }}
          >
            {projetos.length} pendente{projetos.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {projetos.length === 0 ? (
        <div
          className="bg-nokia-surface border-4 border-nokia-border p-12 text-center"
        >
          <CheckCircle
            className="mx-auto mb-4"
            size={36}
            style={{ color: "var(--nokia-success)" }}
          />
          <p className="text-nokia-text font-medium">
            Nenhum projeto aguardando moderação.
          </p>
          <p className="text-nokia-text-muted text-sm mt-1">
            Tudo em dia!
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {projetos.map((projeto) => {
            const creator = projeto.members;
            const displayName = creator?.display_name ?? creator?.full_name ?? "—";

            return (
              <div
                key={projeto.id}
                className="bg-nokia-surface border-4 border-nokia-border p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h2 className="text-base font-semibold text-nokia-text">
                        {projeto.title}
                      </h2>
                      {projeto.year && (
                        <span
                          className="text-xs px-2 py-0.5"
                          style={{
                            backgroundColor: "var(--nokia-raised)",
                            border: "2px solid var(--nokia-border)",
                            color: "var(--nokia-text-muted)",
                          }}
                        >
                          {projeto.year}
                        </span>
                      )}
                      {projeto.needs_review && (
                        <span
                          className="text-xs px-2 py-0.5"
                          style={{
                            backgroundColor: "rgba(255, 204, 0, 0.15)",
                            border: "2px solid var(--nokia-warning)",
                            color: "var(--nokia-warning)",
                          }}
                        >
                          EDITADO — AGUARDA REVISÃO
                        </span>
                      )}
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                      <div className="flex gap-2">
                        <dt className="text-nokia-text-muted shrink-0">Criador:</dt>
                        <dd className="text-nokia-text-secondary truncate">
                          {displayName}
                        </dd>
                      </div>
                      {projeto.media_type && (
                        <div className="flex gap-2">
                          <dt className="text-nokia-text-muted shrink-0">Tipo de mídia:</dt>
                          <dd className="text-nokia-text-secondary">{projeto.media_type}</dd>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <dt className="text-nokia-text-muted shrink-0">Cadastro:</dt>
                        <dd className="text-nokia-text-muted text-xs self-center">
                          {new Date(projeto.created_at).toLocaleDateString(
                            "pt-BR",
                            { day: "2-digit", month: "short", year: "numeric" }
                          )}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Actions */}
                  <PublishProjetoButtons projetoId={projeto.id} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
