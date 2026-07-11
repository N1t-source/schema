# Legacy-to-target mapping

| Legacy | Target | Treatment |
|---|---|---|
| `user_tb` | `accounts` + managed auth subject | Never migrate `password_hash` into product auth |
| `user_profile` | `viewer_profiles` | Preserve public handle after collision review |
| `anime` | `titles` | Generalize films, shorts, pilots, series, specials |
| `seasons` | `seasons` | Direct structural mapping |
| `episodes` | `episodes` + media domains | Move `video_url` out of episode contract |
| `genres`, `anime_genres` | `genres`, `title_genres` | Rename join ownership |
| `user_list`, `user_list_item` | `user_lists`, `user_list_items` | Add private/unlisted/public visibility and share slug |
| `favorites` | system list items | Consolidate duplicate list concepts |
| `watch_history`, `recently_watched` | `watch_progress` + event/projection model | Define one source of truth |
| `subscriptions` | plans + subscriptions + entitlements | Separate billing state from playback rights |
| social tables | optional V5 growth schema | Defer comments, follows, feeds, and ratings |

The supplied dump stays unchanged under `database/legacy/`.
