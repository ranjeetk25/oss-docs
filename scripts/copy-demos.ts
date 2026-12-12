import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const DOCS_ROOT = resolve(import.meta.dir, "..");
const OFFICE_ROOT = resolve(DOCS_ROOT, "../..");
const distDir = join(DOCS_ROOT, "dist");

function resolveRepoDir(name: string): string {
  const tree = join(OFFICE_ROOT, "trees", name, "main", "oss-polish");
  if (existsSync(tree)) return tree;
  const repo = join(OFFICE_ROOT, "repos", name);
  if (existsSync(repo)) return repo;
  throw new Error(`Repo ${name} not found in oss-office`);
}

const schemaGridDir = resolveRepoDir("schema-grid");
const demosDir = join(distDir, "demos");
rmSync(demosDir, { recursive: true, force: true });
mkdirSync(demosDir, { recursive: true });

for (const [app, target] of [
  ["storybook", "mantine"],
  ["storybook-shadcn", "shadcn"],
] as const) {
  const appDir = join(schemaGridDir, "apps", app);
  if (!existsSync(join(appDir, "package.json"))) continue;
  console.log(`Building apps/${app} Storybook...`);
  const proc = Bun.spawnSync(["bun", "run", "build-storybook"], {
    cwd: appDir,
    stdio: ["inherit", "inherit", "inherit"],
  });
  if (proc.exitCode !== 0) {
    throw new Error(`build-storybook failed in ${appDir}`);
  }
  const staticOut = join(appDir, "storybook-static");
  cpSync(staticOut, join(demosDir, target), { recursive: true });
  console.log(`Copied ${app} -> dist/demos/${target}/`);
}
