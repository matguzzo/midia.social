import Link from "next/link";

export const metadata = {
  title: "Política de Privacidade — Midialogia.social",
  description:
    "Política de Privacidade da plataforma Midialogia.social, em conformidade com a LGPD (Lei nº 13.709/2018).",
};

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-nokia-bg text-nokia-text">
      {/* Header */}
      <div
        className="border-b bg-nokia-bg"
        style={{ borderColor: "var(--nokia-border)" }}
      >
        <div className="max-w-3xl mx-auto px-4 py-4">
          <Link
            href="/sobre"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "18px",
              color: "var(--nokia-text-muted)",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            ← Sobre
          </Link>
        </div>
      </div>

      {/* Title section */}
      <div
        className="border-b bg-nokia-bg"
        style={{ borderColor: "var(--nokia-border)" }}
      >
        <div className="max-w-3xl mx-auto px-4 py-8">
          <p
            className="text-xs font-semibold uppercase tracking-wider mb-2"
            style={{ color: "var(--nokia-accent)" }}
          >
            Documento Legal
          </p>
          <h1 className="text-3xl font-bold text-nokia-text">
            Política de Privacidade
          </h1>
          <p className="text-nokia-text-muted text-sm mt-2">
            Última atualização: 25 de março de 2026 · Em conformidade com a LGPD
            (Lei nº 13.709/2018)
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="space-y-10">

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              1. Introdução
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              A plataforma <strong>Midialogia.social</strong> se compromete com a
              proteção dos dados pessoais de seus membros e visitantes. Esta
              Política de Privacidade explica como coletamos, utilizamos,
              armazenamos e protegemos suas informações pessoais, em conformidade
              com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018) e
              com o Código de Defesa do Consumidor (Lei nº 9.069/1995).
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              Ao utilizar a plataforma, você (&ldquo;titular dos dados&rdquo;,
              &ldquo;você&rdquo;) declara ter lido, compreendido e concordado com
              as práticas descritas nesta Política de Privacidade.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              2. Controlador de Dados
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              O controlador responsável pelo tratamento dos dados pessoais dos
              membros da plataforma Midialogia.social é a equipe administrativa da
              comunidade Midialogia.social, composta por membros voluntários da
              comunidade de ex-alunos da Comunicação Social/UNICAMP.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              Para assuntos relacionados a dados pessoais, entre em contato pelo
              e-mail hi@cult.tools.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              3. Dados Pessoais Coletados
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed mb-3">
              Coletamos apenas os dados pessoais estritamente necessários para a
              prestação do serviço de rede comunitária:
            </p>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-6">
              3.1. Dados de Cadastro (obrigatórios)
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>Nome completo</li>
              <li>Ano de ingresso na UNICAMP (coorte)</li>
              <li>Endereço de e-mail (para autenticação por magic link)</li>
              <li>Número de telefone (opcional, fornecido pelo membro)</li>
            </ul>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-5">
              3.2. Dados de Perfil (fornecidos voluntariamente)
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>Nome de exibição (nickname/apelido)</li>
              <li>Pronomes de gênero</li>
              <li>Bio / descrição pessoal</li>
              <li>Função atual (cargo)</li>
              <li>Organização atual (empresa/instituição)</li>
              <li>Localização atual (cidade/país)</li>
              <li>URL do portfólio ou site pessoal</li>
              <li>URL do perfil no LinkedIn</li>
              <li>URL de foto de perfil (avatar)</li>
              <li>Projetos notáveis</li>
              <li>Publicações acadêmicas</li>
              <li>URL de histórico escolar (anexado no processo de verificação)</li>
            </ul>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-5">
              3.3. Dados de Uso (coletados automaticamente)
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>Endereço IP (no momento do cadastro e login)</li>
              <li>Registros de acesso (timestamps de login/logout)</li>
              <li>Dados de navegação (páginas visitadas, horários de acesso)</li>
            </ul>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-5">
              3.4. Dados de Autenticação
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>Identificador único do usuário (auth_user_id)</li>
              <li>Status da conta (pendente, verificada, rejeitada)</li>
              <li>Data de verificação da conta</li>
              <li>Indicador de privilégios administrativos (is_admin)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              4. Finalidades do Tratamento
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed mb-3">
              Utilizamos seus dados pessoais exclusivamente para os seguintes
              fins:
            </p>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-4">
              4.1. Prestação do Serviço
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>Autenticação e controle de acesso (magic link / e-mail)</li>
              <li>
                Gestão e verificação de cadastro (aprovação/rejeição pela equipe
                administrativa)
              </li>
              <li>
                Geração de eventos no feed da comunidade (novos membros,
                atualizações de perfil)
              </li>
              <li>
                Exibição de informações do membro na rede comunitária (acesso por
                outros membros verificados)
              </li>
            </ul>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-4">
              4.2. Comunicação
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>
                Envio de notificações relacionadas ao status da conta (aprovação,
                rejeição, pendência)
              </li>
              <li>
                Comunicação entre membros (via dados de contato compartilhados
                voluntariamente)
              </li>
              <li>
                Avisos administrativos sobre alterações nos Termos de Uso ou nesta
                Política de Privacidade
              </li>
            </ul>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-4">
              4.3. Melhoria e Segurança
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>
                Manutenção da segurança da plataforma e prevenção de acessos não
                autorizados
              </li>
              <li>
                Análise de uso agregada e anônima para melhoria da plataforma
              </li>
              <li>Cumprimento de obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              5. Base Legal para o Tratamento
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed mb-3">
              O tratamento de dados pessoais realizado pela plataforma possui as
              seguintes bases legais, conforme a LGPD:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-nokia-text-secondary">
              <li>
                <strong>Execução de contrato</strong> (Art. 7º, V, LGPD) —
                Nome, e-mail e coorte são necessários para a execução do contrato
                de prestação de serviço de rede comunitária.
              </li>
              <li>
                <strong>Consentimento do titular</strong> (Art. 7º, I, LGPD) —
                Dados de perfil (bio, links, projetos) e opções de notificação são
                tratados com base no consentimento explícito do membro.
              </li>
              <li>
                <strong>Legítimo interesse</strong> (Art. 7º, IX, LGPD) — Dados
                de uso (IP, logs de acesso) são tratados com base no legítimo
                interesse da equipe administrativa em garantir a segurança da
                plataforma.
              </li>
              <li>
                <strong>Obrigações legais</strong> (Art. 7º, II, LGPD) — Dados
                podem ser tratados para cumprimento de obrigações legais ou
                regulatórias.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              6. Compartilhamento de Dados
            </h2>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-4">
              6.1. Compartilhamento Interno
            </h3>
            <p className="text-nokia-text-secondary leading-relaxed">
              Seus dados são visíveis para a equipe administrativa da plataforma
              (para fins de verificação e moderação) e para outros membros
              verificados da plataforma, conforme configurado pelas políticas de
              acesso.
            </p>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-4">
              6.2. Provedores de Serviço (Operadores)
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>
                <strong>Supabase</strong> (supabase.com) — infraestrutura de banco
                de dados, autenticação e armazenamento. Dados hospedados em
                servidores na região São Paulo, Brasil.
              </li>
              <li>
                <strong>Resend</strong> (resend.com) — serviço de envio de
                e-mails transacionais (aprovação de cadastro). Utilizado
                exclusivamente para envio de e-mails de notificação.
              </li>
            </ul>

            <h3 className="text-sm font-semibold text-nokia-text mb-2 mt-4">
              6.3. Compartilhamento Externo
            </h3>
            <p className="text-nokia-text-secondary leading-relaxed">
              Seus dados pessoais <strong>não serão vendidos, alugados ou
              compartilhados</strong> com terceiros para fins comerciais ou
              publicitários, exceto mediante ordem judicial, requerimento de
              autoridades administrativas competentes ou seu consentimento
              explícito.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              7. Seus Direitos (Titular dos Dados)
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed mb-3">
              Você possui os seguintes direitos, garantidos pela LGPD (Art. 18):
            </p>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li><strong>Acesso</strong> — Solicitar uma cópia dos seus dados pessoais</li>
              <li><strong>Retificação</strong> — Corrigir dados incompletos ou inexatos</li>
              <li>
                <strong>Anonimização, bloqueio ou eliminação</strong> — De dados
                desnecessários ou tratados em desconformidade com a LGPD
              </li>
              <li>
                <strong>Portabilidade</strong> — Receber seus dados em formato
                estruturado e legível
              </li>
              <li>
                <strong>Eliminação</strong> — Solicitar a eliminação dos seus
                dados tratados com base no consentimento
              </li>
              <li>
                <strong>Informação sobre compartilhamento</strong> — Saber com quem
                compartilhamos seus dados
              </li>
              <li>
                <strong>Revogação do consentimento</strong> — A qualquer momento
              </li>
              <li>
                <strong>Oposição</strong> — Opor-se ao tratamento realizado com
                base no legítimo interesse
              </li>
            </ul>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              Para exercer qualquer direito, entre em contato pelo e-mail
              hi@cult.tools. Responderemos em até
              15 (quinze) dias.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              8. Retenção de Dados
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              Seus dados pessoais serão mantidos enquanto sua conta estiver ativa.
              Dados de membros rejeitados ou com contas canceladas serão retidos
              pelo período mínimo de <strong>5 (cinco) anos</strong>, conforme
              obrigações legais aplicáveis.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              Dados de membros verificados que solicitarem exclusão de conta
              serão eliminados em até <strong>30 (trinta) dias</strong> após a
              solicitação, ressalvadas as hipóteses de retenção legal.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              9. Segurança dos Dados
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed mb-3">
              Adotamos medidas técnicas e administrativas adequadas para proteger
              seus dados pessoais:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-nokia-text-secondary">
              <li>Criptografia de dados em trânsito (TLS/SSL) e em repouso</li>
              <li>Controle de acesso baseado em funções (RBAC) e menor privilégio</li>
              <li>Autenticação por magic link (sem senhas armazenadas)</li>
              <li>
                Políticas de RLS (Row Level Security) no banco de dados Supabase
              </li>
              <li>Monitoramento de acessos e logs de auditoria</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              10. Cookies e Tecnologias de Rastreamento
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              A plataforma pode utilizar cookies para manter sua sessão de usuário
              autenticada, lembrar preferências de navegação e coletar dados
              analíticos agregados e anônimos.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              A plataforma <strong>não</strong> utiliza cookies de terceiros para
              fins publicitários ou de rastreamento em outros sites. Você pode
              configurar seu navegador para recusar cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              11. Alterações a Esta Política
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              Esta Política de Privacidade pode ser alterada a qualquer momento,
              a critério da equipe administrativa. Alterações relevantes serão
              comunicadas aos membros através de aviso na plataforma e/ou por
              e-mail. O uso continuado da plataforma após qualquer alteração
              constitui aceitação tácita da nova política.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              12. Disposições Finais
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              Esta Política de Privacidade integra nossos{" "}
              <a
                href="/termos"
                className="text-nokia-accent hover:text-nokia-accent underline"
              >
                Termos de Uso
              </a>
              . Para dúvidas ou exercício de direitos relacionados ao tratamento de
              seus dados pessoais, entre em contato pelo e-mail
              hi@cult.tools.
            </p>
          </section>

          <div
            className="border-t pt-6"
            style={{ borderColor: "var(--nokia-border)" }}
          >
            <p className="text-nokia-text-muted text-sm italic">
              Midialogia.social — Rede Comunitária de Ex-Alunos da Comunicação
              Social/UNICAMP
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
