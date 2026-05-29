-- ============================================================
-- ENUMS
-- ============================================================
create type user_role as enum ('student', 'admin');
create type proficiency_level as enum ('beginner', 'intermediate', 'advanced');
create type achievement_type as enum ('hackathon', 'award', 'publication', 'other');

-- ============================================================
-- PROFILES
-- ============================================================
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  full_name text,
  email text not null,
  avatar_url text,
  bio text,
  phone text,
  linkedin_url text,
  github_url text,
  cgpa numeric(3,2),
  college text,
  department text,
  graduation_year int,
  role user_role not null default 'student',
  profile_completeness int default 0,
  is_verified bool default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- SKILLS
-- ============================================================
create table skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  category text,
  proficiency proficiency_level default 'beginner',
  created_at timestamptz default now()
);

-- ============================================================
-- PROJECTS
-- ============================================================
create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  description text,
  tech_stack text[] default '{}',
  github_url text,
  live_url text,
  thumbnail_url text,
  is_approved bool default false,
  created_at timestamptz default now()
);

-- ============================================================
-- CERTIFICATES
-- ============================================================
create table certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  issuer text,
  issue_date date,
  expiry_date date,
  credential_url text,
  file_url text,
  is_approved bool default false,
  created_at timestamptz default now()
);

-- ============================================================
-- ACHIEVEMENTS
-- ============================================================
create table achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  description text,
  date date,
  type achievement_type default 'other',
  proof_url text,
  is_approved bool default false,
  created_at timestamptz default now()
);

-- ============================================================
-- EDUCATION
-- ============================================================
create table education (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  institution text not null,
  degree text,
  field_of_study text,
  start_year int,
  end_year int,
  cgpa numeric(3,2)
);

-- ============================================================
-- EXPERIENCE
-- ============================================================
create table experience (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  company text not null,
  role text not null,
  description text,
  start_date date,
  end_date date,
  is_current bool default false
);

-- ============================================================
-- RESUME SNAPSHOT
-- ============================================================
create table resume_data (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references profiles(id) on delete cascade,
  snapshot jsonb,
  last_generated timestamptz default now()
);

-- ============================================================
-- AUTO-UPDATE updated_at ON PROFILES
-- ============================================================
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute function update_updated_at();

-- ============================================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, email, username, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'student')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table profiles enable row level security;
alter table skills enable row level security;
alter table projects enable row level security;
alter table certificates enable row level security;
alter table achievements enable row level security;
alter table education enable row level security;
alter table experience enable row level security;
alter table resume_data enable row level security;

-- PROFILES
create policy "Public profiles are viewable by everyone"
  on profiles for select using (true);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- SKILLS
create policy "Skills viewable by everyone"
  on skills for select using (true);

create policy "Students manage own skills"
  on skills for all using (auth.uid() = user_id);

-- PROJECTS
create policy "Approved projects viewable by everyone"
  on projects for select using (is_approved = true or auth.uid() = user_id);

create policy "Students manage own projects"
  on projects for all using (auth.uid() = user_id);

create policy "Admins can update projects"
  on projects for update using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- CERTIFICATES
create policy "Approved certs viewable by everyone"
  on certificates for select using (is_approved = true or auth.uid() = user_id);

create policy "Students manage own certificates"
  on certificates for all using (auth.uid() = user_id);

create policy "Admins can update certificates"
  on certificates for update using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- ACHIEVEMENTS
create policy "Approved achievements viewable by everyone"
  on achievements for select using (is_approved = true or auth.uid() = user_id);

create policy "Students manage own achievements"
  on achievements for all using (auth.uid() = user_id);

create policy "Admins can update achievements"
  on achievements for update using (
    exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );

-- EDUCATION
create policy "Education viewable by everyone"
  on education for select using (true);

create policy "Students manage own education"
  on education for all using (auth.uid() = user_id);

-- EXPERIENCE
create policy "Experience viewable by everyone"
  on experience for select using (true);

create policy "Students manage own experience"
  on experience for all using (auth.uid() = user_id);

-- RESUME DATA
create policy "Students view own resume"
  on resume_data for select using (auth.uid() = user_id);

create policy "Students manage own resume"
  on resume_data for all using (auth.uid() = user_id);

-- ============================================================
-- STORAGE BUCKETS (run in Supabase dashboard or via CLI)
-- ============================================================
-- insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true);
-- insert into storage.buckets (id, name, public) values ('certificates', 'certificates', false);
-- insert into storage.buckets (id, name, public) values ('project-thumbnails', 'project-thumbnails', true);
-- insert into storage.buckets (id, name, public) values ('resumes', 'resumes', false);
