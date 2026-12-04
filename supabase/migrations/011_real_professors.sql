-- 011: replace placeholder professors with real DMM faculty (IAR/UNICAMP 2024)

-- Clear junction table before deleting professors
delete from discipline_professors;
delete from professors;

-- Insert verified DMM faculty
insert into professors (full_name) values
  ('Alfredo Suppia'),
  ('César Baio'),
  ('Denise Carvalho'),
  ('Fillipe Sales'),
  ('Francisco Elinaldo'),
  ('Gilberto Sobrinho');

-- Link professors to their 2024 disciplines
insert into discipline_professors (discipline_id, professor_id, year) values
  -- Alfredo Suppia
  (
    (select id from disciplines where course_code = 'CS039'),
    (select id from professors where full_name = 'Alfredo Suppia'),
    2024
  ),
  (
    (select id from disciplines where course_code = 'CS500'),
    (select id from professors where full_name = 'Alfredo Suppia'),
    2024
  ),
  -- César Baio
  (
    (select id from disciplines where course_code = 'CS037'),
    (select id from professors where full_name = 'César Baio'),
    2024
  ),
  (
    (select id from disciplines where course_code = 'CS508'),
    (select id from professors where full_name = 'César Baio'),
    2024
  ),
  -- Denise Carvalho
  (
    (select id from disciplines where course_code = 'CS103'),
    (select id from professors where full_name = 'Denise Carvalho'),
    2024
  ),
  (
    (select id from disciplines where course_code = 'CS800'),
    (select id from professors where full_name = 'Denise Carvalho'),
    2024
  ),
  (
    (select id from disciplines where course_code = 'CS511'),
    (select id from professors where full_name = 'Denise Carvalho'),
    2024
  ),
  -- Fillipe Sales
  (
    (select id from disciplines where course_code = 'CS026'),
    (select id from professors where full_name = 'Fillipe Sales'),
    2024
  ),
  (
    (select id from disciplines where course_code = 'CS104'),
    (select id from professors where full_name = 'Fillipe Sales'),
    2024
  ),
  -- Francisco Elinaldo
  (
    (select id from disciplines where course_code = 'CS304'),
    (select id from professors where full_name = 'Francisco Elinaldo'),
    2024
  ),
  -- Gilberto Sobrinho
  (
    (select id from disciplines where course_code = 'CS047'),
    (select id from professors where full_name = 'Gilberto Sobrinho'),
    2024
  ),
  (
    (select id from disciplines where course_code = 'CS302'),
    (select id from professors where full_name = 'Gilberto Sobrinho'),
    2024
  );
