"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  FileText,
  BookOpen,
  User,
  GraduationCap,
  UserRound,
  Menu,
  X,
  Info,
  Shield,
} from "lucide-react";
import { useState } from "react";
import SignOutButton from "@/components/auth/SignOutButton";

const mobileLinks = [
  { href: "/feed", label: "Feed", Icon: Home },
  { href: "/roster", label: "Rede", Icon: Users },
  { href: "/projetos", label: "Projetos", Icon: FileText },
  { href: "/library", label: "Biblioteca", Icon: BookOpen },
  { href: "/profile", label: "Perfil", Icon: User },
];

const desktopLinks = [
  { href: "/feed", label: "Feed", Icon: Home },
  { href: "/roster", label: "Rede", Icon: Users },
  { href: "/projetos", label: "Projetos", Icon: FileText },
  { href: "/library", label: "Biblioteca", Icon: BookOpen },
  { href: "/disciplinas", label: "Disciplinas", Icon: GraduationCap },
  { href: "/professores", label: "Professores", Icon: UserRound },
  { href: "/gov", label: "Sobre", Icon: Info },
  { href: "/profile", label: "Perfil", Icon: User },
];

function MenuSheet({
  open,
  onClose,
  isAdmin,
}: {
  open: boolean;
  onClose: () => void;
  isAdmin: boolean;
}) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[80] bg-black transition-opacity duration-200 ${
          open ? "opacity-90 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Sheet */}
      <div
        className={`fixed left-0 right-0 z-[90] bg-nokia-surface border-4 border-t-6 border-t-nokia-border-strong border-nokia-border transition-transform duration-200 pointer-events-auto ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ bottom: 0, paddingBottom: "env(safe-area-inset-bottom)" }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        {/* Pixel-dot handle — Nokia classic */}
        <div className="nokia-sheet-handle">
          <div className="nokia-sheet-handle-dot" />
          <div className="nokia-sheet-handle-dot" />
          <div className="nokia-sheet-handle-dot" />
        </div>

        <div className="flex items-center justify-between px-4 pb-2">
          <span className="nokia-section-label">Explorar</span>
          <button
            onClick={onClose}
            className="p-1.5 text-nokia-text-secondary hover:text-nokia-text cursor-pointer"
            aria-label="Fechar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6">
          <Link
            href="/disciplinas"
            onClick={onClose}
            className="flex items-center gap-3 p-4 border-4 border-nokia-border hover:border-nokia-border-strong"
          >
            <GraduationCap size={20} className="text-nokia-accent" strokeWidth={2} />
            <div>
              <p className="text-nokia-text">Disciplinas</p>
              <p className="text-nokia-text-muted">Ementas, leituras e projetos</p>
            </div>
          </Link>
          <Link
            href="/professores"
            onClick={onClose}
            className="flex items-center gap-3 p-4 border-4 border-nokia-border hover:border-nokia-border-strong"
          >
            <UserRound size={20} className="text-nokia-accent" strokeWidth={2} />
            <div>
              <p className="text-nokia-text">Professores</p>
              <p className="text-nokia-text-muted">Biografias e disciplinas</p>
            </div>
          </Link>
          <Link
            href="/gov"
            onClick={onClose}
            className="flex items-center gap-3 p-4 border-4 border-nokia-border hover:border-nokia-border-strong"
          >
            <Info size={20} className="text-nokia-accent" strokeWidth={2} />
            <div>
              <p className="text-nokia-text">Sobre a Plataforma</p>
              <p className="text-nokia-text-muted">Manual, diretrizes e políticas</p>
            </div>
          </Link>
          {isAdmin && (
            <Link
              href="/admin/verification"
              onClick={onClose}
              className="flex items-center gap-3 p-4 border-4 border-nokia-border hover:border-nokia-border-strong"
              style={{ borderColor: "var(--nokia-warning)", opacity: 0.85 }}
            >
              <Shield size={20} strokeWidth={2} style={{ color: "var(--nokia-warning)" }} />
              <div>
                <p className="text-nokia-text">Admin</p>
                <p className="text-nokia-text-muted">Fila de verificação</p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}

export default function Nav({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile: fixed bottom bar */}
      <nav
        className="fixed left-0 right-0 z-50 bg-nokia-surface border-t-4 border-nokia-border flex md:hidden"
        style={{ bottom: 0, paddingBottom: "max(env(safe-area-inset-bottom), 10px)" }}
      >
        <div className="flex flex-1 justify-around">
          {mobileLinks.map(({ href, label, Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`nokia-nav-link-mobile ${active ? "active" : ""}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                  padding: "8px 4px",
                  flex: 1,
                  fontSize: "11px",
                  fontFamily: "'VT323', monospace",
                }}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 1.75} />
                <span style={{ fontSize: "12px" }}>{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="nokia-nav-link-mobile border-l-4 border-l-nokia"
          aria-label="Menu"
          style={{
            width: "56px",
            flex: "0 0 56px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2px",
            padding: "8px 4px",
            fontSize: "11px",
            fontFamily: "'VT323', monospace",
          }}
        >
          <Menu size={18} strokeWidth={1.75} />
          <span style={{ fontSize: "12px" }}>Menu</span>
        </button>
      </nav>

      {/* Menu sheet */}
      <MenuSheet open={menuOpen} onClose={() => setMenuOpen(false)} isAdmin={isAdmin} />

      {/* Desktop: fixed top bar */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-nokia-surface border-b-4 border-nokia-border items-center px-6" style={{ height: "56px" }}>
        {/* Logo wordmark — Press Start 2P only */}
        <span className="logo-wordmark mr-3 whitespace-nowrap">
          mídia social
        </span>
        <span
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "13px",
            color: "var(--nokia-text-muted)",
            marginRight: "24px",
          }}
        >
          rede social da midialogia
        </span>

        <div className="flex items-center">
          {desktopLinks.map(({ href, label, Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={`nokia-nav-link ${active ? "active" : ""}`}
              >
                <Icon size={16} strokeWidth={active ? 2.5 : 1.75} />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-2">
          {isAdmin && (
            <Link
              href="/admin/verification"
              className="flex items-center gap-1 px-2 py-1 text-xs"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "13px",
                color: "var(--nokia-warning)",
                border: "2px solid var(--nokia-warning)",
                opacity: 0.85,
              }}
            >
              <Shield size={12} strokeWidth={2} />
              admin
            </Link>
          )}
          <SignOutButton />
        </div>
      </nav>
    </>
  );
}
