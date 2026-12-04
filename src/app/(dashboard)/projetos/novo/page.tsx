import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import TrabalhoForm from "@/components/trabalhos/TrabalhoForm";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Novo Projeto — Midialogia.social",
};

interface MemberRef {
  id: string;
  full_name: string;
  display_name: string | null;
  cohort_year: number;
}

export default async function NovoTrabalhoPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawMember } = await (supabase as any)
    .from("members")
    .select("id, full_name, display_name, cohort_year, status")
    .eq("auth_user_id", user.id)
    .single();

  if (!rawMember || rawMember.status !== "verified") {
    redirect("/login?error=unverified");
  }

  const currentMember = rawMember as MemberRef;

  // Fetch disciplines
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: rawDisciplines } = await (supabase as any)
    .from("disciplines")
    .select("id, title")
    .order("title");

  const disciplines = rawDisciplines ?? [];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/projetos"
          className="p-2 text-nokia-text-muted hover:text-nokia-text"
          style={{ border: "4px solid var(--nokia-border)" }}
          aria-label="Voltar"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-nokia-text">
            Adicionar projeto
          </h1>
          <p className="text-nokia-text-muted text-sm mt-0.5">
            Compartilhe um projeto, produção ou publicação com a comunidade.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-6">
        <TrabalhoForm
          disciplines={disciplines}
          currentMember={currentMember}
        />
      </div>
    </div>
  );
}
