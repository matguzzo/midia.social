-- 005: professors, disciplines, discipline_professors, discipline_readings,
--      trabalho_types, trabalhos, trabalho_credits

-- ─── professors ──────────────────────────────────────────────────────────────

create table professors (
  id            uuid primary key default gen_random_uuid(),
  full_name     text not null,
  bio           text,
  avatar_url    text,
  contact_email text,
  website       text,
  created_at    timestamptz default now()
);

alter table professors enable row level security;

create policy "professors: authenticated read"
  on professors for select to authenticated using (true);

create policy "professors: admin insert"
  on professors for insert to authenticated
  with check (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "professors: admin update"
  on professors for update to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "professors: admin delete"
  on professors for delete to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

-- ─── disciplines ─────────────────────────────────────────────────────────────

create table disciplines (
  id                uuid primary key default gen_random_uuid(),
  title             text not null,
  description       text,
  syllabus          text,
  semester          int,
  year_introduced   int,
  year_discontinued int,
  created_at        timestamptz default now()
);

alter table disciplines enable row level security;

create policy "disciplines: authenticated read"
  on disciplines for select to authenticated using (true);

create policy "disciplines: admin insert"
  on disciplines for insert to authenticated
  with check (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "disciplines: admin update"
  on disciplines for update to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "disciplines: admin delete"
  on disciplines for delete to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

-- ─── discipline_professors (junction) ────────────────────────────────────────

create table discipline_professors (
  discipline_id uuid references disciplines(id) on delete cascade,
  professor_id  uuid references professors(id) on delete cascade,
  year          int not null,
  primary key (discipline_id, professor_id, year)
);

alter table discipline_professors enable row level security;

create policy "discipline_professors: authenticated read"
  on discipline_professors for select to authenticated using (true);

create policy "discipline_professors: admin insert"
  on discipline_professors for insert to authenticated
  with check (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "discipline_professors: admin update"
  on discipline_professors for update to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "discipline_professors: admin delete"
  on discipline_professors for delete to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

-- ─── discipline_readings ─────────────────────────────────────────────────────

create table discipline_readings (
  id            uuid primary key default gen_random_uuid(),
  discipline_id uuid references disciplines(id) on delete cascade,
  title         text not null,
  author        text,
  url           text,
  type          text check (type in ('article', 'book', 'chapter', 'other')),
  created_at    timestamptz default now()
);

alter table discipline_readings enable row level security;

create policy "discipline_readings: authenticated read"
  on discipline_readings for select to authenticated using (true);

create policy "discipline_readings: admin insert"
  on discipline_readings for insert to authenticated
  with check (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "discipline_readings: admin update"
  on discipline_readings for update to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

create policy "discipline_readings: admin delete"
  on discipline_readings for delete to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

-- ─── trabalho_types ──────────────────────────────────────────────────────────

create table trabalho_types (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique,
  approved   boolean default false,
  created_by uuid references members(id),
  created_at timestamptz default now()
);

alter table trabalho_types enable row level security;

create policy "trabalho_types: authenticated read"
  on trabalho_types for select to authenticated using (true);

create policy "trabalho_types: verified member insert"
  on trabalho_types for insert to authenticated
  with check (exists (
    select 1 from members where auth_user_id = auth.uid() and status = 'verified'
  ));

create policy "trabalho_types: admin update"
  on trabalho_types for update to authenticated
  using (exists (
    select 1 from members where auth_user_id = auth.uid() and is_admin = true
  ));

-- ─── trabalhos ───────────────────────────────────────────────────────────────

create table trabalhos (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text,
  type_id       uuid references trabalho_types(id),
  year          int,
  discipline_id uuid references disciplines(id),
  created_by    uuid references members(id),
  created_at    timestamptz default now()
);

alter table trabalhos enable row level security;

create policy "trabalhos: authenticated read"
  on trabalhos for select to authenticated using (true);

create policy "trabalhos: verified member insert"
  on trabalhos for insert to authenticated
  with check (exists (
    select 1 from members where auth_user_id = auth.uid() and status = 'verified'
  ));

create policy "trabalhos: creator update"
  on trabalhos for update to authenticated
  using (created_by = (select id from members where auth_user_id = auth.uid()));

create policy "trabalhos: creator delete"
  on trabalhos for delete to authenticated
  using (created_by = (select id from members where auth_user_id = auth.uid()));

-- ─── trabalho_credits (junction) ─────────────────────────────────────────────

create table trabalho_credits (
  trabalho_id uuid references trabalhos(id) on delete cascade,
  member_id   uuid references members(id) on delete cascade,
  role        text,
  primary key (trabalho_id, member_id)
);

alter table trabalho_credits enable row level security;

create policy "trabalho_credits: authenticated read"
  on trabalho_credits for select to authenticated using (true);

create policy "trabalho_credits: creator insert"
  on trabalho_credits for insert to authenticated
  with check (exists (
    select 1 from trabalhos
    where id = trabalho_id
      and created_by = (select id from members where auth_user_id = auth.uid())
  ));

create policy "trabalho_credits: creator delete"
  on trabalho_credits for delete to authenticated
  using (exists (
    select 1 from trabalhos
    where id = trabalho_id
      and created_by = (select id from members where auth_user_id = auth.uid())
  ));
