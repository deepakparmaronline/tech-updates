import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const minimumNode = [20, 9, 0];
const requiredFiles = [
  "AGENTS.md",
  "docs/ARTICLE_RESEARCH_AND_PUBLISHING.md",
  "docs/CONTENT_STYLE.md",
  "docs/AUTOMATION.md",
  "docs/DAILY_AI_NEWS_PUBLISHING.md",
  "docs/SEMRUSH_KEYWORD_BACKLOG.md",
  "data/semrush/README.md",
  "data/semrush/used-keywords.csv",
];
const expectedLedgerHeader =
  "used_on,article_slug,category,canonical_topic,primary_keyword,source_queue";
const allowDirty = process.argv.includes("--allow-dirty");
const failures = [];

function git(args, cwd = process.cwd()) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function fail(message) {
  failures.push(message);
}

function versionAtLeast(actual, minimum) {
  for (let index = 0; index < minimum.length; index += 1) {
    const value = actual[index] ?? 0;
    if (value > minimum[index]) return true;
    if (value < minimum[index]) return false;
  }
  return true;
}

function kolkataDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

let repositoryRoot = process.cwd();
try {
  repositoryRoot = git(["rev-parse", "--show-toplevel"]);
} catch {
  fail("The command is not running inside a Git checkout.");
}

if (resolve(repositoryRoot) !== resolve(process.cwd())) {
  fail(`Run this command from the repository root: ${repositoryRoot}`);
}

const nodeVersion = process.versions.node.split(".").map(Number);
if (!versionAtLeast(nodeVersion, minimumNode)) {
  fail(`Node.js ${process.versions.node} is too old; Node.js 20.9 or newer is required.`);
}

let branch = "unknown";
let remote = "unknown";
let dirty = "";
try {
  branch = git(["branch", "--show-current"], repositoryRoot);
  remote = git(["remote", "get-url", "origin"], repositoryRoot);
  dirty = git(["status", "--porcelain"], repositoryRoot);
} catch (error) {
  fail(`Git preflight failed: ${error.message}`);
}

if (!/^main$|^daily-publisher-\d{4}-\d{2}-\d{2}-standalone$/.test(branch)) {
  fail(`Branch ${branch || "(detached)"} is not main or an approved daily publisher branch.`);
}

if (!/github\.com[/:]deepakparmaronline\/tech-updates(?:\.git)?$/.test(remote)) {
  fail(`Origin does not point to deepakparmaronline/tech-updates: ${remote}`);
}

if (dirty && !allowDirty) {
  fail("The worktree is not clean. Preserve or resolve existing changes before publishing.");
}

for (const path of requiredFiles) {
  if (!existsSync(resolve(repositoryRoot, path))) fail(`Required file is missing: ${path}`);
}

const queueDirectory = resolve(repositoryRoot, "data/semrush/queues");
let queueFiles = [];
if (!existsSync(queueDirectory)) {
  fail("The Semrush queue directory is missing.");
} else {
  queueFiles = readdirSync(queueDirectory)
    .filter((name) => name.endsWith(".csv"))
    .sort();
  if (queueFiles.length === 0) fail("No Semrush queue CSV files were found.");
}

for (const name of queueFiles) {
  const header = readFileSync(resolve(queueDirectory, name), "utf8").split(/\r?\n/, 1)[0];
  const columns = new Set(header.split(","));
  for (const column of ["primary_keyword", "intent", "volume", "kd"]) {
    if (!columns.has(column)) fail(`${name} is missing required column ${column}.`);
  }
  if (name === "alternatives.csv" && !columns.has("canonical_topic")) {
    fail("alternatives.csv is missing required column canonical_topic.");
  }
}

let ledgerRows = 0;
const ledgerPath = resolve(repositoryRoot, "data/semrush/used-keywords.csv");
if (existsSync(ledgerPath)) {
  const ledgerLines = readFileSync(ledgerPath, "utf8")
    .split(/\r?\n/)
    .filter(Boolean);
  if (ledgerLines[0] !== expectedLedgerHeader) fail("The used-keyword ledger header is invalid.");
  ledgerRows = Math.max(0, ledgerLines.length - 1);
}

const batchDate = kolkataDate();
const articleDirectory = resolve(repositoryRoot, "content/articles");
const existingBatchArticles = existsSync(articleDirectory)
  ? readdirSync(articleDirectory).filter(
      (name) => name.startsWith(`${batchDate}-`) && name.endsWith(".md"),
    ).length
  : 0;

if (failures.length > 0) {
  console.error("Publisher preflight failed:");
  for (const message of failures) console.error(`- ${message}`);
  process.exit(1);
}

console.log("Publisher preflight passed.");
console.log(`- Repository: deepakparmaronline/tech-updates`);
console.log(`- Branch: ${branch}`);
console.log(`- Node.js: ${process.versions.node}`);
console.log(`- Asia/Kolkata batch date: ${batchDate}`);
console.log(`- Queue files: ${queueFiles.length} (${queueFiles.join(", ")})`);
console.log(`- Used-keyword ledger rows: ${ledgerRows}`);
console.log(`- Existing articles for batch date: ${existingBatchArticles}`);
