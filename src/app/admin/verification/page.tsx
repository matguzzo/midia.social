import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import { createAdminClient } from "@/lib/supabase-admin";
import { CheckCircle, AlertCircle, FileText } from "lucide-react";
import ApproveRejectButtons from "@/components/admin/ApproveRejectButtons";

type PendingMember = {
  id: string;
  full_name: string;
  cohort_year: number;
  phone: string | null;
  contact_email: string | null;
  transcript_url: string | null;
  created_at: string;
  auth_user_id: string;
};

type MemberWithEmail = PendingMember & {
  email: string | null;
};

async function getSignedTranscriptUrl(
  path: string | null
): Promise<string | null> {
  if (!path) return null;
  // If already a full URL (http/https), return as-is
  if (path.startsWith("http")) return path;

  let admin: ReturnType<typeof createAdminClient> | null = null;
  try {
    admin = createAdminClient();
  } catch {
    return null;
  }
  if (!admin) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = await (admin as any).storage
    .from("transcripts")
    .createSignedUrl(path, 3600);
  return data?.signedUrl ?? null;
}

export default async function VerificationPage() {
  const supabase = await createClient();

  let adminDb: ReturnType<typeof createAdminClient> | null = null;
  let adminAvailable = false;
  try {
    const admin = createAdminClient();
    adminDb = admin as ReturnType<typeof createAdminClient>;
    adminAvailable = true;
  } catch {
    // Service role key not configured — show names only, skip emails
    console.warn("[verification] SUPABASE_SERVICE_ROLE_KEY not set, email lookup disabled");
  }

  // Fetch pending members — exclude stale duplicates:
  // 1. Skip any pending row whose auth_user_id already has a verified row
  // 2. When multiple pending rows share the same auth_user_id, keep only the latest
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawPending } = await (supabase as any)
    .from("members")
    .select(
      "id, full_name, cohort_year, phone, contact_email, transcript_url, created_at, auth_user_id"
    )
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  const allPending = (rawPending as PendingMember[]) ?? [];

  // Collect auth_user_ids that already have a verified row (to exclude them)
  const authIds = allPending.map((m) => m.auth_user_id).filter(Boolean);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: verifiedRows } = authIds.length > 0
    ? await (supabase as any)
        .from("members")
        .select("auth_user_id")
        .eq("status", "verified")
        .in("auth_user_id", authIds)
    : { data: [] as { auth_user_id: string }[] };

  const verifiedAuthIds = new Set(
    (verifiedRows ?? []).map((r: { auth_user_id: string }) => r.auth_user_id)
  );

  // Deduplicate: for each auth_user_id keep only the row with the latest created_at
  const latestByAuthId = new Map<string, PendingMember>();
  for (const m of allPending) {
    if (verifiedAuthIds.has(m.auth_user_id)) continue; // already verified — skip
    const existing = latestByAuthId.get(m.auth_user_id);
    if (!existing || m.created_at > existing.created_at) {
      latestByAuthId.set(m.auth_user_id, m);
    }
  }

  const pending = Array.from(latestByAuthId.values()).sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  // Fetch auth emails for each pending member via admin client (if available)
  const membersWithEmail: MemberWithEmail[] = await Promise.all(
    pending.map(async (m) => {
      if (!adminAvailable || !adminDb) {
        return { ...m, email: null };
      }
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { data: userData } = await (adminDb as any).auth.admin.getUserById(
          m.auth_user_id
        );
        return { ...m, email: userData?.user?.email ?? null };
      } catch {
        return { ...m, email: null };
      }
    })
  );

  // Vestibular match: for each member, check if their name appears in vestibular_list
  const vestibularMatches: Record<string, boolean> = {};
  await Promise.all(
    pending.map(async (m) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data } = await (supabase as any)
        .from("vestibular_list")
        .select("id")
        .ilike("full_name", `%${m.full_name}%`)
        .limit(1);
      vestibularMatches[m.id] = (data?.length ?? 0) > 0;
    })
  );

  // Signed transcript URLs
  const transcriptUrls: Record<string, string | null> = {};
  await Promise.all(
    pending.map(async (m) => {
      transcriptUrls[m.id] = await getSignedTranscriptUrl(m.transcript_url);
    })
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link
        href="/feed"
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
        ← Voltar ao app
      </Link>
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-xl font-semibold text-nokia-text">
          Fila de verificação
        </h1>
        {pending.length > 0 && (
          <span
            className="text-xs font-semibold px-2.5 py-0.5"
            style={{
              backgroundColor: "rgba(255, 204, 0, 0.15)",
              border: "2px solid var(--nokia-warning)",
              color: "var(--nokia-warning)",
            }}
          >
            {pending.length} pendente{pending.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {pending.length === 0 ? (
        <div
          className="bg-nokia-surface border-4 border-nokia-border p-12 text-center"
        >
          <CheckCircle
            className="mx-auto mb-4"
            size={36}
            style={{ color: "var(--nokia-success)" }}
          />
          <p className="text-nokia-text font-medium">
            Nenhum cadastro pendente.
          </p>
          <p className="text-nokia-text-muted text-sm mt-1">
            Tudo em dia!
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {membersWithEmail.map((member) => {
            const matched = vestibularMatches[member.id];
            const transcriptUrl = transcriptUrls[member.id];

            return (
              <div
                key={member.id}
                className="bg-nokia-surface border-4 border-nokia-border p-5"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h2 className="text-base font-semibold text-nokia-text">
                        {member.full_name}
                      </h2>
                      <span
                        className="text-xs px-2 py-0.5"
                        style={{
                          backgroundColor: "var(--nokia-raised)",
                          border: "2px solid var(--nokia-border)",
                          color: "var(--nokia-text-muted)",
                        }}
                      >
                        Turma {member.cohort_year}
                      </span>
                      {/* Vestibular match indicator */}
                      {matched ? (
                        <span
                          className="flex items-center gap-1 text-xs px-2 py-0.5"
                          style={{
                            backgroundColor: "rgba(0, 204, 68, 0.1)",
                            border: "2px solid var(--nokia-success)",
                            color: "var(--nokia-success)",
                          }}
                        >
                          <CheckCircle size={11} />
                          vestibular
                        </span>
                      ) : (
                        <span
                          className="flex items-center gap-1 text-xs px-2 py-0.5"
                          style={{
                            backgroundColor: "rgba(255, 204, 0, 0.1)",
                            border: "2px solid var(--nokia-warning)",
                            color: "var(--nokia-warning)",
                          }}
                        >
                          <AlertCircle size={11} />
                          sem match
                        </span>
                      )}
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                      {member.email && (
                        <div className="flex gap-2">
                          <dt className="text-nokia-text-muted shrink-0">E-mail auth:</dt>
                          <dd className="text-nokia-text-secondary truncate">
                            {member.email}
                          </dd>
                        </div>
                      )}
                      {member.contact_email && (
                        <div className="flex gap-2">
                          <dt className="text-nokia-text-muted shrink-0">E-mail contato:</dt>
                          <dd className="text-nokia-text-secondary truncate">
                            {member.contact_email}
                          </dd>
                        </div>
                      )}
                      {member.phone && (
                        <div className="flex gap-2">
                          <dt className="text-nokia-text-muted shrink-0">Telefone:</dt>
                          <dd className="text-nokia-text-secondary">{member.phone}</dd>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <dt className="text-nokia-text-muted shrink-0">Cadastro:</dt>
                        <dd className="text-nokia-text-muted text-xs self-center">
                          {new Date(member.created_at).toLocaleDateString(
                            "pt-BR",
                            { day: "2-digit", month: "short", year: "numeric" }
                          )}
                        </dd>
                      </div>
                    </dl>

                    {/* Transcript link */}
                    {transcriptUrl ? (
                      <a
                        href={transcriptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-3 text-xs text-nokia-accent"
                      >
                        <FileText size={13} />
                        Ver histórico escolar
                      </a>
                    ) : (
                      <p className="mt-3 text-xs text-nokia-text-muted italic opacity-60">
                        Sem histórico anexado.
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <ApproveRejectButtons memberId={member.id} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
