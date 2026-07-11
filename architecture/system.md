# System architecture

VOYAGE begins as a modular monolith: one versioned Express API with domain ownership, plus separate media-processing workers. Viewer, partner, and admin experiences may share a repository, but their navigation and permission boundaries remain distinct.

## Runtime boundaries

1. Viewer web: discovery, playback, lists, profiles, and public collections.
2. Partner portal: approved projects, assets, rights documents, review, and reporting.
3. Admin console: catalog, rights, media status, editorial, partner, finance, and audit operations.
4. API: identity, catalog, playback, lists, rights, subscriptions, partner, editorial, and audit rules.
5. Media worker: probes source files, produces HLS, thumbnails, metadata, and quality-control outcomes.
6. Provider adapters: auth, object storage, CDN, email, payment, analytics, and monitoring.

Raw storage URLs are never public contracts. UI components do not call providers directly.
