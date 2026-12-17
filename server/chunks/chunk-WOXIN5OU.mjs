/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  claudeProjectSlug
} from "./chunk-QN6RB2AT.mjs";
import {
  claudeConfigDir
} from "./chunk-7IU5XI6E.mjs";
import {
  estimateTokens
} from "./chunk-N22PUVSB.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/transcripts.ts
var transcripts_exports = {};
__export(transcripts_exports, {
  TranscriptError: () => TranscriptError,
  mcpServerOf: () => mcpServerOf,
  memorySectionTokens: () => memorySectionTokens,
  parseTranscript: () => parseTranscript,
  readSessions: () => readSessions,
  transcriptDir: () => transcriptDir
});
import fs from "node:fs";
import path from "node:path";
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
var num = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0;
function mcpServerOf(toolName) {
  if (typeof toolName !== "string" || !toolName.startsWith("mcp__")) return void 0;
  const rest = toolName.slice(5);
  const cut = rest.indexOf("__");
  return cut > 0 ? rest.slice(0, cut) : void 0;
}
function memorySections(text) {
  const re = /(^|\n)Contents of ([^\n]+):\n/g;
  const starts = [];
  let m;
  while ((m = re.exec(text)) !== null) starts.push({ at: m.index + (m[1] ?? "").length, path: (m[2] ?? "").replace(/ \([^()]*\)$/, "") });
  return starts.map((s, i) => {
    const part = text.slice(s.at, starts[i + 1]?.at ?? text.length);
    return { path: s.path, tokens: estimateTokens(part), compiled: part.includes("OnDemandMemory/") };
  });
}
function memorySectionTokens(text) {
  return memorySections(text).reduce((n, s) => n + s.tokens, 0);
}
function skillTokens(content, names) {
  const known = [...names].sort((a, b) => b.length - a.length);
  const parts = /* @__PURE__ */ new Map();
  let current;
  for (const line of content.split("\n")) {
    const rest = line.startsWith("- ") ? line.slice(2) : void 0;
    const name = rest === void 0 ? void 0 : known.find((n) => rest === n || rest.startsWith(`${n}:`));
    if (name !== void 0 && !parts.has(name)) parts.set(name, current = []);
    current?.push(line);
  }
  return Object.fromEntries([...parts].map(([n, lines]) => [n, estimateTokens(lines.join("\n"))]));
}
function textOf(v) {
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.map(textOf).join("\n");
  if (isObj(v)) {
    if (typeof v.text === "string") return v.text;
    if ("content" in v) return textOf(v.content);
    return JSON.stringify(v);
  }
  return "";
}
function shapeCost(shape) {
  const sys = textOf(shape.system);
  const memory = memorySectionTokens(sys);
  const out = { system: Math.max(estimateTokens(sys) - memory, 0), memory, builtin: 0, mcp: {} };
  for (const tool of Array.isArray(shape.tools) ? shape.tools : []) {
    if (!isObj(tool) || tool.defer_loading === true) continue;
    const t = estimateTokens(JSON.stringify(tool));
    const server = mcpServerOf(tool.name);
    if (server) out.mcp[server] = (out.mcp[server] ?? 0) + t;
    else out.builtin += t;
  }
  return out;
}
function contentItems(content) {
  if (typeof content === "string") return [{ kind: "history", tokens: estimateTokens(content) }];
  if (!Array.isArray(content)) return [];
  const items = [];
  for (const block of content) {
    if (!isObj(block)) continue;
    if (block.type === "tool_result") items.push({ kind: "toolOutput", tokens: estimateTokens(textOf(block.content)) });
    else if (block.type === "text") items.push({ kind: "history", tokens: estimateTokens(textOf(block.text)) });
    else if (block.type === "tool_use") items.push({ kind: "history", tokens: estimateTokens(JSON.stringify(block.input ?? {})) + estimateTokens(String(block.name ?? "")) });
  }
  return items;
}
var KNOWN = /* @__PURE__ */ new Set([
  "user",
  "assistant",
  "attachment",
  "api-request",
  "api-request-shape",
  "api-request-blob",
  "summary",
  "system",
  "session-owner",
  "queue-operation",
  "file-history-snapshot",
  "atis-latch",
  "last-prompt",
  "cost-state"
]);
function parseTranscript(text, id, subagent = false) {
  const skillCalls = {};
  const session = { id, lastAt: "", requests: [], failed: 0, skipped: 0, mcpCalls: {}, hasShape: false, compactions: 0, skillCalls };
  const ranSkill = (name) => skillCalls[name] = (skillCalls[name] ?? 0) + 1;
  let skills = {};
  const onDemand = { main: 0, side: 0 };
  const onDemandReads = /* @__PURE__ */ new Set();
  const shapes = /* @__PURE__ */ new Map();
  let shape;
  const chains = /* @__PURE__ */ new Map();
  const blobs = /* @__PURE__ */ new Map();
  let context = { memory: 0, system: 0, compiled: [] };
  let items = [];
  const side = [];
  let sentBefore = 0;
  const byId = /* @__PURE__ */ new Map();
  const failedIds = /* @__PURE__ */ new Set();
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    let d;
    try {
      const v = JSON.parse(line);
      if (!isObj(v)) throw new Error("not an object");
      d = v;
    } catch {
      session.skipped++;
      continue;
    }
    const type = d.type;
    if (typeof type !== "string" || !KNOWN.has(type)) {
      session.skipped++;
      continue;
    }
    if (typeof d.timestamp === "string" && d.timestamp > session.lastAt) session.lastAt = d.timestamp;
    if (typeof d.timestamp === "string" && (!session.startedAt || d.timestamp < session.startedAt)) session.startedAt = d.timestamp;
    if (typeof d.cwd === "string" && !session.cwd) session.cwd = d.cwd;
    if (type === "system") {
      if (d.subtype === "compact_boundary") session.compactions = (session.compactions ?? 0) + 1;
      continue;
    }
    if (type === "attachment" && isObj(d.attachment)) {
      const a = d.attachment;
      const content = typeof a.content === "string" ? a.content : "";
      if (a.type === "skill_listing" && (subagent || d.isSidechain !== true)) {
        const names = (Array.isArray(a.names) ? a.names : []).filter((n) => typeof n === "string");
        skills = { ...a.isInitial === true ? {} : skills, ...skillTokens(content, names) };
      } else if (a.type === "hook_success" && a.hookEvent === "UserPromptSubmit" && content.includes("=== MEMORY ")) {
        onDemand[subagent || d.isSidechain === true ? "side" : "main"] += estimateTokens(content);
      }
      continue;
    }
    if (type === "api-request-shape" && isObj(d.shape)) {
      const key = typeof d.shapeHash === "string" ? d.shapeHash : "";
      shape = key && shapes.get(key) || shapeCost(d.shape);
      if (key) shapes.set(key, shape);
      session.hasShape = true;
      continue;
    }
    if (type === "api-request-blob" && isObj(d.message)) {
      const key = typeof d.hash === "string" ? d.hash : String(blobs.size);
      if (!blobs.has(key)) {
        const t = textOf(d.message.content);
        const files = memorySections(t);
        const memory = files.reduce((n, f) => n + f.tokens, 0);
        blobs.set(key, { memory, system: d.message.role === "system" ? Math.max(estimateTokens(t) - memory, 0) : 0, compiled: files.filter((f) => f.compiled).map((f) => f.path) });
      }
      continue;
    }
    if (type === "api-request") {
      const thread = typeof d.agentId === "string" ? d.agentId : "";
      const tail = (Array.isArray(d.tail) ? d.tail : []).filter((h) => typeof h === "string");
      const sent = [...(chains.get(thread) ?? []).slice(0, num(d.keep)), ...tail];
      chains.set(thread, sent);
      if (typeof d.querySource === "string" && !/^(?:repl_main_thread|sdk|agent:)/.test(d.querySource)) continue;
      if (typeof d.shapeHash === "string") shape = shapes.get(d.shapeHash) ?? shape;
      const next = { memory: 0, system: 0, compiled: [] };
      for (const h of sent) {
        const b = blobs.get(h);
        if (b) {
          next.memory += b.memory;
          next.system += b.system;
          next.compiled.push(...b.compiled);
        }
      }
      if (sent.length > 0) context = next;
      continue;
    }
    if (type !== "user" && type !== "assistant") continue;
    const isSide = subagent || d.isSidechain === true;
    const msg = isObj(d.message) ? d.message : void 0;
    if (!msg) continue;
    if (!isSide && type === "user" && d.parentUuid === null && items.length > 0) {
      items = [];
      sentBefore = 0;
      onDemand.main = 0;
    }
    if (type === "user" && !isSide && d.sourceToolUseID === void 0) {
      const typed = /^\s*<command-(?:message|name)>[\s\S]*?<command-name>\/?([^<\n]+)<\/command-name>|^\s*<command-name>\/?([^<\n]+)<\/command-name>/.exec(textOf(msg.content));
      const name = typed?.[1] ?? typed?.[2];
      if (name) ranSkill(name.trim());
    }
    const list = isSide ? side : items;
    if (type === "assistant") {
      const mid = typeof msg.id === "string" ? msg.id : void 0;
      const usage = isObj(msg.usage) ? msg.usage : void 0;
      for (const block of Array.isArray(msg.content) ? msg.content : []) {
        if (isObj(block) && block.type === "tool_use") {
          const server = mcpServerOf(block.name);
          if (server) session.mcpCalls[server] = (session.mcpCalls[server] ?? 0) + 1;
          const input = isObj(block.input) ? block.input : {};
          if (block.name === "Skill" && typeof input.skill === "string") ranSkill(input.skill.replace(/^\//, ""));
          if (block.name === "Read" && typeof block.id === "string" && typeof input.file_path === "string" && /[\\/]OnDemandMemory[\\/]/.test(input.file_path)) onDemandReads.add(block.id);
        }
      }
      if (mid) {
        const u = usage ? { input: num(usage.input_tokens), cacheWrite: num(usage.cache_creation_input_tokens), cacheRead: num(usage.cache_read_input_tokens), output: num(usage.output_tokens) } : { input: 0, cacheWrite: 0, cacheRead: 0, output: 0 };
        const sent = u.input + u.cacheWrite + u.cacheRead;
        const existing = byId.get(mid);
        if (existing) {
          if (sent > 0 || u.output > 0) existing.usage = u;
        } else if (sent === 0 && u.output === 0) {
          failedIds.add(mid);
        } else {
          const history = list.filter((i) => i.kind === "history").reduce((s, i) => s + i.tokens, 0);
          const toolOutput = list.filter((i) => i.kind === "toolOutput").reduce((s, i) => s + i.tokens, 0);
          const replay = isSide ? 0 : items.slice(0, sentBefore).reduce((s, i) => s + i.tokens, 0);
          const parts = {
            history,
            toolOutput,
            memory: context.memory + (shape?.memory ?? 0),
            system: context.system + (shape?.system ?? 0),
            toolsBuiltin: shape?.builtin ?? 0,
            toolsMcp: { ...shape?.mcp ?? {} },
            shapeKnown: shape !== void 0,
            replay,
            skills: { ...skills },
            onDemand: isSide ? onDemand.side : onDemand.main,
            compiled: context.compiled
          };
          const req = { id: mid, model: typeof msg.model === "string" ? msg.model : void 0, subagent: isSide, usage: u, parts };
          byId.set(mid, req);
          session.requests.push(req);
          if (!isSide) sentBefore = items.length;
        }
      }
    }
    for (const block of type === "user" && Array.isArray(msg.content) ? msg.content : []) {
      if (isObj(block) && block.type === "tool_result" && typeof block.tool_use_id === "string" && onDemandReads.delete(block.tool_use_id)) {
        onDemand[isSide ? "side" : "main"] += estimateTokens(textOf(block.content));
      }
    }
    list.push(...contentItems(msg.content));
  }
  for (const id2 of failedIds) if (!byId.has(id2)) session.failed++;
  return session;
}
function transcriptDir(folder, configDir = claudeConfigDir()) {
  let abs = path.resolve(folder);
  try {
    abs = fs.realpathSync(abs);
  } catch {
  }
  return path.join(configDir, "projects", claudeProjectSlug(abs));
}
var TranscriptError = class extends Error {
};
function readSessions(target, only) {
  let stat;
  try {
    stat = fs.statSync(target);
  } catch {
    throw new TranscriptError(`no transcripts at ${target}`);
  }
  const files = [];
  if (stat.isFile()) {
    files.push({ file: target, id: path.basename(target, ".jsonl"), subagent: false });
  } else {
    for (const name of fs.readdirSync(target).sort()) {
      if (only && !only.has(name.replace(/\.jsonl$/, ""))) continue;
      const full = path.join(target, name);
      if (name.endsWith(".jsonl")) files.push({ file: full, id: name.slice(0, -6), subagent: false });
      const subs = path.join(full, "subagents");
      if (fs.existsSync(subs) && fs.statSync(subs).isDirectory()) {
        for (const s of fs.readdirSync(subs).sort()) if (s.endsWith(".jsonl")) files.push({ file: path.join(subs, s), id: name, subagent: true });
      }
    }
  }
  if (files.length === 0) throw new TranscriptError(`no transcripts at ${target}`);
  const byId = /* @__PURE__ */ new Map();
  for (const f of files) {
    const parsed = parseTranscript(fs.readFileSync(f.file, "utf8"), f.id, f.subagent);
    const into = byId.get(f.id);
    if (!into) {
      byId.set(f.id, parsed);
      continue;
    }
    into.requests.push(...parsed.requests);
    into.failed += parsed.failed;
    into.skipped += parsed.skipped;
    into.hasShape ||= parsed.hasShape;
    if (parsed.lastAt > into.lastAt) into.lastAt = parsed.lastAt;
    if (parsed.startedAt && (!into.startedAt || parsed.startedAt < into.startedAt)) into.startedAt = parsed.startedAt;
    if (!f.subagent && parsed.cwd) into.cwd = parsed.cwd;
    into.cwd ??= parsed.cwd;
    into.compactions = (into.compactions ?? 0) + (parsed.compactions ?? 0);
    for (const [s, n] of Object.entries(parsed.mcpCalls)) into.mcpCalls[s] = (into.mcpCalls[s] ?? 0) + n;
    const calls = into.skillCalls ??= {};
    for (const [s, n] of Object.entries(parsed.skillCalls ?? {})) calls[s] = (calls[s] ?? 0) + n;
  }
  return [...byId.values()].sort((a, b) => a.lastAt < b.lastAt ? 1 : a.lastAt > b.lastAt ? -1 : 0);
}

// src/workspace/gitRepo.ts
var gitRepo_exports = {};
__export(gitRepo_exports, {
  committedText: () => committedText,
  findGitRepo: () => findGitRepo,
  githubOrigin: () => githubOrigin,
  trackedFiles: () => trackedFiles
});
import { createHash } from "node:crypto";
import fs2 from "node:fs";
import path2 from "node:path";
var read = (file) => {
  try {
    return fs2.readFileSync(file, "utf8");
  } catch {
    return void 0;
  }
};
function findGitRepo(start) {
  for (let dir = path2.resolve(start); ; dir = path2.dirname(dir)) {
    const dot = path2.join(dir, ".git");
    const stat = fs2.statSync(dot, { throwIfNoEntry: false });
    if (stat?.isDirectory()) return { root: dir, gitDir: dot, commonDir: dot };
    const link = stat?.isFile() ? /^gitdir:\s*(.+)$/m.exec(read(dot) ?? "")?.[1] : void 0;
    if (link) {
      const gitDir = path2.resolve(dir, link.trim());
      const common = read(path2.join(gitDir, "commondir"))?.trim();
      return { root: dir, gitDir, commonDir: common ? path2.resolve(gitDir, common) : gitDir };
    }
    if (path2.dirname(dir) === dir) return void 0;
  }
}
function githubOrigin(repo) {
  let inOrigin = false;
  for (const line of (read(path2.join(repo.commonDir, "config")) ?? "").split(/\r?\n/)) {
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
    const b = fs2.readFileSync(path2.join(repo.gitDir, "index"));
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
  const text = blob === void 0 ? void 0 : read(path2.join(repo.root, rel));
  if (text === void 0) return void 0;
  const id = (t) => createHash("sha1").update(`blob ${Buffer.byteLength(t)}\0`).update(t).digest("hex");
  return id(text) === blob || id(text.replace(/\r\n/g, "\n")) === blob ? text : void 0;
}

export {
  transcriptDir,
  TranscriptError,
  readSessions,
  transcripts_exports,
  findGitRepo,
  githubOrigin,
  trackedFiles,
  committedText,
  gitRepo_exports
};
