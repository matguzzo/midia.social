/**
 * Projects (trabalhos) a member created or is credited on.
 * Server-side only.
 */

export interface ProfileProject {
  id: string;
  title: string;
  year: number | null;
  thumbnail_url: string | null;
  media_type: string | null;
  published: boolean;
  role: string | null;
}

type Row = Omit<ProfileProject, "role">;

const FIELDS = "id, title, year, thumbnail_url, media_type, published";

export async function getMemberProjects(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  db: any,
  memberId: string,
  includeUnpublished: boolean,
): Promise<ProfileProject[]> {
  const [created, credited] = await Promise.all([
    db.from("trabalhos").select(FIELDS).eq("created_by", memberId),
    db
      .from("trabalho_credits")
      .select(`role, trabalhos ( ${FIELDS} )`)
      .eq("member_id", memberId),
  ]);

  const byId = new Map<string, ProfileProject>();

  for (const t of (created.data as Row[] | null) ?? []) {
    byId.set(t.id, { ...t, role: null });
  }
  for (const c of (credited.data as { role: string | null; trabalhos: Row | null }[] | null) ?? []) {
    if (!c.trabalhos) continue;
    const existing = byId.get(c.trabalhos.id);
    byId.set(c.trabalhos.id, { ...c.trabalhos, role: existing?.role ?? c.role });
  }

  return [...byId.values()]
    .filter((p) => includeUnpublished || p.published)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}
