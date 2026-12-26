/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  hookRanIn
} from "./chunk-OG25WJXG.mjs";
import {
  VERSION
} from "./chunk-ZBSDS7NO.mjs";
import {
  claudeConfigDir
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/gitRepo.ts
var gitRepo_exports = {};
__export(gitRepo_exports, {
  committedText: () => committedText,
  findGitRepo: () => findGitRepo,
  githubOrigin: () => githubOrigin,
  trackedFiles: () => trackedFiles
});
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
var read = (file) => {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return void 0;
  }
};
function findGitRepo(start) {
  for (let dir = path.resolve(start); ; dir = path.dirname(dir)) {
    const dot = path.join(dir, ".git");
    const stat = fs.statSync(dot, { throwIfNoEntry: false });
    if (stat?.isDirectory()) return { root: dir, gitDir: dot, commonDir: dot };
    const link = stat?.isFile() ? /^gitdir:\s*(.+)$/m.exec(read(dot) ?? "")?.[1] : void 0;
    if (link) {
      const gitDir = path.resolve(dir, link.trim());
      const common = read(path.join(gitDir, "commondir"))?.trim();
      return { root: dir, gitDir, commonDir: common ? path.resolve(gitDir, common) : gitDir };
    }
    if (path.dirname(dir) === dir) return void 0;
  }
}
function githubOrigin(repo) {
  let inOrigin = false;
  for (const line of (read(path.join(repo.commonDir, "config")) ?? "").split(/\r?\n/)) {
    if (/^\s*\[/.test(line)) inOrigin = /^\s*\[\s*remote\s+"origin"\s*\]/i.test(line);
    const url = inOrigin ? /^\s*url\s*=\s*"?([^"\s]+)"?\s*$/i.exec(line)?.[1] : void 0;
    if (!url) continue;
    const m = /^(?:(?:https?|ssh|git):\/\/(?:[^@/]+@)?(?:www\.)?github\.com(?::\d+)?\/|(?:[^@/]+@)?github\.com:)([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?\/?$/i.exec(url);
    return m ? `${m[1]}/${m[2]}` : void 0;
  }
  return void 0;
}
function trackedFiles(repo) {
  const out = /* @__PURE__ */ new Map();
  try {
    const b = fs.readFileSync(path.join(repo.gitDir, "index"));
    const version = b.readUInt32BE(4);
    if (b.toString("latin1", 0, 4) !== "DIRC" || version < 2 || version > 4) return out;
    const count = b.readUInt32BE(8);
    let at = 12;
    let name = Buffer.alloc(0);
    for (let i = 0; i < count; i++) {
      const start = at;
      const blob = b.toString("hex", at + 40, at + 60);
      const flags = b.readUInt16BE(at + 60);
      at += 62;
      const extended = (flags & 16384) !== 0 ? b.readUInt16BE(at) : 0;
      if ((flags & 16384) !== 0) at += 2;
      if (version === 4) {
        let byte = b[at++];
        let drop = byte & 127;
        while (byte & 128) {
          byte = b[at++];
          drop = drop + 1 << 7 | byte & 127;
        }
        const end = b.indexOf(0, at);
        name = Buffer.concat([name.subarray(0, name.length - drop), b.subarray(at, end)]);
        at = end + 1;
      } else {
        const end = b.indexOf(0, at);
        name = b.subarray(at, end);
        at = start + (end - start + 8 & ~7);
      }
      if ((flags & 12288) === 0 && (extended & 8192) === 0) out.set(name.toString("utf8"), blob);
    }
    return out;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
function committedText(repo, tracked, rel) {
  const blob = tracked.get(rel);
  const text = blob === void 0 ? void 0 : read(path.join(repo.root, rel));
  if (text === void 0) return void 0;
  const id = (t) => createHash("sha1").update(`blob ${Buffer.byteLength(t)}\0`).update(t).digest("hex");
  return id(text) === blob || id(text.replace(/\r\n/g, "\n")) === blob ? text : void 0;
}

// src/audit/counts.ts
var counts_exports = {};
__export(counts_exports, {
  MAX_SESSIONS: () => MAX_SESSIONS,
  buildCounts: () => buildCounts,
  hashSessionId: () => hashSessionId
});
import { createHmac, randomBytes } from "node:crypto";
import fs2 from "node:fs";
import path2 from "node:path";
var MAX_SESSIONS = 50;
var MAX_ITEMS = 200;
var NAME = /^[A-Za-z0-9._@-]{1,100}$/;
function idKey() {
  const file = path2.join(claudeConfigDir(), "minnimemory", "counts-id-key");
  fs2.mkdirSync(path2.dirname(file), { recursive: true });
  try {
    fs2.writeFileSync(file, randomBytes(32).toString("hex"), { flag: "wx", mode: 384 });
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
  }
  const key = Buffer.from(fs2.readFileSync(file, "utf8").trim(), "hex");
  if (key.length !== 32) throw new Error(`${file} is not a key minnimemory wrote; delete it to make a new one`);
  return key;
}
function hashSessionId(id, key = idKey()) {
  return createHmac("sha256", key).update(id).digest("hex");
}
var keysOf = (text, field) => {
  try {
    const v = JSON.parse(text ?? "{}")[field];
    return typeof v === "object" && v !== null && !Array.isArray(v) ? Object.entries(v).filter(([, on]) => on !== false).map(([k]) => k) : [];
  } catch {
    return [];
  }
};
function committedSetup(repo, cwd) {
  const tracked = trackedFiles(repo);
  const out = { servers: /* @__PURE__ */ new Set(), plugins: /* @__PURE__ */ new Set(), skills: /* @__PURE__ */ new Set() };
  const below = path2.relative(repo.root, cwd).split(path2.sep).filter(Boolean);
  for (let i = 0; i <= below.length; i++) {
    const at = below.slice(0, i).map((d) => `${d}/`).join("");
    for (const n of keysOf(committedText(repo, tracked, `${at}.mcp.json`), "mcpServers")) out.servers.add(n);
    for (const n of keysOf(committedText(repo, tracked, `${at}.claude/settings.json`), "enabledPlugins")) out.plugins.add(n);
    for (const file of tracked.keys()) {
      if (!file.startsWith(`${at}.claude/`)) continue;
      const rel = file.slice(at.length);
      const skill = /^\.claude\/skills\/([^/]+)\/SKILL\.md$/.exec(rel)?.[1] ?? /^\.claude\/commands\/(.+)\.md$/.exec(rel)?.[1]?.replaceAll("/", ":");
      if (skill) out.skills.add(skill);
    }
  }
  return { servers: [...out.servers].sort(), plugins: [...out.plugins].sort(), skills: [...out.skills].sort() };
}
var inToolName = (name) => name.replace(/[^A-Za-z0-9_-]/g, "_");
var add = (into, from) => {
  for (const [k, n] of Object.entries(from)) into[k] = (into[k] ?? 0) + n;
};
function itemsOf(s, shaped, committed) {
  const mcp = {};
  const skills = {};
  for (const r of shaped) {
    add(mcp, r.parts.toolsMcp);
    add(skills, r.parts.skills);
  }
  const rows = /* @__PURE__ */ new Map();
  const row = (kind, name) => rows.set(`${kind} ${name}`, { item: { kind, name, tokens_per_request: 0, calls: 0 }, tokens: 0 });
  for (const n of committed.servers) row("mcp", n);
  for (const n of committed.plugins) row("plugin", n);
  for (const n of committed.skills) row("skill", n);
  const personal = { item: { kind: "personal", tokens_per_request: 0, calls: 0 }, tokens: 0 };
  const servers = new Map(committed.servers.map((n) => [inToolName(n), n]));
  const plugins = committed.plugins.map((n) => ({ key: n, name: n.split("@")[0] })).sort((a, b) => b.name.length - a.name.length);
  const ofServer = (tool) => {
    const plugin = plugins.find((p) => tool.startsWith(`plugin_${inToolName(p.name)}_`));
    return (plugin && rows.get(`plugin ${plugin.key}`)) ?? rows.get(`mcp ${servers.get(tool)}`) ?? personal;
  };
  const ofSkill = (name) => {
    const plugin = plugins.find((p) => name.startsWith(`${p.name}:`));
    return rows.get(`skill ${name}`) ?? (plugin && rows.get(`plugin ${plugin.key}`)) ?? personal;
  };
  for (const [n, t] of Object.entries(mcp)) ofServer(n).tokens += t;
  for (const [n, t] of Object.entries(skills)) ofSkill(n).tokens += t;
  for (const [n, c] of Object.entries(s.mcpCalls)) ofServer(n).item.calls += c;
  for (const [n, c] of Object.entries(s.skillCalls ?? {})) {
    const to = ofSkill(n);
    if (to !== personal || n in skills) to.item.calls += c;
  }
  const carried = (r) => r.tokens > 0 || r.item.calls > 0;
  const named = [...rows.values()].filter((r) => carried(r) && r.item.kind !== "personal" && NAME.test(r.item.name));
  const all = named.sort((a, b) => b.tokens - a.tokens).slice(0, MAX_ITEMS - 1);
  if (carried(personal)) all.push(personal);
  return all.map((r) => ({ ...r.item, tokens_per_request: perRequest(r.tokens, shaped) }));
}
var perRequest = (total, requests) => requests.length > 0 ? Math.round(total / requests.length) : 0;
function modelOf(requests) {
  const n = {};
  for (const r of requests) add(n, { [r.model ?? ""]: 1 });
  const id = (Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "").replace(/\[1m\]$/, "");
  return NAME.test(id) ? id : "other";
}
function buildCounts(sessions) {
  const key = idKey();
  const rows = [];
  const seen = /* @__PURE__ */ new Set();
  let noRepo = 0;
  const setups = /* @__PURE__ */ new Map();
  const setupOf = (cwd) => {
    if (!setups.has(cwd)) {
      const repo = findGitRepo(cwd);
      const name = repo && githubOrigin(repo);
      setups.set(cwd, repo && name ? { name, committed: committedSetup(repo, cwd) } : void 0);
    }
    return setups.get(cwd);
  };
  for (const s of [...sessions].sort((a, b) => (a.startedAt ?? "") < (b.startedAt ?? "") ? -1 : 1)) {
    const requests = s.requests.filter((r) => !seen.has(r.id) && seen.add(r.id));
    if (requests.length === 0 || !s.startedAt) continue;
    const repo = s.cwd === void 0 ? void 0 : setupOf(s.cwd);
    if (!repo) {
      noRepo++;
      continue;
    }
    const sum = (of, from = requests) => from.reduce((n, r) => n + of(r), 0);
    const total = (o) => Object.values(o).reduce((n, v) => n + v, 0);
    const shaped = requests.filter((r) => r.parts.shapeKnown);
    const each = (of) => perRequest(sum(of, shaped), shaped);
    rows.push({
      id: hashSessionId(s.id, key),
      repo: repo.name,
      day: s.startedAt.slice(0, 10),
      host: "claude-code",
      model: modelOf(requests),
      engine: VERSION,
      hook: hookRanIn(s.id),
      requests: requests.length,
      compactions: s.compactions ?? 0,
      input: sum((r) => r.usage.input),
      cache_write: sum((r) => r.usage.cacheWrite),
      cache_read: sum((r) => r.usage.cacheRead),
      output: sum((r) => r.usage.output),
      subagent_tokens: sum((r) => r.usage.input + r.usage.cacheWrite + r.usage.cacheRead + r.usage.output, requests.filter((r) => r.subagent)),
      on_demand: sum((r) => r.parts.onDemand),
      setup: {
        memory: each((r) => r.parts.memory),
        system: each((r) => Math.max(r.parts.system - total(r.parts.skills), 0)),
        tools_builtin: each((r) => r.parts.toolsBuiltin),
        tools_mcp: each((r) => total(r.parts.toolsMcp)),
        skills: each((r) => total(r.parts.skills))
      },
      items: itemsOf(s, shaped, repo.committed)
    });
  }
  return { counts: { schema: "counts/1", sessions: rows }, noRepo };
}

export {
  findGitRepo,
  githubOrigin,
  gitRepo_exports,
  MAX_SESSIONS,
  hashSessionId,
  buildCounts,
  counts_exports
};
