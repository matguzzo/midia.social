-- Seed data for midialogia.social testing
-- Run with: supabase db execute --file supabase/seed.sql
-- Requires SUPABASE_SERVICE_ROLE_KEY or direct DB access (bypasses RLS)

BEGIN;

-- ─── Professors ──────────────────────────────────────────────────────────────

INSERT INTO public.professors (id, full_name, bio, avatar_url, contact_email, website)
VALUES
  (
    'a1b2c3d4-0000-0000-0000-000000000001',
    'Prof. Dr. João Manoel da Silva',
    'Professor titular do Departamento de Comunicação Social da Unicamp. Pesquisador do CNPq com foco em Teorias da Comunicação e Mediações Socioculturais. Autor de "Comunicação e Poder no Século XXI".',
    NULL,
    'joao.silva@unicamp.br',
    'https://www.unicamp.br/joaosilva'
  ),
  (
    'b2c3d4e5-0000-0000-0000-000000000002',
    'Profa. Dra. Maria Luísa Ferreira',
    'Professora associada do Instituto de Estudos da Cultura Contemporânea. Pós-doutorado pela USP. Especialista em semiótica, narrativa transmídia e cultura digital brasileira.',
    NULL,
    'maria.ferreira@unicamp.br',
    NULL
  )
ON CONFLICT DO NOTHING;

-- ─── Disciplines ─────────────────────────────────────────────────────────────

INSERT INTO public.disciplines (id, title, description, semester, year_introduced, year_discontinued)
VALUES
  (
    'c3d4e5f6-0000-0000-0000-000000000003',
    'Comunicação e Tecnologias Digitais',
    'Análise crítica das transformações nos meios de comunicação induzidas pelas tecnologias digitais. Estuda plataformas, algoritmos, redes sociais e seus impactos na produção e consumo de sentido.',
    3,
    2015,
    NULL
  ),
  (
    'd4e5f6a7-0000-0000-0000-000000000004',
    'Narrativas Transmídia',
    'Estudo das narrativas que se desdobram por múltiplas plataformas midiáticas. Teoria e prática na criação de universes narrativos, personagens e tramas em diferentes suportes.',
    5,
    2018,
    NULL
  )
ON CONFLICT DO NOTHING;

-- ─── Discipline-Professors junction ──────────────────────────────────────────

INSERT INTO public.discipline_professors (discipline_id, professor_id, year)
VALUES
  ('c3d4e5f6-0000-0000-0000-000000000003', 'a1b2c3d4-0000-0000-0000-000000000001', 2024),
  ('c3d4e5f6-0000-0000-0000-000000000003', 'b2c3d4e5-0000-0000-0000-000000000002', 2024),
  ('d4e5f6a7-0000-0000-0000-000000000004', 'b2c3d4e5-0000-0000-0000-000000000002', 2024)
ON CONFLICT DO NOTHING;

-- ─── Trabalho Types ───────────────────────────────────────────────────────────

-- Find any verified member to use as created_by (fallback to first one found)
DO $$
DECLARE
  sample_member_id uuid;
BEGIN
  SELECT id INTO sample_member_id FROM public.members LIMIT 1;

  INSERT INTO public.trabalho_types (id, name, approved, created_by)
  VALUES
    (
      'e5f6a7b8-0000-0000-0000-000000000005',
      'Trabalho de Conclusão de Curso',
      true,
      sample_member_id
    ),
    (
      'f6a7b8c9-0000-0000-0000-000000000006',
      'Iniciação Científica',
      true,
      sample_member_id
    )
  ON CONFLICT DO NOTHING;
END $$;

-- ─── Trabalhos ────────────────────────────────────────────────────────────────

DO $$
DECLARE
  sample_member_id uuid;
  comm_type_id uuid;
  narr_type_id uuid;
  comm_disc_id uuid;
  narr_disc_id uuid;
BEGIN
  SELECT id, id INTO sample_member_id, sample_member_id FROM public.members LIMIT 1;
  SELECT id INTO comm_type_id FROM public.trabalho_types WHERE name = 'Trabalho de Conclusão de Curso' LIMIT 1;
  SELECT id INTO narr_type_id FROM public.trabalho_types WHERE name = 'Iniciação Científica' LIMIT 1;
  SELECT id INTO comm_disc_id FROM public.disciplines WHERE title = 'Comunicação e Tecnologias Digitais' LIMIT 1;
  SELECT id INTO narr_disc_id FROM public.disciplines WHERE title = 'Narrativas Transmídia' LIMIT 1;

  -- Fallback: if no member exists, use NULL
  IF sample_member_id IS NULL THEN
    RAISE NOTICE 'No members found - trabalhos.created_by will be NULL';
    sample_member_id := NULL;
  END IF;

  INSERT INTO public.trabalhos (id, title, description, type_id, year, discipline_id, created_by)
  VALUES
    (
      'a7b8c9d0-0000-0000-0000-000000000007',
      'Plataformas Digitais e Desinformação: Um Estudo de Caso do WhatsApp',
      'Análise da disseminação de fake news através do WhatsApp durante as eleições brasileiras de 2022, utilizando metodologia de etnografia digital e análise de conteúdo.',
      comm_type_id,
      2023,
      comm_disc_id,
      sample_member_id
    ),
    (
      'b8c9d0e1-0000-0000-0000-000000000008',
      'Universe Narrativo de "Auto da Compadecida": da Peça ao Streaming',
      'Estudo do percurso transmídia da obra de Ariano Suassuna, analisando como a narrativa foi adaptada e expandida para cinema, TV e plataformas digitais.',
      narr_type_id,
      2024,
      narr_disc_id,
      sample_member_id
    )
  ON CONFLICT DO NOTHING;
END $$;

-- ─── Trabalho Credits ─────────────────────────────────────────────────────────

DO $$
DECLARE
  trabalho1_id uuid;
  trabalho2_id uuid;
  sample_member_id uuid;
BEGIN
  SELECT id INTO sample_member_id FROM public.members LIMIT 1;

  SELECT id INTO trabalho1_id FROM public.trabalhos
    WHERE title = 'Plataformas Digitais e Desinformação: Um Estudo de Caso do WhatsApp'
    LIMIT 1;

  SELECT id INTO trabalho2_id FROM public.trabalhos
    WHERE title = 'Universe Narrativo de "Auto da Compadecida": da Peça ao Streaming'
    LIMIT 1;

  -- If member exists, add credits
  IF sample_member_id IS NOT NULL AND trabalho1_id IS NOT NULL THEN
    INSERT INTO public.trabalho_credits (trabalho_id, member_id, role)
    VALUES (trabalho1_id, sample_member_id, 'autor_principal')
    ON CONFLICT DO NOTHING;
  END IF;

  IF sample_member_id IS NOT NULL AND trabalho2_id IS NOT NULL THEN
    INSERT INTO public.trabalho_credits (trabalho_id, member_id, role)
    VALUES (trabalho2_id, sample_member_id, 'autor_principal')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;

COMMIT;
