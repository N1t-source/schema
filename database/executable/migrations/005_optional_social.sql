begin;

-- Optional growth layer. Do not enable merely to make the product look active.

create table voyage.title_ratings (
  profile_id uuid not null references voyage.viewer_profiles(id) on delete cascade,
  title_id uuid not null references voyage.titles(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (profile_id, title_id)
);
create index title_ratings_title_id_idx on voyage.title_ratings(title_id);

create table voyage.profile_follows (
  follower_profile_id uuid not null references voyage.viewer_profiles(id) on delete cascade,
  followed_profile_id uuid not null references voyage.viewer_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_profile_id, followed_profile_id),
  check (follower_profile_id <> followed_profile_id)
);
create index profile_follows_followed_idx on voyage.profile_follows(followed_profile_id);

create table voyage.collection_comments (
  id uuid primary key default uuidv7(),
  list_id uuid not null references voyage.user_lists(id) on delete cascade,
  author_profile_id uuid not null references voyage.viewer_profiles(id) on delete cascade,
  parent_comment_id uuid references voyage.collection_comments(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  status text not null default 'visible' check (status in ('visible', 'hidden', 'removed')),
  created_at timestamptz not null default now()
);
create index collection_comments_list_created_idx on voyage.collection_comments(list_id, created_at);
create index collection_comments_author_idx on voyage.collection_comments(author_profile_id);
create index collection_comments_parent_idx on voyage.collection_comments(parent_comment_id) where parent_comment_id is not null;

alter table voyage.title_ratings enable row level security;
alter table voyage.profile_follows enable row level security;
alter table voyage.collection_comments enable row level security;

commit;
