/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME,
  DEFAULT_BUDGET,
  claudeConfigDir,
  isAppleDouble,
  pathKey,
  realPathOf
} from "./chunk-S5PNDCM3.mjs";
import {
  splitFrontmatter
} from "./chunk-N22PUVSB.mjs";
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

// src/workspace/repoRecord.ts
var repoRecord_exports = {};
__export(repoRecord_exports, {
  REPO_RECORD_FILE: () => REPO_RECORD_FILE,
  readRepoRecord: () => readRepoRecord,
  repoRecordContent: () => repoRecordContent,
  repoRecordPath: () => repoRecordPath,
  repoRecordedSet: () => repoRecordedSet
});
import fs2 from "node:fs";
import path2 from "node:path";
var REPO_RECORD_FILE = "discovery.json";
function repoRecordPath(root) {
  return path2.join(root, COMPILED_DIR_NAME, REPO_RECORD_FILE);
}
var inside = (root, abs) => {
  const rel = path2.relative(root, abs);
  if (!rel || rel.startsWith("..") || path2.isAbsolute(rel)) return void 0;
  return rel.split(path2.sep).join("/");
};
function repoRecordContent(root, alwaysLoaded) {
  const rels = alwaysLoaded.map((f) => inside(root, path2.resolve(f))).filter((f) => f !== void 0);
  const files = [...new Set(rels.filter((f) => path2.posix.basename(f) !== "CLAUDE.local.md"))].sort();
  const record = { version: 1, files };
  return `${JSON.stringify(record, null, 2)}
`;
}
function readRepoRecord(root) {
  try {
    const raw = JSON.parse(fs2.readFileSync(repoRecordPath(root), "utf8"));
    if (raw.version !== 1 || !Array.isArray(raw.files)) return void 0;
    const files = raw.files.filter((f) => typeof f === "string" && !path2.isAbsolute(f) && !f.split(/[\\/]/).includes(".."));
    return { version: 1, files };
  } catch {
    return void 0;
  }
}
function repoRecordedSet(root) {
  const rec = readRepoRecord(root);
  if (!rec || rec.files.length === 0) return void 0;
  const files = rec.files.map((f) => path2.join(root, ...f.split("/"))).filter((f) => fs2.existsSync(f));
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
import fs3 from "node:fs";
import path3 from "node:path";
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
    return fs3.readFileSync(abs, "utf8");
  } catch {
    return void 0;
  }
}
function readCodexConfig(configDir, projectRoot) {
  const config = { projectDocMaxBytes: CODEX_DEFAULT_CAP, capSource: "default", fallbackNames: [], hooksEnabled: true, memoriesEnabled: false, mcpHasMinnimemory: false };
  const files = [path3.join(configDir, "config.toml"), ...projectRoot ? [path3.join(projectRoot, ".codex", "config.toml")] : []];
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
  let dir = path3.resolve(cwd);
  for (; ; ) {
    if (fs3.existsSync(path3.join(dir, ".git"))) return dir;
    const parent = path3.dirname(dir);
    if (parent === dir) return path3.resolve(cwd);
    dir = parent;
  }
}
function nonEmptyFile(abs) {
  try {
    const st = fs3.statSync(abs);
    return st.isFile() && st.size > 0 ? st.size : void 0;
  } catch {
    return void 0;
  }
}
function pickIn(dir, names) {
  for (const name of names) {
    const abs = path3.join(dir, name);
    const bytes = nonEmptyFile(abs);
    if (bytes === void 0) continue;
    const agents = path3.join(dir, "AGENTS.md");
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
    const found = memoryFolderStats(path3.join(configDir, name));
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
      entries = fs3.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = path3.join(dir, e.name);
      if (e.isDirectory() && depth < 4) walk(full, depth + 1);
      else if (e.isFile()) {
        files++;
        try {
          bytes += fs3.statSync(full).size;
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
    const rel = path3.relative(path3.join(configDir, name), path3.resolve(dir));
    return rel === "" || !rel.startsWith("..") && !path3.isAbsolute(rel);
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
  const root = path3.resolve(opts.projectRoot);
  const leaf = path3.resolve(cwd);
  const rel = path3.relative(root, leaf);
  const inside2 = rel === "" || !rel.startsWith("..") && !path3.isAbsolute(rel);
  const dirs = [root];
  if (inside2 && rel) {
    let dir = root;
    for (const seg of rel.split(path3.sep)) {
      dir = path3.join(dir, seg);
      dirs.push(dir);
    }
  }
  for (const dir of dirs) {
    const f = pickIn(dir, names);
    if (f && !(user && pathKey(path3.resolve(f.abs)) === pathKey(path3.resolve(user.abs)))) push(f, "project");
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
      entries = fs3.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!e.isDirectory() || skip.has(e.name) || e.name.startsWith(".")) continue;
      dirs++;
      const sub = path3.join(dir, e.name);
      const f = pickIn(sub, names);
      if (f) out.push({ abs: f.abs, bytes: f.bytes });
      walk(sub, depth + 1);
    }
  };
  walk(path3.resolve(cwd), 1);
  return out;
}

// src/runtime/loadLog.ts
var loadLog_exports = {};
__export(loadLog_exports, {
  loadLogPath: () => loadLogPath,
  readLoadLog: () => readLoadLog,
  recordLoad: () => recordLoad
});
import fs4 from "node:fs";
import path4 from "node:path";
var MAX_SESSIONS = 50;
var MAX_LINES = 1e4;
function slug(abs) {
  return abs.replace(/[^a-zA-Z0-9]/g, "-");
}
function loadLogPath(cwd) {
  let abs = path4.resolve(cwd);
  try {
    abs = fs4.realpathSync(abs);
  } catch {
  }
  return path4.join(claudeConfigDir(), "minnimemory", "loads", `${slug(abs)}.jsonl`);
}
function readLoadLog(cwd) {
  const file = loadLogPath(cwd);
  let raw;
  try {
    raw = fs4.readFileSync(file, "utf8");
  } catch {
    return void 0;
  }
  let lines = raw.split("\n").filter((l) => l.trim() !== "");
  if (lines.length > MAX_LINES * 2) {
    lines = lines.slice(-MAX_LINES);
    try {
      const tmp = `${file}.${process.pid}.tmp`;
      fs4.writeFileSync(tmp, `${lines.join("\n")}
`, "utf8");
      fs4.renameSync(tmp, file);
    } catch {
    }
  }
  const log = { version: 1, cwd: path4.resolve(cwd), sessions: [], files: {} };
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
    const line = { t: now.toISOString(), f: path4.resolve(event.cwd, event.file_path) };
    if (event.load_reason) line.r = event.load_reason;
    if (event.memory_type) line.m = event.memory_type;
    if (event.session_id) line.s = event.session_id;
    fs4.mkdirSync(path4.dirname(file), { recursive: true });
    fs4.appendFileSync(file, `${JSON.stringify(line)}
`, "utf8");
  } catch {
  }
}

// src/workspace/claudeLoad.ts
var claudeLoad_exports = {};
__export(claudeLoad_exports, {
  MAX_WALK_DEPTH: () => MAX_WALK_DEPTH,
  MAX_WALK_DIRS: () => MAX_WALK_DIRS,
  agentsMdActive: () => agentsMdActive,
  ancestorsRootFirst: () => ancestorsRootFirst,
  claudeLoadedFiles: () => claudeLoadedFiles,
  claudeMdExcludes: () => claudeMdExcludes,
  globToRegExp: () => globToRegExp,
  isFile: () => isFile,
  listRuleFiles: () => listRuleFiles,
  managedPolicyPath: () => managedPolicyPath,
  ruleGlobs: () => ruleGlobs
});
import fs5 from "node:fs";
import path5 from "node:path";
var CLAUDE_FILES = ["CLAUDE.md", ".claude/CLAUDE.md", "CLAUDE.local.md"];
var AGENTS_FILES = ["AGENTS.md", ".claude/AGENTS.md"];
var SKIP_DIRS = /* @__PURE__ */ new Set([".git", "node_modules", ".minnimemory", "dist", "build", "out", "target", "vendor", ".venv", "venv", "__pycache__", ".next", "coverage"]);
var MAX_WALK_DEPTH = 8;
var MAX_WALK_DIRS = 5e3;
function isFile(abs) {
  try {
    return fs5.statSync(abs).isFile();
  } catch {
    return false;
  }
}
function managedPolicyPath(platform = process.platform) {
  if (platform === "win32") return "C:\\Program Files\\ClaudeCode\\CLAUDE.md";
  if (platform === "darwin") return "/Library/Application Support/ClaudeCode/CLAUDE.md";
  return "/etc/claude-code/CLAUDE.md";
}
function ruleGlobs(content) {
  const { frontmatter } = splitFrontmatter(content.split(/\r?\n/));
  const out = [];
  let inPaths = false;
  const clean = (v) => v.trim().replace(/^["']|["']$/g, "");
  for (const line of frontmatter) {
    if (line.trim() === "---") {
      inPaths = false;
      continue;
    }
    const key = /^paths:\s*(.*)$/.exec(line);
    if (key) {
      const rest = (key[1] ?? "").trim();
      if (rest.startsWith("[")) rest.replace(/^\[|\]$/g, "").split(",").map(clean).filter(Boolean).forEach((g) => out.push(g));
      else if (rest) out.push(clean(rest));
      inPaths = rest === "";
      continue;
    }
    if (inPaths) {
      const item = /^\s*-\s*(.+)$/.exec(line);
      if (item) out.push(clean(item[1] ?? ""));
      else if (/^\S/.test(line)) inPaths = false;
    }
  }
  return out.filter(Boolean);
}
function listRuleFiles(rulesDir) {
  const out = [];
  const walk = (dir) => {
    let entries;
    try {
      entries = fs5.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const abs = path5.join(dir, e.name);
      if (e.isDirectory()) walk(abs);
      else if (e.isFile() && e.name.toLowerCase().endsWith(".md")) {
        let content = "";
        try {
          content = fs5.readFileSync(abs, "utf8");
        } catch {
        }
        out.push({ abs, globs: ruleGlobs(content) });
      }
    }
  };
  walk(rulesDir);
  return out;
}
function ancestorsRootFirst(cwd) {
  const out = [];
  const stop = process.env.MINNIMEMORY_ANCESTOR_STOP ? path5.resolve(process.env.MINNIMEMORY_ANCESTOR_STOP).toLowerCase() : void 0;
  let dir = path5.resolve(cwd);
  for (; ; ) {
    out.unshift(dir);
    const parent = path5.dirname(dir);
    if (parent === dir || dir.toLowerCase() === stop) break;
    dir = parent;
  }
  return out;
}
function agentsMdActive(cwd, excluded = () => false, within) {
  const userHost = path5.resolve(claudeConfigDir(), "CLAUDE.md").toLowerCase();
  const bound = within ? path5.resolve(within).toLowerCase() : void 0;
  const dirs = ancestorsRootFirst(cwd).filter((d) => !bound || d.toLowerCase() === bound || d.toLowerCase().startsWith(bound + path5.sep));
  return !dirs.some(
    (dir) => CLAUDE_FILES.some((f) => {
      const abs = path5.join(dir, f);
      return path5.resolve(abs).toLowerCase() !== userHost && !excluded(abs) && isFile(abs);
    })
  );
}
function globToRegExp(glob) {
  const g = glob.replace(/\\/g, "/");
  let re = "";
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === "*" && g[i + 1] === "*") {
      re += ".*";
      i++;
      if (g[i + 1] === "/") i++;
    } else if (c === "*") re += "[^/]*";
    else if (c === "?") re += "[^/]";
    else re += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${re}$`, process.platform === "win32" ? "i" : "");
}
function claudeMdExcludes(projectRoot, machine) {
  const files = [path5.join(projectRoot, ".claude", "settings.json"), path5.join(projectRoot, ".claude", "settings.local.json")];
  if (machine) files.unshift(path5.join(claudeConfigDir(), "settings.json"));
  const patterns = [];
  for (const f of files) {
    try {
      const raw = JSON.parse(fs5.readFileSync(f, "utf8"));
      if (Array.isArray(raw.claudeMdExcludes)) {
        for (const p of raw.claudeMdExcludes) if (typeof p === "string" && p) patterns.push(globToRegExp(p));
      }
    } catch {
    }
  }
  return (abs) => {
    const p = path5.resolve(abs).split(path5.sep).join("/");
    return patterns.some((re) => re.test(p));
  };
}
function claudeLoadedFiles(cwd, options) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const root = path5.resolve(options.projectRoot ?? cwd);
  const excluded = claudeMdExcludes(root, options.machine);
  const add = (f) => {
    const key = path5.resolve(f.abs).toLowerCase();
    if (seen.has(key) || !isFile(f.abs)) return;
    if (f.owner !== "managed" && excluded(f.abs)) return;
    seen.add(key);
    out.push(f);
  };
  const inProject = (dir) => dir.toLowerCase() === root.toLowerCase() || dir.toLowerCase().startsWith(root.toLowerCase() + path5.sep);
  const notLoaded = options.report?.agentsNotLoaded;
  const passOver = (dir) => {
    if (!notLoaded || !inProject(dir)) return;
    const beside = CLAUDE_FILES.find((f) => isFile(path5.join(dir, f)) && !excluded(path5.join(dir, f)));
    for (const f of AGENTS_FILES) {
      const abs = path5.join(dir, f);
      if (isFile(abs) && !excluded(abs) && !notLoaded.some((n) => n.abs === abs)) notLoaded.push({ abs, dir, beside });
    }
  };
  if (options.machine) {
    add({ abs: managedPolicyPath(), owner: "managed", when: "session" });
    const config = claudeConfigDir();
    add({ abs: path5.join(config, "CLAUDE.md"), owner: "user", when: "session" });
    for (const r of listRuleFiles(path5.join(config, "rules"))) {
      add({ abs: r.abs, owner: "user", when: r.globs.length ? "path-rule" : "session", trigger: r.globs.join(", ") || void 0 });
    }
  }
  const agents = agentsMdActive(cwd, excluded, options.machine ? void 0 : root);
  for (const dir of ancestorsRootFirst(cwd)) {
    if (!options.machine && !inProject(dir)) continue;
    for (const f of CLAUDE_FILES) add({ abs: path5.join(dir, f), owner: f === "CLAUDE.local.md" ? "local" : "project", when: "session" });
    if (agents) for (const f of AGENTS_FILES) add({ abs: path5.join(dir, f), owner: "project", when: "session" });
    else passOver(dir);
  }
  for (const r of listRuleFiles(path5.join(path5.resolve(cwd), ".claude", "rules"))) {
    add({ abs: r.abs, owner: "project", when: r.globs.length ? "path-rule" : "session", trigger: r.globs.join(", ") || void 0 });
  }
  if (options.subfolders === false) return out;
  let dirs = 0;
  const walk = (dir, depth) => {
    if (depth > MAX_WALK_DEPTH || dirs > MAX_WALK_DIRS) {
      if (options.report) options.report.walkCapped = true;
      return;
    }
    let entries;
    try {
      entries = fs5.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!e.isDirectory() || SKIP_DIRS.has(e.name) || e.name.startsWith(".")) continue;
      dirs++;
      const sub = path5.join(dir, e.name);
      const hasClaude = CLAUDE_FILES.some((f) => isFile(path5.join(sub, f)));
      for (const f of CLAUDE_FILES) add({ abs: path5.join(sub, f), owner: f === "CLAUDE.local.md" ? "local" : "project", when: "subfolder", trigger: sub });
      if (agents && !hasClaude) for (const f of AGENTS_FILES) add({ abs: path5.join(sub, f), owner: "project", when: "subfolder", trigger: sub });
      else passOver(sub);
      for (const r of listRuleFiles(path5.join(sub, ".claude", "rules"))) {
        add({ abs: r.abs, owner: "project", when: r.globs.length ? "path-rule" : "subfolder", trigger: r.globs.join(", ") || sub });
      }
      walk(sub, depth + 1);
    }
  };
  walk(path5.resolve(cwd), 1);
  return out;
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
  folderCore_exports,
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
  loadLog_exports,
  MAX_WALK_DEPTH,
  MAX_WALK_DIRS,
  isFile,
  claudeLoadedFiles,
  claudeLoad_exports
};
