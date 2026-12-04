import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Normas da Comunidade -- midialogia.social",
  description: "Normas de participação, diretrizes e governança da plataforma midialogia.social.",
};

export default function GovPage() {
  return (
    <div
      className="px-4 py-8 max-w-2xl mx-auto"
      style={{
        fontFamily: "'VT323', monospace",
        color: "var(--nokia-text)",
      }}
    >
      {/* Back link */}
      <Link
        href="/feed"
        className="inline-flex items-center gap-1 text-nokia-text-secondary hover:text-nokia-text mb-6"
        style={{ fontSize: "18px" }}
      >
        <ChevronRight size={16} className="rotate-180" />
        Voltar
      </Link>

      {/* Logo */}
      <p
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "16px",
          color: "var(--nokia-text)",
          marginBottom: "8px",
        }}
      >
        midia social
      </p>

      <h1
        style={{
          fontSize: "32px",
          color: "var(--nokia-accent)",
          borderBottom: "4px solid var(--nokia-accent)",
          display: "inline-block",
          paddingBottom: "4px",
          marginBottom: "32px",
        }}
      >
        NORMAS DA COMUNIDADE
      </h1>

      {/* Section 1: Sobre a Plataforma */}
      <section
        style={{
          backgroundColor: "var(--nokia-surface)",
          border: "4px solid var(--nokia-border)",
          padding: "24px",
          marginBottom: "24px",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            color: "var(--nokia-accent)",
            marginBottom: "16px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Sobre a Plataforma
        </h2>
        <p style={{ fontSize: "18px", lineHeight: "1.7", color: "var(--nokia-text)" }}>
          O{" "}
          <span style={{ color: "var(--nokia-accent)" }}>midialogia.social</span>{" "}
          e uma plataforma independente de rede para estudantes, egressos e
          projetos do curso em Comunicação Social - Midialogia - UNICAMP.
        </p>
        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.7",
            color: "var(--nokia-text-secondary)",
            marginTop: "12px",
          }}
        >
          Funciona como um diretorio vivo: catalogo de quem ja passou pelo curso,
          portfolio de trabalhos produzidos pela comunidade e arquivo historico da
          producao academica e artistica dos ultimos vinte anos.
        </p>
        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.7",
            color: "var(--nokia-text-secondary)",
            marginTop: "12px",
          }}
        >
          Nossa missao e preservar a memoria, facilitar conexoes e valorizar a
          producao de todos os membros da comunidade Midialogia. Sem fins
          comerciais. Sem algoritmos de engajamento. Uma ferramenta feita por e
          para a comunidade.
        </p>
      </section>

      {/* Section 2: Como Participar */}
      <section
        style={{
          backgroundColor: "var(--nokia-surface)",
          border: "4px solid var(--nokia-border)",
          padding: "24px",
          marginBottom: "24px",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            color: "var(--nokia-accent)",
            marginBottom: "16px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Como Participar
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            {
              n: "1",
              text: "Cadastre-se com seu email pessoal ou institucional na pagina inicial.",
            },
            {
              n: "2",
              text: "Aguarde a verificacao -- um admin da rede confirma seu vinculo com a comunidade Midialogia.",
            },
            {
              n: "3",
              text: "Complete seu perfil -- adicione bio, ocupacao atual, formacao academica e tags relevantes.",
            },
            {
              n: "4",
              text: "Compartilhe seu trabalho -- envie projetos, publicacoes e producoes ao portfolio da comunidade.",
            },
            {
              n: "5",
              text: "Explore a rede -- encontre colegas por turma, cidade, area de atuacao ou tipo de trabalho.",
            },
          ].map(({ n, text }) => (
            <div key={n} style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
              <span
                style={{
                  fontSize: "28px",
                  color: "var(--nokia-accent)",
                  flexShrink: 0,
                  minWidth: "28px",
                  lineHeight: "1",
                }}
              >
                {n}
              </span>
              <p style={{ fontSize: "18px", color: "var(--nokia-text)", lineHeight: "1.6" }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Diretrizes de Participação (placeholder) */}
      <section
        style={{
          backgroundColor: "var(--nokia-surface)",
          border: "4px solid var(--nokia-border)",
          padding: "24px",
          marginBottom: "24px",
          opacity: 0.7,
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            color: "var(--nokia-accent)",
            marginBottom: "16px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Diretrizes de Participação
        </h2>
        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.7",
            color: "var(--nokia-text-secondary)",
          }}
        >
          Em construção — as diretrizes completas da comunidade serão publicadas em breve.
        </p>
      </section>
    </div>
  );
}
