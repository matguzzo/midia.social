import { createClient } from "@/lib/supabase-server";
import { deleteContent } from "../actions";
import {
  Film,
  Camera,
  Music,
  BookOpen,
  Monitor,
  Mic,
  Trash2,
} from "lucide-react";
import type { ContentType, ContentStatus } from "@/lib/types";

const contentTypeLabel: Record<ContentType, string> = {
  film: "filme",
  photo: "foto",
  audio: "áudio",
  publication: "publicação",
  new_media: "nova mídia",
  performance: "performance",
};

const contentTypeIcon: Record<ContentType, React.ElementType> = {
  film: Film,
  photo: Camera,
  audio: Music,
  publication: BookOpen,
  new_media: Monitor,
  performance: Mic,
};

const statusLabel: Record<ContentStatus, string> = {
  completed: "concluído",
  in_progress: "em andamento",
  idea: "ideia",
  dormant: "dormente",
};

const statusStyle: Record<ContentStatus, React.CSSProperties> = {
  completed: {
    backgroundColor: "rgba(0, 204, 68, 0.15)",
    border: "2px solid var(--nokia-success)",
    color: "var(--nokia-success)",
  },
  in_progress: {
    backgroundColor: "rgba(0, 119, 200, 0.15)",
    border: "2px solid var(--nokia-primary)",
    color: "var(--nokia-primary)",
  },
  idea: {
    backgroundColor: "rgba(255, 204, 0, 0.15)",
    border: "2px solid var(--nokia-warning)",
    color: "var(--nokia-warning)",
  },
  dormant: {
    backgroundColor: "rgba(80, 80, 80, 0.2)",
    border: "2px solid var(--nokia-border-strong)",
    color: "var(--nokia-text-muted)",
  },
};

type CreditRow = {
  id: string;
  role: string;
  members: {
    full_name: string;
    display_name: string | null;
  } | null;
};

type ContentRow = {
  id: string;
  title: string;
  year: number | null;
  content_type: ContentType;
  status: ContentStatus;
  created_at: string;
  member_content_credits: CreditRow[];
};

export default async function AdminContentPage() {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawContent } = await (supabase as any)
    .from("content")
    .select(
      `
      id,
      title,
      year,
      content_type,
      status,
      created_at,
      member_content_credits (
        id,
        role,
        members (
          full_name,
          display_name
        )
      )
    `
    )
    .order("created_at", { ascending: false });

  const items = (rawContent as ContentRow[]) ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-xl font-semibold text-nokia-text">
          Moderação de conteúdo
        </h1>
        <span
          className="text-xs px-2.5 py-0.5"
          style={{
            backgroundColor: "var(--nokia-raised)",
            border: "2px solid var(--nokia-border)",
            color: "var(--nokia-text-muted)",
          }}
        >
          {items.length} obra{items.length !== 1 ? "s" : ""}
        </span>
      </div>

      {items.length === 0 ? (
        <div
          className="bg-nokia-surface border-4 border-nokia-border p-12 text-center"
        >
          <Film
            className="mx-auto mb-4"
            size={36}
            style={{ color: "var(--nokia-text-muted)" }}
          />
          <p className="text-nokia-text-muted">Nenhuma obra na biblioteca.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const TypeIcon = contentTypeIcon[item.content_type] ?? Film;
            const sStyle = statusStyle[item.status];
            const sLabel = statusLabel[item.status];
            const typeLabel = contentTypeLabel[item.content_type];

            return (
              <div
                key={item.id}
                className="bg-nokia-surface border-4 border-nokia-border px-5 py-4 flex items-start gap-4"
              >
                {/* Type icon */}
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: "var(--nokia-raised)", border: "4px solid var(--nokia-border)" }}
                >
                  <TypeIcon
                    size={18}
                    style={{ color: "var(--nokia-text-muted)" }}
                    strokeWidth={1.5}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h2 className="text-sm font-semibold text-nokia-text">
                      {item.title}
                    </h2>
                    <span
                      className="text-xs font-medium px-2 py-0.5"
                      style={sStyle}
                    >
                      {sLabel}
                    </span>
                  </div>

                  <p className="text-xs text-nokia-text-muted mb-2">
                    {item.year ? `${item.year} · ` : ""}
                    {typeLabel}
                    {" · "}
                    {new Date(item.created_at).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  {/* Credits */}
                  {item.member_content_credits.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.member_content_credits.map((credit) => {
                        const name =
                          credit.members?.display_name ??
                          credit.members?.full_name ??
                          "—";
                        return (
                          <span
                            key={credit.id}
                            className="text-xs px-2 py-0.5"
                            style={{
                              backgroundColor: "var(--nokia-raised)",
                              border: "2px solid var(--nokia-border)",
                              color: "var(--nokia-text-muted)",
                            }}
                          >
                            {name}
                            {credit.role ? ` · ${credit.role}` : ""}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Delete action */}
                <form action={deleteContent}>
                  <input type="hidden" name="contentId" value={item.id} />
                  <button
                    type="submit"
                    aria-label={`Excluir "${item.title}"`}
                    className="p-2"
                    style={{
                      color: "var(--nokia-text-muted)",
                      backgroundColor: "var(--nokia-raised)",
                      border: "4px solid var(--nokia-border)",
                    }}
                    onClick={(e) => {
                      if (
                        !confirm(`Excluir "${item.title}"? Esta ação não pode ser desfeita.`)
                      ) {
                        e.preventDefault();
                      }
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
