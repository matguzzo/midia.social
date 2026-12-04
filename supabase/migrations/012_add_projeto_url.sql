-- 012: add projeto_url to trabalhos

alter table trabalhos add column if not exists projeto_url text;
