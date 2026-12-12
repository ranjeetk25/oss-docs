# oss-docs

Setup and usage documentation + live Storybook demos for `ranjeetk25` open-source packages, hosted at <https://oss.ranjeetkumar.org>.

Built with [Astro Starlight](https://starlight.astro.build/) and deployed to Cloudflare Workers Static Assets via `wrangler`.

## Contents

- `/logic-flow/` — Setup, quick start, usage recipes, and integrations for [`declarative-logic-flow`](https://github.com/ranjeetk25/declarative-logic-flow)
- `/schema-grid/` — Setup, client/server wiring, and import/export guides for [`@ranjeetk25/schema-grid-*`](https://github.com/ranjeetk25/schema-grid)
- `/demos/mantine/` — Live Storybook for `@ranjeetk25/schema-grid-ui-mantine` + `ag-grid`
- `/demos/shadcn/` — Live Storybook for `@ranjeetk25/schema-grid-ui-shadcn`

## Commands

```sh
bun install
bun run dev     # local Starlight dev server
bun run build   # Astro build + Storybook bundles
bun run deploy  # one-command build & Cloudflare deploy via wrangler
```
