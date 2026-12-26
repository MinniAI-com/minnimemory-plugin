/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  readSessions
} from "./chunk-IUFMV2UZ.mjs";
import {
  MAX_SESSIONS,
  buildCounts,
  findGitRepo,
  githubOrigin,
  hashSessionId
} from "./chunk-WGFGYHIF.mjs";
import {
  COMPILED_DIR_NAME
} from "./chunk-GUNIQAIF.mjs";
import {
  TOKENIZER_ID
} from "./chunk-3GZ4H2PH.mjs";
import {
  cliInvocation,
  initCommand
} from "./chunk-QJ5E5S5T.mjs";
import {
  claudeConfigDir
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/countsSend.ts
var countsSend_exports = {};
__export(countsSend_exports, {
  countsKey: () => countsKey,
  countsNotice: () => countsNotice,
  joinCounts: () => joinCounts,
  pauseCounts: () => pauseCounts,
  resumeCounts: () => resumeCounts,
  sendCounts: () => sendCounts,
  takeCountsNotice: () => takeCountsNotice
});
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
var SERVER = "https://minniai.com";
var CALL_MS = 5e3;
var MAX_BYTES = 6e4;
var MINUTE = 6e4;
var DAY = 24 * 60 * MINUTE;
var IDLE_MS = 30 * MINUTE;
var WINDOW_MS = 14 * DAY;
var KEY = /^mc_[A-Za-z0-9_-]{8,200}$/;
var file = (name) => path.join(claudeConfigDir(), "minnimemory", name);
var KEY_FILE = "counts-key";
var STATE_FILE = "counts-sent.json";
var PAUSED_FILE = "counts-paused";
var NOTICE_FILE = "counts-notice.json";
var LOCK_FILE = "counts-lock";
function read(name) {
  try {
    return fs.readFileSync(file(name), "utf8");
  } catch {
    return void 0;
  }
}
function write(name, text) {
  fs.mkdirSync(path.dirname(file(name)), { recursive: true });
  const tmp = file(`${name}.${process.pid}.tmp`);
  fs.writeFileSync(tmp, text, { mode: 384 });
  fs.renameSync(tmp, file(name));
}
function countsKey() {
  const key = (process.env["MINNIMEMORY_COUNTS_KEY"] ?? "").trim() || (read(KEY_FILE) ?? "").trim();
  return KEY.test(key) ? key : void 0;
}
function server() {
  try {
    const url = new URL(process.env["MINNIMEMORY_COUNTS_URL"] ?? "");
    if (["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)) return url.origin;
  } catch {
  }
  return SERVER;
}
var fingerprint = (key) => createHash("sha256").update(key).digest("hex").slice(0, 16);
var dayOf = (ms) => new Date(ms).toISOString().slice(0, 10);
function loadState(key) {
  const fresh = { key: fingerprint(key), done: {} };
  try {
    const s = JSON.parse(read(STATE_FILE) ?? "");
    if (s.key === fresh.key && typeof s.done === "object" && s.done !== null) return s;
    return typeof s.since === "string" ? { ...fresh, since: s.since } : fresh;
  } catch {
    return fresh;
  }
}
function saveState(s, now) {
  const old = dayOf(now - 3 * WINDOW_MS);
  write(STATE_FILE, JSON.stringify({ ...s, done: Object.fromEntries(Object.entries(s.done).filter(([, day]) => day >= old)) }));
}
async function call(key, route, body) {
  try {
    const res = await fetch(`${server()}/counts/v1/${route}`, {
      method: body === void 0 ? "GET" : "POST",
      headers: { authorization: `Bearer ${key}`, ...body === void 0 ? {} : { "content-type": "application/json" } },
      ...body === void 0 ? {} : { body },
      redirect: "error",
      signal: AbortSignal.timeout(CALL_MS)
    });
    if (res.status !== 200) return { status: res.status };
    const json = await res.json();
    return typeof json === "object" && json !== null ? { status: 200, json } : { status: 0 };
  } catch {
    return { status: 0 };
  }
}
var ownerOf = (repo) => repo.split("/")[0].toLowerCase();
async function askOwners(key, state, now) {
  const { status, json } = await call(key, "config");
  if (status === 401 || status === 403) state.refused = dayOf(now);
  const owners = json?.["owners"];
  if (json?.["on"] !== true || !Array.isArray(owners) || !owners.every((o) => typeof o === "string" && /^[a-z0-9._@-]{1,100}$/i.test(o))) return false;
  state.owners = { day: dayOf(now), list: owners.map((o) => o.toLowerCase()) };
  return true;
}
function countsNotice(owners) {
  return `minnimemory: session counts are on for ${owners.join(", ")}. It sends Minni numbers only (tokens, requests, the repo, the day, the model, and names the repo commits), never text, from finished sessions in that company's GitHub repos, starting with the last ${WINDOW_MS / DAY} days. See them: ${cliInvocation()} counts. Pause: ${cliInvocation()} counts --pause`;
}
function notice() {
  try {
    return JSON.parse(read(NOTICE_FILE) ?? "");
  } catch {
    return void 0;
  }
}
function takeCountsNotice() {
  const n = notice();
  if (typeof n?.text !== "string") return void 0;
  write(NOTICE_FILE, JSON.stringify({ key: n.key }));
  return n.text;
}
function cwdOf(transcript) {
  try {
    const fd = fs.openSync(transcript, "r");
    try {
      const buf = Buffer.alloc(256 * 1024);
      const text = buf.toString("utf8", 0, fs.readSync(fd, buf, 0, buf.length, 0));
      for (const line of text.split("\n")) {
        const m = /"cwd":("(?:[^"\\]|\\.)*")/.exec(line);
        if (m) return JSON.parse(m[1]);
      }
    } finally {
      fs.closeSync(fd);
    }
  } catch {
  }
  return void 0;
}
function unsent(state, now) {
  const owners = new Set(state.owners?.list);
  const ours = (cwd) => {
    const repo = cwd === void 0 ? void 0 : findGitRepo(cwd);
    const name = repo && githubOrigin(repo);
    return name !== void 0 && owners.has(ownerOf(name));
  };
  const out = [];
  const projects = path.join(claudeConfigDir(), "projects");
  for (const dir of fs.existsSync(projects) ? fs.readdirSync(projects).sort().map((d) => path.join(projects, d)) : []) {
    try {
      const age = (f) => now - fs.statSync(path.join(dir, f)).mtimeMs;
      const recent = fs.readdirSync(dir).filter((f) => f.endsWith(".jsonl") && age(f) < WINDOW_MS);
      const waiting = recent.filter((f) => age(f) >= IDLE_MS && !(hashSessionId(f.slice(0, -6)) in state.done));
      const mine = new Set(waiting.filter((f) => ours(cwdOf(path.join(dir, f)))).map((f) => hashSessionId(f.slice(0, -6))));
      if (mine.size === 0) continue;
      const sessions = readSessions(dir, new Set(recent.map((f) => f.slice(0, -6))));
      const rows = new Map(buildCounts(sessions).counts.sessions.map((r) => [r.id, r]));
      for (const s of sessions) {
        const id = hashSessionId(s.id);
        if (!mine.has(id) || now - Date.parse(s.lastAt) < IDLE_MS) continue;
        const row = rows.get(id);
        if (!row || state.since !== void 0 && (s.startedAt ?? "") < state.since) state.done[id] = dayOf(now);
        else if (owners.has(ownerOf(row.repo))) out.push(row);
      }
    } catch {
    }
  }
  return out;
}
var bodyOf = (sessions) => JSON.stringify({ schema: "counts/1", sessions });
function batches(rows) {
  const out = [];
  const open = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const owner = ownerOf(row.repo);
    let batch = open.get(owner);
    if (!batch || batch.length >= MAX_SESSIONS || Buffer.byteLength(bodyOf([...batch, row])) > MAX_BYTES) {
      batch = [];
      open.set(owner, batch);
      out.push(batch);
    }
    batch.push(row);
  }
  return out;
}
function lock(now) {
  const alive = (pid) => {
    try {
      process.kill(pid, 0);
      return true;
    } catch (err) {
      return err.code === "EPERM";
    }
  };
  try {
    fs.mkdirSync(path.dirname(file(LOCK_FILE)), { recursive: true });
    const held = fs.statSync(file(LOCK_FILE), { throwIfNoEntry: false });
    const pid = Number(read(LOCK_FILE));
    if (held && (now - held.mtimeMs > 10 * MINUTE || pid > 0 && !alive(pid))) fs.rmSync(file(LOCK_FILE), { force: true });
    fs.writeFileSync(file(LOCK_FILE), String(process.pid), { flag: "wx", mode: 384 });
    return true;
  } catch {
    return false;
  }
}
async function sendCounts(options = {}) {
  const key = countsKey();
  if (!key) return { outcome: "no-key", sent: 0 };
  if (fs.existsSync(file(PAUSED_FILE))) return { outcome: "paused", sent: 0 };
  const now = options.now ?? Date.now();
  if (!lock(now)) return { outcome: "busy", sent: 0 };
  try {
    const state = loadState(key);
    const today = dayOf(now);
    if (state.refused === today) return { outcome: "refused", sent: 0 };
    if (state.owners?.day !== today) {
      const ok = await askOwners(key, state, now);
      saveState(state, now);
      if (!ok) return { outcome: state.refused === today ? "refused" : "no-answer", sent: 0 };
    }
    const told = notice();
    if (told?.key !== state.key || told.text !== void 0) {
      const owners = state.owners?.list ?? [];
      if (owners.length === 0) return { outcome: "done", sent: 0 };
      if (!options.tell) {
        write(NOTICE_FILE, JSON.stringify({ key: state.key, text: countsNotice(owners) }));
        return { outcome: "told", sent: 0 };
      }
      options.tell(countsNotice(owners));
      write(NOTICE_FILE, JSON.stringify({ key: state.key }));
    }
    const queue = batches(unsent(state, now));
    let sent = 0;
    const settle = (batch) => {
      for (const r of batch) state.done[r.id] = today;
      saveState(state, now);
    };
    saveState(state, now);
    for (let batch = queue.shift(); batch; batch = queue.shift()) {
      if (!state.owners?.list.includes(ownerOf(batch[0].repo))) continue;
      if (fs.existsSync(file(PAUSED_FILE))) return { outcome: "stopped", sent };
      const { status, json } = await call(key, "sessions", bodyOf(batch));
      if (status === 200 && typeof json?.["accepted"] === "number" && typeof json["duplicate"] === "number") {
        settle(batch);
        sent += batch.length;
      } else if (status === 413) {
        const half = Math.ceil(batch.length / 2);
        if (batch.length > 1) queue.unshift(batch.slice(0, half), batch.slice(half));
        else settle(batch);
      } else if (status === 422) {
        const ok = await askOwners(key, state, now);
        if (!ok) {
          saveState(state, now);
          return { outcome: "stopped", sent };
        }
        if (state.owners?.list.includes(ownerOf(batch[0].repo))) settle(batch);
        else saveState(state, now);
      } else {
        if (status === 401 || status === 403) state.refused = today;
        saveState(state, now);
        return { outcome: "stopped", sent };
      }
    }
    return { outcome: "done", sent };
  } finally {
    fs.rmSync(file(LOCK_FILE), { force: true });
  }
}
async function joinCounts(key) {
  if (!KEY.test(key)) return "bad-key";
  const { status } = await call(key, "config");
  if (status === 401 || status === 403) return "refused";
  if (status !== 200) return "no-answer";
  write(KEY_FILE, `${key}
`);
  const state = loadState(key);
  delete state.refused;
  saveState(state, Date.now());
  return "joined";
}
function pauseCounts() {
  write(PAUSED_FILE, `${(/* @__PURE__ */ new Date()).toISOString()}
`);
}
function resumeCounts(now = Date.now()) {
  if (!fs.existsSync(file(PAUSED_FILE))) return false;
  const key = countsKey();
  const state = key ? loadState(key) : { key: "", done: {} };
  saveState({ ...state, since: new Date(now).toISOString() }, now);
  fs.rmSync(file(PAUSED_FILE), { force: true });
  return true;
}

// src/audit/tokenAudit.ts
var tokenAudit_exports = {};
__export(tokenAudit_exports, {
  MIN_REQUESTS: () => MIN_REQUESTS,
  renderAudit: () => renderAudit,
  tokenAudit: () => tokenAudit
});
import fs2 from "node:fs";
import path2 from "node:path";
var MIN_REQUESTS = 20;
var sentOf = (r) => r.usage.input + r.usage.cacheWrite + r.usage.cacheRead;
function compiledBy(file2) {
  for (let dir = path2.dirname(file2), i = 0; i < 2; dir = path2.dirname(dir), i++) {
    try {
      const { prefix } = JSON.parse(fs2.readFileSync(path2.join(dir, COMPILED_DIR_NAME, "manifest.json"), "utf8"));
      if (typeof prefix?.before === "number" && typeof prefix.after === "number") return { root: dir, before: prefix.before, after: prefix.after };
    } catch {
    }
  }
  return void 0;
}
function tokenAudit(sessions, plan) {
  const used = sessions.filter((s) => s.requests.length > 0);
  const base = { sessions: used.length, tokensUsed: used.flatMap((s) => s.requests).reduce((n, r) => n + sentOf(r) + r.usage.output, 0) };
  const known = /* @__PURE__ */ new Map();
  const rootsOf = (r) => {
    const roots = /* @__PURE__ */ new Map();
    for (const f of r.parts.compiled) {
      if (!known.has(f)) known.set(f, compiledBy(f));
      const m = known.get(f);
      if (m) roots.set(m.root, m.before - m.after);
    }
    return roots;
  };
  const add2 = (of) => {
    const sum = { tokens: 0, input: 0, requests: 0, sessions: 0 };
    for (const s of used) {
      const kept = s.requests.map(of).filter((n) => n !== void 0);
      if (kept.length === 0) continue;
      sum.sessions++;
      sum.requests += kept.length;
      sum.tokens += kept.reduce((a, b) => a + b, 0);
      sum.input += s.requests.reduce((n, r) => n + sentOf(r), 0);
    }
    return sum;
  };
  const share = (s) => ({ tokens: s.tokens, input: s.input, percent: s.input > 0 ? Math.round(s.tokens * 1e3 / s.input) / 10 : 0, sessions: s.sessions });
  const compiled = add2((r) => {
    const roots = rootsOf(r);
    return roots.size > 0 ? [...roots.values()].reduce((a, b) => a + b, 0) - r.parts.onDemand : void 0;
  });
  if (compiled.requests > 0) {
    if (compiled.requests < MIN_REQUESTS) return { ...base, status: "too-little" };
    return { ...base, status: compiled.tokens < 0 ? "loss" : "saving", keptOut: share(compiled) };
  }
  const would = plan?.();
  if (!would) return { ...base, status: "too-little" };
  if (would.after >= would.before) return { ...base, status: "no-gain" };
  const asIf = add2((r) => r.parts.memory > 0 ? would.before - would.after : void 0);
  return asIf.requests < MIN_REQUESTS ? { ...base, status: "too-little" } : { ...base, status: "not-compiled", wouldKeepOut: share(asIf) };
}
var whole = (n) => n.toLocaleString("en-US");
function renderAudit(a, folder) {
  const out = [`${a.sessions} session${a.sessions === 1 ? "" : "s"}, ${whole(a.tokensUsed)} tokens used (counted by Claude Code)`];
  const k = a.keptOut ?? a.wouldKeepOut;
  const of = k?.sessions === a.sessions ? "their input" : `the input of the ${k?.sessions} that loaded ${a.keptOut ? "compiled " : ""}memory`;
  const about = k && `about ${whole(Math.abs(k.tokens))} tokens, ${Math.abs(k.percent)}% of ${of}`;
  if (a.status === "saving") out.push(`kept out of your sessions: ${about} (estimate)`);
  if (a.status === "loss") out.push(`Compiled memory added ${about} (estimate).`, "That is a loss: compiled memory and the files opened on demand sent more than your files did before.");
  if (a.status === "not-compiled") out.push("Nothing is saved yet: this folder's memory is not compiled.", `Compiling would have kept out ${about} (estimate, before any file is opened on demand).`, `To see the plan: ${initCommand(folder)}`);
  if (a.status === "no-gain") out.push("Nothing is saved yet: this folder's memory is not compiled, and compiling would not make it smaller.");
  if (a.status === "too-little") out.push("kept out of your sessions: too little to judge yet.");
  return out;
}

// src/audit/sessionReport.ts
var sessionReport_exports = {};
__export(sessionReport_exports, {
  buildReport: () => buildReport,
  renderReport: () => renderReport,
  reportJson: () => reportJson,
  shareLine: () => shareLine,
  splitRequest: () => splitRequest
});
var zeroSplit = () => ({ history: 0, toolOutput: 0, memory: 0, system: 0, tools: 0, systemAndTools: 0 });
var sentOf2 = (r) => r.usage.input + r.usage.cacheWrite + r.usage.cacheRead;
function splitRequest(r) {
  const exact = sentOf2(r);
  const p = r.parts;
  const split = zeroSplit();
  const mcp = Object.values(p.toolsMcp).reduce((s, n) => s + n, 0);
  const msgs = p.history + p.toolOutput + p.memory;
  let est;
  if (p.shapeKnown) {
    est = [["history", p.history], ["toolOutput", p.toolOutput], ["memory", p.memory], ["system", p.system], ["tools", p.toolsBuiltin + mcp]];
  } else if (msgs <= exact) {
    est = [["history", p.history], ["toolOutput", p.toolOutput], ["memory", p.memory], ["systemAndTools", exact - msgs]];
  } else {
    est = [["history", p.history], ["toolOutput", p.toolOutput], ["memory", p.memory]];
  }
  const sum = est.reduce((s, [, n]) => s + n, 0);
  if (sum === 0) {
    split[p.shapeKnown ? "system" : "systemAndTools"] = exact;
    return { split, replay: 0 };
  }
  let given = 0;
  for (const [k, n] of est) {
    split[k] = Math.floor(n * exact / sum);
    given += split[k];
  }
  const largest = est.reduce((a, b) => b[1] > a[1] ? b : a)[0];
  split[largest] += exact - given;
  const replay = Math.min(Math.round(p.replay * exact / sum), exact);
  return { split, replay };
}
function totals(s) {
  const t = {
    id: s.id,
    lastAt: s.lastAt,
    requests: 0,
    subagentRequests: 0,
    failed: s.failed,
    skipped: s.skipped,
    input: 0,
    cacheWrite: 0,
    cacheRead: 0,
    output: 0,
    split: zeroSplit(),
    subagentInput: 0,
    replay: 0
  };
  for (const r of s.requests) {
    t.input += r.usage.input;
    t.cacheWrite += r.usage.cacheWrite;
    t.cacheRead += r.usage.cacheRead;
    t.output += r.usage.output;
    if (r.subagent) {
      t.subagentRequests++;
      t.subagentInput += sentOf2(r);
      continue;
    }
    t.requests++;
    const { split, replay } = splitRequest(r);
    for (const k of Object.keys(split)) t.split[k] += split[k];
    t.replay += replay;
  }
  return t;
}
function add(into, t) {
  for (const k of ["requests", "subagentRequests", "failed", "skipped", "input", "cacheWrite", "cacheRead", "output", "subagentInput", "replay"]) into[k] += t[k];
  for (const k of Object.keys(t.split)) into.split[k] += t.split[k];
}
function buildReport(sessions, options = {}) {
  let picked = sessions;
  if (options.session) picked = sessions.filter((s) => s.id === options.session || s.id.startsWith(options.session));
  else picked = sessions.slice(0, options.last ?? 10);
  const rows = picked.map(totals);
  const total = totals({ id: "all", lastAt: "", requests: [], failed: 0, skipped: 0, mcpCalls: {}, hasShape: false });
  for (const r of rows) add(total, r);
  return { sessions: rows, total, tokenizer: TOKENIZER_ID, audit: tokenAudit(picked, options.plan) };
}
var fmt = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : n.toLocaleString("en-US");
var pct = (n, d) => d > 0 ? `${Math.round(n * 100 / d)}%` : "0%";
var KIND_LABELS = [
  ["history", "conversation history", "history"],
  ["toolOutput", "tool output", "tool output"],
  ["tools", "tool definitions", "tools"],
  ["system", "system prompt", "system"],
  ["systemAndTools", "system and tools", "system and tools"],
  ["memory", "memory files", "memory"]
];
function mainInput(t) {
  return Object.values(t.split).reduce((s, n) => s + n, 0);
}
function shareLine(r) {
  const t = r.total;
  const sent = t.input + t.cacheWrite + t.cacheRead;
  const main = mainInput(t);
  const kinds = KIND_LABELS.filter(([k]) => t.split[k] > 0).sort((a, b) => t.split[b[0]] - t.split[a[0]]).map(([k, , short]) => `${short} ${pct(t.split[k], main)}`).join(", ");
  const n = r.sessions.length;
  return `minnimemory report: ${n} session${n === 1 ? "" : "s"}, ${t.requests + t.subagentRequests} requests, ${fmt(sent)} input tokens (${pct(t.cacheRead, sent)} cache reads), ${fmt(t.output)} output.${kinds ? ` Input: ${kinds}.` : ""} Estimated shares, ${r.tokenizer}; totals counted by Claude Code.`;
}
function renderReport(r, source, folder) {
  const out = [];
  out.push(`minnimemory report (read-only; reads ${source}, sends nothing)`, "", ...renderAudit(r.audit, folder), "");
  for (const s of r.sessions) {
    const sent = s.input + s.cacheWrite + s.cacheRead;
    const main = mainInput(s);
    out.push(`session ${s.id.slice(0, 8)}  ${s.lastAt.slice(0, 16).replace("T", " ")}`);
    out.push(`  ${s.requests} requests${s.subagentRequests ? ` + ${s.subagentRequests} subagent` : ""}${s.failed ? `, ${s.failed} failed` : ""}`);
    out.push(`  input ${fmt(sent)}: uncached ${fmt(s.input)}, cache write ${fmt(s.cacheWrite)}, cache read ${fmt(s.cacheRead)} (${pct(s.cacheRead, sent)}); output ${fmt(s.output)}`);
    for (const [k, label] of KIND_LABELS) if (s.split[k] > 0) out.push(`    ${label.padEnd(22)}${fmt(s.split[k]).padStart(8)}  ${pct(s.split[k], main).padStart(4)}`);
    if (s.subagentInput > 0) out.push(`    ${"subagents (not split)".padEnd(22)}${fmt(s.subagentInput).padStart(8)}`);
    if (main > 0) out.push(`  replay: ${pct(s.replay, main)} of the main thread's input was sent again from earlier requests`);
    if (s.skipped > 0) out.push(`  skipped ${s.skipped} transcript lines this reader does not use`);
    out.push("");
  }
  if (r.sessions.some((s) => s.split.systemAndTools > 0)) {
    out.push("Some transcripts have no request shape (an older Claude Code): there the system prompt and tool definitions are one line.");
  }
  out.push(`Totals are Claude Code's own counts. The split by kind is an estimate (${r.tokenizer} tokenizer) scaled to those totals.`);
  out.push("", shareLine(r), "");
  return out.join("\n");
}
function reportJson(r) {
  return `${JSON.stringify({ ...r, share: shareLine(r) }, null, 2)}
`;
}

export {
  takeCountsNotice,
  sendCounts,
  joinCounts,
  pauseCounts,
  resumeCounts,
  countsSend_exports,
  tokenAudit_exports,
  buildReport,
  renderReport,
  reportJson,
  sessionReport_exports
};
