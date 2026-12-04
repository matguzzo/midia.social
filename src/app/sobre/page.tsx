import Link from "next/link";

export const metadata = {
  title: "Sobre -- midialogia.social",
  description: "Sobre a plataforma midialogia.social, como participar, termos e privacidade.",
};

export default function SobrePage() {
  return (
    <div
      className="min-h-screen bg-nokia-bg px-4 py-8"
      style={{ fontFamily: "'VT323', monospace", color: "var(--nokia-text)" }}
    >
      <div className="max-w-2xl mx-auto">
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
          SOBRE A PLATAFORMA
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

        {/* Section 3: Termos e Privacidade */}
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
            Termos e Privacidade
          </h2>
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.7",
              color: "var(--nokia-text-secondary)",
              marginBottom: "16px",
            }}
          >
            Leia nossos documentos legais para entender como tratamos seus dados e
            quais sao as regras de uso da plataforma.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link
              href="/termos"
              style={{
                fontSize: "20px",
                color: "var(--nokia-primary)",
                textDecoration: "underline",
              }}
            >
              Termos de Uso &rarr;
            </Link>
            <Link
              href="/privacidade"
              style={{
                fontSize: "20px",
                color: "var(--nokia-primary)",
                textDecoration: "underline",
              }}
            >
              Politica de Privacidade &rarr;
            </Link>
          </div>
        </section>

        {/* CTA: join or login */}
        <section
          style={{
            backgroundColor: "var(--nokia-surface)",
            border: "4px solid var(--nokia-accent)",
            padding: "24px",
            marginBottom: "24px",
          }}
        >
          <h2
            style={{
              fontSize: "22px",
              color: "var(--nokia-accent)",
              marginBottom: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Faz parte da Midialogia?
          </h2>
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.7",
              color: "var(--nokia-text-secondary)",
              marginBottom: "20px",
            }}
          >
            A plataforma e exclusiva para estudantes e egressos do curso. Crie sua
            conta ou entre com sua senha.
          </p>
          <div className="flex gap-4">
            <Link href="/register" className="nokia-btn-primary">
              Criar Conta
            </Link>
            <Link href="/login" className="nokia-btn-ghost">
              Entrar
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
