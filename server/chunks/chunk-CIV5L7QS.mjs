/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  LIST_FILE_NAMES
} from "./chunk-WSFI2GPJ.mjs";
import {
  RECALL_MAX_TOKENS,
  buildSearchIndex,
  rankUnits,
  selectUnits,
  tokenize,
  unitsOf
} from "./chunk-5AJYHFWG.mjs";
import {
  splitFrontmatter
} from "./chunk-YRGRV5ZX.mjs";
import {
  containedIn
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/neededFiles.ts
var neededFiles_exports = {};
__export(neededFiles_exports, {
  NEEDED_FILES_MAX: () => NEEDED_FILES_MAX,
  neededFiles: () => neededFiles
});
import fs from "node:fs";
import path from "node:path";
var NEEDED_FILES_MAX = 5;
var COMMON = new Set(
  tokenize(
    "add run start use make then just step steps command commands order exact give show list set update new old try change changes changed work done real every first keep name names file files check sure need everything"
  )
);
function words(text) {
  const joined = text.replace(/\b([a-z]+)-([a-z]+)\b/gi, "$1$2 $1 $2");
  const all = tokenize(joined).flatMap((t) => t.endsWith("ly") && t.length > 5 ? [t.slice(0, -2)] : [t]);
  return new Set(all.map((t) => t.replace(/e$/, "")).filter((t) => !COMMON.has(t)));
}
function readNote(dir, file) {
  let text;
  try {
    text = fs.readFileSync(path.join(dir, file), "utf8");
  } catch {
    return void 0;
  }
  const stem = path.posix.basename(file).replace(/\.md$/i, "");
  const front = splitFrontmatter(text.split(/\r?\n/)).frontmatter.join("\n");
  const field = (key) => new RegExp(`^\\s*${key}:\\s*(.+)$`, "m").exec(front)?.[1]?.trim();
  const kind = /^(feedback|reference|project|user)_/.exec(stem)?.[1];
  return {
    file,
    type: field("type") ?? kind,
    name: words(stem.replace(/^(?:feedback|reference|project|user)_/, "").replace(/[_.]+/g, " ")),
    about: words(field("description") ?? "")
  };
}
function neededFiles(dir, files, main, prompt) {
  const own = (f) => path.posix.basename(f);
  const notes = files.filter((f) => /^[\w .()-]+\.md$/i.test(own(f)) && !own(f).includes("__") && !/changelog/i.test(own(f))).flatMap((f) => readNote(dir, f) ?? []);
  const df = /* @__PURE__ */ new Map();
  for (const n of notes) for (const t of /* @__PURE__ */ new Set([...n.name, ...n.about])) df.set(t, (df.get(t) ?? 0) + 1);
  const weigh = (ts) => [...ts].reduce((sum, t) => sum + Math.log(1 + notes.length / (df.get(t) ?? 1)), 0);
  const project = new Set(notes.filter((n) => main.has(n.file)).flatMap((n) => [...n.name]));
  const others = new Set(notes.filter((n) => n.type === "project" && !main.has(n.file) && n.name.size === 1).flatMap((n) => [...n.name]));
  const asked = new Set([...words(prompt)].filter((t) => !project.has(t)));
  const ranked = [];
  for (const n of notes) {
    if (main.has(n.file) || n.type === "user") continue;
    const all = /* @__PURE__ */ new Set([...n.name, ...n.about]);
    const ours = [...project].some((t) => all.has(t));
    if (!ours && (n.type === "project" || [...others].some((t) => all.has(t) && !asked.has(t)))) continue;
    const name = [...n.name].filter((t) => !project.has(t));
    const inName = name.filter((t) => asked.has(t));
    const inAbout = [...asked].filter((t) => n.about.has(t));
    const counts = name.length > 0 && inName.length === name.length || (n.type === "feedback" ? inName.length > 0 && inAbout.length > 0 : inName.length > 0 ? (/* @__PURE__ */ new Set([...inName, ...inAbout])).size >= 2 : ours && inAbout.length >= 4);
    if (counts) ranked.push({ file: n.file, score: 3 * weigh(inName) / (weigh(name) || 1) + 0.6 * weigh(inAbout) });
  }
  return ranked.sort((a, b) => b.score - a.score || a.file.localeCompare(b.file)).slice(0, NEEDED_FILES_MAX).map((r) => r.file);
}

// src/runtime/recallDir.ts
var recallDir_exports = {};
__export(recallDir_exports, {
  RecallDirError: () => RecallDirError,
  clearDirIndexCache: () => clearDirIndexCache,
  getDirIndex: () => getDirIndex,
  listDirFiles: () => listDirFiles,
  recallDir: () => recallDir
});
import fs2 from "node:fs";
import path2 from "node:path";
var RecallDirError = class extends Error {
};
var LONG_DASH = String.fromCharCode(8212);
var RE_HOOK_LINE = new RegExp(`^-\\s*\\[([^\\]]+)\\]\\(([^)]+)\\)\\s*[${LONG_DASH}-]\\s*(.+)$`);
function stripMdExt(name) {
  return name.replace(/\.md$/i, "");
}
function findIndexFile(dir) {
  for (const name of LIST_FILE_NAMES) {
    const abs = path2.join(dir, name);
    try {
      if (fs2.statSync(abs).isFile()) return name;
    } catch {
      continue;
    }
  }
  return void 0;
}
function topicFiles(dir, indexName) {
  let entries;
  try {
    entries = fs2.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md")).filter((e) => e.name !== indexName && e.name.toLowerCase() !== "readme.md").map((e) => ({ name: stripMdExt(e.name), file: e.name, abs: path2.join(dir, e.name) })).sort((a, b) => a.file.localeCompare(b.file));
}
function parseTriggers(dir, indexName) {
  const triggers = /* @__PURE__ */ new Map();
  let content;
  try {
    content = fs2.readFileSync(path2.join(dir, indexName), "utf8");
  } catch {
    return triggers;
  }
  for (const raw of content.split(/\r?\n/)) {
    const m = RE_HOOK_LINE.exec(raw.trim());
    if (!m) continue;
    const title = m[1] ?? "";
    const target = stripMdExt(path2.basename((m[2] ?? "").trim()));
    const hook = (m[3] ?? "").trim();
    triggers.set(target, [title, hook]);
  }
  return triggers;
}
var dirIndexCache = /* @__PURE__ */ new Map();
function fileSignature(abs) {
  try {
    const st = fs2.statSync(abs);
    return `${abs}:${st.mtimeMs}:${st.size}`;
  } catch {
    return `${abs}:(missing)`;
  }
}
function dirSignature(dir, indexName, files) {
  const parts = files.map((f) => fileSignature(f.abs));
  if (indexName) parts.push(fileSignature(path2.join(dir, indexName)));
  return parts.join("|");
}
function getDirIndex(dir) {
  const abs = path2.resolve(dir);
  const indexName = findIndexFile(abs);
  const files = topicFiles(abs, indexName);
  const signature = dirSignature(abs, indexName, files);
  const cached = dirIndexCache.get(abs);
  if (cached && cached.signature === signature) return cached.index;
  const triggers = indexName ? parseTriggers(abs, indexName) : /* @__PURE__ */ new Map();
  const units = [];
  for (const f of files) {
    let link = false;
    try {
      link = fs2.lstatSync(f.abs).isSymbolicLink();
    } catch {
      continue;
    }
    if (link && !containedIn(abs, f.abs)) continue;
    let content;
    try {
      content = fs2.readFileSync(f.abs, "utf8");
    } catch {
      continue;
    }
    units.push(...unitsOf({ name: f.name, file: f.file }, content));
  }
  const index = buildSearchIndex(units, triggers);
  dirIndexCache.set(abs, { signature, index });
  return index;
}
function clearDirIndexCache() {
  dirIndexCache.clear();
}
function listDirFiles(dir) {
  const abs = path2.resolve(dir);
  const indexName = findIndexFile(abs);
  const files = topicFiles(abs, indexName);
  const triggers = indexName ? parseTriggers(abs, indexName) : /* @__PURE__ */ new Map();
  return files.map((f) => ({ name: f.name, file: f.file, triggers: triggers.get(f.name) ?? [] }));
}
function recallDir(dir, query, options = {}) {
  const abs = path2.resolve(dir);
  if (!fs2.existsSync(abs) || !fs2.statSync(abs).isDirectory()) {
    throw new RecallDirError(`not a directory: ${abs}`);
  }
  const index = getDirIndex(abs);
  const maxTokens = options.maxTokens ?? RECALL_MAX_TOKENS;
  let ranked = rankUnits(index, query);
  if (options.file !== void 0) {
    const wanted = options.file;
    ranked = ranked.filter((r) => r.unit.onDemandFile === wanted);
  }
  const picked = selectUnits(ranked, maxTokens);
  const matches = picked.map(({ unit, score, matched }) => ({
    onDemandFile: unit.onDemandFile,
    file: unit.file,
    heading: unit.heading,
    path: unit.path,
    kind: unit.kind,
    startLine: unit.startLine,
    endLine: unit.endLine,
    tokens: unit.tokens,
    score,
    matched,
    content: unit.content
  }));
  return { query, unit: "section", maxTokens, matches, drifted: [], missing: [] };
}

export {
  neededFiles,
  neededFiles_exports,
  RecallDirError,
  getDirIndex,
  recallDir,
  recallDir_exports
};
