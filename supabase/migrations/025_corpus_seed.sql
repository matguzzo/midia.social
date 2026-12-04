-- 025: seed corpus textual da Midialogia/UNICAMP
-- All entries: content_type = 'publication', status = 'completed'.
-- discipline_id linked via course_code LEFT JOIN — NULL if course not found.
-- No member credits (member_content_credits) — reference library items.
-- Idempotent: skips if a row with the same title + content_type already exists.

WITH disc AS (
  SELECT course_code, id FROM disciplines
),
corpus(title, description, yr, area, course_code) AS (
  VALUES
  -- ── SEMIÓTICA E TEORIA DA IMAGEM ────────────────────────────────────────────
  ('Comunicação e Semiótica',             'Lucia Santaella, 2004. Disciplina: Teorias da Comunicação (CS103).',                  2004, 'semiotica',         'CS103'),
  ('O Que É Semiótica',                   'Lucia Santaella, 2007. Disciplina: Teorias da Comunicação (CS103).',                  2007, 'semiotica',         'CS103'),
  ('Handbook of Semiotics',               'Winfried Noth, 1995. Disciplina: Teorias da Comunicação (CS103).',                    1995, 'semiotica',         'CS103'),
  ('Mitologias',                          'Roland Barthes, 1957. Disciplina: Comunicação, Cultura e Sociedade (CS204).',         1957, 'semiotica',         'CS204'),
  ('A Câmera Clara',                      'Roland Barthes, 1980. Disciplina: História e Imagem (CS601).',                        1980, 'semiotica',         'CS601'),

  -- ── TEORIA E HISTÓRIA DO CINEMA ─────────────────────────────────────────────
  ('Cinema Marginal',                     'Fernão Pessoa Ramos, 1987. Disciplina: História do Cinema Brasileiro (CS500).',       1987, 'cinema',            'CS500'),
  ('O Que É Documentário',                'Fernão Pessoa Ramos, 1988. Disciplina: História do Cinema Brasileiro (CS500).',       1988, 'cinema',            'CS500'),
  ('O Olhar e a Cena',                    'Ismail Xavier, 2003. Disciplina: Análise Fílmica I (CS091).',                         2003, 'cinema',            'CS091'),
  ('A Imagem',                            'Jacques Aumont, 1990. Disciplina: Imagem, Meios e Conhecimento.',                     1990, 'cinema',            NULL),
  ('Estética do Cinema',                  'Jacques Aumont, 1983. Disciplina: Análise Fílmica I (CS091).',                        1983, 'cinema',            'CS091'),
  ('A Linguagem Cinematográfica',         'Marcel Martin, 1956. Disciplina: Análise Fílmica I (CS091).',                         1956, 'cinema',            'CS091'),
  ('Ensaio sobre a Análise Fílmica',      'Francis Vanoye; Anne Goliot-Lété, 1994. Disciplina: Análise Fílmica I (CS091).',      1994, 'cinema',            'CS091'),
  ('Nova História do Cinema Brasileiro',  'Fernão Ramos; Sheila Schwarzman, 2018. Disciplina: História do Cinema Brasileiro (CS500).', 2018, 'cinema',      'CS500'),
  ('Cinema(s) Independentes',             'Alfredo Suppia (org.), 2013. Publicação própria.',                                    2013, 'cinema',            NULL),
  ('Red Alert: Marxist Approaches to Science Fiction Cinema', 'Alfredo Suppia; Ewa Mazierska (orgs.), 2016.',                    2016, 'cinema',            NULL),
  ('Zelimir Zilnik e a Black Wave',       'Alfredo Suppia (org.), 2014.',                                                        2014, 'cinema',            NULL),
  ('Cartografias para a Ficção Científica Mundial', 'Alfredo Suppia (org.), 2015.',                                              2015, 'cinema',            NULL),
  ('Cinema Negro e Identidade no Audiovisual', 'Noel dos Santos Carvalho, 2024.',                                                2024, 'cinema',            NULL),
  ('Fluxo: Para a Compreensão da Programação Televisiva', 'Gilberto Alexandre Sobrinho, 2014.',                                  2014, 'cinema',            NULL),
  ('O Documentário Brasileiro na Era do Vídeo', 'Gilberto Alexandre Sobrinho.',                                                  NULL, 'cinema',            NULL),
  ('A Contribuição do Materialismo Cultural de Raymond Williams aos Estudos de Cinema', 'Pedro Maciel Guimarães Jr., 2010.',     2010, 'cinema',            NULL),
  ('Materialismo Cultural e Cinema',      'Pedro Guimarães, 2010.',                                                              2010, 'cinema',            NULL),
  ('O Ensaio no Cinema',                  'Francisco Elinaldo Teixeira (org.), 2017.',                                           2017, 'cinema',            NULL),
  ('Introducing Documentary',             'Bill Nichols, 1994. Disciplina: Realização Audiovisual I (CS504).',                   1994, 'cinema',            'CS504'),
  ('Narrative Comprehension and Film',    'Edward Branigan, 1992. Disciplina: Análise Fílmica I (CS091).',                       1992, 'cinema',            'CS091'),
  ('A Narrativa Cinematográfica',         'André Gaudreault; François Jost, 1990. Disciplina: Análise Fílmica I (CS091).',       1990, 'cinema',            'CS091'),
  ('Film Art: An Introduction',           'David Bordwell; Kristin Thompson, 1979. Disciplina: Análise Fílmica I (CS091).',      1979, 'cinema',            'CS091'),
  ('Audio-Vision: Sound on Screen',       'Michel Chion, 1994. Disciplinas: som e audiovisual.',                                 1994, 'cinema',            'CS200'),
  ('Sound Design: The Expressive Power of Music, Voice and Sound Effects in Cinema', 'David Sonnenschein, 2001.',                2001, 'cinema',            NULL),

  -- ── ESTUDOS CULTURAIS E ECONOMIA POLÍTICA ───────────────────────────────────
  ('Marxismo e Literatura',               'Raymond Williams, 1977.',                                                             1977, 'estudos_culturais', NULL),
  ('Cultura',                             'Raymond Williams, 1981.',                                                             1981, 'estudos_culturais', NULL),
  ('Da Diáspora: Identidades e Mediações Culturais', 'Stuart Hall, 2009. Disciplina: Comunicação, Cultura e Sociedade (CS204).', 2009, 'estudos_culturais', 'CS204'),
  ('Encoding, Decoding in the Television Discourse', 'Stuart Hall, 1973. Disciplina: Comunicação, Cultura e Sociedade (CS204).', 1973, 'estudos_culturais', 'CS204'),
  ('Representation: Cultural Representations and Signifying Practices', 'Stuart Hall (org.), 1997. Disciplina: CS204/CS601.',   1997, 'estudos_culturais', 'CS204'),
  ('Dicionário Crítico de Política Cultural', 'Raymond Williams, 2012.',                                                        2012, 'estudos_culturais', NULL),
  ('História das Teorias da Comunicação', 'Armand Mattelart; Michèle Mattelart, 1999. Disciplina: Teorias da Comunicação (CS103).', 1999, 'estudos_culturais', 'CS103'),
  ('Teorias da Comunicação',              'Mauro Wolf, 2003. Disciplina: Teorias da Comunicação (CS103).',                      2003, 'estudos_culturais', 'CS103'),
  ('A Mídia e a Modernidade',             'John B. Thompson, 1990. Disciplina: Teorias da Comunicação (CS103).',                 1990, 'estudos_culturais', 'CS103'),
  ('Dos Meios às Mediações',              'Jesús Martin-Barbero, 1987. Disciplina: Comunicação, Cultura e Sociedade (CS204).',  1987, 'estudos_culturais', 'CS204'),
  ('Revisão Crítica do Cinema',           'Glauber Rocha, 1963. Disciplina: História do Cinema Brasileiro (CS500).',            1963, 'estudos_culturais', 'CS500'),
  ('A Revolução da Comunicação',          'Armand Mattelart, 1995. Disciplina: Teorias da Comunicação (CS103).',                1995, 'estudos_culturais', 'CS103'),
  ('Teorias da Comunicação',              'Miquel de Moragas, 2011. Disciplina: Teorias da Comunicação (CS103).',               2011, 'estudos_culturais', 'CS103'),
  ('Dialética do Esclarecimento',         'Max Horkheimer; Theodor Adorno, 1944. Disciplina: Teorias da Comunicação (CS103).',  1944, 'estudos_culturais', 'CS103'),
  ('Cultura e Sociedade',                 'Herbert Marcuse, 1965. Disciplina: Teorias da Comunicação (CS103).',                 1965, 'estudos_culturais', 'CS103'),
  ('Espaço Público',                      'Jürgen Habermas, 1962. Disciplina: Teorias da Comunicação (CS103).',                 1962, 'estudos_culturais', 'CS103'),
  ('A Estrutura Ausente',                 'Umberto Eco, 1968.',                                                                  1968, 'estudos_culturais', NULL),
  ('As Estruturas Antropológicas do Imaginário', 'Gilbert Durand, 1960.',                                                       1960, 'estudos_culturais', NULL),
  ('A Invenção do Cotidiano',             'Michel de Certeau, 1980. Disciplina: Comunicação, Cultura e Sociedade (CS204).',     1980, 'estudos_culturais', 'CS204'),
  ('Epistemologias do Sul',               'Boaventura de Sousa Santos, 2010. Disciplina: Comunicação, Cultura e Sociedade (CS204).', 2010, 'estudos_culturais', 'CS204'),
  ('Pedagogia do Oprimido',               'Paulo Freire, 1968.',                                                                 1968, 'estudos_culturais', NULL),
  ('A Comunicação na Educação',           'Jesús Martín-Barbero, 2001.',                                                         2001, 'estudos_culturais', NULL),

  -- ── FILOSOFIA DA TÉCNICA E MEDIOLOGIA ───────────────────────────────────────
  ('Os Meios de Comunicação como Extensão do Homem', 'Marshall McLuhan, 1964. Disciplina: Teorias da Comunicação (CS103).',     1964, 'filosofia_tecnica', 'CS103'),
  ('The Medium is the Massage',           'Marshall McLuhan; Quentin Fiore, 1967. Disciplina: Teorias da Comunicação (CS103).', 1967, 'filosofia_tecnica', 'CS103'),
  ('Media Research: Technology, Art and Communication', 'Marshall McLuhan, 2013.',                                              2013, 'filosofia_tecnica', NULL),
  ('Filosofia da Técnica',                'Vilém Flusser, 1983.',                                                                1983, 'filosofia_tecnica', NULL),
  ('Ensaio sobre a Fotografia: Para uma Filosofia da Técnica', 'Vilém Flusser, 1985.',                                          1985, 'filosofia_tecnica', NULL),
  ('O Mundo Codificado',                  'Vilém Flusser, 2007.',                                                                2007, 'filosofia_tecnica', NULL),
  ('A Obra de Arte na Era de sua Reprodutibilidade Técnica', 'Walter Benjamin, 1935. Disciplina: Comunicação, Cultura e Sociedade (CS204).', 1935, 'filosofia_tecnica', 'CS204'),
  ('Magia e Técnica, Arte e Política',    'Walter Benjamin, 1972. Disciplina: Comunicação, Cultura e Sociedade (CS204).',       1972, 'filosofia_tecnica', 'CS204'),
  ('A Questão da Técnica',                'Martin Heidegger, 1954.',                                                             1954, 'filosofia_tecnica', NULL),
  ('Time for Science / Produção em Animação', 'Wilson Lazaretti, 2021.',                                                        2021, 'filosofia_tecnica', NULL),

  -- ── CULTURA VISUAL E HISTÓRIA DA IMAGEM ─────────────────────────────────────
  ('Cultura Visual e História',           'Iara Lis Schiavinatto; Eduardo Augusto Costa (orgs.), 2011.',                        2011, 'cultura_visual',    NULL),
  ('Entre Escritos, Impressos, Imagens: Aspectos da Cultura Visual, 1770–1830', 'Iara Lis Schiavinatto, 2019.',                2019, 'cultura_visual',    NULL),
  ('Retratos que Falam da História do Brasil', 'Iara Lis Schiavinatto, 2022.',                                                  2022, 'cultura_visual',    NULL),
  ('O Que Vemos, O Que Nos Olha',         'Georges Didi-Huberman, 1992. Disciplina: História e Imagem (CS601).',                1992, 'cultura_visual',    'CS601'),
  ('Techniques of the Observer',          'Jonathan Crary, 1990. Disciplina: História e Imagem (CS601).',                       1990, 'cultura_visual',    'CS601'),
  ('The Right to Look',                   'Nicholas Mirzoeff, 2011. Disciplina: História e Imagem (CS601).',                    2011, 'cultura_visual',    'CS601'),
  ('A Imagem Imprevista',                 'Denise Carvalho, 2014.',                                                              2014, 'cultura_visual',    NULL),

  -- ── CINEMA LATINO-AMERICANO E ESTUDOS DECOLONIAIS ───────────────────────────
  ('Novo Cinema Latino-Americano: Uma Rede de Descolonização Cultural', 'Ignacio del Valle Dávila, 2022.',                      2022, 'cinema_latino',     NULL),
  ('A Colonialidade do Poder e a Opção Descolonial', 'Walter Mignolo, 2003.',                                                   2003, 'cinema_latino',     NULL),
  ('Colonialidade do Poder e Classificação Social', 'Aníbal Quijano, 2008.',                                                    2008, 'cinema_latino',     NULL),
  ('Os Condenados da Terra',              'Frantz Fanon, 1961.',                                                                 1961, 'cinema_latino',     NULL),
  ('Orientalismo',                        'Edward Said, 1978.',                                                                  1978, 'cinema_latino',     NULL),
  ('Marxist Film Theory and the Cinema of Détournement', 'Ewa Mazierska, 2007.',                                                2007, 'cinema_latino',     NULL),

  -- ── GÊNERO, RAÇA E COLONIALIDADE ────────────────────────────────────────────
  ('Ensinando Cultura Crítica',           'bell hooks, 1994.',                                                                   1994, 'genero_raca',       NULL),
  ('Mulheres, Raça e Classe',             'Angela Davis, 1981.',                                                                 1981, 'genero_raca',       NULL),
  ('Memórias de Plantation',              'Grada Kilomba, 2008.',                                                                2008, 'genero_raca',       NULL),
  ('Black Feminist Thought',              'Patricia Hill Collins, 2000.',                                                        2000, 'genero_raca',       NULL),
  ('Colonialidade do Gênero',             'María Lugones, 2008.',                                                                2008, 'genero_raca',       NULL),

  -- ── MÍDIAS DIGITAIS, NARRATIVAS INTERATIVAS E COMUNICAÇÃO ALGORÍTMICA ───────
  ('The Language of New Media',           'Lev Manovich, 2001. Disciplina: Projeto em Narrativas Digitais I (CS073).',          2001, 'midias_digitais',   'CS073'),
  ('Cultura da Convergência',             'Lev Manovich, 2005. Disciplina: Projeto em Narrativas Digitais I (CS073).',          2005, 'midias_digitais',   'CS073'),
  ('Cultura da Convergência',             'Henry Jenkins, 2006. Disciplina: Projeto em Narrativas Digitais I (CS073).',         2006, 'midias_digitais',   'CS073'),
  ('Hamlet no Holodeck',                  'Janet Murray, 1997.',                                                                 1997, 'midias_digitais',   NULL),
  ('A Noção de New Media Technologies',   'Rafael Grohmann, 2017.',                                                              2017, 'midias_digitais',   NULL),
  ('Inventing the Medium',                'Janet Murray, 2012. Disciplina: Projeto em Narrativas Digitais I (CS073).',          2012, 'midias_digitais',   'CS073'),
  ('Rules of Play: Game Design Fundamentals', 'Katie Salen; Eric Zimmerman, 2003. Disciplina: Projeto em Narrativas Digitais I (CS073).', 2003, 'midias_digitais', 'CS073'),
  ('Do Live Cinema ao Live Doc',          'Hermes Hildebrand.',                                                                  NULL, 'midias_digitais',   NULL),
  ('Som no Audiovisual, Documentário e Inteligência Artificial', 'Renan Paiva Chaves.',                                         NULL, 'midias_digitais',   NULL)
)
INSERT INTO public.content (title, description, content_type, status, year, area, discipline_id)
SELECT
  c.title,
  c.description,
  'publication',
  'completed',
  c.yr,
  c.area,
  d.id
FROM corpus c
LEFT JOIN disc d ON d.course_code = c.course_code
WHERE NOT EXISTS (
  SELECT 1 FROM public.content x
  WHERE x.title = c.title
    AND x.content_type = 'publication'
    AND (x.description = c.description OR x.year = c.yr)
);
