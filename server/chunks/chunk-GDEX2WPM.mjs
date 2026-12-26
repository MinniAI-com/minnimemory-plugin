/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME,
  DEFAULT_BUDGET
} from "./chunk-GUNIQAIF.mjs";
import {
  isAppleDouble,
  pathKey,
  realPathOf
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/folderCore.ts
var folderCore_exports = {};
__export(folderCore_exports, {
  ALWAYS_ON_DIR_NAME: () => ALWAYS_ON_DIR_NAME,
  BOOKKEEPING_GITIGNORE: () => BOOKKEEPING_GITIGNORE,
  DEFAULT_HOST_BUDGET: () => DEFAULT_HOST_BUDGET,
  DEFAULT_INDEX_NAME: () => DEFAULT_INDEX_NAME,
  DIFF_MAX_LINES: () => DIFF_MAX_LINES,
  FOLDER_LIST_BASE_COST: () => FOLDER_LIST_BASE_COST,
  FolderError: () => FolderError,
  HOSTS_FILE: () => HOSTS_FILE,
  INDEX_WARN_LINES: () => INDEX_WARN_LINES,
  LIST_LINE_COST: () => LIST_LINE_COST,
  PIECE_MIN_TOKENS: () => PIECE_MIN_TOKENS,
  ROUTED_PER_SOURCE_GUESS: () => ROUTED_PER_SOURCE_GUESS,
  eolOf: () => eolOf,
  listMdFiles: () => listMdFiles,
  normalised: () => normalised,
  planMoves: () => planMoves,
  readSavedHosts: () => readSavedHosts,
  readSavedReport: () => readSavedReport,
  samePath: () => samePath,
  stem: () => stem,
  toRel: () => toRel,
  withEol: () => withEol
});
import fs from "node:fs";
import path from "node:path";
var FolderError = class extends Error {
};
var DEFAULT_INDEX_NAME = "MEMORY.md";
var ALWAYS_ON_DIR_NAME = "AlwaysOnMemory";
var INDEX_WARN_LINES = 150;
var LIST_LINE_COST = 22;
var FOLDER_LIST_BASE_COST = 60;
var ROUTED_PER_SOURCE_GUESS = 2;
var PIECE_MIN_TOKENS = 80;
var DEFAULT_HOST_BUDGET = DEFAULT_BUDGET;
var BOOKKEEPING_GITIGNORE = "# minnimemory bookkeeping that stays local: verbatim backups, the drift stamp and the confirmed hosts.\noriginal/\nprevious/\ndrift-notice.json\nhosts.json\n";
var HOSTS_FILE = "hosts.json";
function readSavedReport(root) {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(root, COMPILED_DIR_NAME, HOSTS_FILE), "utf8"));
    const files = Array.isArray(raw.hosts) ? raw.hosts.filter((h) => typeof h === "string" && path.isAbsolute(h)) : [];
    const memoryDir = typeof raw.memoryDir === "string" && path.isAbsolute(raw.memoryDir) ? raw.memoryDir : void 0;
    return { files, ...memoryDir ? { memoryDir } : {}, exists: true };
  } catch {
    return { files: [] };
  }
}
function readSavedHosts(root) {
  return readSavedReport(root).files;
}
function planMoves(plan) {
  return plan.sources.filter((s) => s.rel !== s.originRel).map((s) => ({ from: path.join(plan.root, s.originRel), to: path.join(plan.root, s.rel) }));
}
function toRel(root, abs) {
  return path.relative(root, abs).split(path.sep).join("/");
}
function stem(rel) {
  return path.basename(rel).replace(/\.md$/i, "");
}
function normalised(content) {
  return content.replace(/\r\n/g, "\n");
}
function eolOf(content) {
  return content.includes("\r\n") ? "\r\n" : "\n";
}
function withEol(text, eol) {
  return eol === "\n" ? text : text.replace(/\r?\n/g, eol);
}
function listMdFiles(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md") && !isAppleDouble(e.name)).map((e) => path.join(dir, e.name));
  } catch {
    return [];
  }
}
var DIFF_MAX_LINES = 2e3;
function samePath(a, b) {
  return pathKey(realPathOf(a)) === pathKey(realPathOf(b));
}

export {
  FolderError,
  DEFAULT_INDEX_NAME,
  ALWAYS_ON_DIR_NAME,
  INDEX_WARN_LINES,
  LIST_LINE_COST,
  FOLDER_LIST_BASE_COST,
  ROUTED_PER_SOURCE_GUESS,
  PIECE_MIN_TOKENS,
  DEFAULT_HOST_BUDGET,
  BOOKKEEPING_GITIGNORE,
  HOSTS_FILE,
  readSavedReport,
  readSavedHosts,
  planMoves,
  toRel,
  stem,
  normalised,
  eolOf,
  withEol,
  listMdFiles,
  DIFF_MAX_LINES,
  samePath,
  folderCore_exports
};
