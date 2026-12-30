/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/types.ts
var types_exports = {};
__export(types_exports, {
  DEFAULT_CONFIG: () => DEFAULT_CONFIG,
  MM010_NOT_IMPORTED: () => MM010_NOT_IMPORTED,
  ROOT_TOPIC_FILE: () => ROOT_TOPIC_FILE,
  SEVERITY_ORDER: () => SEVERITY_ORDER,
  allRouted: () => allRouted,
  alwaysLoaded: () => alwaysLoaded,
  loadedBeside: () => loadedBeside,
  looksLikeCopyName: () => looksLikeCopyName,
  looseOnDemand: () => looseOnDemand,
  rootTopicSources: () => rootTopicSources
});
var SEVERITY_ORDER = { low: 0, med: 1, high: 2 };
var MM010_NOT_IMPORTED = "is in AlwaysOnMemory/ but no file Claude Code loads imports it now, so it is not loaded every session";
function allRouted(manifest) {
  return manifest.sources.flatMap((s) => s.routed);
}
function looksLikeCopyName(fileName) {
  const stem = fileName.replace(/\.(md|json)$/i, "").trim().toLowerCase();
  if (/^(scratch|untitled|readme)$/.test(stem)) return true;
  if (/\((old|copy|backup)\)$/.test(stem)) return true;
  if (/[\s._-](old|bak|backup|copy|v\d+)([\s._-]|$)/.test(stem)) return true;
  return /^old[\s._-]/.test(stem);
}
function rootTopicSources(manifest) {
  if (manifest.mode !== "folder") return [];
  const index = manifest.index?.file?.toLowerCase();
  return manifest.sources.filter(
    (s) => !s.compiled && ROOT_TOPIC_FILE.test(s.file) && s.file.toLowerCase() !== index && s.file.toLowerCase() !== "readme.md" && !looksLikeCopyName(s.file)
  );
}
var ROOT_TOPIC_FILE = /^[A-Za-z0-9_][A-Za-z0-9_ .()-]*\.md$/;
function looseOnDemand(manifest) {
  return manifest.sources.filter(
    (s) => !s.compiled && /^OnDemandMemory\/[^/]+\.md$/i.test(s.file) && !looksLikeCopyName(s.file.slice("OnDemandMemory/".length))
  );
}
var DEFAULT_CONFIG = {
  budget: 2e3,
  ignore: [],
  only: [],
  failOn: "high",
  maxListLine: 120
};
function alwaysLoaded(ws) {
  return ws.files.filter((f) => f.alwaysLoaded);
}
function loadedBeside(ws, host) {
  return alwaysLoaded(ws).filter(
    (f) => f.abs !== host.abs && (f.kind === "import" || f.kind === "rules" && ws.codex === void 0 || f.kind === "host" && ws.pointerTarget !== void 0)
  );
}

export {
  SEVERITY_ORDER,
  MM010_NOT_IMPORTED,
  allRouted,
  looksLikeCopyName,
  rootTopicSources,
  ROOT_TOPIC_FILE,
  looseOnDemand,
  DEFAULT_CONFIG,
  alwaysLoaded,
  loadedBeside,
  types_exports
};
