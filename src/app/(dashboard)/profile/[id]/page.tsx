import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import ProfileView from "@/components/profile/ProfileView";
import { getMemberProjects } from "@/lib/profile-projects";
import type { Member, Content } from "@/lib/types";

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: rawMember } = await supabase
    .from("members")
    .select("*")
    .eq("id", id)
    .eq("status", "verified")
    .single();

  if (!rawMember) notFound();

  const m = rawMember as unknown as Member;

  type CreditRow = { id: string; role: string; content: Content | null };
  const [{ data: rawCredits }, projects] = await Promise.all([
    supabase.from("member_content_credits").select("*, content(*)").eq("member_id", id),
    getMemberProjects(supabase, id, false),
  ]);

  return (
    <ProfileView
      member={m}
      projects={projects}
      credits={(rawCredits as unknown as CreditRow[] | null) ?? []}
      isOwn={false}
    />
  );
}
