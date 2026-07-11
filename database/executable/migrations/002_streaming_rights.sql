begin;

create table voyage.territories (
  code text primary key check (char_length(code) between 2 and 3),
  name text not null
);

create table voyage.license_agreements (
  id uuid primary key default uuidv7(),
  internal_reference text not null unique,
  licensor_name text not null,
  agreement_status text not null check (agreement_status in ('draft', 'executed', 'expired', 'terminated')),
  executed_at timestamptz,
  document_storage_key text,
  created_at timestamptz not null default now()
);

create table voyage.rights_windows (
  id uuid primary key default uuidv7(),
  agreement_id uuid not null references voyage.license_agreements(id) on delete restrict,
  title_id uuid references voyage.titles(id) on delete cascade,
  episode_id uuid references voyage.episodes(id) on delete cascade,
  territory_code text not null references voyage.territories(code) on delete restrict,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  monetization_mode text not null check (monetization_mode in ('avod', 'svod', 'tvod', 'free', 'promo')),
  platform_scope text not null default 'web' check (platform_scope in ('web', 'mobile', 'tv', 'all')),
  language_codes text[] not null default '{}',
  exclusive boolean not null default false,
  check ((title_id is not null) <> (episode_id is not null)),
  check (ends_at > starts_at)
);
create index rights_windows_agreement_id_idx on voyage.rights_windows(agreement_id);
create index rights_windows_title_id_idx on voyage.rights_windows(title_id) where title_id is not null;
create index rights_windows_episode_id_idx on voyage.rights_windows(episode_id) where episode_id is not null;
create index rights_windows_entitlement_idx on voyage.rights_windows(territory_code, starts_at, ends_at);

create table voyage.plans (
  id uuid primary key default uuidv7(),
  code text not null unique,
  name text not null,
  active boolean not null default true,
  max_quality text not null default '1080p',
  ads_enabled boolean not null default true
);

create table voyage.subscriptions (
  id uuid primary key default uuidv7(),
  account_id uuid not null references voyage.accounts(id) on delete cascade,
  plan_id uuid not null references voyage.plans(id) on delete restrict,
  status text not null check (status in ('trialing', 'active', 'past_due', 'canceled', 'expired')),
  provider_customer_reference text,
  provider_subscription_reference text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);
create index subscriptions_account_status_idx on voyage.subscriptions(account_id, status);
create index subscriptions_plan_id_idx on voyage.subscriptions(plan_id);

create table voyage.media_assets (
  id uuid primary key default uuidv7(),
  episode_id uuid references voyage.episodes(id) on delete cascade,
  asset_type text not null check (asset_type in ('source_video', 'hls_rendition', 'subtitle', 'audio', 'poster', 'backdrop', 'thumbnail', 'document')),
  storage_namespace text not null,
  storage_key text not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'ready', 'failed', 'quarantined')),
  media_type text,
  byte_size bigint check (byte_size >= 0),
  checksum_sha256 text,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  unique (storage_namespace, storage_key)
);
create index media_assets_episode_id_idx on voyage.media_assets(episode_id);
create index media_assets_status_type_idx on voyage.media_assets(status, asset_type);

create table voyage.playback_packages (
  id uuid primary key default uuidv7(),
  episode_id uuid not null references voyage.episodes(id) on delete cascade,
  manifest_storage_key text not null,
  token_policy text not null default 'signed' check (token_policy in ('signed', 'drm', 'public_demo')),
  status text not null default 'review' check (status in ('review', 'ready', 'disabled')),
  qc_passed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (episode_id)
);
create index playback_packages_episode_id_idx on voyage.playback_packages(episode_id);

create table voyage.subtitle_tracks (
  id uuid primary key default uuidv7(),
  playback_package_id uuid not null references voyage.playback_packages(id) on delete cascade,
  language_code text not null,
  label text not null,
  storage_key text not null,
  hearing_impaired boolean not null default false,
  forced boolean not null default false,
  is_default boolean not null default false,
  unique (playback_package_id, language_code, label)
);
create index subtitle_tracks_package_id_idx on voyage.subtitle_tracks(playback_package_id);

create table voyage.audio_tracks (
  id uuid primary key default uuidv7(),
  playback_package_id uuid not null references voyage.playback_packages(id) on delete cascade,
  language_code text not null,
  label text not null,
  codec text,
  channels text,
  is_default boolean not null default false,
  unique (playback_package_id, language_code, label)
);
create index audio_tracks_package_id_idx on voyage.audio_tracks(playback_package_id);

commit;
