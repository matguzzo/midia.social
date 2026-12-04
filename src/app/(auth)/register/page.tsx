"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

const COHORT_YEARS = Array.from({ length: 2026 - 2004 + 1 }, (_, i) => 2004 + i).reverse();

type Step1Data = {
  full_name: string;
  cohort_year: string;
  email: string;
  password: string;
  password_confirm: string;
  phone: string;
  accept_terms: boolean;
};

type Step2Data = {
  display_name: string;
  current_location: string;
  current_role: string;
  current_organization: string;
  bio: string;
  portfolio_url: string;
  linkedin_url: string;
};

type Step3Data = {
  title: string;
  content_type: string;
  year: string;
  discipline_id: string;
  description: string;
};

const CONTENT_TYPES = [
  { value: "film", label: "Audiovisual" },
  { value: "photo", label: "Fotografia" },
  { value: "audio", label: "Áudio" },
  { value: "new_media", label: "Novas Mídias" },
  { value: "performance", label: "Performance" },
  { value: "text", label: "Texto" },
  { value: "publication", label: "Outros" },
];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [step1, setStep1] = useState<Step1Data>({
    full_name: "",
    cohort_year: "",
    email: "",
    password: "",
    password_confirm: "",
    phone: "",
    accept_terms: false,
  });
  const [step2, setStep2] = useState<Step2Data>({
    display_name: "",
    current_location: "",
    current_role: "",
    current_organization: "",
    bio: "",
    portfolio_url: "",
    linkedin_url: "",
  });
  const [step3, setStep3] = useState<Step3Data>({
    title: "",
    content_type: "",
    year: "",
    discipline_id: "",
    description: "",
  });
  const [disciplines, setDisciplines] = useState<Array<{ id: string; title: string }>>([]);
  const [trabalhoTypes, setTrabalhoTypes] = useState<Array<{ id: string; name: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Fetch disciplines and trabalho types when reaching step 3
  async function loadStep3Data() {
    try {
      const [discRes, typeRes] = await Promise.all([
        fetch("/api/disciplines"),
        fetch("/api/trabalho-types"),
      ]);
      if (discRes.ok) {
        const data = await discRes.json();
        setDisciplines(data);
      }
      if (typeRes.ok) {
        const data = await typeRes.json();
        setTrabalhoTypes(data);
      }
    } catch {
      // Non-critical — form still works without these
    }
  }

  function validateStep1(): string | null {
    if (!step1.full_name.trim()) return "Informe seu nome completo.";
    if (!step1.cohort_year) return "Selecione o ano de ingresso.";
    if (!step1.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(step1.email))
      return "Informe um e-mail válido.";
    if (step1.password.length < 8) return "A senha deve ter no mínimo 8 caracteres.";
    if (step1.password !== step1.password_confirm) return "As senhas não conferem.";
    if (!step1.phone.trim()) return "Informe seu telefone com DDD.";
    if (!step1.accept_terms) return "Você deve aceitar os termos de uso.";
    return null;
  }

  function handleNextStep1(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const err = validateStep1();
    if (err) { setError(err); return; }
    setStep(2);
  }

  function handleNextStep2(e: React.FormEvent) {
    e.preventDefault();
    setStep(3);
    loadStep3Data();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validate step 3 title if any other step 3 field is filled
    const hasStep3Data = step3.title || step3.content_type || step3.year || step3.discipline_id || step3.description;
    if (hasStep3Data && !step3.title.trim()) {
      setError("O título do trabalho é obrigatório quando os outros campos estão preenchidos.");
      setLoading(false);
      return;
    }

    const supabase = createClient();

    // Create auth user
    const { error: signUpError } = await supabase.auth.signUp({
      email: step1.email,
      password: step1.password,
      options: {
        data: {
          full_name: step1.full_name,
          cohort_year: parseInt(step1.cohort_year),
          phone: step1.phone,
          // Pass step 2 + step 3 data via metadata (callback will use these)
          profile_data: {
            display_name: step2.display_name || null,
            current_location: step2.current_location || null,
            current_role: step2.current_role || null,
            current_organization: step2.current_organization || null,
            bio: step2.bio || null,
            portfolio_url: step2.portfolio_url || null,
            linkedin_url: step2.linkedin_url || null,
          },
          // Step 3 data
          first_contribution: hasStep3Data ? {
            title: step3.title,
            content_type: step3.content_type || null,
            year: step3.year ? parseInt(step3.year) : null,
            discipline_id: step3.discipline_id || null,
            description: step3.description || null,
          } : null,
        },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin}/api/auth/callback`,
      },
    });

    if (signUpError) {
      if (signUpError.message.includes("already registered")) {
        setError("Este e-mail já está cadastrado.");
      } else {
        setError("Erro ao criar conta: " + signUpError.message);
      }
      setLoading(false);
      return;
    }

    setSubmitted(true);
  }

  function updateStep1(field: keyof Step1Data, value: string | boolean) {
    setStep1((prev) => ({ ...prev, [field]: value }));
  }

  function updateStep2(field: keyof Step2Data, value: string) {
    setStep2((prev) => ({ ...prev, [field]: value }));
  }

  function updateStep3(field: keyof Step3Data, value: string) {
    setStep3((prev) => ({ ...prev, [field]: value }));
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-nokia-surface border-4 border-nokia-border p-10 text-center">
            {/* Envelope icon */}
            <div
              className="w-16 h-16 flex items-center justify-center mx-auto mb-6"
              style={{
                backgroundColor: "var(--nokia-accent-dim)",
                border: "4px solid var(--nokia-accent)",
              }}
            >
              <svg
                className="w-8 h-8"
                style={{ color: "var(--nokia-accent)" }}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-nokia-text mb-3">
              Verifique seu e-mail
            </h1>
            <p className="text-nokia-text-secondary leading-relaxed mb-2">
              Enviamos um link de confirmação para{" "}
              <span className="text-nokia-text font-medium">{step1.email}</span>.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mb-6">
              Clique no link para ativar sua conta. Após a confirmação, seu cadastro entrará em análise.
            </p>
            <p className="text-nokia-text-muted text-sm">
              Não recebeu o e-mail? Verifique a pasta de spam ou{" "}
              <Link href="/register" className="text-nokia-accent" style={{ textDecoration: "underline" }}>
                tente novamente
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-nokia-text">Criar conta</h1>
          <p className="text-nokia-text-secondary mt-1 text-sm">midialogia.social</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 w-10 ${step >= s ? "bg-nokia-accent" : "bg-nokia-border"}`}
              />
            ))}
          </div>
          <p className="text-nokia-text-muted text-xs mt-2">
            Etapa {step} de 3 —{" "}
            {step === 1 && "Dados da conta"}
            {step === 2 && "Seu perfil"}
            {step === 3 && "Primeiro projeto"}
          </p>
        </div>

        <div className="bg-nokia-surface border-4 border-nokia-border p-8">

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <form onSubmit={handleNextStep1} className="space-y-5">
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Nome completo <span style={{ color: "var(--nokia-error)" }}>*</span>
                </label>
                <input
                  id="full_name"
                  type="text"
                  required
                  value={step1.full_name}
                  onChange={(e) => updateStep1("full_name", e.target.value)}
                  placeholder="Seu nome completo"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="cohort_year" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Ano de ingresso <span style={{ color: "var(--nokia-error)" }}>*</span>
                </label>
                <select
                  id="cohort_year"
                  required
                  value={step1.cohort_year}
                  onChange={(e) => updateStep1("cohort_year", e.target.value)}
                  className="nokia-input"
                >
                  <option value="" disabled className="text-nokia-text-muted">Selecione o ano</option>
                  {COHORT_YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  E-mail pessoal <span style={{ color: "var(--nokia-error)" }}>*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={step1.email}
                  onChange={(e) => updateStep1("email", e.target.value)}
                  placeholder="seu@email.com"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Senha <span style={{ color: "var(--nokia-error)" }}>*</span>
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={step1.password}
                  onChange={(e) => updateStep1("password", e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="password_confirm" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Confirmar senha <span style={{ color: "var(--nokia-error)" }}>*</span>
                </label>
                <input
                  id="password_confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={step1.password_confirm}
                  onChange={(e) => updateStep1("password_confirm", e.target.value)}
                  placeholder="Repita a senha"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Telefone com DDD <span style={{ color: "var(--nokia-error)" }}>*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={step1.phone}
                  onChange={(e) => updateStep1("phone", e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="nokia-input"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={step1.accept_terms}
                  onChange={(e) => updateStep1("accept_terms", e.target.checked)}
                  className="mt-0.5 h-4 w-4"
                  style={{ accentColor: "var(--nokia-accent)" }}
                />
                <span className="text-sm text-nokia-text-secondary">
                  Li e aceito os{" "}
                  <Link href="/termos" className="text-nokia-accent" style={{ textDecoration: "underline" }} target="_blank">
                    termos de uso
                  </Link>{" "}
                  e a{" "}
                  <Link href="/privacidade" className="text-nokia-accent" style={{ textDecoration: "underline" }} target="_blank">
                    política de privacidade
                  </Link>
                </span>
              </label>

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
                className="nokia-btn-primary w-full justify-center"
              >
                Continuar
                <span aria-hidden>→</span>
              </button>
            </form>
          )}

          {/* ── STEP 2 — Profile setup (optional) ── */}
          {step === 2 && (
            <form onSubmit={handleNextStep2} className="space-y-5">
              <p className="text-xs uppercase tracking-wider font-medium text-nokia-text-muted">
                Configure seu perfil <span className="normal-case opacity-60">— opcional</span>
              </p>

              <div>
                <label htmlFor="display_name" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Nome de perfil
                </label>
                <input
                  id="display_name"
                  type="text"
                  value={step2.display_name}
                  onChange={(e) => updateStep2("display_name", e.target.value)}
                  placeholder="Como quer ser chamado?"
                  className="nokia-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="current_location" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                    Cidade atual
                  </label>
                  <input
                    id="current_location"
                    type="text"
                    value={step2.current_location}
                    onChange={(e) => updateStep2("current_location", e.target.value)}
                    placeholder="São Paulo"
                    className="nokia-input"
                  />
                </div>
                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                    País atual
                  </label>
                  <input
                    id="country"
                    type="text"
                    value={step2.current_location.includes(",") ? step2.current_location.split(",")[1] ?? "" : ""}
                    onChange={(e) => {
                      const city = step2.current_location.split(",")[0]?.trim() ?? "";
                      updateStep2("current_location", city ? `${city}, ${e.target.value}` : e.target.value);
                    }}
                    placeholder="Brasil"
                    className="nokia-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="current_role" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Ocupação atual
                </label>
                <input
                  id="current_role"
                  type="text"
                  value={step2.current_role}
                  onChange={(e) => updateStep2("current_role", e.target.value)}
                  placeholder="Jornalista, cinegrafista, docente…"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="current_organization" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Organização atual
                </label>
                <input
                  id="current_organization"
                  type="text"
                  value={step2.current_organization}
                  onChange={(e) => updateStep2("current_organization", e.target.value)}
                  placeholder="Empresa, veículo, instituição, independente…"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Bio <span className="opacity-60 font-normal">— máx. 300 caracteres</span>
                </label>
                <textarea
                  id="bio"
                  rows={3}
                  maxLength={300}
                  value={step2.bio}
                  onChange={(e) => updateStep2("bio", e.target.value)}
                  placeholder="Conte um pouco sobre você…"
                  className="nokia-input resize-none"
                />
              </div>

              <div>
                <label htmlFor="portfolio_url" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  URL do portfólio
                </label>
                <input
                  id="portfolio_url"
                  type="url"
                  value={step2.portfolio_url}
                  onChange={(e) => updateStep2("portfolio_url", e.target.value)}
                  placeholder="https://seusite.com"
                  className="nokia-input"
                />
              </div>

              <div>
                <label htmlFor="linkedin_url" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  LinkedIn
                </label>
                <input
                  id="linkedin_url"
                  type="url"
                  value={step2.linkedin_url}
                  onChange={(e) => updateStep2("linkedin_url", e.target.value)}
                  placeholder="https://linkedin.com/in/…"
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

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => { setStep(1); setError(null); }}
                  className="nokia-btn-ghost flex-1 justify-center"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  className="nokia-btn-primary flex-1 justify-center"
                >
                  Continuar
                  <span aria-hidden>→</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => { setStep(3); loadStep3Data(); }}
                className="w-full text-center text-sm text-nokia-text-muted py-1"
              >
                Pular etapa →
              </button>
            </form>
          )}

          {/* ── STEP 3 — First contribution (optional) ── */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-xs uppercase tracking-wider font-medium text-nokia-text-muted">
                Quer já registrar um projeto que você fez durante o curso?{" "}
                <span className="normal-case opacity-60">— opcional</span>
              </p>

              <div>
                <label htmlFor="title" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Título do trabalho
                </label>
                <input
                  id="title"
                  type="text"
                  value={step3.title}
                  onChange={(e) => updateStep3("title", e.target.value)}
                  placeholder="Ex: Documentário Sentinelas da Serra"
                  className="nokia-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="content_type" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                    Tipo
                  </label>
                  <select
                    id="content_type"
                    value={step3.content_type}
                    onChange={(e) => updateStep3("content_type", e.target.value)}
                    className="nokia-input"
                  >
                    <option value="">Selecione…</option>
                    {CONTENT_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="year" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                    Ano
                  </label>
                  <input
                    id="year"
                    type="number"
                    min={2004}
                    max={2026}
                    value={step3.year}
                    onChange={(e) => updateStep3("year", e.target.value)}
                    placeholder="Ex: 2024"
                    className="nokia-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="discipline_id" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Disciplina relacionada
                </label>
                <select
                  id="discipline_id"
                  value={step3.discipline_id}
                  onChange={(e) => updateStep3("discipline_id", e.target.value)}
                  className="nokia-input"
                >
                  <option value="">Selecione…</option>
                  {disciplines.map((d) => (
                    <option key={d.id} value={d.id}>{d.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-nokia-text-secondary mb-1.5">
                  Descrição breve
                </label>
                <textarea
                  id="description"
                  rows={3}
                  value={step3.description}
                  onChange={(e) => updateStep3("description", e.target.value)}
                  placeholder="Breve descrição do trabalho, contexto, objetivos…"
                  className="nokia-input resize-none"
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

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => { setStep(2); setError(null); }}
                  className="nokia-btn-ghost flex-1 justify-center"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="nokia-btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Enviando…" : "Concluir cadastro"}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
                className="w-full text-center text-sm text-nokia-text-muted py-1"
              >
                Pular etapa →
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-nokia-text-muted mt-6">
          Já tem conta?{" "}
          <Link href="/login" className="text-nokia-accent">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
