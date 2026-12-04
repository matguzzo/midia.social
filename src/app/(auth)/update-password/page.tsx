"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function UpdatePasswordPage() {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError("A senha deve ter no mínimo 8 caracteres.");
      return;
    }
    if (password !== passwordConfirm) {
      setError("As senhas não conferem.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setError("Não foi possível atualizar a senha. Tente novamente.");
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);

    setTimeout(() => {
      window.location.href = "/login";
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <p
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "10px",
              letterSpacing: "0",
              color: "var(--nokia-text)",
              marginBottom: "8px",
            }}
          >
            mídia social
          </p>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "16px",
              color: "var(--nokia-accent)",
              letterSpacing: "0.04em",
            }}
          >
            redefinir senha
          </p>
        </div>

        <div className="bg-nokia-surface border-4 border-nokia-border">
          {success ? (
            <div className="p-8 text-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#003311", border: "2px solid var(--nokia-success)" }}
              >
                <svg className="w-6 h-6" style={{ color: "var(--nokia-success)" }} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <p style={{ fontFamily: "'VT323', monospace", fontSize: "20px", color: "var(--nokia-text)" }}>
                Senha atualizada!
              </p>
              <p style={{ fontFamily: "'VT323', monospace", fontSize: "16px", color: "var(--nokia-text-muted)", marginTop: "8px" }}>
                Redirecionando para o login…
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-8">
              <p
                className="mb-6"
                style={{ fontFamily: "'VT323', monospace", fontSize: "16px", color: "var(--nokia-text-secondary)" }}
              >
                Escolha uma nova senha para a sua conta.
              </p>

              <div className="mb-4">
                <label
                  htmlFor="password"
                  style={{
                    display: "block",
                    fontFamily: "'VT323', monospace",
                    fontSize: "14px",
                    color: "var(--nokia-text-secondary)",
                    marginBottom: "6px",
                  }}
                >
                  Nova senha
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="nokia-input w-full"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="password_confirm"
                  style={{
                    display: "block",
                    fontFamily: "'VT323', monospace",
                    fontSize: "14px",
                    color: "var(--nokia-text-secondary)",
                    marginBottom: "6px",
                  }}
                >
                  Confirmar nova senha
                </label>
                <input
                  id="password_confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  placeholder="Repita a senha"
                  className="nokia-input w-full"
                />
              </div>

              {error && (
                <p
                  className="mb-4"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: "16px",
                    color: "var(--nokia-error)",
                    backgroundColor: "var(--nokia-error-dim)",
                    border: "2px solid var(--nokia-error)",
                    padding: "8px 12px",
                  }}
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="nokia-btn-primary w-full"
              >
                {loading ? "Salvando…" : "Salvar nova senha"}
              </button>
            </form>
          )}

          <div
            className="px-8 pb-6 text-center"
            style={{ borderTop: "4px solid var(--nokia-border)", paddingTop: "16px" }}
          >
            <Link
              href="/login"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "16px",
                color: "var(--nokia-text-muted)",
              }}
            >
              ← Voltar para o login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
