/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  collapse
} from "./chunk-JQG62ZAF.mjs";
import {
  COMPILED_DIR_NAME
} from "./chunk-DIUKCWU3.mjs";
import {
  hostConfigDir,
  pathKey
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/audit/policyMatch.ts
var policyMatch_exports = {};
__export(policyMatch_exports, {
  bannedFindings: () => bannedFindings,
  forbids: () => forbids,
  normalize: () => normalize,
  requiredPhrases: () => requiredPhrases,
  requiredPresent: () => requiredPresent
});
function normalize(content) {
  const norm = [];
  const at = [];
  for (let i = 0; i < content.length; i++) {
    const c = content[i];
    if (/\s/.test(c)) {
      if (norm.length > 0 && norm[norm.length - 1] !== " ") {
        norm.push(" ");
        at.push(i);
      }
      continue;
    }
    for (const low of c.toLowerCase()) {
      norm.push(low);
      at.push(i);
    }
  }
  return { hay: norm.join(""), at };
}
function needleOf(text) {
  return collapse(text).toLowerCase();
}
function occurrences(hay, needle) {
  const out = [];
  if (needle === "") return out;
  for (let k = hay.indexOf(needle); k !== -1; k = hay.indexOf(needle, k + needle.length)) out.push(k);
  return out;
}
function requiredPhrases(rule) {
  return [rule.text, ...rule.accept ?? []].map(needleOf).filter((p) => p !== "");
}
function requiredPresent(hay, rule) {
  return requiredPhrases(rule).some((p) => hay.includes(p));
}
var CUE_BEFORE = /\b(?:never|not|no|cannot|avoid(?:s|ed|ing)?|forbid(?:s|den)?|prohibit(?:s|ed)?|refus(?:e|es|ed)|ban(?:s|ned)?|block(?:s|ed)?|reject(?:s|ed)?|disallow(?:s|ed)?|without|instead of|rather than|stop using|dont)\b|\b\w+n['’]t\b/;
var CUE_AFTER = /^[^a-z0-9]*(?:is|are|stays?|remains?)\s+(?:never|not|forbidden|prohibited|banned|refused|disallowed|blocked)\b/;
var ITEM = /^[ \t]*(?:[-*+]|\d+[.)])[ \t]/;
var HEADING = /^[ \t]*#{1,6}[ \t]/;
var MAX_LEAD_IN_LINES = 50;
function lineStartOf(content, offset) {
  return content.lastIndexOf("\n", offset - 1) + 1;
}
function lineAt(content, start) {
  const end = content.indexOf("\n", start);
  return content.slice(start, end === -1 ? content.length : end).replace(/\r$/, "");
}
function isSpace(c) {
  return c === void 0 || /\s/.test(c);
}
function sentenceStart(content, offset) {
  for (let i = offset - 1; i >= 0; i--) {
    const c = content[i];
    if (".!?;".includes(c) && isSpace(content[i + 1])) return i + 1;
    if (c === "\n") {
      const line = lineAt(content, i + 1);
      if (line.trim() === "" || ITEM.test(line) || HEADING.test(line)) return i + 1;
    }
  }
  return 0;
}
function sentenceEnd(content, offset) {
  for (let i = offset; i < content.length; i++) {
    const c = content[i];
    if (".!?;".includes(c) && isSpace(content[i + 1])) return i;
    if (c === "\n") {
      const line = lineAt(content, i + 1);
      if (line.trim() === "" || ITEM.test(line) || HEADING.test(line)) return i;
    }
  }
  return content.length;
}
function leadIn(content, itemStart) {
  let at = itemStart;
  let blank = false;
  for (let n = 0; n < MAX_LEAD_IN_LINES && at > 0; n++) {
    at = lineStartOf(content, at - 1);
    const line = lineAt(content, at);
    if (line.trim() === "") {
      if (blank) return "";
      blank = true;
      continue;
    }
    if (ITEM.test(line) || /^[ \t]+\S/.test(line)) {
      blank = false;
      continue;
    }
    return HEADING.test(line) || line.trimEnd().endsWith(":") ? line : "";
  }
  return "";
}
function forbids(content, start, end) {
  const from = sentenceStart(content, start);
  if (CUE_BEFORE.test(content.slice(from, start).toLowerCase())) return true;
  if (CUE_AFTER.test(content.slice(end, sentenceEnd(content, end)).toLowerCase())) return true;
  const first = lineAt(content, lineStartOf(content, from === 0 ? 0 : from));
  if (from === lineStartOf(content, from) && ITEM.test(first)) {
    return CUE_BEFORE.test(leadIn(content, from).toLowerCase());
  }
  return false;
}
function bannedFindings(content, entry, required, norm = normalize(content)) {
  const needle = needleOf(entry.pattern);
  const hits = occurrences(norm.hay, needle);
  if (hits.length === 0) return [];
  const own = [];
  if (!entry.strict) {
    for (const r of required) {
      for (const p of requiredPhrases(r)) for (const k of occurrences(norm.hay, p)) own.push([k, k + p.length]);
    }
  }
  const out = [];
  for (const k of hits) {
    const start = norm.at[k];
    const end = norm.at[k + needle.length - 1] + 1;
    if (!entry.strict) {
      if (own.some(([a, b]) => a <= k && k + needle.length <= b)) continue;
      if (forbids(content, start, end)) continue;
    }
    out.push({ start, end });
  }
  return out;
}

// src/runtime/usage.ts
var usage_exports = {};
__export(usage_exports, {
  appendUsage: () => appendUsage,
  onDemandOwner: () => onDemandOwner,
  parseReadHookInput: () => parseReadHookInput,
  readUsage: () => readUsage,
  recordRead: () => recordRead,
  summarizeUsage: () => summarizeUsage,
  usageLogPath: () => usageLogPath
});
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
var USAGE_MAX_BYTES = 512 * 1024;
var USAGE_KEEP_LINES = 4e3;
function usageLogPath(root) {
  const key = createHash("sha256").update(pathKey(path.resolve(root))).digest("hex").slice(0, 16);
  return path.join(hostConfigDir(), "minnimemory", "usage", `${key}.jsonl`);
}
function appendUsage(root, event) {
  try {
    const file = usageLogPath(root);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, `${JSON.stringify({ t: (/* @__PURE__ */ new Date()).toISOString(), ...event })}
`, "utf8");
    if (fs.statSync(file).size > USAGE_MAX_BYTES) {
      const lines = fs.readFileSync(file, "utf8").split("\n").filter(Boolean);
      fs.writeFileSync(file, `${lines.slice(-USAGE_KEEP_LINES).join("\n")}
`, "utf8");
    }
  } catch {
  }
}
function readUsage(root) {
  let text;
  try {
    text = fs.readFileSync(usageLogPath(root), "utf8");
  } catch {
    return [];
  }
  const out = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    try {
      const e = JSON.parse(line);
      if (typeof e.s === "string" && (e.e === "session" || e.e === "read" || e.e === "placed")) out.push(e);
    } catch {
    }
  }
  return out;
}
function summarizeUsage(events) {
  const sessions = /* @__PURE__ */ new Set();
  const opened = /* @__PURE__ */ new Map();
  for (const e of events) {
    if (e.e === "session") sessions.add(e.s);
    if (e.e === "read" && e.f) {
      if (!opened.has(e.f)) opened.set(e.f, /* @__PURE__ */ new Set());
      opened.get(e.f)?.add(e.s);
    }
  }
  return { sessions: sessions.size, opened: new Map([...opened].map(([f, s]) => [f, s.size])) };
}
function onDemandOwner(file) {
  let dir = path.dirname(path.resolve(file));
  for (let i = 0; i < 4; i++) {
    if (fs.existsSync(path.join(dir, COMPILED_DIR_NAME, "manifest.json"))) {
      const rel = path.relative(dir, path.resolve(file)).split(path.sep).join("/");
      return /^(?:\.claude\/)?OnDemandMemory\/[^/]+$/.test(rel) ? { root: dir, rel } : void 0;
    }
    const up = path.dirname(dir);
    if (up === dir) return void 0;
    dir = up;
  }
  return void 0;
}
function parseReadHookInput(raw) {
  try {
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object") return {};
    const o = obj;
    const input = o["tool_input"] && typeof o["tool_input"] === "object" ? o["tool_input"] : {};
    return {
      sessionId: typeof o["session_id"] === "string" ? o["session_id"] : void 0,
      cwd: typeof o["cwd"] === "string" ? o["cwd"] : void 0,
      transcriptPath: typeof o["transcript_path"] === "string" ? o["transcript_path"] : void 0,
      toolName: typeof o["tool_name"] === "string" ? o["tool_name"] : void 0,
      filePath: typeof input["file_path"] === "string" ? input["file_path"] : void 0,
      offset: typeof input["offset"] === "number" ? input["offset"] : void 0,
      limit: typeof input["limit"] === "number" ? input["limit"] : void 0,
      response: o["tool_response"]
    };
  } catch {
    return {};
  }
}
function recordRead(input) {
  if (input.toolName !== "Read" || !input.filePath || !input.sessionId) return;
  try {
    const owner = onDemandOwner(input.filePath);
    if (owner) appendUsage(owner.root, { s: input.sessionId, e: "read", f: owner.rel });
  } catch {
  }
}

export {
  normalize,
  requiredPresent,
  bannedFindings,
  policyMatch_exports,
  appendUsage,
  readUsage,
  summarizeUsage,
  onDemandOwner,
  parseReadHookInput,
  recordRead,
  usage_exports
};
