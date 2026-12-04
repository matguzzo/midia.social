import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import ProjetosClient, { type Projeto } from "@/components/projetos/ProjetosClient";

export default async function ProjetosPage() {
  let projetos: Projeto[] = [];
  let currentMemberId: string | undefined;

  try {
    const supabase = await createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = supabase as any;

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: memberRow } = await db
        .from("members")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();
      currentMemberId = memberRow?.id ?? undefined;
    }

    const { data } = await db
      .from("trabalhos")
      .select(
        `id, title, description, year, thumbnail_url, media_type, status, published, created_at,
         trabalho_disciplines ( discipline_id, disciplines ( id, title ) ),
         members!trabalhos_created_by_fkey ( id, full_name, display_name ),
         trabalho_credits ( role, members ( id, full_name, display_name ) )`
      )
      .order("created_at", { ascending: false });
    projetos = (data as Projeto[]) ?? [];
  } catch {
    projetos = [];
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl text-nokia-text border-b-4 border-nokia-accent pb-2">
          Projetos
        </h1>
        <Link href="/projetos/novo" className="nokia-btn-primary">
          Adicionar projeto
        </Link>
      </div>

      {projetos.length === 0 ? (
        <div className="text-center py-16 text-nokia-text-muted">
          <p className="text-lg">Nenhum projeto cadastrado ainda.</p>
          <p className="text-sm mt-2">
            Seja o primeiro a{" "}
            <Link href="/projetos/novo" className="text-nokia-accent hover:underline">
              adicionar um projeto
            </Link>
            .
          </p>
        </div>
      ) : (
        <ProjetosClient projetos={projetos} currentMemberId={currentMemberId} />
      )}
    </div>
  );
}
