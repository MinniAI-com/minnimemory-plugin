/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/host.ts
var host_exports = {};
__export(host_exports, {
  HOST_NAMES: () => HOST_NAMES,
  currentHost: () => currentHost,
  detectHost: () => detectHost,
  hostConfigDir: () => hostConfigDir,
  hostLabel: () => hostLabel,
  isHostName: () => isHostName,
  setHost: () => setHost
});
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
var HOST_NAMES = ["claude", "codex"];
function isHostName(value) {
  return value === "claude" || value === "codex";
}
var current;
function setHost(host) {
  current = host;
}
function currentHost() {
  return current ?? (process.env.CODEX_HOME ? "codex" : "claude");
}
function hostConfigDir(host = currentHost(), env = process.env, home = os.homedir()) {
  if (host === "codex") return env.CODEX_HOME || path.join(home, ".codex");
  return env.CLAUDE_CONFIG_DIR || path.join(home, ".claude");
}
function hostLabel(host = currentHost()) {
  return host === "codex" ? "Codex" : "Claude Code";
}
function detectHost(h, override) {
  if (override) return override;
  if (h.env.CODEX_HOME) return "codex";
  const codexConfigs = [path.join(h.cwd, ".codex", "config.toml"), path.join(h.home, ".codex", "config.toml")];
  const codexNamesUs = codexConfigs.some((f) => /^\s*\[mcp_servers\.minnimemory\]\s*$/m.test(readText(f)));
  if (codexNamesUs && !readText(path.join(h.home, ".claude.json")).includes('"minnimemory"')) return "codex";
  return "claude";
}
function readText(abs) {
  try {
    return fs.readFileSync(abs, "utf8");
  } catch {
    return "";
  }
}

// src/workspace/paths.ts
var paths_exports = {};
__export(paths_exports, {
  claudeConfigDir: () => claudeConfigDir,
  containedIn: () => containedIn,
  containmentOf: () => containmentOf,
  directCliPath: () => directCliPath,
  hostConfigDir: () => hostConfigDir,
  isAppleDouble: () => isAppleDouble,
  isEscapingRelative: () => isEscapingRelative,
  pathKey: () => pathKey,
  realPathOf: () => realPathOf
});
import fs2 from "node:fs";
import path2 from "node:path";
function claudeConfigDir() {
  return hostConfigDir("claude");
}
var CLI_FILE_NAMES = /* @__PURE__ */ new Set(["cli.js", "cli.mjs"]);
function directCliPath(cliPath) {
  if (!cliPath || !CLI_FILE_NAMES.has(path2.basename(cliPath)) || !fs2.existsSync(cliPath)) return void 0;
  return path2.resolve(cliPath).replace(/\\/g, "/");
}
function realPathOf(abs) {
  if (fs2.existsSync(abs)) return fs2.realpathSync(abs);
  const resolved = path2.resolve(abs);
  const root = path2.parse(resolved).root;
  const segments = resolved.slice(root.length).split(path2.sep).filter((s) => s.length > 0);
  let existing = root;
  let depth = 0;
  for (; depth < segments.length; depth++) {
    const next = path2.join(existing, segments[depth]);
    if (!fs2.existsSync(next)) break;
    existing = next;
  }
  if (!fs2.existsSync(existing)) return abs;
  const real = fs2.realpathSync(existing);
  const rest = segments.slice(depth);
  return rest.length > 0 ? path2.join(real, ...rest) : real;
}
function pathKey(p) {
  const s = p.normalize("NFC");
  return process.platform === "win32" || process.platform === "darwin" ? s.toLowerCase() : s;
}
var isAppleDouble = (name) => name.startsWith("._");
function containedIn(root, abs) {
  const realRoot = pathKey(fs2.existsSync(root) ? fs2.realpathSync(root) : path2.resolve(root));
  const real = pathKey(realPathOf(abs));
  return real === realRoot || real.startsWith(realRoot.endsWith(path2.sep) ? realRoot : realRoot + path2.sep);
}
function containmentOf(root) {
  const realRoot = pathKey(fs2.existsSync(root) ? fs2.realpathSync(root) : path2.resolve(root));
  const prefix = realRoot.endsWith(path2.sep) ? realRoot : realRoot + path2.sep;
  const dirs = /* @__PURE__ */ new Map();
  const realDir = (dir) => {
    let real = dirs.get(dir);
    if (real === void 0) {
      real = realPathOf(dir);
      dirs.set(dir, real);
    }
    return real;
  };
  return (abs) => {
    const resolved = path2.resolve(abs);
    const parent = path2.dirname(resolved);
    let real;
    let plain = false;
    if (parent !== resolved) {
      try {
        plain = !fs2.lstatSync(resolved).isSymbolicLink();
      } catch {
        plain = false;
      }
    }
    if (plain) real = path2.join(realDir(parent), path2.basename(resolved));
    else real = realPathOf(abs);
    const key = pathKey(real);
    return key === realRoot || key.startsWith(prefix);
  };
}
function isEscapingRelative(rel) {
  return path2.isAbsolute(rel) || rel.split(/[/\\]/).includes("..");
}

export {
  HOST_NAMES,
  isHostName,
  setHost,
  currentHost,
  hostConfigDir,
  hostLabel,
  detectHost,
  host_exports,
  claudeConfigDir,
  directCliPath,
  realPathOf,
  pathKey,
  isAppleDouble,
  containedIn,
  containmentOf,
  isEscapingRelative,
  paths_exports
};
