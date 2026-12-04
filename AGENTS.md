# AGENTS.md

Source for [**synapticism.com**](https://synapticism.com): a dev blog, tech notebook, and creative coding project.

Vocabulary is fixed. Read [`.claude/glossary.md`](.claude/glossary.md) before naming things in code or in prose.

Add a line here only when an agent cannot see it in the repo or work it out quickly.

## Commands

`package.json` holds the scripts. The ones with a catch:

- `pnpm check` reports, `pnpm fix` mutates. Run `fix` once after a chunk of work, not repeatedly.
- Neither touches MDX. Content linting is separate: `pnpm check-content` and `pnpm fix-content`.
- `pnpm build` is a pipeline. `astro build` on its own skips OG image generation. It runs no type check: `pnpm check` is the gate, and `deploy-site` runs it unless given `--skip-check`.
- `pnpm test-e2e` and its `@smoke` subset, `pnpm test-e2e-smoke`, run against `dist/`, so build first; `pnpm test-e2e-dev` runs against the dev server instead. All sit outside `check`; `deploy-site` runs the smoke subset unless given `--skip-smoke`.

## Conventions

- Import from `src/` through the `#` alias, declared in `package.json` `imports` rather than `tsconfig.json`
- Leave a blank line after a declaration block
- Client storage keys (localStorage, sessionStorage, IndexedDB) take the `syn-` prefix in kebab-case and live in a constants file, never as a literal at the call site; a pre-paint inline script receives them through `define:vars`

## Styling

- `main.css` scans `components/`, `layouts/` and `pages/` only; a directory left off that list gets no utilities. A sheet compiled on its own (lab `?inline`, Pagefind `?url`) keeps the Tailwind default tokens it reads only through its `@source` line there.
- Lab CSS bypasses Tailwind: plain CSS shipped through `?inline`, unlayered so it outranks the prose around it, with raw media queries since `@variant` is unavailable. A Lab's root carries `not-prose`.
- Icons are `<symbol id="icon:…">`s in `main-sprites.astro`, its header naming each Iconify source, drawn as `<svg aria-hidden="true" height width><use href="#icon:…"></use></svg>`; a new one joins the Inventory's Icons Specimen.

## Content

`packages/content` is a separate private repository, nested here and gitignored whole, so `git clean -xdf` deletes it outright, its own `.git` included. Its rules are in `packages/content/AGENTS.md`.

- Adding a component to `autoImport()` in `astro.config.ts` means adding its props to `MDXProvidedComponents` in `packages/content/global.d.ts`; an mdast plugin injects the imports, so the MDX language server cannot see them.
- A lab `.astro` module imported from MDX needs declaring in `packages/content/astro-modules.d.ts`.
