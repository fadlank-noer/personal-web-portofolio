# UI Font Scope — Top Bar Uses Site Default Font

## Rule

- `PageTopBar` (sticky top bar on standalone pages) **MUST use the site default
  font stack** (IBM Plex Sans via `global.css` `--font-sans`, with
  `-apple-system` fallbacks). Never style it with SF Pro Display.
- `SF Pro Display` (`.font-sf-pro`) is scoped to **page content BELOW the top
  bar only** (projects list rows, projects desc content). Apply the class on
  the content container — never on `<main>` or any ancestor of `PageTopBar`.
- Sidebar and other page chrome keep the site default font everywhere.
- Reason: App Store typography is for content; page chrome keeps the site's
  established look (user decision 2026-11-29).

## Promotion note

Not machine-checkable yet. If violated again, promote to a `verify/` check
that fails when `font-sf-pro` appears on a `<main>` element in any page file.
