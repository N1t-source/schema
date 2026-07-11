\set ON_ERROR_STOP on

do $$
declare
  expected_tables text[] := array[
    'accounts','viewer_profiles','titles','seasons','episodes','genres','title_genres',
    'user_lists','user_list_items','watch_progress','territories','license_agreements',
    'rights_windows','plans','subscriptions','media_assets','playback_packages',
    'subtitle_tracks','audio_tracks','partner_organizations','partner_members',
    'partner_applications','project_submissions','review_requests','processing_jobs',
    'collections','collection_items','editorial_slots','audit_logs','title_ratings',
    'profile_follows','collection_comments'
  ];
  missing text;
begin
  select string_agg(name, ', ')
  into missing
  from unnest(expected_tables) as name
  where to_regclass('voyage.' || name) is null;

  if missing is not null then
    raise exception 'Missing expected tables: %', missing;
  end if;
end $$;

select 'VOYAGE schema assertions passed' as result;
