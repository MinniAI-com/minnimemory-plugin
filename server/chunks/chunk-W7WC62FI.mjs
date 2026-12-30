/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME,
  driftHash
} from "./chunk-DIUKCWU3.mjs";
import {
  episodicJsonToMarkdown
} from "./chunk-HAPBVVAC.mjs";
import {
  RECALL_MAX_TOKENS,
  buildSearchIndex,
  rankOnDemandFiles,
  rankUnits,
  selectUnits,
  unitsOf
} from "./chunk-GAXT3UBI.mjs";
import {
  ROOT_TOPIC_FILE,
  allRouted,
  looseOnDemand,
  rootTopicSources
} from "./chunk-M52R3N47.mjs";
import {
  sections,
  stripGeneratedRegions
} from "./chunk-W43TO2VY.mjs";
import {
  applyCommand
} from "./chunk-QJ5E5S5T.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/recall.ts
var recall_exports = {};
__export(recall_exports, {
  McpTargetError: () => McpTargetError,
  checkManifest: () => checkManifest,
  clearUnitIndexCache: () => clearUnitIndexCache,
  getUnitIndex: () => getUnitIndex,
  loadManifest: () => loadManifest,
  loadOnDemandContent: () => loadOnDemandContent,
  loadOnDemandRaw: () => loadOnDemandRaw,
  outlineOf: () => outlineOf,
  rankOnDemandFiles: () => rankOnDemandFiles,
  recall: () => recall
});
import fs from "node:fs";
import path from "node:path";
var McpTargetError = class extends Error {
};
var COMPILED_DIR = COMPILED_DIR_NAME;
var ON_DEMAND_FILE = /^(?:\.claude\/)?OnDemandMemory\/[A-Za-z0-9_][A-Za-z0-9_ .()-]*\.(md|json)$/;
var ManifestIssue = class {
  constructor(path2, message) {
    this.path = path2;
    this.message = message;
  }
  path;
  message;
};
function received(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number" && !Number.isFinite(value)) return Number.isNaN(value) ? "NaN" : "Infinity";
  return typeof value;
}
function fail(at, message) {
  throw new ManifestIssue(at, message);
}
function expect(type, value, at) {
  return fail(at, `Invalid input: expected ${type}, received ${received(value)}`);
}
var str = (v, at) => typeof v === "string" ? v : expect("string", v, at);
var num = (v, at) => typeof v === "number" && Number.isFinite(v) ? v : expect("number", v, at);
var bool = (v, at) => typeof v === "boolean" ? v : expect("boolean", v, at);
var nonEmptyStr = (v, at) => {
  const s = str(v, at);
  return s.length >= 1 ? s : fail(at, "Too small: expected string to have >=1 characters");
};
var onDemandFile = (v, at) => {
  const s = str(v, at);
  return ON_DEMAND_FILE.test(s) ? s : fail(at, "OnDemandMemory file must be OnDemandMemory/<name>.md or .json");
};
var literal6 = (v, at) => v === 6 ? v : fail(at, "Invalid input: expected 6");
var mode = (v, at) => v === "host" || v === "folder" ? v : fail(at, 'Invalid option: expected one of "host"|"folder"');
function array(item) {
  return (v, at) => {
    if (!Array.isArray(v)) return expect("array", v, at);
    const out = new Array(v.length);
    for (let i = 0; i < v.length; i++) out[i] = item(v[i], [...at, i]);
    return out;
  };
}
function pair(item) {
  return (v, at) => {
    if (!Array.isArray(v)) return expect("tuple", v, at);
    if (v.length < 2) fail(at, "Too small: expected array to have >=2 items");
    if (v.length > 2) fail(at, "Too big: expected array to have <=2 items");
    return [item(v[0], [...at, 0]), item(v[1], [...at, 1])];
  };
}
function object(shape, optional = []) {
  return (v, at) => {
    if (typeof v !== "object" || v === null || Array.isArray(v)) return expect("object", v, at);
    const input = v;
    const out = {};
    for (const [key, check] of Object.entries(shape)) {
      const has = Object.prototype.hasOwnProperty.call(input, key) && input[key] !== void 0;
      if (!has && optional.includes(key)) continue;
      out[key] = check(input[key], [...at, key]);
    }
    return out;
  };
}
var checkRouted = object(
  { name: nonEmptyStr, file: onDemandFile, hash: str, tokens: num, triggers: array(str), reason: str, kind: str, sourceLines: pair(num), generated: bool },
  ["kind", "generated"]
);
var checkSource = object({ file: str, origin: str, compiled: bool, hash: str, routed: array(checkRouted) });
var checkBackup = object({ abs: str, backupFile: str });
var checkManifestV6 = object(
  {
    version: literal6,
    mode,
    tokenizer: str,
    index: object({ file: str, hash: str, created: bool }),
    routedDir: str,
    prefix: object({ before: num, after: num }),
    budget: num,
    sources: array(checkSource),
    hostImportBackup: checkBackup,
    hostImportBackups: array(checkBackup)
  },
  ["budget", "hostImportBackup", "hostImportBackups"]
);
function checkManifest(value) {
  try {
    return { ok: true, data: checkManifestV6(value, []) };
  } catch (err) {
    if (err instanceof ManifestIssue) return { ok: false, path: err.path, message: err.message };
    throw err;
  }
}
function loadManifest(root) {
  const manifestPath = path.join(root, COMPILED_DIR, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new McpTargetError(
      `no compiled workspace at ${root}
  expected ${COMPILED_DIR}/manifest.json; run ${applyCommand(void 0)} first`
    );
  }
  const raw = fs.readFileSync(manifestPath, "utf8");
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new McpTargetError(`${manifestPath} is not valid JSON: ${err.message}`);
  }
  const v6 = checkManifest(parsed);
  if (v6.ok) return v6.data;
  const where = `${v6.path.join(".")}: ${v6.message}`;
  throw new McpTargetError(`${manifestPath} is not a valid manifest (${where}). Restore it from git, or run undo.`);
}
var MissingOnDemandFile = class extends McpTargetError {
  constructor(onDemandFile2) {
    super(`OnDemandMemory file missing on disk: ${onDemandFile2}. Re-apply to drop it from the list: ${applyCommand(void 0)}`);
    this.onDemandFile = onDemandFile2;
  }
  onDemandFile;
};
function loadOnDemandRaw(root, onDemandFile2, realRoot) {
  if (!ON_DEMAND_FILE.test(onDemandFile2) && !ROOT_TOPIC_FILE.test(onDemandFile2)) {
    throw new McpTargetError(`refusing OnDemandMemory path outside OnDemandMemory/: ${onDemandFile2}`);
  }
  const abs = path.join(root, onDemandFile2);
  if (!fs.existsSync(abs)) throw new MissingOnDemandFile(onDemandFile2);
  const real = fs.realpathSync.native(abs);
  const resolvedRoot = realRoot ?? fs.realpathSync.native(root);
  if (!real.startsWith(resolvedRoot + path.sep)) {
    throw new McpTargetError(`refusing OnDemandMemory file that resolves outside the workspace: ${onDemandFile2}`);
  }
  const raw = fs.readFileSync(real, "utf8");
  return { raw, text: onDemandFile2.endsWith(".json") ? episodicJsonToMarkdown(raw) : raw };
}
function loadOnDemandContent(root, onDemandFile2) {
  return loadOnDemandRaw(root, onDemandFile2).text;
}
function outlineOf(content) {
  const lines = content.split(/\r?\n/);
  return sections(lines).filter((s) => s.level > 0).map((s) => `${"#".repeat(s.level)} ${s.heading}`);
}
var unitIndexCache = /* @__PURE__ */ new Map();
function onDemandFileSignature(root, onDemandFile2, manifestHash) {
  try {
    const st = fs.statSync(path.join(root, onDemandFile2));
    return `${onDemandFile2}:${manifestHash}:${st.mtimeMs}:${st.size}`;
  } catch {
    return `${onDemandFile2}:${manifestHash}:(missing)`;
  }
}
function onDemandEntries(manifest) {
  const routed = allRouted(manifest).map((m) => ({ name: m.name, file: m.file, hash: m.hash, triggers: m.triggers, compiled: true }));
  const loose = [...looseOnDemand(manifest), ...rootTopicSources(manifest)].map((s) => ({
    name: path.basename(s.file).replace(/\.md$/i, ""),
    file: s.file,
    hash: s.hash,
    triggers: [],
    compiled: false
  }));
  return [...routed, ...loose];
}
function manifestSignature(root, manifest) {
  const perFile = onDemandEntries(manifest).map((m) => onDemandFileSignature(root, m.file, m.hash)).join("|");
  return `${manifest.index.hash}:${perFile}`;
}
function alwaysOnEntries(root, manifest) {
  const files = /* @__PURE__ */ new Set();
  if (manifest.index?.file && manifest.mode !== "folder") files.add(manifest.index.file);
  for (const s of manifest.sources) {
    if (s.compiled && (manifest.mode === "host" || /^AlwaysOnMemory\//i.test(s.file))) files.add(s.file);
  }
  const rootAbs = path.resolve(root);
  const out = [];
  for (const file of files) {
    const abs = path.resolve(root, file);
    if (!(abs === rootAbs || abs.startsWith(rootAbs + path.sep))) continue;
    out.push({ name: `always-on/${path.basename(file).replace(/\.md$/i, "")}`, file });
  }
  return out;
}
function alwaysOnUnits(root, manifest) {
  return alwaysOnEntries(root, manifest).flatMap((e) => {
    let text;
    try {
      text = fs.readFileSync(path.join(root, e.file), "utf8");
    } catch {
      return [];
    }
    return unitsOf(e, stripGeneratedRegions(text.split(/\r?\n/)).join("\n"));
  });
}
function getUnitIndex(root, manifest, withAlwaysOn = false) {
  const signature = manifestSignature(root, manifest);
  const cacheKey = withAlwaysOn ? `${root}|always-on` : root;
  const cached = unitIndexCache.get(cacheKey);
  if (cached && cached.signature === signature) {
    return { index: cached.index, units: cached.units, drifted: cached.drifted, missing: cached.missing };
  }
  const drifted = [];
  const missing = [];
  const entries = onDemandEntries(manifest);
  const realRoot = fs.realpathSync.native(root);
  const units = entries.flatMap((m) => {
    let loaded;
    try {
      loaded = loadOnDemandRaw(root, m.file, realRoot);
    } catch (err) {
      if (!(err instanceof MissingOnDemandFile)) throw err;
      missing.push(m.file);
      return [];
    }
    if (m.compiled && driftHash(loaded.raw) !== m.hash) drifted.push(m.file);
    return unitsOf({ name: m.name, file: m.file }, loaded.text);
  });
  if (withAlwaysOn) units.push(...alwaysOnUnits(root, manifest));
  const index = buildSearchIndex(units, new Map(entries.map((m) => [m.name, m.triggers])));
  unitIndexCache.set(cacheKey, { signature, index, units, drifted, missing });
  return { index, units, drifted, missing };
}
function clearUnitIndexCache() {
  unitIndexCache.clear();
}
function recall(root, manifest, query, options = {}) {
  if (options.module !== void 0 && !onDemandEntries(manifest).some((m) => m.name === options.module)) {
    const known = onDemandEntries(manifest).map((m) => m.name).join(", ") || "(none)";
    throw new McpTargetError(`unknown OnDemandMemory file "${options.module}". known OnDemandMemory files: ${known}`);
  }
  const { index, drifted, missing } = getUnitIndex(root, manifest, options.includeAlwaysOn === true);
  const maxTokens = options.maxTokens ?? RECALL_MAX_TOKENS;
  let ranked = rankUnits(index, query);
  if (options.module !== void 0) {
    const wanted = options.module;
    ranked = ranked.filter((r) => r.unit.onDemandFile === wanted);
  }
  const picked = selectUnits(ranked, maxTokens);
  return {
    query,
    unit: "section",
    maxTokens,
    matches: picked.map(({ unit, score, matched }) => ({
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
      ...unit.onDemandFile.startsWith("always-on/") ? { alwaysOn: true } : {},
      content: unit.content
    })),
    drifted,
    missing
  };
}

export {
  McpTargetError,
  loadManifest,
  loadOnDemandContent,
  outlineOf,
  getUnitIndex,
  recall,
  recall_exports
};
