import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import TrabalhoForm from "@/components/trabalhos/TrabalhoForm";
import DeleteProjetoButton from "@/components/projetos/DeleteProjetoButton";
import { ArrowLeft } from "lucide-react";

interface MemberRef {
  id: string;
  full_name: string;
  display_name: string | null;
  cohort_year: number;
}

export default async function EditProjetoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: rawMember } = await db
    .from("members")
    .select("id, full_name, display_name, cohort_year, status, is_admin")
    .eq("auth_user_id", user.id)
    .single();

  if (!rawMember || rawMember.status !== "verified") {
    redirect("/login?error=unverified");
  }

  const currentMember = rawMember as MemberRef & { is_admin: boolean };

  // Fetch the projeto
  const { data: rawProjeto } = await db
    .from("trabalhos")
    .select(
      `id, title, description, year, projeto_url, thumbnail_url, media_type, status, created_by,
       trabalho_disciplines ( discipline_id ),
       trabalho_credits ( member_id, role )`
    )
    .eq("id", id)
    .single();

  if (!rawProjeto) notFound();

  // Permission check
  const isAdmin = currentMember.is_admin === true;
  const isCreator = rawProjeto.created_by === currentMember.id;
  const canDelete = isAdmin || isCreator;

  let isCredited = false;
  if (!isAdmin && !isCreator) {
    const creditIds: string[] = (rawProjeto.trabalho_credits ?? []).map(
      (c: { member_id: string }) => c.member_id
    );
    isCredited = creditIds.includes(currentMember.id);
  }

  if (!isAdmin && !isCreator && !isCredited) {
    redirect(`/projetos/${id}`);
  }

  // Fetch disciplines
  const { data: rawDisciplines } = await db
    .from("disciplines")
    .select("id, title")
    .order("title");

  const disciplines = rawDisciplines ?? [];

  // Build initialData for the form
  const existingDisciplineId =
    rawProjeto.trabalho_disciplines?.[0]?.discipline_id ?? "";

  const initialData = {
    title: rawProjeto.title ?? "",
    description: rawProjeto.description ?? "",
    year: rawProjeto.year ? String(rawProjeto.year) : "",
    disciplineId: existingDisciplineId,
    projetoUrl: rawProjeto.projeto_url ?? "",
    mediaType: rawProjeto.media_type ?? "",
    status: rawProjeto.status ?? "",
    thumbnailUrl: rawProjeto.thumbnail_url ?? "",
    credits: (rawProjeto.trabalho_credits ?? []) as Array<{
      member_id: string;
      role: string | null;
    }>,
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href={`/projetos/${id}`}
          className="p-2 text-nokia-text-muted hover:text-nokia-text"
          style={{ border: "4px solid var(--nokia-border)" }}
          aria-label="Voltar"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-nokia-text">
            Editar projeto
          </h1>
          <p className="text-nokia-text-muted text-sm mt-0.5">
            As alterações serão enviadas para revisão antes de serem publicadas.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-6">
        <TrabalhoForm
          disciplines={disciplines}
          currentMember={currentMember}
          initialData={initialData}
          trabalhoId={id}
        />
      </div>

      {/* Danger zone */}
      {canDelete && (
        <div className="mt-6 border-4 border-nokia-border p-4">
          <p className="text-xs text-nokia-text-muted mb-3 uppercase tracking-widest">Zona de perigo</p>
          <DeleteProjetoButton trabalhoId={id} />
        </div>
      )}
    </div>
  );
}
