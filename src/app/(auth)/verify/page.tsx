"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function VerifyContent() {
  const searchParams = useSearchParams();
  const msg = searchParams.get("msg");
  const isEmailConfirm = msg === "email";

  return (
    <div className="min-h-screen bg-nokia-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-nokia-surface border-4 border-nokia-border p-10">
          <div
            className="w-14 h-14 flex items-center justify-center mx-auto mb-6"
            style={{
              backgroundColor: "rgba(0, 119, 200, 0.15)",
              border: "4px solid var(--nokia-primary)",
            }}
          >
            <svg
              className="w-7 h-7"
              style={{ color: "var(--nokia-accent)" }}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          {isEmailConfirm ? (
            <>
              <h1 className="text-2xl font-bold text-nokia-text mb-4">
                Verifique seu e-mail
              </h1>
              <p className="text-nokia-text-secondary leading-relaxed">
                Enviamos um link de confirmação para o seu e-mail. Clique nele para
                ativar sua conta e continuar o cadastro.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-nokia-text mb-4">
                Quase lá!
              </h1>
              <p className="text-nokia-text-secondary leading-relaxed">
                Seu cadastro foi recebido. Nossa equipe vai verificar seus dados em
                breve. Você receberá um e-mail quando sua conta for aprovada.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <VerifyContent />
    </Suspense>
  );
}
