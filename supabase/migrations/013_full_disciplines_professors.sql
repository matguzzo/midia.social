-- 013: full Midialogia curriculum — disciplines, professors, and 2024 links
-- Source: PPC Midialogia 2021 (IAR/UNICAMP) + grade horária 2024/1, 2024/2, 2026/1
-- Safe to run whether or not 010/011 were applied — truncates and re-seeds.

-- ── Clear dependent tables first ─────────────────────────────────────────────
delete from discipline_professors;
delete from discipline_readings;
delete from disciplines;
delete from professors;

-- ── Add course_code column if not yet present (idempotent from 010) ──────────
alter table disciplines add column if not exists course_code text;

-- ── Disciplines ──────────────────────────────────────────────────────────────
-- semester = position in the 8-semester curriculum (1 = 1st sem, 2 = 2nd sem…)

insert into disciplines (course_code, title, semester, year_introduced, description) values

  -- ── AREA A — Formação Humanística, Estética e Tecnológica ──────────────────

  ('CS100', 'Cultura Moderna e Imagem', 1, 2004,
   'Analisa historicamente a configuração da imagem entre os séculos XV–XIX, marcando a perspectiva, seus usos simbólicos até a desestruturação no século XIX. O nascimento do olhar moderno e da imagem indicial.'),

  ('CS103', 'Teorias da Comunicação', 1, 2004,
   'Apresenta diversas correntes interpretativas e teóricas sobre os meios de comunicação e comunicação social; sua construção histórica e social; relações com processos culturais; teorias e redes de cultura.'),

  ('CS104', 'História da Fotografia', 1, 2004,
   'Abordagem das múltiplas ações que resultaram nas descobertas fotográficas. Surgimento da fotografia; diferentes suportes e processos; implicações estéticas; fotografia no Brasil; principais fotógrafos dos séculos XIX e XX.'),

  ('CS106', 'Métodos e Técnicas de Pesquisa e de Desenvolvimento em Midialogia', 1, 2004,
   'Método científico, técnicas de pesquisa; normas ABNT; linguagem científica; monografias, artigos, relatórios; método científico aplicado ao campo da comunicação.'),

  ('CS202', 'Antropologia da Imagem', 2, 2004,
   'Fundamentos metodológicos do uso da fotografia e do cinema na pesquisa antropológica; origens e pioneiros da Antropologia Visual; narrativas fotográficas e cinematográficas; imagéticas sociais e comunicação.'),

  ('CS204', 'Comunicação, Cultura e Sociedade', 2, 2004,
   'Relações entre meios audiovisuais e o mundo contemporâneo; redimensionamento do imaginário social nos séculos XIX–XXI; meios audiovisuais via produção, difusão e reapropriação.'),

  ('CS205', 'Tecnologias da Informação e da Comunicação', 2, 2004,
   'Estudo conceitual e instrumental sobre tecnologias voltadas para produção de sistemas computacionais com convergência de mídias; impacto na produção, circulação e recepção de produtos audiovisuais; bancos de dados.'),

  ('CS206', 'Teorias da Imagem', 2, 2004, null),

  ('CS301', 'História do Rádio', 3, 2004,
   'Estudo do rádio do ponto de vista da tecnologia, mercado, relações socioeconômicas e políticas, linguagem e representação.'),

  ('CS302', 'História da TV e do Vídeo', 3, 2004,
   'Processos de desenvolvimento da televisão e vídeo nos contextos nacional e internacional; evolução tecnológica, linguagem, singularidades e convergências.'),

  ('CS304', 'História do Cinema I', 3, 2004,
   'Panorama da história do cinema, do "primeiro cinema" ao cinema clássico; escolas e gêneros; análise de filmes, forma, texto e contexto de produção.'),

  ('CS401', 'Teoria do Cinema', 4, 2004,
   'O desenvolvimento do cinema ao longo de mais de um século acompanhado de teorias originais ou derivadas de outros movimentos artísticos; história da teoria do cinema.'),

  ('CS404', 'História do Cinema II', 4, 2004,
   'Panorama do cinema do Pós-Guerra em diante; irrupção do cinema moderno ao contemporâneo; escolas e gêneros; análise de filmes.'),

  ('CS405', 'Educação e Tecnologia', 4, 2004,
   'Análise e discussão de softwares usados na Educação com referencial teórico sócio-interacionista; teorias do aprender; usos das TIC no processo educacional.'),

  ('CS500', 'História do Cinema Brasileiro', 5, 2004,
   'Visão de conjunto da história da realização cinematográfica brasileira; principais momentos, obras e realizadores; propostas estéticas; relações cinema–ideias no Brasil.'),

  ('CS508', 'Redes: Convergência e Sociedade', 5, 2004,
   'Fundamentos conceituais da convergência tecnológica digital; questões técnicas, políticas, legislativas e mercadológicas em telecomunicações; novos paradigmas de comunicação; tecnologias digitais na educação.'),

  ('CS601', 'História e Imagem: Laboratório de Cultura Visual e Mídia', 6, 2004,
   'Analisa configurações e funcionamentos das imagens e mídias audiovisuais nos séculos XIX–XXI; sentidos políticos e elaborações conceituais.'),

  -- ── AREA B — Instrumentos de Expressão ────────────────────────────────────

  ('CS102', 'Fotografia I', 1, 2004,
   'Introdução aos conceitos de técnica e linguagem fotográfica; história da fotografia como arte e comunicação; desenvolvimento da criatividade fotográfica; produção de portfólio.'),

  ('CS107', 'Introdução ao Pensamento Computacional', 2, 2004,
   'Fundamentos matemáticos voltados para aplicação em comunicação e tecnologia da informação.'),

  ('CS200', 'Captação e Edição de Áudio', 2, 2004,
   'Processos de gravação e registro sonoro em ambiente analógico e digital; importância do material sonoro nas produções audiovisuais; instrumentalização básica sobre produção sonora.'),

  ('CS203', 'Planejamento e Produção de Produtos Audiovisuais', 2, 2004,
   'Modelos de divisão de trabalho especializado nas diversas fases da produção audiovisual em cinema, vídeo e televisão; fases de realização de produtos autorais.'),

  ('CS052', 'Fotografia II', 4, 2004,
   'Técnicas fotográficas avançadas; experimentações com suportes fotográficos analógicos e digitais.'),

  ('CS300', 'Recursos Eletrônicos Aplicados à Produção Sonora', 3, 2004,
   'Histórico e formatos da publicidade sonora; escuta analítica; breve história da música (barroco ao século XXI); conceituação de sound design; análise de material.'),

  ('CS303', 'Edição de Produtos Audiovisuais', 4, 2004,
   'Montagem/edição como etapa principal na produção de sentido audiovisual; análise de material de imagem e som; articulação das imagens na construção do produto final.'),

  ('CS400', 'Computação Gráfica', 4, 2004,
   'Conceitos básicos de produção em Computação Gráfica voltada à finalização de produtos audiovisuais.'),

  ('CS402', 'Fotografia e Movimento', 4, 2004,
   'Aplicação da fotografia em cinema, vídeo e outros meios; princípios conceituais, técnicos e artísticos da direção de fotografia; direção de fotografia no Brasil.'),

  ('CS039', 'Oficina de Roteiro I', 3, 2004,
   'Noções teóricas, técnicas e artísticas para elaboração de textos (argumentos, roteiros, estruturas dramáticas) para meios audiovisuais. Exercícios práticos. Desenvolvimento de projetos.'),

  ('CS040', 'Oficina de Roteiro II', 3, 2004,
   'Continuação de Oficina de Roteiro I. Pré-requisito: CS039.'),

  -- ── AREA C — Projetos ──────────────────────────────────────────────────────

  ('CS001', 'Projeto de Fotografia', 5, 2004,
   'Caráter experimental; ensaio fotográfico de expressão pessoal ou documentação social; produção coletiva; funções rotativas.'),

  ('CS041', 'Projeto de Cinema I', 5, 2004,
   'Vivência em todas as etapas de realização de um filme: concepção, roteirização, pré-produção, produção, finalização e comercialização.'),

  ('CS042', 'Projeto de Cinema II', 6, 2004,
   'Continuação de Projeto de Cinema I. Pré-requisito: CS041.'),

  ('CS044', 'Projeto em Produção Sonora I', 5, 2004,
   'Todas as etapas de produção de áudio: parte gráfica, produção sonora final, captação, mixagem, masterização.'),

  ('CS045', 'Projeto em Produção Sonora II', 6, 2004,
   'Continuação de Projeto em Produção Sonora I. Pré-requisito: CS044.'),

  ('CS046', 'Projeto de TV e Vídeo I', 5, 2004,
   'Concepção, desenvolvimento e produção de programa para televisão; todas as fases de produção audiovisual para TV.'),

  ('CS047', 'Projeto de TV e Vídeo II', 6, 2004,
   'Continuação de Projeto de TV e Vídeo I. Pré-requisito: CS046.'),

  ('CS073', 'Projeto em Narrativas Digitais I', 5, 2010,
   'Compreensão da integração de mídias digitais emergentes e convergências; narrativas digitais; pré-produção, produção e pós-produção em suportes digitais.'),

  ('CS074', 'Projeto em Narrativas Digitais II', 6, 2010,
   'Continuação de Projeto em Narrativas Digitais I. Pré-requisito: CS073.'),

  -- ── AREA D — Eletivas / Formação Profissional Orientada ───────────────────

  ('CS026', 'Oficina de Direção de Fotografia', null, 2004,
   'Projeto e realização da produção fotográfica dentro da obra audiovisual; técnica, linguagem e projeto estético.'),

  ('CS027', 'Oficina de Direção de Arte', null, 2004,
   'Projeto e realização de todos os elementos visuais da obra audiovisual.'),

  ('CS033', 'Difusão Cultural e Tecnológica em Midialogia', null, 2004,
   'Seminários e/ou palestras sobre temas culturais, conceituais, tecnológicos relativos às mídias audiovisuais.'),

  ('CS037', 'Tópicos Especiais em Midialogia IX', null, 2004, null),

  ('CS038', 'Tópicos Especiais em Midialogia X', null, 2004, null),

  ('CS054', 'Teleficção', null, 2004,
   'A televisão em sua dinâmica de programação; formatos televisivos; adaptação da literatura, rádio, cinema para TV; características narrativas.'),

  ('CS055', 'Poéticas da Imagem', null, 2004,
   'O poético e a imagem planar; recodificação e intertextualidade; projeto criativo e imagem-máquina; teorias da imagem.'),

  ('CS059', 'Documentário: História, Teoria e Análise', null, 2004,
   'Abordagem teórica e histórica do documentário mundial e nacional; fases e modalidades; Cinema Direto e Cinema Verdade; documentário no contexto contemporâneo.'),

  ('CS091', 'Análise Fílmica I', null, 2004,
   'Instrumental para análise do campo sonoro e visual das imagens em movimento; metodologia determinada; ênfase em procedimentos estilísticos.'),

  ('CS504', 'Realização Audiovisual I', null, 2018,
   'Princípios da direção de produtos audiovisuais em cinema, TV, vídeo e novas mídias, com foco na ficção.'),

  ('CS507', 'Narrativas Audiovisuais: Teorias, Análises e Processos', null, 2004,
   'Estudo conceitual da narrativa em mídias audiovisuais (cinema, TV, vídeo e novas mídias); gêneros e formatos narrativos; narrativas clássicas, modernas e contemporâneas.'),

  ('CS511', 'Antropologia da Comunicação Algorítmica', null, 2024,
   'Disciplina sobre comunicação em ambientes algorítmicos; cultura digital e plataformas.'),

  -- ── Estágio ────────────────────────────────────────────────────────────────

  ('CS800', 'Estágio Supervisionado em Midialogia I', 7, 2004,
   'Estágio supervisionado na área de produção e/ou crítica cultural.'),

  ('CS801', 'Estágio Supervisionado em Midialogia II', 8, 2004,
   'Continuação do Estágio Supervisionado em Midialogia I.');


-- ── Professors ───────────────────────────────────────────────────────────────

insert into professors (full_name, bio) values
  ('Alfredo Suppia',       'Professor do DMM/IAR–UNICAMP. Pesquisa cinema de ficção científica, roteiro e narrativa audiovisual.'),
  ('César Baio',           'Professor do DMM/IAR–UNICAMP. Pesquisa arte, tecnologia e redes digitais.'),
  ('Denise Carvalho',      'Professora do DMM/IAR–UNICAMP. Pesquisa comunicação, cultura e antropologia da mídia.'),
  ('Fillipe Sales',        'Professor do DMM/IAR–UNICAMP. Pesquisa fotografia, direção de fotografia e imagem.'),
  ('Francisco Elinaldo',   'Professor do DMM/IAR–UNICAMP. Pesquisa história e teoria do cinema.'),
  ('Gilberto Sobrinho',    'Professor do DMM/IAR–UNICAMP. Pesquisa televisão, vídeo e documentário.'),
  ('Hermes Hildebrand',    'Professor do DMM/IAR–UNICAMP. Pesquisa narrativas digitais e convergência midiática.'),
  ('Iara Lis Schiavinatto','Professora do DMM/IAR–UNICAMP. Pesquisa história da imagem, cultura visual e mídia.'),
  ('Ignacio Del Valle',    'Professor do DMM/IAR–UNICAMP. Pesquisa teoria e história do cinema.'),
  ('Mauricius Farina',     'Professor do DMM/IAR–UNICAMP. Pesquisa fotografia e poéticas visuais.'),
  ('Ney Carrasco',         'Professor do DMM/IAR–UNICAMP. Pesquisa música, som e produção sonora audiovisual.'),
  ('Noel Carvalho',        'Professor do DMM/IAR–UNICAMP. Pesquisa cinema brasileiro e cinema negro.'),
  ('Paulo Teles',          'Professor do DMM/IAR–UNICAMP. Pesquisa produção audiovisual e linguagem das cores.'),
  ('Pedro Guimarães',      'Professor do DMM/IAR–UNICAMP. Pesquisa métodos de pesquisa e análise fílmica.'),
  ('Renan Chaves',         'Professor do DMM/IAR–UNICAMP. Pesquisa produção sonora e áudio para audiovisual.'),
  ('Wilson Lazaretti',     'Professor do DMM/IAR–UNICAMP. Pesquisa animação e desenho animado.'),
  ('Fernão Ramos',         'Professor sênior do DMM/IAR–UNICAMP. Pesquisa teoria do cinema e cinema brasileiro.');


-- ── discipline_professors — 2024 links ───────────────────────────────────────

insert into discipline_professors (discipline_id, professor_id, year)
select d.id, p.id, 2024 from disciplines d, professors p
where (d.course_code, p.full_name) in (
  -- Alfredo Suppia
  ('CS039', 'Alfredo Suppia'),
  ('CS500', 'Alfredo Suppia'),
  -- César Baio
  ('CS037', 'César Baio'),
  ('CS205', 'César Baio'),
  ('CS405', 'César Baio'),
  ('CS508', 'César Baio'),
  -- Denise Carvalho
  ('CS103', 'Denise Carvalho'),
  ('CS202', 'Denise Carvalho'),
  ('CS204', 'Denise Carvalho'),
  ('CS511', 'Denise Carvalho'),
  ('CS800', 'Denise Carvalho'),
  -- Fillipe Sales
  ('CS026', 'Fillipe Sales'),
  ('CS104', 'Fillipe Sales'),
  ('CS402', 'Fillipe Sales'),
  -- Francisco Elinaldo
  ('CS304', 'Francisco Elinaldo'),
  ('CS404', 'Francisco Elinaldo'),
  -- Gilberto Sobrinho
  ('CS046', 'Gilberto Sobrinho'),
  ('CS047', 'Gilberto Sobrinho'),
  ('CS059', 'Gilberto Sobrinho'),
  ('CS302', 'Gilberto Sobrinho'),
  -- Hermes Hildebrand
  ('CS073', 'Hermes Hildebrand'),
  ('CS074', 'Hermes Hildebrand'),
  ('CS107', 'Hermes Hildebrand'),
  -- Iara Lis Schiavinatto
  ('CS100', 'Iara Lis Schiavinatto'),
  ('CS601', 'Iara Lis Schiavinatto'),
  -- Ignacio Del Valle
  ('CS303', 'Ignacio Del Valle'),
  ('CS401', 'Ignacio Del Valle'),
  ('CS504', 'Ignacio Del Valle'),
  -- Mauricius Farina
  ('CS001', 'Mauricius Farina'),
  ('CS052', 'Mauricius Farina'),
  ('CS102', 'Mauricius Farina'),
  ('CS206', 'Mauricius Farina'),
  -- Ney Carrasco
  ('CS038', 'Ney Carrasco'),
  ('CS300', 'Ney Carrasco'),
  -- Noel Carvalho
  ('CS041', 'Noel Carvalho'),
  ('CS042', 'Noel Carvalho'),
  ('CS203', 'Noel Carvalho'),
  -- Paulo Teles
  ('CS044', 'Paulo Teles'),
  ('CS400', 'Paulo Teles'),
  ('CS800', 'Paulo Teles'),
  -- Pedro Guimarães
  ('CS091', 'Pedro Guimarães'),
  ('CS106', 'Pedro Guimarães'),
  -- Renan Chaves
  ('CS045', 'Renan Chaves'),
  ('CS200', 'Renan Chaves'),
  -- Wilson Lazaretti
  ('CS037', 'Wilson Lazaretti'),
  ('CS038', 'Wilson Lazaretti'),
  -- Fernão Ramos (guest/visiting, 2024)
  ('CS091', 'Fernão Ramos')
);
