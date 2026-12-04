import Link from "next/link";

export default function PendingPage() {
  return (
    <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-nokia-surface border-4 border-nokia-border p-10 text-center">
          {/* Success icon */}
          <div
            className="w-16 h-16 flex items-center justify-center mx-auto mb-6"
            style={{
              backgroundColor: "var(--nokia-success-dim)",
              border: "4px solid var(--nokia-success)",
            }}
          >
            <svg
              className="w-8 h-8"
              style={{ color: "var(--nokia-success)" }}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-nokia-text mb-3">
            Conta criada com sucesso!
          </h1>
          <p className="text-nokia-text-secondary leading-relaxed mb-2">
            Seu cadastro está em análise.
          </p>
          <p className="text-nokia-text-muted text-sm mb-2">
            Prazo estimado: <span className="text-nokia-text-secondary">24 a 48 horas</span>.
          </p>
          <p className="text-nokia-text-secondary leading-relaxed mb-8">
            Você receberá um e-mail quando for aprovado.
          </p>

          <div
            className="border-t pt-6"
            style={{ borderColor: "var(--nokia-border)" }}
          >
            <p className="text-nokia-text-muted text-sm mb-4">
              Enquanto isso, conheça mais sobre a plataforma:
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/termos"
                className="text-nokia-accent hover:text-nokia-accent text-sm"
                style={{ textDecoration: "underline" }}
                target="_blank"
              >
                Termos de uso
              </Link>
              <Link
                href="/privacidade"
                className="text-nokia-accent hover:text-nokia-accent text-sm"
                style={{ textDecoration: "underline" }}
                target="_blank"
              >
                Política de privacidade
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
