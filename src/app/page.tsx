"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing session on mount — hard redirect to avoid SSR/middleware conflicts
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) {
        setInitializing(false);
        return;
      }
      // Session exists — check member status before redirecting
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: member } = await (supabase.from("members") as any)
        .select("status")
        .eq("auth_user_id", session.user.id)
        .maybeSingle();

      if (!member) {
        // No member row yet — let them through to registration
        setInitializing(false);
        return;
      }

      if (member.status === "rejected") {
        window.location.href = "/rejected";
      } else if (member.status === "pending") {
        window.location.href = "/pending";
      } else {
        // Verified — go to feed
        window.location.href = "/feed";
      }
    });
  }, []);


  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error, data } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (error.message.includes("load") || error.message.includes("fetch") || !error.message) {
          setError("Não foi possível conectar ao servidor. Verifique sua conexão.");
        } else {
          setError(error.message);
        }
      } else if (data.user) {
        // Session is established — hard redirect to /feed.
        // The proxy (middleware) will check member status and redirect to
        // /pending or /rejected if needed.
        window.location.href = "/feed";
        return;
      }
    } catch {
      setError("Erro inesperado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (initializing) {
    return (
      <div className="min-h-screen bg-nokia-bg flex items-center justify-center">
        <p style={{ fontFamily: "'VT323', monospace", fontSize: "18px", color: "var(--nokia-text-muted)" }}>
          Carregando…
        </p>
      </div>
    );
  }

  // Read error from URL (e.g. middleware redirected here with ?error=rejected)
  const urlParams = new URLSearchParams(window.location.search);
  const urlError = urlParams.get("error");
  const displayError = error || (urlError === "rejected"
    ? "Seu cadastro não foi aprovado. Entre em contato pelo email hi@cult.tools."
    : urlError ? `Erro: ${urlError}` : null);

  return (
    <div className="min-h-screen bg-nokia-bg flex flex-col items-center justify-center px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        {/* Logo wordmark */}
        <p
          className="mb-8"
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "16px",
            letterSpacing: "0",
            color: "var(--nokia-text)",
          }}
        >
          mídia social
        </p>

        {/* Slogan */}
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "14px",
            color: "var(--nokia-accent)",
            letterSpacing: "0.04em",
            marginBottom: "40px",
          }}
        >
          rede social da midialogia
        </p>

        {/* Combined Login + Register Form */}
        <div
          style={{
            maxWidth: "420px",
            margin: "0 auto",
            backgroundColor: "var(--nokia-surface)",
            border: "4px solid var(--nokia-border)",
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="nokia-input"
            autoComplete="email"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="nokia-input"
            autoComplete="current-password"
            required
            minLength={6}
          />

          {displayError && (
            <div
              style={{
                backgroundColor: "var(--nokia-surface)",
                border: "4px solid #ef4444",
                padding: "10px 14px",
                fontFamily: "'VT323', monospace",
                fontSize: "16px",
                color: "#ef4444",
              }}
            >
              {displayError}
            </div>
          )}

          <div className="flex gap-4 mt-3">
            <Link href="/register" className="nokia-btn-primary">
              Criar Conta
            </Link>
            <button
              onClick={handleLogin}
              disabled={loading}
              className="nokia-btn-ghost"
            >
              {loading ? "Entrando\u2026" : "Entrar"}
            </button>
          </div>

          <div className="text-center mt-2">
            <Link
              href="/forgot-password"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "16px",
                color: "var(--nokia-text-muted)",
              }}
            >
              Esqueceu sua senha?
            </Link>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          width: "100%",
          maxWidth: "640px",
          height: "4px",
          backgroundColor: "var(--nokia-border)",
          margin: "0 auto 56px",
        }}
      />

      {/* How it works -- 4 blocks */}
      <div
        style={{
          maxWidth: "640px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "16px",
            color: "var(--nokia-text-secondary)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "8px",
            textAlign: "center",
          }}
        >
          Como funciona
        </p>

        {[
          { n: "1", text: "Crie a sua conta usando seu email pessoal" },
          { n: "2", text: "Aguarde a verificação" },
          { n: "3", text: "Explore a comunidade" },
        ].map(({ n, text }) => (
          <div
            key={n}
            style={{
              backgroundColor: "var(--nokia-surface)",
              border: "4px solid var(--nokia-border)",
              padding: "28px 32px",
              display: "flex",
              alignItems: "center",
              gap: "24px",
            }}
          >
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "28px",
                color: "var(--nokia-accent)",
                flexShrink: 0,
              }}
            >
              {n}
            </span>
            <span
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: "20px",
                color: "var(--nokia-text)",
              }}
            >
              {text}
            </span>
          </div>
        ))}

        {/* Step 4 -- special block with link */}
        <div
          style={{
            backgroundColor: "var(--nokia-surface)",
            border: "4px solid var(--nokia-border)",
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "28px",
              color: "var(--nokia-accent)",
              flexShrink: 0,
            }}
          >
            4
          </span>
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "20px",
              color: "var(--nokia-text)",
            }}
          >
            Uma rede social da midialogia, para pessoas da midialogia.{" "}
            <Link
              href="/sobre"
              style={{
                color: "var(--nokia-accent)",
                textDecoration: "underline",
              }}
            >
              Saiba mais aqui &rarr;
            </Link>
          </span>
        </div>
      </div>

      <p
        className="mt-16"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: "16px",
          color: "var(--nokia-text-muted)",
        }}
      >
        feito por{" "}
        <a
          href="https://cult.tools"
          style={{ color: "var(--nokia-text-muted)", textDecoration: "underline" }}
        >
          cult.tools
        </a>
      </p>
    </div>
  );
}
