/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  splitFrontmatter
} from "./chunk-W43TO2VY.mjs";
import {
  claudeConfigDir
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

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
import fs from "node:fs";
import path from "node:path";
var CLAUDE_FILES = ["CLAUDE.md", ".claude/CLAUDE.md", "CLAUDE.local.md"];
var AGENTS_FILES = ["AGENTS.md", ".claude/AGENTS.md"];
var SKIP_DIRS = /* @__PURE__ */ new Set([".git", "node_modules", ".minnimemory", "dist", "build", "out", "target", "vendor", ".venv", "venv", "__pycache__", ".next", "coverage"]);
var MAX_WALK_DEPTH = 8;
var MAX_WALK_DIRS = 5e3;
function isFile(abs) {
  try {
    return fs.statSync(abs).isFile();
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
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) walk(abs);
      else if (e.isFile() && e.name.toLowerCase().endsWith(".md")) {
        let content = "";
        try {
          content = fs.readFileSync(abs, "utf8");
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
  const stop = process.env.MINNIMEMORY_ANCESTOR_STOP ? path.resolve(process.env.MINNIMEMORY_ANCESTOR_STOP).toLowerCase() : void 0;
  let dir = path.resolve(cwd);
  for (; ; ) {
    out.unshift(dir);
    const parent = path.dirname(dir);
    if (parent === dir || dir.toLowerCase() === stop) break;
    dir = parent;
  }
  return out;
}
function agentsMdActive(cwd, excluded = () => false, within) {
  const userHost = path.resolve(claudeConfigDir(), "CLAUDE.md").toLowerCase();
  const bound = within ? path.resolve(within).toLowerCase() : void 0;
  const dirs = ancestorsRootFirst(cwd).filter((d) => !bound || d.toLowerCase() === bound || d.toLowerCase().startsWith(bound + path.sep));
  return !dirs.some(
    (dir) => CLAUDE_FILES.some((f) => {
      const abs = path.join(dir, f);
      return path.resolve(abs).toLowerCase() !== userHost && !excluded(abs) && isFile(abs);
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
  const files = [path.join(projectRoot, ".claude", "settings.json"), path.join(projectRoot, ".claude", "settings.local.json")];
  if (machine) files.unshift(path.join(claudeConfigDir(), "settings.json"));
  const patterns = [];
  for (const f of files) {
    try {
      const raw = JSON.parse(fs.readFileSync(f, "utf8"));
      if (Array.isArray(raw.claudeMdExcludes)) {
        for (const p of raw.claudeMdExcludes) if (typeof p === "string" && p) patterns.push(globToRegExp(p));
      }
    } catch {
    }
  }
  return (abs) => {
    const p = path.resolve(abs).split(path.sep).join("/");
    return patterns.some((re) => re.test(p));
  };
}
function claudeLoadedFiles(cwd, options) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const root = path.resolve(options.projectRoot ?? cwd);
  const excluded = claudeMdExcludes(root, options.machine);
  const add = (f) => {
    const key = path.resolve(f.abs).toLowerCase();
    if (seen.has(key) || !isFile(f.abs)) return;
    if (f.owner !== "managed" && excluded(f.abs)) return;
    seen.add(key);
    out.push(f);
  };
  const inProject = (dir) => dir.toLowerCase() === root.toLowerCase() || dir.toLowerCase().startsWith(root.toLowerCase() + path.sep);
  const notLoaded = options.report?.agentsNotLoaded;
  const passOver = (dir) => {
    if (!notLoaded || !inProject(dir)) return;
    const beside = CLAUDE_FILES.find((f) => isFile(path.join(dir, f)) && !excluded(path.join(dir, f)));
    for (const f of AGENTS_FILES) {
      const abs = path.join(dir, f);
      if (isFile(abs) && !excluded(abs) && !notLoaded.some((n) => n.abs === abs)) notLoaded.push({ abs, dir, beside });
    }
  };
  if (options.machine) {
    add({ abs: managedPolicyPath(), owner: "managed", when: "session" });
    const config = claudeConfigDir();
    add({ abs: path.join(config, "CLAUDE.md"), owner: "user", when: "session" });
    for (const r of listRuleFiles(path.join(config, "rules"))) {
      add({ abs: r.abs, owner: "user", when: r.globs.length ? "path-rule" : "session", trigger: r.globs.join(", ") || void 0 });
    }
  }
  const agents = agentsMdActive(cwd, excluded, options.machine ? void 0 : root);
  for (const dir of ancestorsRootFirst(cwd)) {
    if (!options.machine && !inProject(dir)) continue;
    for (const f of CLAUDE_FILES) add({ abs: path.join(dir, f), owner: f === "CLAUDE.local.md" ? "local" : "project", when: "session" });
    if (agents) for (const f of AGENTS_FILES) add({ abs: path.join(dir, f), owner: "project", when: "session" });
    else passOver(dir);
  }
  for (const r of listRuleFiles(path.join(path.resolve(cwd), ".claude", "rules"))) {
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
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!e.isDirectory() || SKIP_DIRS.has(e.name) || e.name.startsWith(".")) continue;
      dirs++;
      const sub = path.join(dir, e.name);
      const hasClaude = CLAUDE_FILES.some((f) => isFile(path.join(sub, f)));
      for (const f of CLAUDE_FILES) add({ abs: path.join(sub, f), owner: f === "CLAUDE.local.md" ? "local" : "project", when: "subfolder", trigger: sub });
      if (agents && !hasClaude) for (const f of AGENTS_FILES) add({ abs: path.join(sub, f), owner: "project", when: "subfolder", trigger: sub });
      else passOver(sub);
      for (const r of listRuleFiles(path.join(sub, ".claude", "rules"))) {
        add({ abs: r.abs, owner: "project", when: r.globs.length ? "path-rule" : "subfolder", trigger: r.globs.join(", ") || sub });
      }
      walk(sub, depth + 1);
    }
  };
  walk(path.resolve(cwd), 1);
  return out;
}

export {
  MAX_WALK_DEPTH,
  MAX_WALK_DIRS,
  isFile,
  claudeLoadedFiles,
  claudeLoad_exports
};
