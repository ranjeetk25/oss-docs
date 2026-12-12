import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";

const DOCS_ROOT = resolve(import.meta.dir, "..");
const OFFICE_ROOT = resolve(DOCS_ROOT, "../..");

function resolveRepoDir(name: string): string {
  const tree = join(OFFICE_ROOT, "trees", name, "main", "oss-polish");
  if (existsSync(tree)) return tree;
  const repo = join(OFFICE_ROOT, "repos", name);
  if (existsSync(repo)) return repo;
  throw new Error(`Repo ${name} not found in oss-office`);
}

function runTypedoc(cwd: string) {
  const proc = Bun.spawnSync(["bun", "run", "docs:api"], {
    cwd,
    stdio: ["inherit", "inherit", "inherit"],
  });
  if (proc.exitCode !== 0) {
    throw new Error(`typedoc failed in ${cwd}`);
  }
}

function sanitizeLinks(md: string): string {
  // Rewrite relative .md links inside TypeDoc output so Starlight resolves directory routes cleanly.
  return md.replace(/\]\(([^)#]+?)\.md(#[^)]+)?\)/g, (_m, target, hash = "") => {
    const clean = target.replace(/\/README$/, "/index");
    return `](${clean}/${hash})`.replace(/\/index\/(#|$)/, "/$1");
  });
}

function copyMarkdownTree(srcDir: string, dstDir: string, prefixTitle: string) {
  rmSync(dstDir, { recursive: true, force: true });
  mkdirSync(dstDir, { recursive: true });

  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      const rel = relative(srcDir, full);
      const out = join(dstDir, rel);
      if (entry.isDirectory()) {
        mkdirSync(out, { recursive: true });
        walk(full);
      } else if (entry.name.endsWith(".md")) {
        let content = readFileSync(full, "utf8");
        const isRootReadme = rel === "README.md";
        const outFile = isRootReadme ? join(dstDir, "index.md") : out;
        content = sanitizeLinks(content);
        if (!content.startsWith("---\n")) {
          const headingMatch = content.match(/^#\s+(.+)$/m);
          const rawTitle = headingMatch
            ? headingMatch[1]
                .replace(/\\([<>_*`[\]])/g, "$1")
                .replace(/[`*[\]]/g, "")
                .trim()
            : isRootReadme
              ? `${prefixTitle} API Reference`
              : basename(entry.name, ".md");
          content = `---\ntitle: ${JSON.stringify(rawTitle)}\n---\n\n${content}`;
        }
        writeFileSync(outFile, content);
      }
    }
  };

  walk(srcDir);
}

const logicFlowDir = resolveRepoDir("declarative-logic-flow");
console.log(`Generating API docs from ${logicFlowDir}...`);
runTypedoc(logicFlowDir);
copyMarkdownTree(
  join(logicFlowDir, "docs", "api"),
  join(DOCS_ROOT, "src", "content", "docs", "logic-flow", "api"),
  "declarative-logic-flow",
);

const schemaGridDir = resolveRepoDir("schema-grid");
console.log(`Generating API docs from ${schemaGridDir}...`);
runTypedoc(schemaGridDir);
copyMarkdownTree(
  join(schemaGridDir, "docs", "api"),
  join(DOCS_ROOT, "src", "content", "docs", "schema-grid", "api"),
  "Schema Grid",
);

console.log("API docs synced into src/content/docs/{logic-flow,schema-grid}/api/");
