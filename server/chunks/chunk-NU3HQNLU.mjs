/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  committedText,
  findGitRepo,
  githubOrigin,
  readSessions,
  trackedFiles
} from "./chunk-YDUY6RXR.mjs";
import {
  VERSION
} from "./chunk-4WOJ4KUZ.mjs";
import {
  hookRanIn
} from "./chunk-XCU2E2EW.mjs";
import {
  recordedMemoryDir
} from "./chunk-MAMWQ5CU.mjs";
import {
  cliInvocation,
  initCommand
} from "./chunk-PCIRY6CA.mjs";
import {
  onDemandOwner
} from "./chunk-Y6AZMLAS.mjs";
import {
  COMPILED_DIR_NAME,
  claudeConfigDir,
  pathKey
} from "./chunk-S5PNDCM3.mjs";
import {
  buildSearchIndex,
  rankUnits,
  tokenize,
  unitsOf
} from "./chunk-7F3O6E2Y.mjs";
import {
  TOKENIZER_ID,
  estimateTokens
} from "./chunk-N22PUVSB.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/audit/counts.ts
var counts_exports = {};
__export(counts_exports, {
  MAX_SESSIONS: () => MAX_SESSIONS,
  buildCounts: () => buildCounts,
  hashSessionId: () => hashSessionId
});
import { createHmac, randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
var MAX_SESSIONS = 50;
var MAX_ITEMS = 200;
var NAME = /^[A-Za-z0-9._@-]{1,100}$/;
function idKey() {
  const file2 = path.join(claudeConfigDir(), "minnimemory", "counts-id-key");
  fs.mkdirSync(path.dirname(file2), { recursive: true });
  try {
    fs.writeFileSync(file2, randomBytes(32).toString("hex"), { flag: "wx", mode: 384 });
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
  }
  const key = Buffer.from(fs.readFileSync(file2, "utf8").trim(), "hex");
  if (key.length !== 32) throw new Error(`${file2} is not a key minnimemory wrote; delete it to make a new one`);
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
  const below = path.relative(repo.root, cwd).split(path.sep).filter(Boolean);
  for (let i = 0; i <= below.length; i++) {
    const at = below.slice(0, i).map((d) => `${d}/`).join("");
    for (const n of keysOf(committedText(repo, tracked, `${at}.mcp.json`), "mcpServers")) out.servers.add(n);
    for (const n of keysOf(committedText(repo, tracked, `${at}.claude/settings.json`), "enabledPlugins")) out.plugins.add(n);
    for (const file2 of tracked.keys()) {
      if (!file2.startsWith(`${at}.claude/`)) continue;
      const rel = file2.slice(at.length);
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
import fs2 from "node:fs";
import path2 from "node:path";
var SERVER = "https://minniai.com";
var CALL_MS = 5e3;
var MAX_BYTES = 6e4;
var MINUTE = 6e4;
var DAY = 24 * 60 * MINUTE;
var IDLE_MS = 30 * MINUTE;
var WINDOW_MS = 14 * DAY;
var KEY = /^mc_[A-Za-z0-9_-]{8,200}$/;
var file = (name) => path2.join(claudeConfigDir(), "minnimemory", name);
var KEY_FILE = "counts-key";
var STATE_FILE = "counts-sent.json";
var PAUSED_FILE = "counts-paused";
var NOTICE_FILE = "counts-notice.json";
var LOCK_FILE = "counts-lock";
function read(name) {
  try {
    return fs2.readFileSync(file(name), "utf8");
  } catch {
    return void 0;
  }
}
function write(name, text) {
  fs2.mkdirSync(path2.dirname(file(name)), { recursive: true });
  const tmp = file(`${name}.${process.pid}.tmp`);
  fs2.writeFileSync(tmp, text, { mode: 384 });
  fs2.renameSync(tmp, file(name));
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
    const fd = fs2.openSync(transcript, "r");
    try {
      const buf = Buffer.alloc(256 * 1024);
      const text = buf.toString("utf8", 0, fs2.readSync(fd, buf, 0, buf.length, 0));
      for (const line of text.split("\n")) {
        const m = /"cwd":("(?:[^"\\]|\\.)*")/.exec(line);
        if (m) return JSON.parse(m[1]);
      }
    } finally {
      fs2.closeSync(fd);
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
  const projects = path2.join(claudeConfigDir(), "projects");
  for (const dir of fs2.existsSync(projects) ? fs2.readdirSync(projects).sort().map((d) => path2.join(projects, d)) : []) {
    try {
      const age = (f) => now - fs2.statSync(path2.join(dir, f)).mtimeMs;
      const recent = fs2.readdirSync(dir).filter((f) => f.endsWith(".jsonl") && age(f) < WINDOW_MS);
      const waiting = recent.filter((f) => age(f) >= IDLE_MS && !(hashSessionId(f.slice(0, -6)) in state.done));
      const mine = new Set(waiting.filter((f) => ours(cwdOf(path2.join(dir, f)))).map((f) => hashSessionId(f.slice(0, -6))));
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
    fs2.mkdirSync(path2.dirname(file(LOCK_FILE)), { recursive: true });
    const held = fs2.statSync(file(LOCK_FILE), { throwIfNoEntry: false });
    const pid = Number(read(LOCK_FILE));
    if (held && (now - held.mtimeMs > 10 * MINUTE || pid > 0 && !alive(pid))) fs2.rmSync(file(LOCK_FILE), { force: true });
    fs2.writeFileSync(file(LOCK_FILE), String(process.pid), { flag: "wx", mode: 384 });
    return true;
  } catch {
    return false;
  }
}
async function sendCounts(options = {}) {
  const key = countsKey();
  if (!key) return { outcome: "no-key", sent: 0 };
  if (fs2.existsSync(file(PAUSED_FILE))) return { outcome: "paused", sent: 0 };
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
      if (fs2.existsSync(file(PAUSED_FILE))) return { outcome: "stopped", sent };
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
    fs2.rmSync(file(LOCK_FILE), { force: true });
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
  if (!fs2.existsSync(file(PAUSED_FILE))) return false;
  const key = countsKey();
  const state = key ? loadState(key) : { key: "", done: {} };
  saveState({ ...state, since: new Date(now).toISOString() }, now);
  fs2.rmSync(file(PAUSED_FILE), { force: true });
  return true;
}

// src/audit/tokenAudit.ts
var tokenAudit_exports = {};
__export(tokenAudit_exports, {
  MIN_REQUESTS: () => MIN_REQUESTS,
  renderAudit: () => renderAudit,
  tokenAudit: () => tokenAudit
});
import fs3 from "node:fs";
import path3 from "node:path";
var MIN_REQUESTS = 20;
var sentOf = (r) => r.usage.input + r.usage.cacheWrite + r.usage.cacheRead;
function compiledBy(file2) {
  for (let dir = path3.dirname(file2), i = 0; i < 2; dir = path3.dirname(dir), i++) {
    try {
      const { prefix } = JSON.parse(fs3.readFileSync(path3.join(dir, COMPILED_DIR_NAME, "manifest.json"), "utf8"));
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
  const add3 = (of) => {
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
  const compiled = add3((r) => {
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
  const asIf = add3((r) => r.parts.memory > 0 ? would.before - would.after : void 0);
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
function add2(into, t) {
  for (const k of ["requests", "subagentRequests", "failed", "skipped", "input", "cacheWrite", "cacheRead", "output", "subagentInput", "replay"]) into[k] += t[k];
  for (const k of Object.keys(t.split)) into.split[k] += t.split[k];
}
function buildReport(sessions, options = {}) {
  let picked = sessions;
  if (options.session) picked = sessions.filter((s) => s.id === options.session || s.id.startsWith(options.session));
  else picked = sessions.slice(0, options.last ?? 10);
  const rows = picked.map(totals);
  const total = totals({ id: "all", lastAt: "", requests: [], failed: 0, skipped: 0, mcpCalls: {}, hasShape: false });
  for (const r of rows) add2(total, r);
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
import fs4 from "node:fs";
import path4 from "node:path";
var HEAVY_TOKENS = 1e3;
var RARE_SHARE = 0.2;
var MIN_SESSIONS = 3;
var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function readJson(file2) {
  try {
    const v = JSON.parse(fs4.readFileSync(file2, "utf8"));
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
  const settings = [path4.join(configDir, "settings.json"), path4.join(project, ".claude", "settings.json"), path4.join(project, ".claude", "settings.local.json")].map(readJson);
  let toolSearch = env["ENABLE_TOOL_SEARCH"];
  let betasOff = Boolean(env["CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS"]);
  for (const s of settings) {
    const e = s && isObj(s.env) ? s.env : void 0;
    if (!e) continue;
    if (toolSearch === void 0 && typeof e["ENABLE_TOOL_SEARCH"] === "string") toolSearch = e["ENABLE_TOOL_SEARCH"];
    if (e["CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS"]) betasOff = true;
  }
  const alwaysLoad = /* @__PURE__ */ new Set();
  alwaysLoadIn(readJson(path4.join(project, ".mcp.json"))?.mcpServers, alwaysLoad);
  for (const file2 of [path4.join(configDir, ".claude.json"), ...home ? [path4.join(home, ".claude.json")] : []]) {
    const j = readJson(file2);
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
  const entry = (server2) => {
    let e = per.get(server2);
    if (!e) per.set(server2, e = { tokens: 0, carried: 0, calls: 0, sessionsCalled: 0 });
    return e;
  };
  for (const s of sessions) {
    for (const r of s.requests) {
      if (r.subagent) continue;
      out.requests++;
      for (const [server2, tokens] of Object.entries(r.parts.toolsMcp)) {
        const e = entry(server2);
        e.tokens += tokens;
        e.carried++;
      }
    }
    for (const [server2, n] of Object.entries(s.mcpCalls)) {
      const e = entry(server2);
      e.calls += n;
      if (n > 0) e.sessionsCalled++;
    }
  }
  for (const [server2, e] of per) {
    const tokensPerRequest = e.carried ? Math.round(e.tokens / e.carried) : 0;
    const rarelyUsed = out.sessions >= MIN_SESSIONS && e.sessionsCalled / out.sessions < RARE_SHARE;
    out.servers.push({
      server: server2,
      tokensPerRequest,
      upfrontRequests: e.carried,
      calls: e.calls,
      sessionsCalled: e.sessionsCalled,
      flagged: e.carried > 0 && tokensPerRequest >= HEAVY_TOKENS && rarelyUsed,
      alwaysLoad: config.alwaysLoad.has(server2)
    });
  }
  out.servers.sort((a, b) => b.tokensPerRequest - a.tokensPerRequest || a.server.localeCompare(b.server));
  return out;
}
var fmt2 = (n) => n.toLocaleString("en-US");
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
    out.push(`  ${s.server.slice(0, 23).padEnd(24)}${fmt2(s.tokensPerRequest).padStart(15)}${upfront.padStart(14)}${`${fmt2(s.calls)} (${s.sessionsCalled} of ${o.sessions})`.padStart(20)}${s.flagged ? "  heavy, rarely used" : ""}`);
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
import fs5 from "node:fs";
import path5 from "node:path";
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
    const size = fs5.statSync(transcriptPath).size;
    for (const from of size > TRANSCRIPT_TAIL_BYTES ? [size - TRANSCRIPT_TAIL_BYTES, 0] : [0]) {
      const fd = fs5.openSync(transcriptPath, "r");
      let text;
      try {
        const buf = Buffer.alloc(size - from);
        fs5.readSync(fd, buf, 0, buf.length, from);
        text = buf.toString("utf8");
      } finally {
        fs5.closeSync(fd);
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
function memoryFolderTopic(file2, cwd) {
  if (!cwd) return void 0;
  const dir = recordedMemoryDir(path5.resolve(cwd));
  if (!dir) return void 0;
  const abs = path5.resolve(file2);
  if (pathKey(path5.dirname(abs)) !== pathKey(path5.resolve(dir))) return void 0;
  const name = path5.basename(abs);
  if (!/\.md$/i.test(name) || /^MEMORY\.md$/i.test(name)) return void 0;
  return { root: path5.resolve(dir), rel: name };
}
function asReadResult(value) {
  if (!value || typeof value !== "object") return void 0;
  const r = value;
  const file2 = r["file"];
  if (r["type"] !== "text" || !file2 || typeof file2["content"] !== "string" || typeof file2["filePath"] !== "string") return void 0;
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
    const fileText = fs5.readFileSync(path5.join(owner.root, owner.rel), "utf8");
    if (estimateTokens(fileText) < PRECISE_MIN_TOKENS) return "";
    const prompt = lastPromptFrom(input.transcriptPath);
    if (!prompt) return "";
    const distinct = new Set(tokenize(prompt)).size;
    const needed = Math.min(distinct, Math.max(2, Math.ceil(distinct / 2)));
    const units = unitsOf({ name: path5.basename(owner.rel).replace(/\.md$/i, ""), file: owner.rel }, fileText);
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
  MAX_SESSIONS,
  buildCounts,
  counts_exports,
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
  sessionReport_exports,
  readMcpConfig,
  mcpOverhead,
  renderMcpOverhead,
  mcpOverhead_exports,
  preciseReadOutput,
  preciseRead_exports
};
