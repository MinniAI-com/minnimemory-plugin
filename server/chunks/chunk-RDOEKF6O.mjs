/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME
} from "./chunk-GUNIQAIF.mjs";
import {
  hostConfigDir,
  pathKey
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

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
  appendUsage,
  readUsage,
  summarizeUsage,
  onDemandOwner,
  parseReadHookInput,
  recordRead,
  usage_exports
};
