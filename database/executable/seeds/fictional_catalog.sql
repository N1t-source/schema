begin;

insert into voyage.territories(code, name) values
  ('US', 'United States'), ('CA', 'Canada'), ('GB', 'United Kingdom')
on conflict (code) do nothing;

insert into voyage.genres(slug, name) values
  ('adventure', 'Adventure'), ('fantasy', 'Fantasy'), ('drama', 'Drama'),
  ('slice-of-life', 'Slice of Life'), ('science-fiction', 'Science Fiction')
on conflict (slug) do nothing;

insert into voyage.titles(slug, primary_title, logline, format, status, release_date, maturity_rating, origin_country_code) values
  ('astra-harbor', 'Astra Harbor', 'A dockworker maps constellations that appear beneath the sea.', 'series', 'published', '2026-01-18', 'TV-14', 'US'),
  ('last-kite-of-nami', 'The Last Kite of Nami', 'A storm carries a handmade kite beyond the edge of a remembered island.', 'film', 'published', '2025-09-12', 'PG', 'JP'),
  ('drums-beyond-the-sky', 'Drums Beyond the Sky', 'A young drummer discovers a road between ancestral cities in the clouds.', 'pilot', 'published', '2026-04-04', 'PG', 'GH')
on conflict (slug) do nothing;

commit;
