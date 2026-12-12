import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://oss.ranjeetkumar.org",
  integrations: [
    starlight({
      title: "Ranjeet Kumar OSS",
      description:
        "Open-source TypeScript libraries: declarative-logic-flow and @ranjeetk25/schema-grid.",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/ranjeetk25",
        },
      ],
      sidebar: [
        {
          label: "Overview",
          items: [{ label: "Welcome", slug: "index" }],
        },
        {
          label: "declarative-logic-flow",
          items: [
            { label: "Getting Started", slug: "logic-flow" },
            { label: "Package Subpaths", slug: "logic-flow/subpaths" },
            {
              label: "Deadlines & Parity",
              slug: "logic-flow/deadlines-and-parity",
            },
            { label: "Live Releases & MCP", slug: "logic-flow/live-releases" },
            {
              label: "API Reference",
              autogenerate: { directory: "logic-flow/api" },
            },
          ],
        },
        {
          label: "Schema Grid",
          items: [
            { label: "Overview (6 Packages)", slug: "schema-grid" },
            { label: "AG Grid Binding", slug: "schema-grid/ag-grid" },
            { label: "Core", slug: "schema-grid/core" },
            { label: "Server (Drizzle / MySQL)", slug: "schema-grid/server" },
            { label: "Import / Export", slug: "schema-grid/io" },
            { label: "UI Kits (Mantine & shadcn)", slug: "schema-grid/ui-kits" },
            {
              label: "API Reference",
              autogenerate: { directory: "schema-grid/api" },
            },
          ],
        },
      ],
    }),
  ],
});
