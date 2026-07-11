# Executable PostgreSQL schema

Target: PostgreSQL 18, using built-in `uuidv7()` identifiers. Migrations are ordered, forward-only scaffold files. They have not been applied to a live database.

Run with `psql` from this directory using `schema.sql`, then optionally load `seeds/fictional_catalog.sql` and run `tests/assertions.sql`.

Design rules: lowercase identifiers, `timestamptz`, indexed foreign keys, explicit check constraints, least-privilege roles, and row-level security on viewer- and partner-owned data.
