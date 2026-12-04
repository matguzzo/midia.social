"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  BookOpen,
  Heart,
  Search,
  FileText,
  Tv,
  Mic,
  Library,
  GraduationCap,
  Shield,
  Eye,
  Lock,
  Plus,
  ChevronRight,
} from "lucide-react";

type TabId = "sobre" | "manual" | "diretrizes";

const TABS: { id: TabId; label: string }[] = [
  { id: "sobre", label: "Sobre a Plataforma" },
  { id: "manual", label: "Manual de Uso" },
  { id: "diretrizes", label: "Diretrizes de Edição" },
];

export default function SobrePage() {
  const [activeTab, setActiveTab] = useState<TabId>("sobre");

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Voltar */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-nokia-text-secondary hover:text-nokia-text mb-4"
        style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
      >
        <ChevronRight size={16} className="rotate-180" />
        Voltar
      </Link>

      {/* Page heading */}
      <h1
        style={{ fontFamily: "'VT323', monospace", fontSize: "28px" }}
        className="mb-1 text-nokia-text"
      >
        SOBRE A PLATAFORMA
      </h1>
      <span className="nokia-heading-line" />

      {/* Tab navigation */}
      <div className="flex gap-2 flex-wrap mb-6 mt-4">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 border-4 whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-nokia-raised border-nokia-primary text-nokia-primary"
                  : "bg-nokia-surface border-nokia-border text-nokia-text-secondary hover:border-nokia-border-strong hover:text-nokia-text"
              }`}
              style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === "sobre" && <TabSobre />}
      {activeTab === "manual" && <TabManual />}
      {activeTab === "diretrizes" && <TabDiretrizes />}

      {/* Footer nav */}
      <div className="mt-10 pt-6 border-t-4 border-nokia-border">
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "16px",
            color: "var(--nokia-text-muted)",
            marginBottom: "8px",
          }}
        >
          Ver também:
        </p>
        <div className="flex flex-col gap-2">
          <Link
            href="/termos"
            className="text-nokia-primary hover:text-nokia-accent transition-colors"
            style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
          >
            Termos de Uso
          </Link>
          <Link
            href="/privacidade"
            className="text-nokia-primary hover:text-nokia-accent transition-colors"
            style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
          >
            Política de Privacidade
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Tab 1: Sobre a Plataforma ────────────────────────────────────────────────

function TabSobre() {
  return (
    <div className="flex flex-col gap-4">
      {/* O que é */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <h2 className="nokia-section-label mb-3">O que é</h2>
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "18px",
            color: "var(--nokia-text)",
            lineHeight: "1.6",
          }}
        >
          O <span style={{ color: "var(--nokia-accent)" }}>midialogia.social</span> é uma
          plataforma independente de rede para egressos, estudantes e professores do
          curso de{" "}
          <span style={{ color: "var(--nokia-accent)" }}>
            Midialogia — Instituto de Estudos da Cultura Contemporânea
          </span>{" "}
          da Universidade Estadual de Campinas (UNICAMP).
        </p>
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "18px",
            color: "var(--nokia-text-secondary)",
            lineHeight: "1.6",
            marginTop: "10px",
          }}
        >
          Funciona como um diretório vivo: catálogo de quem já passou pelo curso, portfólio
          de trabalhos produzidos pela comunidade e arquivo histórico da produção
          acadêmica e artística dos últimos vinte anos.
        </p>
      </div>

      {/* Objetivos */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <h2 className="nokia-section-label mb-3">Objetivos</h2>
        <div className="flex flex-col gap-3">
          {[
            {
              icon: Users,
              text: "Catalogar e conectar egressos de todas as turmas (2004–presente), facilitando reencontros e redes profissionais.",
            },
            {
              icon: BookOpen,
              text: "Preservar e dar visibilidade a trabalhos acadêmicos, artísticos e profissionais criados no âmbito do curso.",
            },
            {
              icon: Search,
              text: "Facilitar a colaboração entre membros da comunidade — pesquisa conjunta, parcerias artísticas, estágios e recomendações.",
            },
            {
              icon: Library,
              text: "Servir como arquivo histórico da produção da Midialogia, acessível a pesquisadores e ao público em geral.",
            },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-start gap-3">
              <Icon
                size={20}
                className="text-nokia-accent shrink-0 mt-0.5"
                strokeWidth={2}
              />
              <p
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "18px",
                  color: "var(--nokia-text-secondary)",
                  lineHeight: "1.6",
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Para quem é */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <h2 className="nokia-section-label mb-3">Para quem é</h2>
        <div className="flex flex-col gap-3">
          {[
            {
              icon: GraduationCap,
              text: "Estudantes atuais da Midialogia — que querem acompanhar o que colegas e seniors têm produzido.",
            },
            {
              icon: Users,
              text: "Egressos de qualquer turma — que desejam manter contato com a comunidade e partilhar seu trabalho.",
            },
            {
              icon: BookOpen,
              text: "Professores e pesquisadores — interessados em acompanhar a produção dos ex-alunos e possible colaborações.",
            },
            {
              icon: Heart,
              text: "Contribuidores externos — parceiros, orientadores e instituições que desejam conhecer o ecossistema Midialogia.",
            },
          ].map(({ icon: Icon, text }, i) => (
            <div key={i} className="flex items-start gap-3">
              <Icon
                size={20}
                className="text-nokia-accent shrink-0 mt-0.5"
                strokeWidth={2}
              />
              <p
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "18px",
                  color: "var(--nokia-text-secondary)",
                  lineHeight: "1.6",
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Como participar */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <h2 className="nokia-section-label mb-3">Como participar</h2>
        <div className="flex flex-col gap-3">
          {[
            {
              n: "1",
              text: "Solicite acesso — cadastre-se com seu email UNICAMP ou email pessoal.",
            },
            {
              n: "2",
              text: "Aguarde verificação — um admin da rede confirma seu vínculo com a comunidade.",
            },
            {
              n: "3",
              text: "Complete seu perfil — adicione bio, ocupação atual, formação acadêmica e tags relevantes.",
            },
            {
              n: "4",
              text: "Compartilhe seu trabalho — envie trabalhos, projetos ou publicações ao portfólio.",
            },
            {
              n: "5",
              text: "Use a busca e os filtros — encontre colegas por turma, cidade, área de atuação ou tipo de trabalho.",
            },
          ].map(({ n, text }) => (
            <div key={n} className="flex items-center gap-3">
              <span
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "24px",
                  color: "var(--nokia-accent)",
                  flexShrink: 0,
                  minWidth: "24px",
                }}
              >
                {n}
              </span>
              <p
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: "18px",
                  color: "var(--nokia-text)",
                  lineHeight: "1.5",
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <Link href="/register" className="nokia-btn-primary">
            Criar conta
          </Link>
        </div>
      </div>

      {/* Valores da comunidade */}
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <h2 className="nokia-section-label mb-3">Valores da comunidade</h2>
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "18px",
            color: "var(--nokia-text-secondary)",
            lineHeight: "1.6",
          }}
        >
          Esta rede é mantida pela própria comunidade. Sem fins comerciais. Sem algoritmos
          de engajamento. Sem vigilância. Uma ferramenta feita por e para egressos da
          Midialogia — com o objetivo de preservar memória, facilitar conexões e valorizar
          a produção de todos.
        </p>
      </div>
    </div>
  );
}

// ─── Tab 2: Manual de Uso ─────────────────────────────────────────────────────

const MANUAL_SECTIONS = [
  {
    id: "rede",
    icon: Users,
    title: "1. Rede",
    subtitle: "Diretório de membros",
    body: [
      "A Rede é o diretório de todos os membros da plataforma — estudantes atuais, egressos e professores cadastrados.",
      "Use os filtros para encontrar pessoas por turma, cidade, área de atuação ou tipo de vínculo (egresso, professor, colaborador). A busca livre permite encontrar qualquer membro pelo nome.",
      "Clique no perfil de qualquer membro para ver sua bio completa, formação acadêmica, ocupacao atual e os trabalhos que ele compartilhou.",
      "A Rede é pública — não é necessário estar logado para navegar e buscar membros.",
    ],
  },
  {
    id: "trabalhos",
    icon: FileText,
    title: "2. Trabalhos",
    subtitle: "Portfólio da comunidade",
    body: [
      "A seção Trabalhos reúne todo o portfólio produced pela comunidade Midialogia: teses, dissertações, artigos, curtas-metragens, documentários, podcasts e muito mais.",
      "Os trabalhos são organizados em três categorias principais:",
      "• Texto — TCCs, artigos, dissertações, teses e outras produções escritas.",
      "• Audiovisual — Cinema, TV, fotografia, novas mídias e performances gravadas.",
      "• Podcast — Produções em áudio, incluindo rádio universitária e podcasts independentes.",
      "Para adicionar um trabalho, acesse a página e clique em 'Adicionar trabalho'. Preencha o título, descrição, ano, tipo, créditos e, se quiser, um thumbnail. O trabalho passa por revisão de um admin antes de ficar visível.",
    ],
  },
  {
    id: "disciplinas",
    icon: GraduationCap,
    title: "3. Disciplinas",
    subtitle: "Planos de ensino e materiais",
    body: [
      "A seção Disciplinas reúne planos de ensino, ementas e materiais de apoio das disciplinas oferecidas pelo curso ao longo dos anos.",
      "O conteúdo aqui é voltado para membros verificados — ou seja, estudantes ativos e egressos com conta confirmada na plataforma.",
      "Professores podem adicionar ou atualizar os materiais das disciplinas que ministraram, mantendo um registro organizado da evolução curricular do curso.",
      "Este material serve como referência histórica e como recurso pedagógico para a comunidade.",
    ],
  },
  {
    id: "biblioteca",
    icon: Library,
    title: "4. Biblioteca",
    subtitle: "Arquivo de documentos e anotações",
    body: [
      "A Biblioteca funciona como um arquivo de referência — documentos, anotações, relatórios e outros materiais que não se encaixam nas categorias anteriores.",
      "O conteúdo da Biblioteca é de referência apenas. Não é possível adicionar itens diretamente pela plataforma — para contribuir com documentos, entre em contato com um admin.",
      "A Biblioteca está disponível para navegação pública, permitindo que pesquisadores e interessados conheçam a produção documental da Midialogia.",
    ],
  },
];

function ManualSection({
  icon: Icon,
  title,
  subtitle,
  body,
}: (typeof MANUAL_SECTIONS)[number]) {
  return (
    <div className="bg-nokia-surface border-4 border-nokia-border p-5">
      <div className="flex items-center gap-3 mb-3">
        <Icon size={22} className="text-nokia-accent shrink-0" strokeWidth={2} />
        <div>
          <h3
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "20px",
              color: "var(--nokia-accent)",
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "14px",
              color: "var(--nokia-text-muted)",
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {body.map((para, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "18px",
              color:
                para.startsWith("•")
                  ? "var(--nokia-text-secondary)"
                  : "var(--nokia-text)",
              lineHeight: "1.6",
              paddingLeft: para.startsWith("•") ? "16px" : "0",
            }}
          >
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

function TabManual() {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "18px",
            color: "var(--nokia-text-secondary)",
            lineHeight: "1.6",
          }}
        >
          Este manual apresenta as quatro seções principais da plataforma. Leia o
          guia completo para entender como navegar, buscar membros, adicionar
          trabalhos e acessar os materiais do curso.
        </p>
      </div>

      {MANUAL_SECTIONS.map((section) => (
        <ManualSection key={section.id} {...section} />
      ))}
    </div>
  );
}

// ─── Tab 3: Diretrizes de Edição ───────────────────────────────────────────────

const DIRETRIZ_ITEMS = [
  {
    icon: Users,
    title: "Como fazer um bom perfil",
    body: [
      "Um perfil completo ajuda outros membros a te encontrarem e entrarem em contato. Um bom perfil inclui:",
      "• Bio descritiva — conte brevemente quem você é, o que faz e quais são seus interesses na área de comunicação e mídia.",
      "• Ocupação atual — seu cargo ou atividade profissional no presente.",
      "• Formação acadêmica — graduação, pós-graduação, intercâmbios e outros cursos relevantes.",
      "• Tags de atuação — use tags como 'cinema', 'jornalismo', 'produção audiovisual', 'pesquisa acadêmica' etc. para facilitar a busca.",
      "• Links — adicione links para portfólio pessoal, LinkedIn, site ou redes sociais.",
    ],
  },
  {
    icon: Plus,
    title: "Como adicionar um trabalho",
    body: [
      "Ao adicionar um trabalho ao portfólio da comunidade, preencha todos os campos disponíveis para que ele seja facilmente encontrável:",
      "• Título — completo e fiel ao trabalho original.",
      "• Descrição — um resumo curto (2–4 frases) do conteúdo, contexto e relevância do trabalho.",
      "• Ano — ano de produção ou publicação.",
      "• Tipo — escolha entre Texto, Audiovisual ou Podcast. Subcategorias (Cinema, TV, Radio, etc.) são atribuídas automaticamente.",
      "• Créditos — liste todos os autores, orientadores e colaboradores envolvidos. Isso é importante para dar crédito adequado.",
      "• Thumbnail — se disponível, envie uma imagem de capa. Formatos aceitos: JPG e PNG.",
      "Trabalhos passam por revisão de um admin antes de serem publicados. Isso garante que o conteúdo esteja adequado às diretrizes da comunidade.",
    ],
  },
  {
    icon: Shield,
    title: "Moderação de conteúdo",
    body: [
      "Todo conteúdo enviado à plataforma é revisado por um administrador antes de ficar visível. O objetivo da moderação é:",
      "• Garantir que apenas trabalhos genuínos da comunidade sejam publicados.",
      "• Evitar spam, conteúdo comercial não solicitado ou desinformação.",
      "• Preservar um ambiente respeitoso e acolhedor para todos os membros.",
      "Se um trabalho for rejeitado, o autor receives uma notificação com o motivo. Em caso de dúvida ou recurso, entre em contato diretamente com um admin.",
      "Amoderação não é censura — trata-se de curadoria comunitária. Respeite as diretrizes e contribua para uma rede saudável.",
    ],
  },
  {
    icon: Lock,
    title: "Privacidade",
    body: [
      "A plataforma diferencia entre conteúdo público e privado:",
      "• Perfil público — seu nome, foto, bio, tags e ocupação são visíveis a qualquer pessoa que acesse a plataforma, mesmo sem login.",
      "• Trabalhos — todos os trabalhos cadastrados são públicos por padrão. Se você deseja que um trabalho só seja visível a membros verificados, entre em contato com um admin após publicá-lo.",
      "• Dados de contato — seu email não é exibido publicamente. Outros membros podem te enviar mensagens através da plataforma, que são encaminhadas ao seu email cadastrado.",
      "• Editar ou remover — você pode editar ou remover seu perfil e seus trabalhos a qualquer momento através das configurações da sua conta.",
      "Para mais detalhes, consulte a Política de Privacidade completa em /privacidade.",
    ],
  },
];

function DiretrizItem({
  icon: Icon,
  title,
  body,
}: (typeof DIRETRIZ_ITEMS)[number]) {
  return (
    <div className="bg-nokia-surface border-4 border-nokia-border p-5">
      <div className="flex items-center gap-3 mb-3">
        <Icon size={22} className="text-nokia-accent shrink-0" strokeWidth={2} />
        <h3
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "20px",
            color: "var(--nokia-accent)",
          }}
        >
          {title}
        </h3>
      </div>
      <div className="flex flex-col gap-2">
        {body.map((para, i) => (
          <p
            key={i}
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "18px",
              color:
                para.startsWith("•")
                  ? "var(--nokia-text-secondary)"
                  : "var(--nokia-text)",
              lineHeight: "1.6",
              paddingLeft: para.startsWith("•") ? "16px" : "0",
            }}
          >
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

function TabDiretrizes() {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-nokia-surface border-4 border-nokia-border p-5">
        <p
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: "18px",
            color: "var(--nokia-text-secondary)",
            lineHeight: "1.6",
          }}
        >
          Estas diretrizes existem para manter a qualidade, a confiabilidade e o
          respeito dentro da comunidade. Leia com atenção antes de adicionar
          conteúdo à plataforma.
        </p>
      </div>

      {DIRETRIZ_ITEMS.map((item) => (
        <DiretrizItem key={item.title} {...item} />
      ))}
    </div>
  );
}
