/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  LIST_FILE_NAMES,
  claudeProjectSlug,
  projectKeyRoots
} from "./chunk-ZQF3BW3Q.mjs";
import {
  claudeConfigDir,
  containedIn,
  hostConfigDir,
  pathKey
} from "./chunk-S5PNDCM3.mjs";
import {
  RECALL_MAX_TOKENS,
  buildSearchIndex,
  rankUnits,
  selectUnits,
  tokenize,
  unitsOf
} from "./chunk-7F3O6E2Y.mjs";
import {
  estimateTokens,
  splitFrontmatter
} from "./chunk-N22PUVSB.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/discoveryRecord.ts
var discoveryRecord_exports = {};
__export(discoveryRecord_exports, {
  compiledFolders: () => compiledFolders,
  discoveryRecordPath: () => discoveryRecordPath,
  followMoves: () => followMoves,
  foreignMemoryFolderNote: () => foreignMemoryFolderNote,
  readDiscovery: () => readDiscovery,
  recordedCompiledFolders: () => recordedCompiledFolders,
  recordedMemoryDir: () => recordedMemoryDir,
  recordedSet: () => recordedSet,
  recordedStart: () => recordedStart,
  saveDiscovery: () => saveDiscovery,
  saveStart: () => saveStart,
  unrecordedStartIn: () => unrecordedStartIn
});
import fs from "node:fs";
import path from "node:path";
function discoveryRecordPath(host) {
  return path.join(hostConfigDir(host), "minnimemory", "discovery.json");
}
function readAll() {
  try {
    const raw = JSON.parse(fs.readFileSync(discoveryRecordPath(), "utf8"));
    return { version: 1, projects: raw.projects && typeof raw.projects === "object" ? raw.projects : {} };
  } catch {
    return { version: 1, projects: {} };
  }
}
var keyOf = (cwd) => pathKey(projectKeyRoots(cwd)[0] ?? path.resolve(cwd));
function saveDiscovery(cwd, set, target, now = /* @__PURE__ */ new Date()) {
  const all = readAll();
  const key = keyOf(cwd);
  if (!set && all.projects[key]) return discoveryRecordPath();
  for (const [k, e] of Object.entries(all.projects)) {
    if (k !== key && !(e.project && fs.existsSync(e.project))) delete all.projects[k];
  }
  const starts = { ...all.projects[key]?.starts ?? {} };
  if (set) {
    const files = [...new Set([...set.files, ...set.hostLoaded ?? []].map((f) => path.resolve(f)))].sort();
    starts[pathKey(path.resolve(cwd))] = { folder: path.resolve(cwd), files, savedAt: now.toISOString() };
  }
  all.projects[key] = {
    project: projectKeyRoots(cwd)[0] ?? path.resolve(cwd),
    ...target ? { target: path.resolve(target) } : {},
    ...set?.memoryDir ? { memoryDir: path.resolve(set.memoryDir) } : {},
    files: [...new Set((set?.files ?? []).map((f) => path.resolve(f)))].sort(),
    source: !set || set.source === "saved" ? "terminal" : set.source,
    reported: set !== void 0,
    savedAt: now.toISOString(),
    ...Object.keys(starts).length > 0 ? { starts } : {}
  };
  try {
    fs.mkdirSync(path.dirname(discoveryRecordPath()), { recursive: true });
    fs.writeFileSync(discoveryRecordPath(), `${JSON.stringify(all, null, 2)}
`, "utf8");
    return discoveryRecordPath();
  } catch {
    return void 0;
  }
}
function followMoves(moves) {
  if (moves.length === 0) return;
  const to = new Map(moves.map((m) => [pathKey(path.resolve(m.from)), path.resolve(m.to)]));
  const all = readAll();
  let changed = false;
  const remap = (files) => [
    ...new Set(
      files.map((f) => {
        const moved = to.get(pathKey(path.resolve(f)));
        if (moved === void 0) return f;
        changed = true;
        return moved;
      })
    )
  ].sort();
  for (const e of Object.values(all.projects)) {
    e.files = remap(e.files);
    for (const s of Object.values(e.starts ?? {})) s.files = remap(s.files);
  }
  if (!changed) return;
  try {
    fs.writeFileSync(discoveryRecordPath(), `${JSON.stringify(all, null, 2)}
`, "utf8");
  } catch {
  }
}
function foreignMemoryFolderNote(cwd, folder) {
  const rel = path.relative(path.join(claudeConfigDir(), "projects"), path.resolve(folder));
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return void 0;
  const [slug, sub, ...rest] = rel.split(path.sep);
  if (!slug || sub !== "memory" || rest.length > 0) return void 0;
  const own = new Set([path.resolve(cwd), ...projectKeyRoots(cwd)].map((p) => claudeProjectSlug(p).toLowerCase()));
  if (own.has(slug.toLowerCase())) return void 0;
  return `warning: this is the Claude Code memory folder of another project (${slug}), not of ${path.resolve(cwd)}. The record was saved for ${path.resolve(cwd)}; if you meant that project, run init from its folder.`;
}
function compiledFolders() {
  const found = /* @__PURE__ */ new Map();
  for (const e of Object.values(readAll().projects)) {
    for (const d of [e.project, e.target, e.memoryDir]) {
      if (d && fs.existsSync(path.join(d, ".minnimemory", "manifest.json"))) found.set(pathKey(d), d);
    }
  }
  return [...found.values()].sort();
}
function readDiscovery(cwd) {
  const all = readAll().projects;
  const own = all[keyOf(cwd)];
  if (own) return own;
  const here = pathKey(path.resolve(cwd));
  return Object.values(all).find((e) => e.memoryDir !== void 0 && pathKey(e.memoryDir) === here);
}
function recordedSet(cwd) {
  const e = readDiscovery(cwd);
  if (!e || e.reported === false) return void 0;
  return { files: e.files.filter((f) => fs.existsSync(f)), ...e.memoryDir ? { memoryDir: e.memoryDir } : {}, source: "saved", savedBy: "init" };
}
function saveStart(cwd, files, now = /* @__PURE__ */ new Date()) {
  const all = readAll();
  const key = keyOf(cwd);
  const entry = all.projects[key];
  if (!entry) return;
  const sorted = [...new Set(files.map((f) => path.resolve(f)))].sort();
  entry.starts = { ...entry.starts ?? {}, [pathKey(path.resolve(cwd))]: { folder: path.resolve(cwd), files: sorted, savedAt: now.toISOString() } };
  try {
    fs.writeFileSync(discoveryRecordPath(), `${JSON.stringify(all, null, 2)}
`, "utf8");
  } catch {
  }
}
function recordedStart(cwd) {
  const here = pathKey(path.resolve(cwd));
  for (const e of Object.values(readAll().projects)) {
    const s = e.starts?.[here];
    if (s) return s;
  }
  return void 0;
}
function recordedCompiledFolders(cwd) {
  const start = recordedStart(cwd);
  if (!start) return [];
  const found = /* @__PURE__ */ new Map();
  for (const f of start.files) {
    const dir = path.dirname(f);
    if (!found.has(pathKey(dir)) && fs.existsSync(path.join(dir, ".minnimemory", "manifest.json"))) found.set(pathKey(dir), dir);
  }
  return [...found.values()];
}
function unrecordedStartIn(cwd) {
  const here = path.resolve(cwd);
  if (recordedStart(here)) return void 0;
  for (const e of Object.values(readAll().projects)) {
    if (!e.reported || !e.project) continue;
    const rel = path.relative(e.project, here);
    if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) continue;
    const dirs = [e.project, e.target, ...Object.values(e.starts ?? {}).flatMap((s) => s.files.map((f) => path.dirname(f)))];
    const compiled = /* @__PURE__ */ new Map();
    for (const d of dirs) if (d && fs.existsSync(path.join(d, ".minnimemory", "manifest.json"))) compiled.set(pathKey(d), path.resolve(d));
    if (compiled.size > 0) return { entry: e, compiled: [...compiled.values()] };
  }
  return void 0;
}
function recordedMemoryDir(cwd) {
  const dir = readDiscovery(cwd)?.memoryDir;
  return dir && fs.existsSync(dir) ? dir : void 0;
}

// src/runtime/mainFile.ts
var mainFile_exports = {};
__export(mainFile_exports, {
  MAIN_FILE_MAX_PARTS: () => MAIN_FILE_MAX_PARTS,
  MAIN_FILE_MAX_TOKENS: () => MAIN_FILE_MAX_TOKENS,
  matchingLines: () => matchingLines,
  unitsNamedIn: () => unitsNamedIn
});
var MAIN_FILE_MAX_TOKENS = 300;
var MAIN_FILE_MAX_PARTS = 5;
var PAST = /^(changelog|change log|history|log|recent changes|incident notes|timeline)\b|^\d{4}-\d{2}/i;
var HOW_TO_RUN = /`(?:uv|uvx|npm|npx|pnpm|yarn|bun|deno|node|python3?|pip|pytest|poetry|cargo|go|make|just|docker|git|gh|fly|flyctl|railway|vercel|kubectl|terraform|dotnet|mvn|gradle|bundle|rails|php|composer|swift|\.\/)[ \w./-]*`|\bport \d{2,5}\b|`\.env[\w.]*`|`[A-Z][A-Z0-9]*_[A-Z0-9_]+`/;
var RARE_UNITS = 10;
var ASKS_TO_RUN = /\b(?:run|start|boot|build|test|tests|migrate|migration|serve|launch|try)\b/i;
var nameTerms = (file) => tokenize(file.replace(/__.*$/, "").replace(/^project_/, "").replace(/[_.-]+/g, " "));
function unitsNamedIn(units, prompt) {
  const asked = new Set(tokenize(prompt));
  const named = /* @__PURE__ */ new Map();
  return units.filter((u) => {
    if (!named.has(u.onDemandFile)) {
      const own = nameTerms(u.onDemandFile);
      named.set(u.onDemandFile, own.length > 0 && own.every((t) => asked.has(t)));
    }
    return named.get(u.onDemandFile) === true;
  });
}
function matchingLines(units, prompt, df, total, cap = MAIN_FILE_MAX_TOKENS, maxParts = MAIN_FILE_MAX_PARTS) {
  const asked = new Set(tokenize(prompt).flatMap((t) => t.endsWith("ly") && t.length > 5 ? [t, t.slice(0, -2)] : [t]));
  for (const u of units) for (const t of nameTerms(u.onDemandFile)) asked.delete(t);
  const runs = ASKS_TO_RUN.test(prompt);
  const blocks = [];
  for (const unit of units) {
    if (unit.path.some((h) => PAST.test(h))) continue;
    if (unit.path.length === 1 && !unit.onDemandFile.includes("__") && units.some((u) => u.onDemandFile === unit.onDemandFile && u.path.length > 1)) continue;
    const lines = unit.content.split("\n");
    let start = -1;
    const close = (end) => {
      if (start < 0) return;
      const text = lines.slice(start, end + 1).join("\n");
      const words2 = new Set(tokenize(text));
      const hits = [...asked].filter((t) => words2.has(t));
      const command = runs && HOW_TO_RUN.test(text);
      if (!/^#{1,6}\s/.test(text) && (hits.length >= 2 || hits.length === 1 && (command || df(hits[0]) <= RARE_UNITS))) {
        const score = hits.reduce((n, t) => n + Math.log(1 + total / (df(t) + 1)), 0) + (command ? 3 : 0);
        blocks.push({ unit, from: start, to: end, tokens: estimateTokens(text), score });
      }
      start = -1;
    };
    lines.forEach((line, i) => {
      if (!line.trim()) return close(i - 1);
      if (/^\s*([-*+]|\d+[.)]|\|)\s/.test(line) || /^#{1,6}\s/.test(line)) close(i - 1);
      if (start < 0) start = i;
    });
    close(lines.length - 1);
  }
  const taken = [];
  const joins = (a, b) => a.unit === b.unit && (a.to + 1 === b.from || b.to + 1 === a.from);
  let tokens = 0;
  let parts = 0;
  for (const b of blocks.sort((x, y) => y.score - x.score)) {
    if (tokens + b.tokens > cap) continue;
    const beside = taken.filter((t) => joins(t, b)).length;
    if (beside === 0 && parts === maxParts) continue;
    parts += 1 - beside;
    tokens += b.tokens;
    taken.push(b);
  }
  const order = taken.sort((a, b) => units.indexOf(a.unit) - units.indexOf(b.unit) || a.from - b.from);
  const out = [];
  let last;
  for (const b of order) {
    const part = out.at(-1);
    if (part && last && joins(last, b)) part.endLine = b.unit.startLine + b.to;
    else out.push({ unit: b.unit, content: "", tokens: 0, startLine: b.unit.startLine + b.from, endLine: b.unit.startLine + b.to });
    last = b;
  }
  for (const p of out) {
    p.content = p.unit.content.split("\n").slice(p.startLine - p.unit.startLine, p.endLine - p.unit.startLine + 1).join("\n");
    p.tokens = estimateTokens(p.content);
  }
  return out;
}

// src/runtime/neededFiles.ts
var neededFiles_exports = {};
__export(neededFiles_exports, {
  NEEDED_FILES_MAX: () => NEEDED_FILES_MAX,
  neededFiles: () => neededFiles
});
import fs2 from "node:fs";
import path2 from "node:path";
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
    text = fs2.readFileSync(path2.join(dir, file), "utf8");
  } catch {
    return void 0;
  }
  const stem = path2.posix.basename(file).replace(/\.md$/i, "");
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
  const own = (f) => path2.posix.basename(f);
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
import fs3 from "node:fs";
import path3 from "node:path";
var RecallDirError = class extends Error {
};
var LONG_DASH = String.fromCharCode(8212);
var RE_HOOK_LINE = new RegExp(`^-\\s*\\[([^\\]]+)\\]\\(([^)]+)\\)\\s*[${LONG_DASH}-]\\s*(.+)$`);
function stripMdExt(name) {
  return name.replace(/\.md$/i, "");
}
function findIndexFile(dir) {
  for (const name of LIST_FILE_NAMES) {
    const abs = path3.join(dir, name);
    try {
      if (fs3.statSync(abs).isFile()) return name;
    } catch {
      continue;
    }
  }
  return void 0;
}
function topicFiles(dir, indexName) {
  let entries;
  try {
    entries = fs3.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md")).filter((e) => e.name !== indexName && e.name.toLowerCase() !== "readme.md").map((e) => ({ name: stripMdExt(e.name), file: e.name, abs: path3.join(dir, e.name) })).sort((a, b) => a.file.localeCompare(b.file));
}
function parseTriggers(dir, indexName) {
  const triggers = /* @__PURE__ */ new Map();
  let content;
  try {
    content = fs3.readFileSync(path3.join(dir, indexName), "utf8");
  } catch {
    return triggers;
  }
  for (const raw of content.split(/\r?\n/)) {
    const m = RE_HOOK_LINE.exec(raw.trim());
    if (!m) continue;
    const title = m[1] ?? "";
    const target = stripMdExt(path3.basename((m[2] ?? "").trim()));
    const hook = (m[3] ?? "").trim();
    triggers.set(target, [title, hook]);
  }
  return triggers;
}
var dirIndexCache = /* @__PURE__ */ new Map();
function fileSignature(abs) {
  try {
    const st = fs3.statSync(abs);
    return `${abs}:${st.mtimeMs}:${st.size}`;
  } catch {
    return `${abs}:(missing)`;
  }
}
function dirSignature(dir, indexName, files) {
  const parts = files.map((f) => fileSignature(f.abs));
  if (indexName) parts.push(fileSignature(path3.join(dir, indexName)));
  return parts.join("|");
}
function getDirIndex(dir) {
  const abs = path3.resolve(dir);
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
      link = fs3.lstatSync(f.abs).isSymbolicLink();
    } catch {
      continue;
    }
    if (link && !containedIn(abs, f.abs)) continue;
    let content;
    try {
      content = fs3.readFileSync(f.abs, "utf8");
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
  const abs = path3.resolve(dir);
  const indexName = findIndexFile(abs);
  const files = topicFiles(abs, indexName);
  const triggers = indexName ? parseTriggers(abs, indexName) : /* @__PURE__ */ new Map();
  return files.map((f) => ({ name: f.name, file: f.file, triggers: triggers.get(f.name) ?? [] }));
}
function recallDir(dir, query, options = {}) {
  const abs = path3.resolve(dir);
  if (!fs3.existsSync(abs) || !fs3.statSync(abs).isDirectory()) {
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
  discoveryRecordPath,
  saveDiscovery,
  followMoves,
  foreignMemoryFolderNote,
  compiledFolders,
  readDiscovery,
  recordedSet,
  saveStart,
  recordedCompiledFolders,
  unrecordedStartIn,
  recordedMemoryDir,
  discoveryRecord_exports,
  unitsNamedIn,
  matchingLines,
  mainFile_exports,
  neededFiles,
  neededFiles_exports,
  RecallDirError,
  getDirIndex,
  recallDir,
  recallDir_exports
};
