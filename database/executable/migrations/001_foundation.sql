begin;

create schema if not exists voyage;

create table voyage.accounts (
  id uuid primary key default uuidv7(),
  auth_provider text not null,
  auth_subject text not null,
  email text not null,
  status text not null default 'active' check (status in ('active', 'suspended', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (auth_provider, auth_subject),
  unique (email)
);

create table voyage.viewer_profiles (
  id uuid primary key default uuidv7(),
  account_id uuid not null references voyage.accounts(id) on delete cascade,
  handle text not null,
  display_name text not null,
  avatar_url text,
  maturity_level text not null default 'standard' check (maturity_level in ('kids', 'teen', 'standard', 'unrestricted')),
  preferred_language text not null default 'en',
  personalization_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (handle),
  unique (account_id, id)
);
create index viewer_profiles_account_id_idx on voyage.viewer_profiles(account_id);

create table voyage.titles (
  id uuid primary key default uuidv7(),
  slug text not null unique,
  primary_title text not null,
  alternate_title text,
  logline text,
  synopsis text,
  format text not null check (format in ('series', 'film', 'short', 'pilot', 'special', 'anthology')),
  status text not null default 'draft' check (status in ('draft', 'review', 'scheduled', 'published', 'unpublished', 'expired')),
  release_date date,
  maturity_rating text,
  origin_country_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index titles_status_release_idx on voyage.titles(status, release_date desc);

create table voyage.seasons (
  id uuid primary key default uuidv7(),
  title_id uuid not null references voyage.titles(id) on delete cascade,
  season_number integer not null check (season_number > 0),
  display_title text,
  release_date date,
  unique (title_id, season_number)
);
create index seasons_title_id_idx on voyage.seasons(title_id);

create table voyage.episodes (
  id uuid primary key default uuidv7(),
  season_id uuid not null references voyage.seasons(id) on delete cascade,
  episode_number integer not null check (episode_number > 0),
  title text not null,
  synopsis text,
  duration_seconds integer check (duration_seconds > 0),
  release_at timestamptz,
  status text not null default 'draft' check (status in ('draft', 'processing', 'review', 'ready', 'published', 'unavailable')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (season_id, episode_number)
);
create index episodes_season_id_idx on voyage.episodes(season_id);
create index episodes_status_release_idx on voyage.episodes(status, release_at);

create table voyage.genres (
  id uuid primary key default uuidv7(),
  slug text not null unique,
  name text not null unique
);

create table voyage.title_genres (
  title_id uuid not null references voyage.titles(id) on delete cascade,
  genre_id uuid not null references voyage.genres(id) on delete cascade,
  primary key (title_id, genre_id)
);
create index title_genres_genre_id_idx on voyage.title_genres(genre_id);

create table voyage.user_lists (
  id uuid primary key default uuidv7(),
  owner_profile_id uuid not null references voyage.viewer_profiles(id) on delete cascade,
  name text not null,
  description text,
  visibility text not null default 'private' check (visibility in ('private', 'unlisted', 'public')),
  public_slug text,
  cover_title_id uuid references voyage.titles(id) on delete set null,
  system_key text check (system_key in ('my_list', 'watch_later') or system_key is null),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_profile_id, name),
  unique (owner_profile_id, system_key),
  unique (public_slug),
  check (visibility = 'private' or public_slug is not null)
);
create index user_lists_owner_profile_id_idx on voyage.user_lists(owner_profile_id);
create index user_lists_public_idx on voyage.user_lists(updated_at desc) where visibility = 'public';

create table voyage.user_list_items (
  id uuid primary key default uuidv7(),
  list_id uuid not null references voyage.user_lists(id) on delete cascade,
  title_id uuid not null references voyage.titles(id) on delete cascade,
  display_order integer not null check (display_order > 0),
  note text,
  created_at timestamptz not null default now(),
  unique (list_id, title_id),
  unique (list_id, display_order) deferrable initially immediate
);
create index user_list_items_list_id_idx on voyage.user_list_items(list_id);
create index user_list_items_title_id_idx on voyage.user_list_items(title_id);

create table voyage.watch_progress (
  profile_id uuid not null references voyage.viewer_profiles(id) on delete cascade,
  episode_id uuid not null references voyage.episodes(id) on delete cascade,
  progress_seconds integer not null default 0 check (progress_seconds >= 0),
  completed_at timestamptz,
  last_watched_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (profile_id, episode_id)
);
create index watch_progress_episode_id_idx on voyage.watch_progress(episode_id);
create index watch_progress_continue_idx on voyage.watch_progress(profile_id, last_watched_at desc) where completed_at is null;

alter table voyage.viewer_profiles enable row level security;
alter table voyage.user_lists enable row level security;
alter table voyage.user_list_items enable row level security;
alter table voyage.watch_progress enable row level security;

commit;
