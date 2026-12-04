import {
  Film,
  Camera,
  Music,
  BookOpen,
  Monitor,
  Mic,
  ExternalLink,
  Pencil,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import type { ContentType } from "@/lib/types";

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


export type CreditRow = {
  id: string;
  role: string;
  members: {
    id: string;
    full_name: string;
    display_name: string | null;
  } | null;
};

export type DisciplineJunctionRow = {
  discipline_id: string;
  disciplines: { id: string; title: string } | null;
};

export type ContentWithCredits = {
  id: string;
  title: string;
  description: string | null;
  year: number | null;
  content_type: ContentType;
  thumbnail_url: string | null;
  source_url: string | null;
  created_at: string;
  updated_at: string;
  member_content_credits: CreditRow[];
  content_disciplines?: DisciplineJunctionRow[];
  area?: string | null;
  autor?: string | null;
  fichamento?: string | null;
};

interface Props {
  item: ContentWithCredits;
  currentMemberId?: string;
  isAdmin?: boolean;
  onDelete?: (id: string) => void;
  onEdit?: (item: ContentWithCredits) => void;
}

export default function ContentCard({
  item,
  currentMemberId,
  isAdmin,
  onDelete,
  onEdit,
}: Props) {
  const isOwner =
    !!currentMemberId &&
    item.member_content_credits.some((c) => c.members?.id === currentMemberId);
  const canEdit = isOwner || !!isAdmin;

  return (
    <div
      className="bg-nokia-surface border-4 border-nokia-border flex flex-col"
    >
      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Clickable area: title + meta */}
        <Link href={`/library/${item.id}`} className="flex flex-col gap-2 hover:opacity-80">
          <h3 className="text-sm font-semibold text-nokia-text leading-snug">
            {item.title}
          </h3>

          {/* Meta: year · author */}
          <p className="text-xs text-nokia-text-muted">
            {item.year ? `${item.year} · ` : ""}
            {item.autor ?? contentTypeLabel[item.content_type]}
          </p>

          {/* Authors (member credits) */}
          {item.member_content_credits.length > 0 && (
            <p className="text-xs text-nokia-text-secondary">
              {item.member_content_credits
                .map((c) => c.members?.display_name ?? c.members?.full_name)
                .filter(Boolean)
                .join(", ")}
            </p>
          )}
        </Link>

        {/* Spacer */}
        <div className="mt-auto pt-1 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            {/* Edit/delete — owner or admin only */}
            {canEdit && (
              <>
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="p-1 text-nokia-text-muted hover:text-nokia-text"
                    aria-label="Editar"
                  >
                    <Pencil size={13} strokeWidth={1.75} />
                  </button>
                )}
                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="p-1 text-nokia-text-muted hover:text-nokia-error"
                    aria-label="Remover"
                    style={{ color: "var(--nokia-text-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--nokia-error)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--nokia-text-muted)")
                    }
                  >
                    <Trash2 size={13} strokeWidth={1.75} />
                  </button>
                )}
              </>
            )}

            {/* Abrir link */}
            {item.source_url && (
              <a
                href={item.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs"
                style={{ color: "var(--nokia-accent)" }}
              >
                Abrir
                <ExternalLink size={11} strokeWidth={2} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
