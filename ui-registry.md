# VOYAGE Founder Atlas UI Registry

Baseline captured after the UI/UX Pro Max refresh on July 11, 2026. New components should use the semantic tokens in `app/globals.css` and the shadcn-style primitives in `components/ui`.

**2026-07-11 lightweight-migration pass:** ran a `ui-ux-pro-max` audit against the existing dark/OLED design system (it already matches the recommended pattern closely: near-identical primary green, dark navy background, Inter/system sans body). Applied targeted, dependency-free fixes rather than a rewrite: bumped all sub-10px micro-label font sizes (7–9px → 10–11px) for legibility, added a 44px min-height touch target to the sidebar nav links, and added a keyboard-focusable skip-to-content link. The rich interactive sections (node graph, governance simulator, state navigator, skill tree) were left structurally unchanged — they were already built on the shadcn-style primitives below and didn't need replacing.

### Button

File: `components/ui/Button.tsx`

| Property | Pattern |
| --- | --- |
| Background | `--primary` for primary; transparent for outline/ghost |
| Border | `1px solid transparent`; `--border` for outline |
| Border radius | `10px` |
| Text | 11–12px, 650 weight; foreground or primary-foreground |
| Spacing | 44px minimum height; 8px icon gap; 12–18px horizontal padding |
| Hover state | Slight lift, stronger background/border |
| Shadow | Soft green lift on primary |
| Accent usage | `--primary` (#22c55e) for the main action |

**Pattern notes:** Every interactive button must expose a visible focus ring and a 44px touch target. Use Lucide icons instead of text glyphs for directional or structural actions.

### Card

File: `components/ui/Card.tsx`

| Property | Pattern |
| --- | --- |
| Background | `rgba(21, 21, 45, .72)` or the semantic `--card` token |
| Border | `1px solid var(--border)` |
| Border radius | `12px` |
| Text | `--foreground` primary; `--muted-foreground` supporting |
| Spacing | Context-specific; default content padding 24px |
| Hover state | Border brightens and card lifts by 1–2px when interactive |
| Shadow | `0 16px 50px rgba(0, 0, 0, .18)` for grouped panels |
| Accent usage | Accent color is applied to icons, badges, or a single edge—not the whole surface |

**Pattern notes:** Cards are quiet containers. Keep one message per card and preserve the midnight surface contrast against the OLED background.

### Badge

File: `components/ui/Badge.tsx`

| Property | Pattern |
| --- | --- |
| Background | Low-opacity semantic accent surface |
| Border | 1px solid accent at 25–30% opacity |
| Border radius | `999px` |
| Text | 10px, 700 weight, uppercase, tracked |
| Spacing | 28px minimum height; 10px horizontal padding |
| Hover state | None unless the badge is made interactive |
| Shadow | None |
| Accent usage | Success uses `--primary`; neutral uses violet/indigo |

### Input

File: `components/ui/Input.tsx`

| Property | Pattern |
| --- | --- |
| Background | `rgba(15, 15, 35, .9)` |
| Border | `1px solid var(--input)` |
| Border radius | `10px` |
| Text | 14px foreground; muted placeholder |
| Spacing | 44px minimum height; 10px vertical, 14px horizontal padding |
| Hover state | Border remains calm; focus is the primary state |
| Shadow | 3px semantic ring on focus |
| Accent usage | `--ring` / `--primary` for focus |

**Pattern notes:** Inputs must always have an accessible label or an explicit `aria-label`, and must not rely on placeholder text alone.

