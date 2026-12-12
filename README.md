# oss-docs

Unified documentation and interactive demo hub for `ranjeetk25` open-source packages, hosted at <https://oss.ranjeetkumar.org>.

Built with [Astro Starlight](https://starlight.astro.build/) and deployed to Cloudflare Workers Static Assets via `wrangler`.

## Contents

- `/logic-flow/` — Guides & TypeDoc API reference for [`declarative-logic-flow`](https://github.com/ranjeetk25/declarative-logic-flow)
- `/schema-grid/` — Guides & TypeDoc API reference for all 6 [`@ranjeetk25/schema-grid-*`](https://github.com/ranjeetk25/schema-grid) packages
- `/demos/mantine/` — Live Storybook for `@ranjeetk25/schema-grid-ui-mantine` + `ag-grid`
- `/demos/shadcn/` — Live Storybook for `@ranjeetk25/schema-grid-ui-shadcn`

## Commands

```sh
bun install
bun run dev     # local Starlight dev server
bun run build   # sync TypeDoc APIs + Astro build + Storybook bundles
bun run deploy  # one-command build & Cloudflare deploy via wrangler
```
