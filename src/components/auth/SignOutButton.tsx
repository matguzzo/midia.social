"use client";

import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function SignOutButton({
  className = "nokia-nav-link",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <button onClick={handleSignOut} className={className} style={style}>
      <LogOut size={16} strokeWidth={1.75} />
      Sair
    </button>
  );
}
