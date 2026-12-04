"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) {
      setError("Não foi possível enviar o e-mail. Verifique o endereço e tente novamente.");
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-nokia-text">Recuperar senha</h1>
          <p className="text-nokia-text-secondary mt-1 text-sm">midialogia.social</p>
        </div>

        <div className="bg-nokia-surface border-4 border-nokia-border p-8">
          {sent ? (
            <div className="text-center py-2">
              <div
                className="w-12 h-12 flex items-center justify-center mx-auto mb-4"
                style={{
                  backgroundColor: "rgba(0, 204, 68, 0.15)",
                  border: "4px solid var(--nokia-success)",
                }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: "var(--nokia-success)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <p className="text-nokia-text font-medium">
                Verifique seu e-mail para redefinir sua senha
              </p>
              <p className="text-nokia-text-secondary text-sm mt-2">
                Enviamos as instruções para{" "}
                <span className="text-nokia-text">{email}</span>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm text-nokia-text-secondary">
                Informe seu e-mail e enviaremos um link para redefinir sua senha.
              </p>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="nokia-input"
                />
              </div>

              {error && (
                <p
                  className="text-sm px-4 py-2.5"
                  style={{
                    backgroundColor: "var(--nokia-error-dim)",
                    border: "4px solid var(--nokia-error)",
                    color: "var(--nokia-error)",
                  }}
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="nokia-btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Enviando…" : "Enviar link de recuperação"}
              </button>
            </form>
          )}

          <div className="mt-6 text-center text-sm">
            <Link href="/login" className="text-nokia-text-secondary hover:text-nokia-text">
              ← Voltar para o login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
