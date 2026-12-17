#!/usr/bin/env node
// Checks that the -zh translations still line up with zh-manifest.json: every
// upstream skill has a -zh directory, every manifest entry has its file, every
// -zh SKILL.md is named "<skill>-zh", and no translated file is orphaned.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const manifest = JSON.parse(readFileSync(join(root, "zh-manifest.json"), "utf8"));
const failures = [];
const rel = (p) => relative(root, p).replaceAll("\\", "/");

// The manifest's own `name` line, read without a YAML dependency: a skill's
// name is always a plain scalar on its own line.
function frontmatterName(file) {
  const match = readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const line = match[1].split(/\r?\n/).find((l) => l.startsWith("name:"));
  if (!line) return null;
  return line.slice("name:".length).trim().replace(/^["']|["']$/g, "");
}

// 1. Every declared skill has its -zh directory with a SKILL.md.
for (const dir of manifest.skills) {
  const zhDir = join(root, dir + "-zh");
  if (!existsSync(zhDir)) failures.push(`${dir}-zh: missing directory`);
  else if (!existsSync(join(zhDir, "SKILL.md"))) failures.push(`${dir}-zh: missing SKILL.md`);
}

// 2. Every manifest entry has its translated file, and every -zh SKILL.md is named for it.
for (const [file, entry] of Object.entries(manifest.files)) {
  if (entry.zh === null) continue;
  const zhPath = join(root, entry.zh);
  if (!existsSync(zhPath)) {
    failures.push(`${entry.zh}: missing (translates ${file})`);
    continue;
  }
  if (!entry.zh.endsWith("/SKILL.md")) continue;
  const expected = entry.zh.split("/").at(-2);
  const actual = frontmatterName(zhPath);
  if (actual !== expected) failures.push(`${entry.zh}: name is ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}

// 3. No translated file outside the manifest.
const known = new Set(Object.values(manifest.files).filter((e) => e.zh !== null).map((e) => e.zh));
for (const dir of manifest.skills) {
  const zhDir = join(root, dir + "-zh");
  if (!existsSync(zhDir)) continue;
  const walk = (abs) => {
    for (const name of readdirSync(abs)) {
      const child = join(abs, name);
      if (statSync(child).isDirectory()) walk(child);
      else if (!known.has(rel(child))) failures.push(`${rel(child)}: not in zh-manifest.json`);
    }
  };
  walk(zhDir);
}

// 4. The manifest's skill list matches the upstream tree, when it is fetched.
try {
  const tree = execFileSync("git", ["ls-tree", "-r", `upstream/${manifest.upstreamBranch}`, "--", "skills"], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  const upstreamDirs = [
    ...new Set(
      tree
        .split("\n")
        .filter((line) => line.endsWith("/SKILL.md"))
        .map((line) => line.split("\t")[1].slice(0, -"/SKILL.md".length)),
    ),
  ].sort();
  const declared = new Set(manifest.skills);
  for (const dir of upstreamDirs) if (!declared.has(dir)) failures.push(`${dir}: upstream skill missing from zh-manifest.json`);
  for (const dir of declared) if (!upstreamDirs.includes(dir)) failures.push(`${dir}: in zh-manifest.json but no longer upstream`);
} catch {
  console.warn(`upstream/${manifest.upstreamBranch} is not fetched, skipping the upstream comparison.`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  console.error(`\n${failures.length} zh translation consistency error(s).`);
  process.exit(1);
}
console.log(`All ${manifest.skills.length} -zh translations line up with zh-manifest.json.`);
