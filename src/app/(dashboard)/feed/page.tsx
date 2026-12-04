import { createClient } from "@/lib/supabase-server";
import { getInitials } from "@/lib/utils";
import type { FeedEventType } from "@/lib/types";
import FeedRemoveButton from "@/components/feed/FeedRemoveButton";

type FeedEventRow = {
  id: string;
  event_type: string;
  created_at: string;
  members: {
    id: string;
    full_name: string;
    display_name: string | null;
    avatar_url: string | null;
    cohort_year: number;
  } | null;
  content: {
    id: string;
    title: string;
    content_type: string;
  } | null;
};

function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `há ${days} dia${days > 1 ? "s" : ""}`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `há ${weeks} semana${weeks > 1 ? "s" : ""}`;
  const months = Math.floor(days / 30);
  return `há ${months} ${months > 1 ? "meses" : "mês"}`;
}

const contentTypeLabel: Record<string, string> = {
  film: "filme",
  photo: "fotografia",
  audio: "áudio",
  publication: "publicação",
  new_media: "novas mídias",
  performance: "performance",
};

function eventText(
  eventType: FeedEventType,
  memberName: string,
  cohortYear: number | null,
  contentTitle: string | null,
  contentType: string | null
): string {
  switch (eventType) {
    case "new_member":
      return `${memberName} entrou para a rede · Turma ${cohortYear ?? "?"}`;
    case "new_content":
      return `${memberName} adicionou "${contentTitle ?? "conteúdo"}" à biblioteca · ${
        contentTypeLabel[contentType ?? ""] ?? contentType ?? ""
      }`;
    case "profile_update":
      return `${memberName} atualizou seu perfil`;
    default:
      return memberName;
  }
}

export default async function FeedPage() {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  let isAdmin = false;
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: memberRow } = await db
      .from("members")
      .select("is_admin")
      .eq("auth_user_id", user.id)
      .single();
    isAdmin = memberRow?.is_admin === true;
  }

  const { data: rawEvents } = await supabase
    .from("feed_events")
    .select(
      `
      id,
      event_type,
      created_at,
      members (
        id,
        full_name,
        display_name,
        avatar_url,
        cohort_year
      ),
      content (
        id,
        title,
        content_type
      )
    `
    )
    .order("created_at", { ascending: false })
    .limit(50);

  const events = rawEvents as FeedEventRow[] | null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold text-nokia-text mb-6">Início</h1>

      {!events || events.length === 0 ? (
        <p className="text-nokia-text-muted text-center py-16">
          Nenhuma atividade ainda.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {events.map((event) => {
            const member = event.members;
            const content = event.content;
            const name = member?.display_name ?? member?.full_name ?? "Alguém";
            const initials = getInitials(name);

            return (
              <div
                key={event.id}
                className="bg-nokia-surface border-4 border-nokia-border p-4 flex items-start gap-4"
              >
                {/* Avatar */}
                <div className="shrink-0">
                  {member?.avatar_url ? (
                    <img
                      src={member.avatar_url}
                      alt={name}
                      className="w-10 h-10 object-cover"
                      style={{ borderRadius: "50%" }}
                    />
                  ) : (
                    <div
                      className="w-10 h-10 flex items-center justify-center text-sm font-semibold text-white"
                      style={{ backgroundColor: "var(--nokia-primary)" }}
                    >
                      {initials}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-nokia-text text-sm leading-snug">
                    {eventText(
                      event.event_type as FeedEventType,
                      name,
                      member?.cohort_year ?? null,
                      content?.title ?? null,
                      content?.content_type ?? null
                    )}
                  </p>
                  <p className="text-nokia-text-muted text-xs mt-1">
                    {relativeTime(event.created_at)}
                  </p>
                </div>

                {/* Admin remove */}
                {isAdmin && (
                  <div className="shrink-0">
                    <FeedRemoveButton eventId={event.id} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
