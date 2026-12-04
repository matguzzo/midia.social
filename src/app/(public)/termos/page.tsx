import Link from "next/link";

export const metadata = {
  title: "Termos de Uso — Midialogia.social",
  description:
    "Termos de uso da plataforma Midialogia.social, rede comunitária de ex-alunos da Comunicação Social/UNICAMP.",
};

export default function TermosPage() {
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
          <h1 className="text-3xl font-bold text-nokia-text">Termos de Uso</h1>
          <p className="text-nokia-text-muted text-sm mt-2">
            Última atualização: 25 de março de 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="space-y-10">

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              1. Introdução
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              Bem-vindo ao <strong>Midialogia.social</strong>, uma rede comunitária
              de ex-alunos e ex-alunas do curso de Comunicação Social com ênfase em
              Rádio e Televisão da Universidade Estadual de Campinas (UNICAMP).
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              Ao acessar ou utilizar a plataforma Midialogia.social
              (&ldquo;plataforma&rdquo;, &ldquo;serviço&rdquo;), você
              (&ldquo;membro&rdquo;, &ldquo;usuário&rdquo;) concorda com os
              presentes Termos de Uso. Se você não concorda com qualquer parte
              destes termos, não utilize o serviço.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              Estes termos são regidos pela legislação brasileira, em especial pelo
              Código de Defesa do Consumidor (Lei nº 9.069/1995) e pela Lei
              Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              2. Sobre o Serviço
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              O Midialogia.social é uma plataforma digital mantida pela comunidade
              de ex-alunos da Midialogia/UNICAMP, com o objetivo de:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1 text-nokia-text-secondary">
              <li>Manter e fortalecer a rede profissional entre membros;</li>
              <li>
                Compartilhar informações acadêmicas, culturais e profissionais;
              </li>
              <li>
                Catalogar trabalhos, produções e publicações dos membros;
              </li>
              <li>
                Disponibilizar informações sobre o corpo docente e a grade
                curricular.
              </li>
            </ul>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              O serviço é prestado no estado atual (&ldquo;as is&rdquo;), sem
              garantias de disponibilidade contínua, inexistência de erros ou
              adequação a finalidades específicas não expressas nestas cláusulas.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              3. Elegibilidade e Cadastro
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>3.1.</strong> O acesso à plataforma é restrito a ex-alunos
              e ex-alunas do curso de Comunicação Social com ênfase em Rádio e
              Televisão da UNICAMP, ou a pessoas expressamente convidadas pela
              administração da plataforma.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>3.2.</strong> O cadastro está sujeito a aprovação pela
              equipe administrativa. A plataforma reserva-se o direito de
              recusar ou cancelar um cadastro a seu critério, sem necessidade de
              justificativa.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>3.3.</strong> Cada membro responde pela veracidade das
              informações fornecidas no momento do cadastro e na atualização do
              perfil. Informações falsas ou enganosas podem resultar na rescisão
              imediata do acesso.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>3.4.</strong> O membro é inteiramente responsável por
              manter a confidencialidade de suas credenciais de acesso. Toda
              atividade realizada com suas credenciais é de responsabilidade do
              membro.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              4. Uso Aceitável
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>4.1.</strong> O membro se compromete a utilizar a
              plataforma exclusivamente para fins lícitos, respeitando estes
              termos, a legislação brasileira e os direitos de terceiros.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>4.2.</strong> É expressamente proibido:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-nokia-text-secondary">
              <li>
                Publicar conteúdo difamatório, assediante, obsceno,
                discriminatorily ou que infrinja direitos de terceiros;
              </li>
              <li>
                Utilizar a plataforma para fins comerciais não autorizados, spam
                ou distribuição não solicitada de material publicitário;
              </li>
              <li>
                Carregar vírus, malware ou qualquer código malicioso;
              </li>
              <li>
                Tentar acessar contas de outros membros ou dados não autorizados;
              </li>
              <li>
                Realizar scraping, extração massiva de dados ou uso automatizado
                não autorizado;
              </li>
              <li>
                Representar falsamente sua identidade, afiliação ou
                qualificações profissionais.
              </li>
            </ul>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>4.3.</strong> A violação destas proibições pode resultar
              na suspensão ou exclusão definitiva do acesso, sem prejuízo de
              medidas legais cabíveis.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              5. Conteúdo do Membro
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>5.1.</strong> O membro mantém a titularidade sobre todo o
              conteúdo que publica na plataforma (&ldquo;Conteúdo do
              Membro&rdquo;), incluindo textos, imagens, links, descrições de
              trabalhos e informações de perfil.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>5.2.</strong> Ao publicar Conteúdo do Membro, o membro
              concede à plataforma uma licença não exclusiva, irrevogável, livre
              de royalties e temporariamente delegável para utilizar, reproduzir,
              exibir e distribuir referido conteúdo exclusivamente para os fins
              operacionais da plataforma.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>5.3.</strong> O membro declara e garante que possui todos
              os direitos necessários sobre o Conteúdo do Membro e que sua
              publicação não viola direitos de terceiros.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>5.4.</strong> A plataforma não se obriga a moderar, editar
              ou remover conteúdo publicado por membros, mas reserva-se o
              direito de fazê-lo a seu critério, caso o conteúdo viole estes
              termos ou a legislação aplicável.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              6. Privacidade e Proteção de Dados
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>6.1.</strong> A coleta, tratamento e armazenamento de dados
              pessoais dos membros ocorre em conformidade com a Lei Geral de
              Proteção de Dados (LGPD — Lei nº 13.709/2018).
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>6.2.</strong> Os dados pessoais dos membros são
              utilizados exclusivamente para os fins operacionais da plataforma,
              incluindo autenticação, gestão de cadastro, comunicação entre
              membros e geração de eventos no feed da comunidade.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>6.3.</strong> Para informações detalhadas, consulte
              nossa&nbsp;
              <a
                href="/privacidade"
                className="text-nokia-accent hover:text-nokia-accent underline"
              >
                Política de Privacidade
              </a>
              .
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              7. Isenção de Responsabilidade
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>7.1.</strong> A plataforma é operada por voluntários da
              comunidade de ex-alunos da Midialogia/UNICAMP, sem fins
              lucrativos. Não é oferecida nenhuma garantia, explícita ou
              implícita, quanto à precisão, completude ou atualidade das
              informações publicadas pelos membros.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>7.2.</strong> A plataforma não se responsabiliza por
              quaisquer danos diretos, indiretos, incidentais, especiais ou
              consequentes decorrentes do uso ou da impossibilidade de uso do
              serviço.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>7.3.</strong> As opiniões expressas pelos membros são de
              inteira responsabilidade dos respectivos autores e não representam
              posição oficial da plataforma ou da UNICAMP.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              8. Interrupção e Modificação do Serviço
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>8.1.</strong> A plataforma pode ser interrompida,
              suspensa ou ter seu escopo modificado a qualquer momento, a
              critério de seus administradores, mediante aviso prévio razoável
              quando viável.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>8.2.</strong> Não há direito a continuidade do serviço,
              seja a que título for. Não é devido qualquer reembolso, compensação
              ou indenização pela interrupção do serviço.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              9. Propriedade Intelectual
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>9.1.</strong> O design, código-fonte, estrutura de banco
              de dados, interface e funcionalidades da plataforma são propriedade
              de seus desenvolvedores e mantenedores, protegidos por direitos
              autorais e leis de propriedade intelectual aplicáveis.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>9.2.</strong> O nome &ldquo;Midialogia.social&rdquo; e
              quaisquer marcas, logotipos ou sinais distintivos relacionados são
              de uso exclusivo de seus titulares.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              10. Lei Aplicável e Foro
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>10.1.</strong> Estes Termos de Uso são regidos e
              interpretados de acordo com as leis da República Federativa do
              Brasil.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>10.2.</strong> As partes elegem o Foro da Comarca de
              Campinas, Estado de São Paulo, como competente para dirimir
              quaisquer controvérsias oriundas deste instrumento, com renúncia a
              qualquer outro, por mais privilegiado que seja.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-nokia-text mb-4">
              11. Disposições Finais
            </h2>
            <p className="text-nokia-text-secondary leading-relaxed">
              <strong>11.1.</strong> A tolerância ou让步 por qualquer das
              partes não constituirá renúncia a direitos ou precedente
              vinculante.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>11.2.</strong> Estes termos podem ser alterados a qualquer
              momento, a critério da administração da plataforma, sendo a versão
              mais recente publicada nesta mesma página. O uso continuado do
              serviço após qualquer alteração constitui aceitação tácita dos
              novos termos.
            </p>
            <p className="text-nokia-text-secondary leading-relaxed mt-3">
              <strong>11.3.</strong> Para dúvidas ou comunicações relacionadas a
              estes termos, entre em contato pelo e-mail hi@cult.tools.
            </p>
          </section>

          <div
            className="border-t pt-6 mt-10"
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
