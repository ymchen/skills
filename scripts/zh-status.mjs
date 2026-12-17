#!/usr/bin/env node
// Compares zh-manifest.json with the upstream skills tree, so the matching -zh
// translation can be refreshed when the upstream skill changes.
//
//   node scripts/zh-status.mjs            human-readable report
//   node scripts/zh-status.mjs --check    exit 1 when a translation is pending
//   node scripts/zh-status.mjs --json     machine-readable report
//   node scripts/zh-status.mjs --write    record the current upstream state as synced
//   node scripts/zh-status.mjs --ref X    compare against ref X (default upstream/main)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const manifestPath = new URL("../zh-manifest.json", import.meta.url);
const argv = process.argv.slice(2);
const asJson = argv.includes("--json");
const check = argv.includes("--check");
const write = argv.includes("--write");
const refIndex = argv.indexOf("--ref");
const ref = refIndex === -1 ? "upstream/main" : argv[refIndex + 1];

function git(args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

function tryGit(args) {
  try {
    return git(args);
  } catch {
    return null;
  }
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

if (tryGit(["rev-parse", "--verify", "--quiet", ref]) === null) {
  console.error(`Unknown git ref "${ref}". Add the upstream remote first:`);
  console.error("  git remote add upstream https://github.com/mattpocock/skills.git");
  console.error("  git fetch upstream");
  process.exit(2);
}

const headSha = git(["rev-parse", ref]).trim();
const tree = git(["ls-tree", "-r", ref, "--", "skills"])
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const match = /^\d+ blob ([0-9a-f]+)\t(.+)$/.exec(line);
    return match ? { sha: match[1], file: match[2] } : null;
  })
  .filter(Boolean);

// A file is translated when it sits inside a skill directory, i.e. a directory
// that holds a SKILL.md. Bucket READMEs and the like are tracked but not translated.
const skillDirs = [...new Set(tree.filter((f) => f.file.endsWith("/SKILL.md")).map((f) => f.file.slice(0, -"/SKILL.md".length)))].sort();
const zhPathFor = (file) => {
  const dir = skillDirs.find((d) => file.startsWith(d + "/"));
  return dir ? dir + "-zh" + file.slice(dir.length) : null;
};

if (write) {
  const files = {};
  for (const { sha, file } of tree) files[file] = { sha, zh: zhPathFor(file) };
  const sorted = {};
  for (const key of Object.keys(files).sort()) sorted[key] = files[key];
  const next = {
    upstream: manifest.upstream,
    upstreamBranch: manifest.upstreamBranch,
    syncedCommit: headSha,
    syncedAt: new Date().toISOString().slice(0, 10),
    skills: skillDirs,
    files: sorted,
  };
  writeFileSync(manifestPath, JSON.stringify(next, null, 2) + "\n", "utf8");
  console.log(`zh-manifest.json now records ${ref}@${headSha.slice(0, 7)}: ${skillDirs.length} skills, ${tree.length} files.`);
  process.exit(0);
}

const added = [];
const modified = [];
const outOfScope = [];
const seen = new Set();

for (const { sha, file } of tree) {
  const zh = zhPathFor(file);
  const before = manifest.files[file];
  if (zh === null) {
    if (!before || before.sha !== sha) outOfScope.push({ file, change: before ? "modified" : "added" });
    continue;
  }
  seen.add(file);
  if (!before) added.push({ file, zh });
  else if (before.sha !== sha) modified.push({ file, zh: before.zh });
}

const removed = Object.entries(manifest.files)
  .filter(([file, entry]) => entry.zh !== null && !seen.has(file))
  .map(([file, entry]) => ({ file, zh: entry.zh }));

const pending = added.length + modified.length + removed.length;
const report = { ref, headSha, syncedCommit: manifest.syncedCommit, pending, added, modified, removed, outOfScope };

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const short = (sha) => sha.slice(0, 7);
  console.log(`Upstream ${ref}@${short(headSha)} vs zh-manifest.json@${short(manifest.syncedCommit)}`);
  console.log(`${skillDirs.length} skills, ${seen.size} files to translate.\n`);

  const section = (title, rows, render) => {
    if (rows.length === 0) return;
    console.log(`${title} (${rows.length})`);
    for (const row of rows) console.log("  " + render(row));
    console.log("");
  };

  section("Added upstream, no translation yet", added, (r) => `${r.file}\n    -> ${r.zh}`);
  section("Changed upstream, translation stale", modified, (r) => `${r.file}\n    -> ${r.zh}`);
  section("Removed upstream, translation orphaned", removed, (r) => `${r.file}\n    -> ${r.zh}`);
  section("Changed outside skill directories (no translation needed)", outOfScope, (r) => `${r.change.padEnd(8)} ${r.file}`);

  if (pending === 0) console.log("Translations are up to date.");
  else console.log(`${pending} file(s) need translation. See docs/zh/SYNC.md.`);
}

if (check && pending > 0) process.exit(1);
