-- ============================================================
-- 006: Seed data — UNICAMP Midialogia
-- Realistic professors, disciplines, trabalho_types, trabalhos
-- ============================================================

-- ─── professors ──────────────────────────────────────────────────────────────

insert into professors (id, full_name, bio) values
  ('11111111-1111-1111-1111-111111111101',
   'Dr. Marcos Tadeu de Oliveira',
   'Professor titular do Departamento de Comunicação Social da UNICAMP. Pesquisador nas áreas de cinema brasileiro, teoria do dokumentarismo e políticas culturais. Autor de "O Cinema Direto na América Latina" e professor responsável pela disciplina de Linguagem Cinematográfica desde 2008.'),

  ('11111111-1111-1111-1111-111111111102',
   'Profa. Dra. Luciana Ferreira Santos',
   'Professora associada especializada em produção audiovisual e narrativas transmídia. Coordena o Laboratório de Audiovisual da UNICAMP (LAAV) e desenvolve pesquisa sobre interfaces entre cinema e mídias digitais. Pós-doutorado pela USP em 2015.'),

  ('11111111-1111-1111-1111-111111111103',
   'Dr. Ricardo Antunes de Souza',
   'Professor associado com foco em teorias da comunicação, mídia e sociedade. Investiga o papel da comunicação comunitária e das rádios livres na América Latina. Orientador de dezenas de trabalhos de Iniciação Científica e mestrado.'),

  ('11111111-1111-1111-1111-111111111104',
   'Profa. Dra. Fernanda Cristina Lima',
   'Professora visitante e pesquisadora sênior em comunicação organizacional e relações públicas digitais. Atuou como assessora de comunicação em organizações do terceiro setor. Coordenadora do Grupo de Pesquisa em Comunicação e Sustentabilidade.'),

  ('11111111-1111-1111-1111-111111111105',
   'Dr. André Luis de Castro Mendes',
   'Professor convidado para disciplinas de rádio e podcast. Produtor e roteirista com mais de 15 anos de experiência em radiodifusão pública. Orientador de projetos de extensão voltados à produção independente de áudio.'),

  ('11111111-1111-1111-1111-111111111106',
   'Profa. Dra. Priscila Helena Rodrigues',
   'Professora visitante com especialização em jornalismo digital e produção de notícias em ambiente online. Ex-editora-chefe do portal Universidade Livre. Desenvolve pesquisa sobre desinformação e literacia midiática.'),

  ('11111111-1111-1111-1111-111111111107',
   'Dr. Thiago Rodrigo de Paula',
   'Professor substituto負責 Audiovisual I e Introdução aos Meios Audiovisuais. Cineasta e montador com trabalhos exibidos em festivais nacionais. Investiga a relação entre memória, arquivo e produção audiovisual contemporânea.');

-- ─── disciplines ─────────────────────────────────────────────────────────────

insert into disciplines (id, title, description, semester, year_introduced) values
  ('22222222-2222-2222-2222-222222222201',
   'Introdução aos Meios Audiovisuais',
   'Panorama histórico e conceitual dos meios audiovisuais: cinema, televisão, vídeo e mídias digitais. Estudo das linguagens, suportes e configurações estéticas de cada meio. Exercícios práticos de análise e criação.',
   1, 2006),

  ('22222222-2222-2222-2222-222222222202',
   'Teorias da Comunicação',
   'Estudo das principais correntes teóricas da comunicação: Escola de Frankfurt, estudos culturais britânicos, semiologia, construtivismo social. Análise crítica dos processos de produção, circulação e recepção de mensagens midiáticas.',
   1, 2006),

  ('22222222-2222-2222-2222-222222222203',
   'Linguagem Cinematográfica',
   'Análise dos elementos da linguagem cinematográfica: enquadramento, composição, movimento de câmera, montagem, som e luz. Leitura fílmica de obras clássicas e contemporâneas do cinema mundial e brasileiro.',
   2, 2006),

  ('22222222-2222-2222-2222-222222222204',
   'Produção Audiovisual I',
   'Introdução às técnicas de produção audiovisual: roteiro, direção, câmera, luz e som. Desenvolvimento de projetos em equipe, do planejamento à pós-produção. Formato: oficina prática com equipamentos do laboratório.',
   2, 2007),

  ('22222222-2222-2222-2222-222222222205',
   'Mídia e Sociedade',
   'Análise da relação entre meios de comunicação e transformações sociais, políticas e culturais no Brasil e no mundo. Estudam-se os oligopólios midiáticos, a regulação, os movimentos sociais e as alternativas comunitárias.',
   3, 2006),

  ('22222222-2222-2222-2222-222222222206',
   'Jornalismo Digital',
   'Produção de conteúdo noticioso para ambientes digitais: ética jornalística, apuração, redação e edição para web e redes sociais. Estudo do ecossistema de informação contemporâneo, checagem de fatos e luta contra desinformação.',
   4, 2012),

  ('22222222-2222-2222-2222-222222222207',
   'Rádio e Podcast',
   'História do rádio no Brasil e no mundo. Técnicas de produção de áudio: locução, edição, narração e mixagem. Conception, production and distribution of podcasts as independent media format.',
   4, 2010),

  ('22222222-2222-2222-2222-222222222208',
   'Comunicação Organizacional',
   'Estratégias de comunicação em organizações: identidade, imagem, reputação. Relações com a imprensa, gestão de crises, comunicação interna e sustentabilidade. Estudo de casos e desenvolvimento de planos de comunicação.',
   5, 2008);

-- ─── discipline_professors ─────────────────────────────────────────────────

insert into discipline_professors (discipline_id, professor_id, year) values
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111107', 2023),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111103', 2023),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111101', 2023),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111102', 2023),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111107', 2023),
  ('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111103', 2023),
  ('22222222-2222-2222-2222-222222222206', '11111111-1111-1111-1111-111111111106', 2023),
  ('22222222-2222-2222-2222-222222222207', '11111111-1111-1111-1111-111111111105', 2023),
  ('22222222-2222-2222-2222-222222222208', '11111111-1111-1111-1111-111111111104', 2023);

-- ─── trabalho_types ──────────────────────────────────────────────────────────

insert into trabalho_types (id, name, approved) values
  ('33333333-3333-3333-3333-333333333301', 'Texto', true),
  ('33333333-3333-3333-3333-333333333302', 'Audiovisual', true),
  ('33333333-3333-3333-3333-333333333303', 'Podcast', true),
  ('33333333-3333-3333-3333-333333333304', 'Artigo', true);

-- ─── trabalhos (no created_by — seed placeholder) ─────────────────────────────

insert into trabalhos (id, title, description, type_id, year, discipline_id, created_by) values
  ('44444444-4444-4444-4444-444444444401',
   'Memória e Esquecimento: o arquivo audiovisual na era do streaming',
   'Curta-metragem documental de 12 minutos que investiga o apagamento de acervos audiovisuais independentes no Brasil e as estratégias de preservação comunitária. Filmado em São Paulo e Campinas.',
   '33333333-3333-3333-3333-333333333302',
   2023,
   '22222222-2222-2222-2222-222222222201',
   null),

  ('44444444-4444-4444-4444-444444444402',
   'Rádio Alforria FM: dez anos de comunicação livre em Campinas',
   'Podcast em 6 episódios contando a história da rádio livre mais antiga do interior de São Paulo. Entrevistas com radialistas, ouvintes e pesquisadores. Trilha sonora original.',
   '33333333-3333-3333-3333-333333333303',
   2022,
   '22222222-2222-2222-2222-222222222207',
   null),

  ('44444444-4444-4444-4444-444444444403',
   'Algoritmos e Opinião Pública: viés de confirmação em feeds de redes sociais',
   'Artigo acadêmico que analisa o papel dos algoritmos de recomendação na polarização do debate público brasileiro entre 2020 e 2022. Baseado em dados do Twitter/X e Facebook.',
   '33333333-3333-3333-3333-333333333304',
   2023,
   '22222222-2222-2222-2222-222222222206',
   null),

  ('44444444-4444-4444-4444-444444444404',
   'Retrato de Bairro: vida cotidiana no Jardim das Bandeiras',
   'Documentário participativo de 22 minutos produzido coletivamente com moradores do Jardim das Bandeiras, distrito de Campinas. Resultado de projeto de extensão universitária.',
   '33333333-3333-3333-3333-333333333302',
   2022,
   '22222222-2222-2222-2222-222222222205',
   null),

  ('44444444-4444-4444-4444-444444444405',
   'A Crise da Água Narrada: uma análise discursiva da seca no Sudeste brasileiro',
   'Trabalho de conclusão de curso que analisa 200 reportagens publicadas entre 2014 e 2016 sobre a crise hídrica em São Paulo, utilizando ferramentas de análise de discurso crítica.',
   '33333333-3333-3333-3333-333333333301',
   2017,
   '22222222-2222-2222-2222-222222222202',
   null);

-- ─── trabalho_credits (member_id left null — seed placeholder) ──────────────

insert into trabalho_credits (trabalho_id, member_id, role) values
  ('44444444-4444-4444-4444-444444444401', null, 'Direção e pesquisa'),
  ('44444444-4444-4444-4444-444444444401', null, 'Montagem e pós-produção'),
  ('44444444-4444-4444-4444-444444444402', null, 'Concepção e roteiro'),
  ('44444444-4444-4444-4444-444444444402', null, 'Locução e edição de áudio'),
  ('44444444-4444-4444-4444-444444444403', null, 'Pesquisa e redação'),
  ('44444444-4444-4444-4444-444444444404', null, 'Direção'),
  ('44444444-4444-4444-4444-444444444404', null, 'Câmera'),
  ('44444444-4444-4444-4444-444444444404', null, 'Produção executiva'),
  ('44444444-4444-4444-4444-444444444405', null, 'Autor principal');
