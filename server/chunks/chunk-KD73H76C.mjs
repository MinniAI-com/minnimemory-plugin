/* MinniMemoryMCP (c) 2026 Minni AI Corp. Licensed under the Apache License, Version 2.0, see LICENSE. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  RULES,
  claudeProjectSlug,
  discover,
  projectKeyRoots,
  readFolderManifest
} from "./chunk-RWQKMHZJ.mjs";
import {
  initCommand,
  shellSafe
} from "./chunk-O4E542HL.mjs";
import {
  claudeConfigDir,
  defaultHostBudget,
  hostConfigDir,
  pathKey
} from "./chunk-GGNKZKGJ.mjs";
import {
  DEFAULT_CONFIG,
  SEVERITY_ORDER,
  TOKENIZER_ID,
  alwaysLoaded
} from "./chunk-OKDNO3ZM.mjs";
import {
  __export
} from "./chunk-I2EADMEQ.mjs";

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

// src/audit/doctor.ts
var doctor_exports = {};
__export(doctor_exports, {
  auditWorkspace: () => auditWorkspace,
  doctor: () => doctor,
  resolveConfig: () => resolveConfig
});
import path2 from "node:path";
import fs2 from "node:fs";
function resolveConfig(partial = {}) {
  return { ...DEFAULT_CONFIG, ...partial };
}
function budgetFor(workspace, partial) {
  if (partial.budget !== void 0) return partial.budget;
  const compiledAt = readFolderManifest(workspace.root)?.budget;
  if (compiledAt !== void 0) return compiledAt;
  const host = workspace.files.find((f) => f.kind === "host" && f.alwaysLoaded);
  const target = workspace.pointerTarget ? workspace.files.find((f) => path2.relative(workspace.root, f.abs).split(path2.sep).join("/") === workspace.pointerTarget) : void 0;
  const measured = target ?? host;
  if (measured && workspace.shape !== "memory-dir") return defaultHostBudget(measured.tokens);
  return DEFAULT_CONFIG.budget;
}
function selectedRules(config) {
  const only = config.only.map((s) => s.toUpperCase());
  const ignore = config.ignore.map((s) => s.toUpperCase());
  return RULES.filter((rule) => {
    const id = rule.id.toUpperCase();
    if (only.length > 0 && !only.includes(id)) return false;
    if (ignore.includes(id)) return false;
    return true;
  });
}
function sortFindings(findings) {
  return [...findings].sort((a, b) => {
    const sev = SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity];
    if (sev !== 0) return sev;
    if (a.rule !== b.rule) return a.rule.localeCompare(b.rule);
    if (a.file !== b.file) return a.file.localeCompare(b.file);
    return (a.startLine ?? 0) - (b.startLine ?? 0);
  });
}
function auditWorkspace(workspace, partial = {}) {
  const config = resolveConfig({ ...partial, budget: budgetFor(workspace, partial) });
  const findings = [];
  for (const rule of selectedRules(config)) {
    try {
      findings.push(...rule.run({ workspace, config }));
    } catch (err) {
      findings.push({
        rule: rule.id,
        severity: "low",
        message: `rule failed to run: ${err.message}`,
        file: "."
      });
    }
  }
  const deadTwins = new Set(findings.filter((f) => f.rule === "MM015").map((f) => f.file));
  const withoutFolded = deadTwins.size === 0 ? findings : findings.filter((f) => {
    if (f.rule === "MM004") return !deadTwins.has(f.file);
    if (f.rule === "MM005") {
      if (deadTwins.has(f.file)) return false;
      for (const dead of deadTwins) if (f.message.includes(dead)) return false;
      return true;
    }
    return true;
  });
  pointAtMemoryFolder(withoutFolded, workspace);
  const loaded = alwaysLoaded(workspace);
  return {
    workspace,
    findings: sortFindings(withoutFolded),
    alwaysLoadedTokens: loaded.reduce((n, f) => n + f.tokens, 0),
    alwaysLoadedFiles: loaded.length,
    budget: config.budget,
    tokenizer: TOKENIZER_ID
  };
}
function folderInit(folder) {
  const target = folder.split(path2.sep).join("/");
  return shellSafe(target) ? `\`${initCommand(target)}\`` : `\`${initCommand()}\` from inside ${target}`;
}
function pointAtMemoryFolder(findings, workspace) {
  const add = (f, hint) => {
    f.hint = f.hint ? `${f.hint}; ${hint}` : hint;
  };
  for (const f of findings) {
    if (!f.file.startsWith("(user)/")) continue;
    const abs = workspace.files.find((w) => w.rel === f.file)?.abs;
    const folder = abs ? path2.dirname(abs) : void 0;
    if (!folder || !fs2.existsSync(path2.join(folder, "MEMORY.md"))) continue;
    add(
      f,
      `this file is in a memory folder your user-level CLAUDE.md imports from, which a project apply does not compile; in a terminal run ${folderInit(folder)}, then apply what it prints`
    );
  }
}
function doctor(target, partial = {}, discoverOptions = {}) {
  resolveConfig(partial);
  return auditWorkspace(discover(target, discoverOptions), partial);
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
  resolveConfig,
  auditWorkspace,
  doctor,
  doctor_exports
};
