/* MinniMemoryMCP (c) 2026 Minni AI Corp. Licensed under the Apache License, Version 2.0, see LICENSE. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  LIST_FILE_NAMES
} from "./chunk-RWQKMHZJ.mjs";
import {
  containedIn
} from "./chunk-GGNKZKGJ.mjs";
import {
  RECALL_MAX_TOKENS,
  buildSearchIndex,
  rankUnits,
  selectUnits,
  unitsOf
} from "./chunk-CBRZU6OE.mjs";
import {
  __export
} from "./chunk-I2EADMEQ.mjs";

// src/runtime/recallDir.ts
var recallDir_exports = {};
__export(recallDir_exports, {
  RecallDirError: () => RecallDirError,
  clearDirIndexCache: () => clearDirIndexCache,
  getDirIndex: () => getDirIndex,
  listDirFiles: () => listDirFiles,
  recallDir: () => recallDir
});
import fs from "node:fs";
import path from "node:path";
var RecallDirError = class extends Error {
};
var LONG_DASH = String.fromCharCode(8212);
var RE_HOOK_LINE = new RegExp(`^-\\s*\\[([^\\]]+)\\]\\(([^)]+)\\)\\s*[${LONG_DASH}-]\\s*(.+)$`);
function stripMdExt(name) {
  return name.replace(/\.md$/i, "");
}
function findIndexFile(dir) {
  for (const name of LIST_FILE_NAMES) {
    const abs = path.join(dir, name);
    try {
      if (fs.statSync(abs).isFile()) return name;
    } catch {
      continue;
    }
  }
  return void 0;
}
function topicFiles(dir, indexName) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md")).filter((e) => e.name !== indexName && e.name.toLowerCase() !== "readme.md").map((e) => ({ name: stripMdExt(e.name), file: e.name, abs: path.join(dir, e.name) })).sort((a, b) => a.file.localeCompare(b.file));
}
function parseTriggers(dir, indexName) {
  const triggers = /* @__PURE__ */ new Map();
  let content;
  try {
    content = fs.readFileSync(path.join(dir, indexName), "utf8");
  } catch {
    return triggers;
  }
  for (const raw of content.split(/\r?\n/)) {
    const m = RE_HOOK_LINE.exec(raw.trim());
    if (!m) continue;
    const title = m[1] ?? "";
    const target = stripMdExt(path.basename((m[2] ?? "").trim()));
    const hook = (m[3] ?? "").trim();
    triggers.set(target, [title, hook]);
  }
  return triggers;
}
var dirIndexCache = /* @__PURE__ */ new Map();
function fileSignature(abs) {
  try {
    const st = fs.statSync(abs);
    return `${abs}:${st.mtimeMs}:${st.size}`;
  } catch {
    return `${abs}:(missing)`;
  }
}
function dirSignature(dir, indexName, files) {
  const parts = files.map((f) => fileSignature(f.abs));
  if (indexName) parts.push(fileSignature(path.join(dir, indexName)));
  return parts.join("|");
}
function getDirIndex(dir) {
  const abs = path.resolve(dir);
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
      link = fs.lstatSync(f.abs).isSymbolicLink();
    } catch {
      continue;
    }
    if (link && !containedIn(abs, f.abs)) continue;
    let content;
    try {
      content = fs.readFileSync(f.abs, "utf8");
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
  const abs = path.resolve(dir);
  const indexName = findIndexFile(abs);
  const files = topicFiles(abs, indexName);
  const triggers = indexName ? parseTriggers(abs, indexName) : /* @__PURE__ */ new Map();
  return files.map((f) => ({ name: f.name, file: f.file, triggers: triggers.get(f.name) ?? [] }));
}
function recallDir(dir, query, options = {}) {
  const abs = path.resolve(dir);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) {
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
  RecallDirError,
  getDirIndex,
  recallDir,
  recallDir_exports
};
