/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME
} from "./chunk-GUNIQAIF.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/repoRecord.ts
var repoRecord_exports = {};
__export(repoRecord_exports, {
  REPO_RECORD_FILE: () => REPO_RECORD_FILE,
  readRepoRecord: () => readRepoRecord,
  repoRecordContent: () => repoRecordContent,
  repoRecordPath: () => repoRecordPath,
  repoRecordedSet: () => repoRecordedSet
});
import fs from "node:fs";
import path from "node:path";
var REPO_RECORD_FILE = "discovery.json";
function repoRecordPath(root) {
  return path.join(root, COMPILED_DIR_NAME, REPO_RECORD_FILE);
}
var inside = (root, abs) => {
  const rel = path.relative(root, abs);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return void 0;
  return rel.split(path.sep).join("/");
};
function repoRecordContent(root, alwaysLoaded) {
  const rels = alwaysLoaded.map((f) => inside(root, path.resolve(f))).filter((f) => f !== void 0);
  const files = [...new Set(rels.filter((f) => path.posix.basename(f) !== "CLAUDE.local.md"))].sort();
  const record = { version: 1, files };
  return `${JSON.stringify(record, null, 2)}
`;
}
function readRepoRecord(root) {
  try {
    const raw = JSON.parse(fs.readFileSync(repoRecordPath(root), "utf8"));
    if (raw.version !== 1 || !Array.isArray(raw.files)) return void 0;
    const files = raw.files.filter((f) => typeof f === "string" && !path.isAbsolute(f) && !f.split(/[\\/]/).includes(".."));
    return { version: 1, files };
  } catch {
    return void 0;
  }
}
function repoRecordedSet(root) {
  const rec = readRepoRecord(root);
  if (!rec || rec.files.length === 0) return void 0;
  const files = rec.files.map((f) => path.join(root, ...f.split("/"))).filter((f) => fs.existsSync(f));
  return { files, source: "saved", savedBy: "repo" };
}

export {
  repoRecordPath,
  repoRecordContent,
  readRepoRecord,
  repoRecordedSet,
  repoRecord_exports
};
