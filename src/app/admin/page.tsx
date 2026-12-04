import { createClient } from "@/lib/supabase-server";
import Link from "next/link";
import { Users, ShieldCheck, Film, AlertCircle, Clapperboard } from "lucide-react";

type FeedEventRow = {
  id: string;
  event_type: string;
  created_at: string;
  members: {
    full_name: string;
    display_name: string | null;
  } | null;
  content: {
    title: string;
  } | null;
};

const eventTypeLabel: Record<string, string> = {
  new_member: "Novo membro",
  new_content: "Nova obra",
  profile_update: "Perfil atualizado",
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

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  // Run counts in parallel
  const [
    { count: totalVerified },
    { count: totalPending },
    { count: totalRejected },
    { count: totalContent },
    { data: rawEvents },
  ] = await Promise.all([
    db.from("members").select("*", { count: "exact", head: true }).eq("status", "verified"),
    db.from("members").select("*", { count: "exact", head: true }).eq("status", "pending"),
    db.from("members").select("*", { count: "exact", head: true }).eq("status", "rejected"),
    db.from("content").select("*", { count: "exact", head: true }),
    db
      .from("feed_events")
      .select(
        `id, event_type, created_at,
         members ( full_name, display_name ),
         content ( title )`
      )
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const events = (rawEvents as FeedEventRow[]) ?? [];

  const navCards = [
    {
      href: "/admin/verification",
      label: "Verificações",
      description: "Aprovar ou rejeitar cadastros pendentes",
      icon: ShieldCheck,
      badge: (totalPending ?? 0) > 0 ? totalPending : null,
    },
    {
      href: "/admin/content",
      label: "Conteúdo",
      description: "Moderar obras da biblioteca",
      icon: Film,
      badge: null,
    },
    {
      href: "/admin/projetos",
      label: "Projetos",
      description: "Publicar ou ocultar projetos pendentes",
      icon: Clapperboard,
      badge: null,
    },
    {
      href: "/roster",
      label: "Membros",
      description: "Ver rede completa no app",
      icon: Users,
      badge: null,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold text-nokia-text mb-8">
        Painel administrativo
      </h1>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard label="Membros verificados" value={totalVerified ?? 0} />
        <StatCard
          label="Aguardando verificação"
          value={totalPending ?? 0}
          highlight={(totalPending ?? 0) > 0}
        />
        <StatCard label="Rejeitados" value={totalRejected ?? 0} />
        <StatCard label="Obras na biblioteca" value={totalContent ?? 0} />
      </div>

      {/* Nav cards */}
      <h2 className="text-sm font-semibold uppercase tracking-wider text-nokia-text-muted mb-4">
        Seções
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {navCards.map(({ href, label, description, icon: Icon, badge }) => (
          <Link
            key={href}
            href={href}
            className="bg-nokia-surface border-4 border-nokia-border p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <div
                className="w-9 h-9 flex items-center justify-center"
                style={{ backgroundColor: "var(--nokia-raised)", border: "4px solid var(--nokia-border)" }}
              >
                <Icon size={18} style={{ color: "var(--nokia-accent)" }} />
              </div>
              {badge !== null && badge !== undefined && (
                <span
                  className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5"
                  style={{
                    backgroundColor: "rgba(255, 204, 0, 0.15)",
                    border: "2px solid var(--nokia-warning)",
                    color: "var(--nokia-warning)",
                  }}
                >
                  <AlertCircle size={11} />
                  {badge}
                </span>
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-nokia-text">{label}</p>
              <p className="text-xs text-nokia-text-muted mt-0.5">{description}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent activity */}
      <h2 className="text-sm font-semibold uppercase tracking-wider text-nokia-text-muted mb-4">
        Atividade recente
      </h2>
      {events.length === 0 ? (
        <p className="text-nokia-text-muted text-sm opacity-60">Nenhuma atividade.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {events.map((event) => {
            const member = event.members;
            const name =
              member?.display_name ?? member?.full_name ?? "Desconhecido";
            const typeLabel = eventTypeLabel[event.event_type] ?? event.event_type;
            return (
              <div
                key={event.id}
                className="bg-nokia-surface border-4 border-nokia-border px-4 py-3 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span
                    className="text-xs font-medium text-nokia-accent mr-2"
                  >
                    {typeLabel}
                  </span>
                  <span className="text-sm text-nokia-text-secondary truncate">
                    {name}
                    {event.content?.title
                      ? ` · "${event.content.title}"`
                      : ""}
                  </span>
                </div>
                <span className="text-xs text-nokia-text-muted shrink-0">
                  {relativeTime(event.created_at)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div
      className="bg-nokia-surface px-5 py-4 flex flex-col gap-1"
      style={{
        border: `4px solid ${highlight ? "var(--nokia-warning)" : "var(--nokia-border)"}`,
      }}
    >
      <span
        className="text-2xl font-bold tabular-nums"
        style={{
          color: highlight ? "var(--nokia-warning)" : "var(--nokia-text)",
        }}
      >
        {value}
      </span>
      <span className="text-xs text-nokia-text-muted">{label}</span>
    </div>
  );
}
