import { createClient } from "@/lib/supabase-server";
import RosterGrid from "@/components/roster/RosterGrid";
import type { Member } from "@/lib/types";

export default async function RosterPage() {
  const supabase = await createClient();

  // Fetch ALL members (verified, pending, and unclaimed)
  // Unclaimed members have auth_user_id = NULL
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: members } = await (supabase as any)
    .from("members")
    .select(
      "id, full_name, display_name, cohort_year, bio, avatar_url, status, auth_user_id, current_location, current_role"
    )
    .order("cohort_year", { ascending: false });

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold text-nokia-text mb-6">Rede</h1>
      <RosterGrid members={(members as Member[]) ?? []} />
    </div>
  );
}
