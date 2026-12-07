import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import ProfileForm from "@/components/profile/ProfileForm";
import ProfileView from "@/components/profile/ProfileView";
import { getMemberProjects } from "@/lib/profile-projects";
import type { Member, Content } from "@/lib/types";

export default async function OwnProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: rawMember } = await supabase
    .from("members")
    .select("*")
    .eq("auth_user_id", user.id)
    .single();

  if (!rawMember) redirect("/login");

  const m = rawMember as unknown as Member;

  if (edit === "1") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-nokia-surface border-4 border-nokia-border p-6">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h1 className="text-xl text-nokia-text">Editar perfil</h1>
            <Link href="/profile" className="nokia-btn-ghost">
              Cancelar
            </Link>
          </div>
          <ProfileForm member={m} />
        </div>
      </div>
    );
  }

  type CreditRow = { id: string; role: string; content: Content | null };
  const [{ data: rawCredits }, projects] = await Promise.all([
    supabase.from("member_content_credits").select("*, content(*)").eq("member_id", m.id),
    getMemberProjects(supabase, m.id, true),
  ]);

  return (
    <ProfileView
      member={m}
      projects={projects}
      credits={(rawCredits as unknown as CreditRow[] | null) ?? []}
      isOwn
    />
  );
}
