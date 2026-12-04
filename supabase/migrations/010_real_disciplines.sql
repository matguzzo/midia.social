-- 010: add course_code to disciplines, replace placeholder rows with real Midialogia courses

-- Add course_code column if it doesn't already exist
alter table disciplines
  add column if not exists course_code text;

-- Clear junction/dependent tables before truncating disciplines
delete from discipline_professors;
delete from discipline_readings;
delete from disciplines;

-- Insert real CS-prefix Midialogia courses from UNICAMP DAC records
insert into disciplines (course_code, title) values
  ('CS101', 'Métodos e Técnicas de Pesquisa em Midialogia'),
  ('CS103', 'Teorias da Comunicação'),
  ('CS104', 'História da Fotografia'),
  ('CS106', 'Métodos e Técnicas de Pesquisa e Desenvolvimento de Produtos em Midialogia'),
  ('CS202', 'Antropologia da Imagem'),
  ('CS302', 'História da TV e do Vídeo'),
  ('CS304', 'História do Cinema I'),
  ('CS405', 'Educação e Tecnologia'),
  ('CS500', 'História do Cinema Brasileiro'),
  ('CS508', 'Redes: Convergência e Sociedade'),
  ('CS511', 'Antropologia da Comunicação Algorítmica'),
  ('CS026', 'Oficina de Direção de Fotografia'),
  ('CS037', 'Tópicos Especiais em Midialogia IX'),
  ('CS038', 'Tópicos Especiais em Midialogia X'),
  ('CS039', 'Oficina de Roteiro I'),
  ('CS047', 'Projeto em TV e Vídeo II'),
  ('CS800', 'Estágio Supervisionado I');
