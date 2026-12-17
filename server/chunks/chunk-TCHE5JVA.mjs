/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  LIST_FILE_NAMES,
  claudeProjectSlug,
  projectKeyRoots
} from "./chunk-QN6RB2AT.mjs";
import {
  claudeConfigDir,
  containedIn,
  hostConfigDir,
  pathKey
} from "./chunk-7IU5XI6E.mjs";
import {
  RECALL_MAX_TOKENS,
  buildSearchIndex,
  rankUnits,
  selectUnits,
  unitsOf
} from "./chunk-7F3O6E2Y.mjs";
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
function discoveryRecordPath() {
  return path.join(hostConfigDir(), "minnimemory", "discovery.json");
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
  RecallDirError,
  getDirIndex,
  recallDir,
  recallDir_exports
};
