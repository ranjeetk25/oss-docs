import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://oss.ranjeetkumar.org",
  integrations: [
    starlight({
      title: "Ranjeet Kumar OSS",
      description:
        "Setup and usage guides for declarative-logic-flow and @ranjeetk25/schema-grid.",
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
            { label: "Setup & Quick Start", slug: "logic-flow" },
            { label: "Usage Recipes", slug: "logic-flow/usage" },
            { label: "Integrations", slug: "logic-flow/integrations" },
          ],
        },
        {
          label: "Schema Grid",
          items: [
            { label: "Setup & Quick Start", slug: "schema-grid" },
            {
              label: "Client, Server & Import/Export",
              slug: "schema-grid/guides",
            },
            { label: "Live Demos", slug: "schema-grid/demos" },
          ],
        },
      ],
    }),
  ],
});
