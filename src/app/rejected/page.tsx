import Link from "next/link";

export default function RejectedPage() {
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "hi@cult.tools";

  return (
    <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-nokia-surface border-4 border-nokia-border p-10 text-center">
          {/* Rejected icon */}
          <div
            className="w-16 h-16 flex items-center justify-center mx-auto mb-6"
            style={{
              backgroundColor: "var(--nokia-error-dim)",
              border: "4px solid var(--nokia-error)",
            }}
          >
            <svg
              className="w-8 h-8"
              style={{ color: "var(--nokia-error)" }}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-nokia-text mb-3">
            Cadastro não aprovado
          </h1>
          <p className="text-nokia-text-secondary leading-relaxed mb-6">
           Seu cadastro não foi aprovado pela equipe de verificação.
          </p>
          <p className="text-nokia-text-muted text-sm mb-8">
            Se acredita que houve um erro, entre em contato:{" "}
            <a
              href={`mailto:${adminEmail}`}
              className="text-nokia-accent hover:text-nokia-accent"
              style={{ textDecoration: "underline" }}
            >
              {adminEmail}
            </a>
          </p>

          <Link
            href="/"
            className="nokia-btn-ghost"
          >
            ← Voltar para o início
          </Link>
        </div>
      </div>
    </div>
  );
}
