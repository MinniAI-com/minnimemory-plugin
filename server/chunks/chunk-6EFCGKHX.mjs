/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME
} from "./chunk-DIUKCWU3.mjs";
import {
  claudeConfigDir,
  pathKey
} from "./chunk-54YQEXEG.mjs";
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

// src/workspace/codexLoad.ts
var codexLoad_exports = {};
__export(codexLoad_exports, {
  CODEX_DEFAULT_CAP: () => CODEX_DEFAULT_CAP,
  CODEX_HOST_FILES: () => CODEX_HOST_FILES,
  CODEX_MEMORY_DIRS: () => CODEX_MEMORY_DIRS,
  codexCandidateNames: () => codexCandidateNames,
  codexFileIn: () => codexFileIn,
  codexLoadedFiles: () => codexLoadedFiles,
  codexMemoriesDir: () => codexMemoriesDir,
  codexNestedFiles: () => codexNestedFiles,
  codexProjectRoot: () => codexProjectRoot,
  codexUserHostFile: () => codexUserHostFile,
  inCodexMemories: () => inCodexMemories,
  readCodexConfig: () => readCodexConfig,
  readToml: () => readToml
});
import fs2 from "node:fs";
import path2 from "node:path";
var CODEX_DEFAULT_CAP = 32 * 1024;
var CODEX_HOST_FILES = ["AGENTS.override.md", "AGENTS.md"];
function readToml(text) {
  const out = /* @__PURE__ */ new Map();
  let table = "";
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/\s#.*$/, "").trim();
    if (!line || line.startsWith("#")) continue;
    const header = /^\[\s*([^\]]+?)\s*\]$/.exec(line);
    if (header) {
      table = (header[1] ?? "").replace(/"/g, "").trim();
      out.set(table, true);
      continue;
    }
    const kv = /^([A-Za-z0-9_.-]+)\s*=\s*(.+)$/.exec(line);
    if (!kv) continue;
    const key = table ? `${table}.${kv[1]}` : kv[1];
    const value = kv[2].trim();
    if (/^-?\d+$/.test(value)) out.set(key, Number(value));
    else if (value === "true" || value === "false") out.set(key, value === "true");
    else if (/^".*"$/.test(value) || /^'.*'$/.test(value)) out.set(key, value.slice(1, -1));
    else if (value.startsWith("[") && value.endsWith("]")) {
      out.set(
        key,
        value.slice(1, -1).split(",").map((v) => v.trim().replace(/^["']|["']$/g, "")).filter(Boolean)
      );
    }
  }
  return out;
}
function readText(abs) {
  try {
    return fs2.readFileSync(abs, "utf8");
  } catch {
    return void 0;
  }
}
function readCodexConfig(configDir, projectRoot) {
  const config = { projectDocMaxBytes: CODEX_DEFAULT_CAP, capSource: "default", fallbackNames: [], hooksEnabled: true, memoriesEnabled: false, mcpHasMinnimemory: false };
  const files = [path2.join(configDir, "config.toml"), ...projectRoot ? [path2.join(projectRoot, ".codex", "config.toml")] : []];
  for (const f of files) {
    const text = readText(f);
    if (text === void 0) continue;
    const t = readToml(text);
    const cap = t.get("project_doc_max_bytes");
    if (typeof cap === "number" && cap > 0) {
      config.projectDocMaxBytes = cap;
      config.capSource = f;
    }
    const names = t.get("project_doc_fallback_filenames");
    if (Array.isArray(names)) config.fallbackNames = names;
    const hooks = t.get("features.hooks");
    if (typeof hooks === "boolean") config.hooksEnabled = hooks;
    const memories = t.get("features.memories");
    if (typeof memories === "boolean") config.memoriesEnabled = memories;
    const useMemories = t.get("memories.use_memories");
    if (typeof useMemories === "boolean") config.memoriesEnabled = useMemories;
    if (t.has("mcp_servers.minnimemory")) config.mcpHasMinnimemory = true;
  }
  return config;
}
function codexProjectRoot(cwd) {
  let dir = path2.resolve(cwd);
  for (; ; ) {
    if (fs2.existsSync(path2.join(dir, ".git"))) return dir;
    const parent = path2.dirname(dir);
    if (parent === dir) return path2.resolve(cwd);
    dir = parent;
  }
}
function nonEmptyFile(abs) {
  try {
    const st = fs2.statSync(abs);
    return st.isFile() && st.size > 0 ? st.size : void 0;
  } catch {
    return void 0;
  }
}
function pickIn(dir, names) {
  for (const name of names) {
    const abs = path2.join(dir, name);
    const bytes = nonEmptyFile(abs);
    if (bytes === void 0) continue;
    const agents = path2.join(dir, "AGENTS.md");
    const shadows = name === "AGENTS.override.md" && nonEmptyFile(agents) !== void 0 ? agents : void 0;
    return { abs, bytes, ...shadows ? { shadows } : {} };
  }
  return void 0;
}
function codexFileIn(dir, config) {
  return pickIn(dir, codexCandidateNames(config))?.abs;
}
function codexUserHostFile(configDir) {
  return pickIn(configDir, CODEX_HOST_FILES);
}
var CODEX_MEMORY_DIRS = ["memories_v2", "memories"];
function codexMemoriesDir(configDir) {
  for (const name of CODEX_MEMORY_DIRS) {
    const found = memoryFolderStats(path2.join(configDir, name));
    if (found) return found;
  }
  return void 0;
}
function memoryFolderStats(abs) {
  let files = 0;
  let bytes = 0;
  const walk = (dir, depth) => {
    let entries;
    try {
      entries = fs2.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = path2.join(dir, e.name);
      if (e.isDirectory() && depth < 4) walk(full, depth + 1);
      else if (e.isFile()) {
        files++;
        try {
          bytes += fs2.statSync(full).size;
        } catch {
        }
      }
    }
  };
  walk(abs, 0);
  return files > 0 ? { abs, files, bytes } : void 0;
}
function inCodexMemories(configDir, dir) {
  return CODEX_MEMORY_DIRS.some((name) => {
    const rel = path2.relative(path2.join(configDir, name), path2.resolve(dir));
    return rel === "" || !rel.startsWith("..") && !path2.isAbsolute(rel);
  });
}
function codexCandidateNames(config) {
  return [...CODEX_HOST_FILES, ...config.fallbackNames.filter((n) => !CODEX_HOST_FILES.includes(n))];
}
function codexLoadedFiles(cwd, opts) {
  const config = opts.config ?? readCodexConfig(opts.configDir, opts.projectRoot);
  const names = codexCandidateNames(config);
  const out = [];
  let total = 0;
  let order = 0;
  const push = (f, layer) => {
    const loaded = layer === "user" || total + f.bytes <= config.projectDocMaxBytes;
    const kept = !loaded && total < config.projectDocMaxBytes ? config.projectDocMaxBytes - total : 0;
    if (layer === "project") total = Math.min(total + f.bytes, config.projectDocMaxBytes);
    out.push({ abs: f.abs, layer, bytes: f.bytes, loaded, order: order++, ...kept > 0 ? { keptBytes: kept } : {}, ...f.shadows ? { shadows: f.shadows } : {} });
  };
  const user = opts.user !== false ? codexUserHostFile(opts.configDir) : void 0;
  if (user) push(user, "user");
  const root = path2.resolve(opts.projectRoot);
  const leaf = path2.resolve(cwd);
  const rel = path2.relative(root, leaf);
  const inside2 = rel === "" || !rel.startsWith("..") && !path2.isAbsolute(rel);
  const dirs = [root];
  if (inside2 && rel) {
    let dir = root;
    for (const seg of rel.split(path2.sep)) {
      dir = path2.join(dir, seg);
      dirs.push(dir);
    }
  }
  for (const dir of dirs) {
    const f = pickIn(dir, names);
    if (f && !(user && pathKey(path2.resolve(f.abs)) === pathKey(path2.resolve(user.abs)))) push(f, "project");
  }
  return out;
}
function codexNestedFiles(cwd, config, limits = { depth: 8, dirs: 5e3 }) {
  const names = codexCandidateNames(config);
  const skip = /* @__PURE__ */ new Set([".git", "node_modules", ".minnimemory", "dist", "build", "out", "target", "vendor", ".venv", "venv", "__pycache__", ".next", "coverage"]);
  const out = [];
  let dirs = 0;
  const walk = (dir, depth) => {
    if (depth > limits.depth || dirs > limits.dirs) return;
    let entries;
    try {
      entries = fs2.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!e.isDirectory() || skip.has(e.name) || e.name.startsWith(".")) continue;
      dirs++;
      const sub = path2.join(dir, e.name);
      const f = pickIn(sub, names);
      if (f) out.push({ abs: f.abs, bytes: f.bytes });
      walk(sub, depth + 1);
    }
  };
  walk(path2.resolve(cwd), 1);
  return out;
}

// src/runtime/loadLog.ts
var loadLog_exports = {};
__export(loadLog_exports, {
  loadLogPath: () => loadLogPath,
  readLoadLog: () => readLoadLog,
  recordLoad: () => recordLoad
});
import fs3 from "node:fs";
import path3 from "node:path";
var MAX_SESSIONS = 50;
var MAX_LINES = 1e4;
function slug(abs) {
  return abs.replace(/[^a-zA-Z0-9]/g, "-");
}
function loadLogPath(cwd) {
  let abs = path3.resolve(cwd);
  try {
    abs = fs3.realpathSync(abs);
  } catch {
  }
  return path3.join(claudeConfigDir(), "minnimemory", "loads", `${slug(abs)}.jsonl`);
}
function readLoadLog(cwd) {
  const file = loadLogPath(cwd);
  let raw;
  try {
    raw = fs3.readFileSync(file, "utf8");
  } catch {
    return void 0;
  }
  let lines = raw.split("\n").filter((l) => l.trim() !== "");
  if (lines.length > MAX_LINES * 2) {
    lines = lines.slice(-MAX_LINES);
    try {
      const tmp = `${file}.${process.pid}.tmp`;
      fs3.writeFileSync(tmp, `${lines.join("\n")}
`, "utf8");
      fs3.renameSync(tmp, file);
    } catch {
    }
  }
  const log = { version: 1, cwd: path3.resolve(cwd), sessions: [], files: {} };
  for (const line of lines.slice(-MAX_LINES)) {
    let e;
    try {
      e = JSON.parse(line);
    } catch {
      continue;
    }
    if (!e || typeof e.f !== "string" || typeof e.t !== "string") continue;
    const entry = log.files[e.f] ?? { reasons: [], count: 0, firstSeen: e.t, lastSeen: e.t };
    if (e.r && !entry.reasons.includes(e.r)) entry.reasons.push(e.r);
    if (e.m) entry.memoryType = e.m;
    entry.count += 1;
    if (e.t > entry.lastSeen) entry.lastSeen = e.t;
    if (e.t < entry.firstSeen) entry.firstSeen = e.t;
    log.files[e.f] = entry;
    if (e.s && !log.sessions.includes(e.s)) log.sessions.push(e.s);
  }
  if (log.sessions.length > MAX_SESSIONS) log.sessions = log.sessions.slice(-MAX_SESSIONS);
  return Object.keys(log.files).length > 0 ? log : void 0;
}
function recordLoad(event, now = /* @__PURE__ */ new Date()) {
  if (!event.cwd || !event.file_path) return;
  try {
    const file = loadLogPath(event.cwd);
    const line = { t: now.toISOString(), f: path3.resolve(event.cwd, event.file_path) };
    if (event.load_reason) line.r = event.load_reason;
    if (event.memory_type) line.m = event.memory_type;
    if (event.session_id) line.s = event.session_id;
    fs3.mkdirSync(path3.dirname(file), { recursive: true });
    fs3.appendFileSync(file, `${JSON.stringify(line)}
`, "utf8");
  } catch {
  }
}

export {
  repoRecordPath,
  repoRecordContent,
  readRepoRecord,
  repoRecordedSet,
  repoRecord_exports,
  CODEX_HOST_FILES,
  readCodexConfig,
  codexProjectRoot,
  codexFileIn,
  codexUserHostFile,
  codexMemoriesDir,
  inCodexMemories,
  codexLoadedFiles,
  codexNestedFiles,
  codexLoad_exports,
  readLoadLog,
  recordLoad,
  loadLog_exports
};
