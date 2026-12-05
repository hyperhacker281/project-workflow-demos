#!/usr/bin/env node
// Track what the backend team changed, so the frontend can be wired to it.
//
//   npm run backend:changes            what changed since you last ran it
//   npm run backend:changes -- --all   everything not yet in your branch
//   npm run backend:changes -- --branch=main   endpoint report for another branch
//   npm run backend:changes -- --no-fetch      skip `git fetch` (offline)
//
// It only reads: it fetches from origin, never merges, pushes or switches branches.
// The "last checked" commit per branch is kept in .git/backend-watch.json (not committed).

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];

const SHOW_ALL = flag("all");
const NO_FETCH = flag("no-fetch");
const REPORT_BRANCH = option("branch") ?? "backend";
const SKIP_BRANCHES = new Set(["HEAD", "frontend"]);
const BACKEND = "municipal-backend";
const WATCHED_PATHS = [`${BACKEND}/app/api`, `${BACKEND}/app/schemas`, `${BACKEND}/API_STRUCTURE.md`];

const color = process.stdout.isTTY
  ? { b: (s) => `\x1b[1m${s}\x1b[0m`, g: (s) => `\x1b[32m${s}\x1b[0m`, y: (s) => `\x1b[33m${s}\x1b[0m`, d: (s) => `\x1b[2m${s}\x1b[0m` }
  : { b: String, g: String, y: String, d: String };

function git(...gitArgs) {
  return execFileSync("git", gitArgs, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}
function tryGit(...gitArgs) {
  try {
    return git(...gitArgs);
  } catch {
    return null;
  }
}

const root = execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" }).trim();
const statePath = join(git("rev-parse", "--absolute-git-dir"), "backend-watch.json");
const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : {};

if (!NO_FETCH) {
  process.stdout.write(color.d("Fetching origin… "));
  try {
    git("fetch", "--prune", "--quiet", "origin");
    console.log(color.d("done"));
  } catch (e) {
    console.log(color.y(`failed (${e.stderr?.toString().trim() || e.message}); using last fetched data`));
  }
}

const current = git("rev-parse", "--abbrev-ref", "HEAD");
const branches = git("for-each-ref", "--format=%(refname:strip=3)", "refs/remotes/origin")
  .split("\n")
  .filter((b) => b && !SKIP_BRANCHES.has(b) && b !== current);

console.log(color.b(`\nBackend changes not yet in your branch (${current})`));
console.log(color.d(SHOW_ALL ? "showing everything" : "showing what is new since your last check; --all for everything"));

const newState = { ...state };
for (const branch of branches) {
  const ref = `origin/${branch}`;
  const tip = git("rev-parse", ref);
  const since = !SHOW_ALL && state[branch] && tryGit("cat-file", "-e", state[branch]) !== null ? state[branch] : "HEAD";
  newState[branch] = tip;

  const log = git("log", "--format=%h  %an, %ar  %s", `${since}..${ref}`, "--", BACKEND);
  const files = git("diff", "--name-status", `HEAD...${ref}`, "--", ...WATCHED_PATHS);
  if (!log && (!files || since !== "HEAD")) {
    console.log(`\n${color.b(branch)}  ${color.d("nothing new")}`);
    continue;
  }
  console.log(`\n${color.b(branch)}`);
  if (log) log.split("\n").forEach((l) => console.log(`  ${l}`));
  if (files) {
    console.log(color.d("  API / schema files that differ from your branch:"));
    files.split("\n").forEach((l) => {
      const [st, path] = l.split("\t");
      const label = { A: "added   ", M: "changed ", D: "deleted " }[st[0]] ?? `${st}       `;
      console.log(`    ${label}${path.replace(`${BACKEND}/`, "")}`);
    });
  }
}

// ---- Endpoint report: contract (API_STRUCTURE.md) vs routes really written in app/api/*.py
const reportRef = `origin/${REPORT_BRANCH}`;
if (tryGit("rev-parse", "--verify", "--quiet", reportRef) === null) {
  console.log(color.y(`\nNo branch ${reportRef}; skip endpoint report.`));
} else {
  const norm = (p) => p.split("?")[0].replace(/\{[^}]+\}/g, "{}").replace(/\/$/, "") || "/";
  const show = (path) => tryGit("show", `${reportRef}:${path}`);

  const contract = new Map();
  const doc = show(`${BACKEND}/API_STRUCTURE.md`) ?? "";
  for (const m of doc.matchAll(/^(GET|POST|PUT|PATCH|DELETE)\s+(\/\S+)/gm)) {
    contract.set(`${m[1]} ${norm(m[2])}`, `${m[1].padEnd(6)} ${m[2].split("?")[0]}`);
  }

  const implemented = new Map();
  const apiFiles = (tryGit("ls-tree", "--name-only", reportRef, `${BACKEND}/app/api/`) ?? "").split("\n");
  for (const file of apiFiles.filter((f) => f.endsWith(".py"))) {
    const src = show(file) ?? "";
    const prefix = src.match(/APIRouter\([^)]*prefix\s*=\s*["']([^"']*)["']/)?.[1] ?? "";
    for (const m of src.matchAll(/@router\.(get|post|put|patch|delete)\(\s*["']([^"']*)["']/g)) {
      const method = m[1].toUpperCase();
      implemented.set(`${method} ${norm(prefix + m[2])}`, `${method.padEnd(6)} ${prefix + m[2]}`);
    }
  }

  const done = [...contract.keys()].filter((k) => implemented.has(k));
  console.log(color.b(`\nEndpoints on ${REPORT_BRANCH}: ${done.length} of ${contract.size} from API_STRUCTURE.md exist`));
  if (!contract.size) console.log(color.y("  API_STRUCTURE.md not found on this branch."));
  for (const [key, label] of contract) {
    const ok = implemented.has(key);
    console.log(`  ${ok ? color.g("✓ ready  ") : color.d("· missing")}  ${ok ? label : color.d(label)}`);
  }
  const extra = [...implemented.keys()].filter((k) => !contract.has(k));
  if (extra.length) {
    console.log(color.d("  Also in code, not in the contract (old scaffold or undocumented):"));
    extra.forEach((k) => console.log(color.d(`    ${implemented.get(k)}`)));
  }
  console.log(color.d("\n  \"ready\" means a route exists in code, not that it returns real data; check http://localhost:8000/docs."));
  console.log(color.d(`  Read the contract: git show ${reportRef}:${BACKEND}/API_STRUCTURE.md`));
}

writeFileSync(statePath, JSON.stringify(newState, null, 2));
