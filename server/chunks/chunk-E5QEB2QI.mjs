/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  recordedMemoryDir
} from "./chunk-R7SNKGVI.mjs";
import {
  onDemandOwner
} from "./chunk-TFEUBH4L.mjs";
import {
  buildSearchIndex,
  rankUnits,
  tokenize,
  unitsOf
} from "./chunk-GAXT3UBI.mjs";
import {
  TOKENIZER_ID,
  estimateTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  pathKey
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/audit/mcpOverhead.ts
var mcpOverhead_exports = {};
__export(mcpOverhead_exports, {
  HEAVY_TOKENS: () => HEAVY_TOKENS,
  MIN_SESSIONS: () => MIN_SESSIONS,
  RARE_SHARE: () => RARE_SHARE,
  mcpAdvice: () => mcpAdvice,
  mcpOverhead: () => mcpOverhead,
  readMcpConfig: () => readMcpConfig,
  renderMcpOverhead: () => renderMcpOverhead
});
import fs from "node:fs";
import path from "node:path";
var HEAVY_TOKENS = 1e3;
var RARE_SHARE = 0.2;
var MIN_SESSIONS = 3;
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function readJson(file) {
  try {
    const v = JSON.parse(fs.readFileSync(file, "utf8"));
    return isObj(v) ? v : void 0;
  } catch {
    return void 0;
  }
}
function alwaysLoadIn(servers, into) {
  if (!isObj(servers)) return;
  for (const [name, cfg] of Object.entries(servers)) if (isObj(cfg) && cfg.alwaysLoad === true) into.add(name);
}
function readMcpConfig(project, configDir, env = process.env, home) {
  const settings = [path.join(configDir, "settings.json"), path.join(project, ".claude", "settings.json"), path.join(project, ".claude", "settings.local.json")].map(readJson);
  let toolSearch = env["ENABLE_TOOL_SEARCH"];
  let betasOff = Boolean(env["CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS"]);
  for (const s of settings) {
    const e = s && isObj(s.env) ? s.env : void 0;
    if (!e) continue;
    if (toolSearch === void 0 && typeof e["ENABLE_TOOL_SEARCH"] === "string") toolSearch = e["ENABLE_TOOL_SEARCH"];
    if (e["CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS"]) betasOff = true;
  }
  const alwaysLoad = /* @__PURE__ */ new Set();
  alwaysLoadIn(readJson(path.join(project, ".mcp.json"))?.mcpServers, alwaysLoad);
  for (const file of [path.join(configDir, ".claude.json"), ...home ? [path.join(home, ".claude.json")] : []]) {
    const j = readJson(file);
    if (!j) continue;
    alwaysLoadIn(j.mcpServers, alwaysLoad);
    const p = isObj(j.projects) ? j.projects[project] : void 0;
    if (isObj(p)) alwaysLoadIn(p.mcpServers, alwaysLoad);
  }
  return { toolSearch, betasOff, alwaysLoad };
}
function mcpOverhead(sessions, config) {
  const out = { sessions: sessions.length, requests: 0, shapeSeen: sessions.some((s) => s.hasShape), servers: [], toolSearch: config.toolSearch, betasOff: config.betasOff };
  const per = /* @__PURE__ */ new Map();
  const entry = (server) => {
    let e = per.get(server);
    if (!e) per.set(server, e = { tokens: 0, carried: 0, calls: 0, sessionsCalled: 0 });
    return e;
  };
  for (const s of sessions) {
    for (const r of s.requests) {
      if (r.subagent) continue;
      out.requests++;
      for (const [server, tokens] of Object.entries(r.parts.toolsMcp)) {
        const e = entry(server);
        e.tokens += tokens;
        e.carried++;
      }
    }
    for (const [server, n] of Object.entries(s.mcpCalls)) {
      const e = entry(server);
      e.calls += n;
      if (n > 0) e.sessionsCalled++;
    }
  }
  for (const [server, e] of per) {
    const tokensPerRequest = e.carried ? Math.round(e.tokens / e.carried) : 0;
    const rarelyUsed = out.sessions >= MIN_SESSIONS && e.sessionsCalled / out.sessions < RARE_SHARE;
    out.servers.push({
      server,
      tokensPerRequest,
      upfrontRequests: e.carried,
      calls: e.calls,
      sessionsCalled: e.sessionsCalled,
      flagged: e.carried > 0 && tokensPerRequest >= HEAVY_TOKENS && rarelyUsed,
      alwaysLoad: config.alwaysLoad.has(server)
    });
  }
  out.servers.sort((a, b) => b.tokensPerRequest - a.tokensPerRequest || a.server.localeCompare(b.server));
  return out;
}
var fmt = (n) => n.toLocaleString("en-US");
function mcpAdvice(o) {
  const flagged = o.servers.filter((s) => s.flagged);
  if (flagged.length === 0) return [];
  const lines = [];
  const pinned = flagged.filter((s) => s.alwaysLoad);
  const rest = flagged.filter((s) => !s.alwaysLoad);
  if (pinned.length) lines.push(`${pinned.map((s) => s.server).join(", ")}: set alwaysLoad: true. Remove it from that server's config, so Claude Code loads its tools only when a task needs them.`);
  if (rest.length) {
    const names = rest.map((s) => s.server).join(", ");
    if (o.toolSearch !== void 0 && o.toolSearch.trim().toLowerCase() === "false") {
      lines.push(`${names}: sent every request because ENABLE_TOOL_SEARCH=false. Remove that setting (tool search then defers MCP tools, the default), or set ENABLE_TOOL_SEARCH=auto to defer them only once they pass 10% of the context window.`);
    } else if (o.betasOff) {
      lines.push(`${names}: sent every request because CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS keeps tool search off. Disconnect the server in projects that do not use it.`);
    } else if (o.toolSearch !== void 0 && /^auto/i.test(o.toolSearch.trim())) {
      lines.push(`${names}: sent every request because ENABLE_TOOL_SEARCH=${o.toolSearch.trim()} loads MCP tools upfront until they pass its threshold. Remove that setting (MCP tools are then deferred, the default) or lower the threshold.`);
    } else {
      lines.push(`${names}: sent every request though no setting here turns tool search off (an older model, a gateway, or ToolSearch left out of the session's tools). See "Scale with MCP tool search" in the Claude Code MCP docs, or disconnect the server in projects that do not use it.`);
    }
  }
  return lines;
}
function renderMcpOverhead(o) {
  const out = ["", `MCP overhead (from the last ${o.sessions} session${o.sessions === 1 ? "" : "s"} of this project's transcripts; read-only)`];
  if (!o.shapeSeen) {
    out.push("  cannot see tool definitions: these transcripts have no request shape (an older Claude Code).");
    return `${out.join("\n")}
`;
  }
  if (o.servers.length === 0) {
    out.push("  no MCP server's tools were sent or called.");
    return `${out.join("\n")}
`;
  }
  out.push(`  ${"server".padEnd(24)}${"tokens/request".padStart(15)}${"sent upfront".padStart(14)}${"calls (sessions)".padStart(20)}`);
  for (const s of o.servers) {
    const upfront = o.requests ? `${Math.round(s.upfrontRequests * 100 / o.requests)}%` : "0%";
    out.push(`  ${s.server.slice(0, 23).padEnd(24)}${fmt(s.tokensPerRequest).padStart(15)}${upfront.padStart(14)}${`${fmt(s.calls)} (${s.sessionsCalled} of ${o.sessions})`.padStart(20)}${s.flagged ? "  heavy, rarely used" : ""}`);
  }
  if (o.sessions < MIN_SESSIONS) out.push(`  ${o.sessions} session${o.sessions === 1 ? "" : "s"} read: too few to call a server rarely used (needs ${MIN_SESSIONS}).`);
  for (const line of mcpAdvice(o)) out.push(`  ${line}`);
  out.push(`  tokens/request is an estimate (${TOKENIZER_ID}); a deferred tool is not sent upfront and counts 0.`);
  return `${out.join("\n")}
`;
}

// src/runtime/preciseRead.ts
var preciseRead_exports = {};
__export(preciseRead_exports, {
  PRECISE_KEEP_TOKENS: () => PRECISE_KEEP_TOKENS,
  PRECISE_MIN_TOKENS: () => PRECISE_MIN_TOKENS,
  lastPromptFrom: () => lastPromptFrom,
  preciseReadOutput: () => preciseReadOutput
});
import fs2 from "node:fs";
import path2 from "node:path";
var PRECISE_MIN_TOKENS = 800;
var PRECISE_KEEP_TOKENS = 1200;
var TRANSCRIPT_TAIL_BYTES = 1024 * 1024;
function promptOf(line) {
  try {
    const entry = JSON.parse(line);
    if (entry.type !== "user" || entry.isMeta === true || entry.message?.role !== "user") return void 0;
    const content = entry.message.content;
    if (typeof content === "string") return content.trim() || void 0;
    if (!Array.isArray(content) || content.some((c) => c?.type === "tool_result")) return void 0;
    const text = content.filter((c) => c?.type === "text" && typeof c.text === "string").map((c) => c.text).join("\n").trim();
    return text || void 0;
  } catch {
    return void 0;
  }
}
function lastPromptFrom(transcriptPath) {
  if (!transcriptPath) return void 0;
  try {
    const size = fs2.statSync(transcriptPath).size;
    for (const from of size > TRANSCRIPT_TAIL_BYTES ? [size - TRANSCRIPT_TAIL_BYTES, 0] : [0]) {
      const fd = fs2.openSync(transcriptPath, "r");
      let text;
      try {
        const buf = Buffer.alloc(size - from);
        fs2.readSync(fd, buf, 0, buf.length, from);
        text = buf.toString("utf8");
      } finally {
        fs2.closeSync(fd);
      }
      const lines = text.split("\n");
      for (let i = lines.length - 1; i >= (from > 0 ? 1 : 0); i--) {
        const prompt = promptOf(lines[i]);
        if (prompt) return prompt;
      }
    }
  } catch {
  }
  return void 0;
}
function memoryFolderTopic(file, cwd) {
  if (!cwd) return void 0;
  const dir = recordedMemoryDir(path2.resolve(cwd));
  if (!dir) return void 0;
  const abs = path2.resolve(file);
  if (pathKey(path2.dirname(abs)) !== pathKey(path2.resolve(dir))) return void 0;
  const name = path2.basename(abs);
  if (!/\.md$/i.test(name) || /^MEMORY\.md$/i.test(name)) return void 0;
  return { root: path2.resolve(dir), rel: name };
}
function asReadResult(value) {
  if (!value || typeof value !== "object") return void 0;
  const r = value;
  const file = r["file"];
  if (r["type"] !== "text" || !file || typeof file["content"] !== "string" || typeof file["filePath"] !== "string") return void 0;
  return value;
}
function preciseReadOutput(input) {
  try {
    if (input.toolName !== "Read" || !input.filePath || !input.sessionId) return "";
    if (input.offset !== void 0 || input.limit !== void 0) return "";
    const result = asReadResult(input.response);
    if (!result || result.file.startLine > 1) return "";
    const owner = onDemandOwner(input.filePath) ?? memoryFolderTopic(input.filePath, input.cwd);
    if (!owner) return "";
    const fileText = fs2.readFileSync(path2.join(owner.root, owner.rel), "utf8");
    if (estimateTokens(fileText) < PRECISE_MIN_TOKENS) return "";
    const prompt = lastPromptFrom(input.transcriptPath);
    if (!prompt) return "";
    const distinct = new Set(tokenize(prompt)).size;
    const needed = Math.min(distinct, Math.max(2, Math.ceil(distinct / 2)));
    const units = unitsOf({ name: path2.basename(owner.rel).replace(/\.md$/i, ""), file: owner.rel }, fileText);
    const all = rankUnits(buildSearchIndex(units), prompt, units.length).map((r) => ({ ...r.unit, score: r.score, matched: r.matched }));
    const unitTerms = units.map((u) => new Set(tokenize(u.content)));
    const distinctive = [...new Set(tokenize(prompt))].filter((t) => {
      const n = unitTerms.filter((s) => s.has(t)).length;
      return n > 0 && n <= Math.floor(units.length / 2);
    });
    if (distinctive.length === 0) return "";
    const kept = [];
    let used = 0;
    for (const m of all) {
      const terms = new Set(tokenize(m.content));
      if (m.matched < needed || !distinctive.some((t) => terms.has(t))) continue;
      if (kept.some((k) => m.startLine <= k.endLine && m.endLine >= k.startLine)) continue;
      if (used + m.tokens > PRECISE_KEEP_TOKENS && kept.length > 0) break;
      kept.push(m);
      used += m.tokens;
    }
    if (kept.length === 0) return "";
    kept.sort((a, b) => a.startLine - b.startLine);
    const lines = fileText.split(/\r?\n/);
    const shown = kept.map((m) => `--- lines ${m.startLine}-${m.endLine} of ${lines.length} ---
${lines.slice(m.startLine - 1, m.endLine).join("\n")}`);
    const left = units.filter((u) => u.kind === "section" && u.path.length <= 2 && !kept.some((k) => u.startLine <= k.endLine && u.endLine >= k.startLine));
    const leftLines = [...new Map(left.map((m) => [`${m.startLine}-${m.endLine}`, `${m.path.join(" > ")} (lines ${m.startLine}-${m.endLine})`])).values()];
    const note = `minnimemory: this Read shows the ${kept.length} section(s) of ${owner.rel} that match the current prompt.` + (leftLines.length ? ` Not shown: ${leftLines.join("; ")}. Read with offset and limit to see one.` : ` Read with offset and limit to see the rest.`);
    const content = `${note}

${shown.join("\n\n")}
`;
    const out = { ...result, file: { ...result.file, content, numLines: content.split("\n").length, startLine: 1 } };
    return JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUse", updatedToolOutput: out } });
  } catch {
    return "";
  }
}

export {
  readMcpConfig,
  mcpOverhead,
  renderMcpOverhead,
  mcpOverhead_exports,
  preciseReadOutput,
  preciseRead_exports
};
