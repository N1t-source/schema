begin;

create table voyage.partner_organizations (
  id uuid primary key default uuidv7(),
  name text not null,
  organization_type text not null check (organization_type in ('creator', 'studio', 'distributor', 'rights_holder')),
  status text not null default 'applicant' check (status in ('applicant', 'approved', 'paused', 'closed')),
  created_at timestamptz not null default now()
);

create table voyage.partner_members (
  organization_id uuid not null references voyage.partner_organizations(id) on delete cascade,
  account_id uuid not null references voyage.accounts(id) on delete cascade,
  role text not null check (role in ('member', 'manager', 'rights_manager', 'finance_viewer')),
  created_at timestamptz not null default now(),
  primary key (organization_id, account_id)
);
create index partner_members_account_id_idx on voyage.partner_members(account_id);

create table voyage.partner_applications (
  id uuid primary key default uuidv7(),
  applicant_account_id uuid not null references voyage.accounts(id) on delete restrict,
  applicant_type text not null check (applicant_type in ('creator', 'studio', 'distributor', 'rights_holder')),
  organization_name text,
  portfolio_url text,
  rights_statement text not null,
  status text not null default 'submitted' check (status in ('submitted', 'reviewing', 'approved', 'declined', 'withdrawn')),
  submitted_at timestamptz not null default now(),
  decided_at timestamptz
);
create index partner_applications_account_id_idx on voyage.partner_applications(applicant_account_id);
create index partner_applications_status_submitted_idx on voyage.partner_applications(status, submitted_at);

create table voyage.project_submissions (
  id uuid primary key default uuidv7(),
  organization_id uuid not null references voyage.partner_organizations(id) on delete cascade,
  working_title text not null,
  format text not null,
  rights_summary text not null,
  status text not null default 'draft' check (status in ('draft', 'submitted', 'rights_review', 'metadata_review', 'media_review', 'revision_requested', 'approved', 'scheduled', 'published', 'expired')),
  submitted_at timestamptz,
  updated_at timestamptz not null default now()
);
create index project_submissions_org_status_idx on voyage.project_submissions(organization_id, status);

create table voyage.review_requests (
  id uuid primary key default uuidv7(),
  submission_id uuid not null references voyage.project_submissions(id) on delete cascade,
  review_type text not null check (review_type in ('rights', 'metadata', 'media_quality', 'editorial')),
  status text not null default 'open' check (status in ('open', 'changes_requested', 'approved', 'closed')),
  assigned_account_id uuid references voyage.accounts(id) on delete set null,
  decision_note text,
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create index review_requests_submission_id_idx on voyage.review_requests(submission_id);
create index review_requests_queue_idx on voyage.review_requests(status, review_type, created_at);

create table voyage.processing_jobs (
  id uuid primary key default uuidv7(),
  source_asset_id uuid not null references voyage.media_assets(id) on delete restrict,
  job_type text not null check (job_type in ('probe', 'transcode_hls', 'thumbnails', 'subtitle_validate', 'quality_control')),
  status text not null default 'queued' check (status in ('queued', 'running', 'retrying', 'succeeded', 'failed', 'canceled')),
  priority smallint not null default 100,
  available_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz,
  attempt_count integer not null default 0 check (attempt_count >= 0),
  last_error_code text,
  created_at timestamptz not null default now()
);
create index processing_jobs_queue_idx on voyage.processing_jobs(priority, available_at) where status in ('queued', 'retrying');
create index processing_jobs_source_asset_id_idx on voyage.processing_jobs(source_asset_id);

alter table voyage.partner_organizations enable row level security;
alter table voyage.partner_members enable row level security;
alter table voyage.project_submissions enable row level security;

commit;
