# VOYAGE Founder Atlas UI Registry

**2026-07-11 light reskin:** replaced the dark/OLED theme with a flat, light "data dashboard" design system matching a reference site's tokens (navy/blue/amber on white). Fira Code (headings/eyebrows, via `next/font/google`, class `.font-display`) + Fira Sans (body, default) replaced the system-sans stack. All 11 page sections were split out of the former single `app/AtlasApp.tsx` into standalone components under `components/sections/*.tsx`, each composing the primitives below with Tailwind utility classes — no more bespoke per-section CSS in `app/globals.css`, which now only holds tokens, the shell (sidebar/mobile header), and a couple of shared helper classes (`.section-pad`, `.panel-section`, `.font-display`, `.skip-link`). No new runtime dependencies were added (no Radix) to keep the project lightweight.

Design tokens (`app/globals.css` `:root`): `--background #f8fafc`, `--foreground #1e3a8a`, `--card #fff`, `--primary #1e40af`, `--secondary #3b82f6`, `--accent #d97706`, `--muted #e9eef6`, `--muted-foreground #475569`, `--border #dbeafe`, `--radius .625rem`, plus categorical `--chart-1..5` for pillar/node tone groupings (cyan→chart-1, coral→chart-2, violet→chart-4, gold→chart-5).

New components must reuse these tokens via Tailwind arbitrary values (e.g. `bg-[var(--card)]`, `border-[var(--border)]`) — never hardcode hex colors — and must not reintroduce gradients, blur/glow effects, or `color-mix` glow borders; the design language is flat surfaces with thin 1px borders.

### Button

File: `components/ui/Button.tsx`

| Property | Pattern |
| --- | --- |
| Background | `--primary` for primary; `--secondary` for secondary; transparent for outline/ghost |
| Border | `1px solid var(--border)` for outline; transparent otherwise |
| Border radius | `var(--radius)` (10px) |
| Text | 12–14px, medium weight |
| Spacing | 40–48px height by size variant; 8px icon gap |
| Hover state | Background/border shift only — no lift/transform |
| Shadow | None |
| Accent usage | `--primary` (#1e40af) for the main action |

**Pattern notes:** Every interactive button must expose a visible focus ring and a ≥40px touch target. Use Lucide icons instead of text glyphs for directional or structural actions.

### Card

File: `components/ui/Card.tsx`

| Property | Pattern |
| --- | --- |
| Background | `--card` (#fff) |
| Border | `1px solid var(--border)` |
| Border radius | `var(--radius)` |
| Text | `--foreground` primary; `--muted-foreground` supporting |
| Spacing | Context-specific; default content padding 24–28px |
| Hover state | Border shifts to `--primary` on interactive cards; optional subtle `shadow-sm` — nothing more |
| Shadow | None by default |
| Accent usage | Applied to icons, badges, or a single edge (e.g. `border-t-4`) — not the whole surface |

**Pattern notes:** Cards are flat, quiet containers. Keep one message per card.

### Badge

File: `components/ui/Badge.tsx`

| Property | Pattern |
| --- | --- |
| Background | Low-opacity semantic surface (muted/blue/emerald depending on variant) |
| Border | 1px solid, matching variant |
| Border radius | `999px` |
| Text | 10px, 700 weight, uppercase, tracked |
| Spacing | 28px minimum height; 10px horizontal padding |
| Hover state | None unless the badge is made interactive |
| Accent usage | `success` variant uses emerald (semantic, not brand); `secondary` uses `--secondary` |

### Input

File: `components/ui/Input.tsx`

| Property | Pattern |
| --- | --- |
| Background | White |
| Border | `1px solid var(--input)` |
| Border radius | `var(--radius)` |
| Text | 14px foreground; slate placeholder |
| Spacing | 44px minimum height; 14px horizontal padding |
| Hover state | Border remains calm; focus is the primary state |
| Shadow | Focus ring via `outline` on `--ring` |

**Pattern notes:** Inputs must always have an accessible label or an explicit `aria-label`, and must not rely on placeholder text alone.

### SectionHeading

File: `components/sections/SectionHeading.tsx`

Every page section starts with `<SectionHeading eyebrow title copy />` — a two-column (desktop) eyebrow + title/copy block. Reuse this rather than hand-rolling heading markup per section.
