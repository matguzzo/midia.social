import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: member } = await (supabase as any)
    .from("members")
    .select("is_admin")
    .eq("auth_user_id", user.id)
    .single();

  if (!member?.is_admin) {
    redirect("/feed");
  }

  return (
    <div className="min-h-screen bg-nokia-bg text-nokia-text">
      {/* Admin top bar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-nokia-surface border-b-4 border-nokia-border flex items-center px-6 h-14"
      >
        <span className="text-sm font-semibold text-nokia-text mr-2">
          mídia social
        </span>
        <span
          className="text-xs font-medium px-2 py-0.5"
          style={{
            backgroundColor: "rgba(255, 204, 0, 0.15)",
            border: "2px solid var(--nokia-warning)",
            color: "var(--nokia-warning)",
          }}
        >
          admin
        </span>
        <nav className="ml-8 flex items-center gap-1">
          <AdminLink href="/admin">Dashboard</AdminLink>
          <AdminLink href="/admin/verification">Verificações</AdminLink>
          <AdminLink href="/admin/content">Conteúdo</AdminLink>
          <AdminLink href="/admin/projetos">Projetos</AdminLink>
        </nav>
        <div className="ml-auto">
          <a
            href="/feed"
            className="text-xs text-nokia-text-muted hover:text-nokia-text"
          >
            ← Voltar ao app
          </a>
        </div>
      </header>

      <main className="pt-14">{children}</main>
    </div>
  );
}

function AdminLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="px-3 py-1.5 text-sm text-nokia-text-muted hover:text-nokia-text"
      style={{
        backgroundColor: "transparent",
        border: "4px solid transparent",
      }}
    >
      {children}
    </a>
  );
}
