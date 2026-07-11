begin;

create table voyage.collections (
  id uuid primary key default uuidv7(),
  slug text not null unique,
  name text not null,
  description text,
  collection_type text not null check (collection_type in ('editorial', 'dynamic', 'partner_spotlight', 'festival')),
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published', 'archived')),
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at > starts_at)
);

create table voyage.collection_items (
  collection_id uuid not null references voyage.collections(id) on delete cascade,
  title_id uuid not null references voyage.titles(id) on delete cascade,
  display_order integer not null check (display_order > 0),
  artwork_asset_id uuid references voyage.media_assets(id) on delete set null,
  primary key (collection_id, title_id),
  unique (collection_id, display_order) deferrable initially immediate
);
create index collection_items_title_id_idx on voyage.collection_items(title_id);

create table voyage.editorial_slots (
  id uuid primary key default uuidv7(),
  surface text not null check (surface in ('public_home', 'viewer_home', 'explore', 'festival_room')),
  slot_key text not null,
  collection_id uuid not null references voyage.collections(id) on delete restrict,
  territory_code text references voyage.territories(code) on delete restrict,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  display_order integer not null check (display_order > 0),
  check (ends_at > starts_at)
);
create index editorial_slots_surface_window_idx on voyage.editorial_slots(surface, starts_at, ends_at);
create index editorial_slots_collection_id_idx on voyage.editorial_slots(collection_id);

create table voyage.audit_logs (
  id uuid primary key default uuidv7(),
  actor_account_id uuid references voyage.accounts(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  request_id text,
  before_state jsonb,
  after_state jsonb,
  created_at timestamptz not null default now()
);
create index audit_logs_entity_idx on voyage.audit_logs(entity_type, entity_id, created_at desc);
create index audit_logs_actor_idx on voyage.audit_logs(actor_account_id, created_at desc);

revoke all on schema voyage from public;
revoke all on all tables in schema voyage from public;

commit;
