/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/trimOutput.ts
var trimOutput_exports = {};
__export(trimOutput_exports, {
  TRIM_MIN_CHARS: () => TRIM_MIN_CHARS,
  TRIM_MIN_LINES: () => TRIM_MIN_LINES,
  isTrimmableCommand: () => isTrimmableCommand,
  parseTrimHookInput: () => parseTrimHookInput,
  trimHookOutput: () => trimHookOutput,
  trimOutputDir: () => trimOutputDir,
  trimText: () => trimText
});
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
var TRIM_MIN_LINES = 200;
var TRIM_MIN_CHARS = 12e3;
var HEAD_LINES = 5;
var TAIL_LINES = 40;
var CONTEXT_LINES = 2;
var MAX_MATCHED = 120;
var TRIMMABLE = [
  /^(npm|pnpm|yarn|bun) (test|t)\b/,
  /^(npm|pnpm|yarn|bun) (run )?(build|test|lint|typecheck|check)([:\w-]*)?\b/,
  /^(npx |pnpm exec |yarn |bunx )?(vitest|jest|mocha|tsc|eslint|playwright test)\b/,
  /^(python3? -m )?pytest\b/,
  /^go (test|build|vet)\b/,
  /^cargo (test|build|check|clippy)\b/,
  /^make\b/,
  /^(\.\/)?gradlew?\b/,
  /^mvn\b/,
  /^dotnet (test|build)\b/,
  /^docker (build|compose build)\b/,
  /^xcodebuild\b/,
  /^swift (build|test)\b/,
  /^(tail|cat|head|less) .*\.log\b/,
  /^journalctl\b/
];
function isTrimmableCommand(command) {
  return command.split(/&&|\|\||;|\n/).map((s) => s.trim().replace(/^(\w+=\S*\s+)+/, "").replace(/^timeout\s+\S+\s+/, "")).some((s) => TRIMMABLE.some((re) => re.test(s)));
}
var MATTERS = /\b(errors?|fail(ed|ing|ure|ures)?|panic(ked)?|exception|traceback|fatal|warn(ing)?s?)\b|ERR!|✗|×|✘|^\s+at \S.*:\d+/i;
function trimText(text) {
  const lines = text.split("\n");
  if (lines.length <= TRIM_MIN_LINES && text.length <= TRIM_MIN_CHARS) return void 0;
  const keep = /* @__PURE__ */ new Set();
  for (let i = 0; i < Math.min(HEAD_LINES, lines.length); i++) keep.add(i);
  for (let i = Math.max(lines.length - TAIL_LINES, 0); i < lines.length; i++) keep.add(i);
  let matched = 0;
  for (let i = 0; i < lines.length && matched < MAX_MATCHED; i++) {
    if (!MATTERS.test(lines[i] ?? "")) continue;
    matched++;
    for (let j = Math.max(i - CONTEXT_LINES, 0); j <= Math.min(i + CONTEXT_LINES, lines.length - 1); j++) keep.add(j);
  }
  const order = [...keep].sort((a, b) => a - b);
  const out = [];
  let prev = -1;
  for (const i of order) {
    if (i > prev + 1) out.push(`... ${(i - prev - 1).toLocaleString("en-US")} lines not shown ...`);
    out.push(lines[i] ?? "");
    prev = i;
  }
  if (prev < lines.length - 1) out.push(`... ${(lines.length - 1 - prev).toLocaleString("en-US")} lines not shown ...`);
  let body = out.join("\n");
  if (body.length > TRIM_MIN_CHARS) body = `${body.slice(0, TRIM_MIN_CHARS / 4)}
... ${(body.length - TRIM_MIN_CHARS / 2).toLocaleString("en-US")} characters not shown ...
${body.slice(-TRIM_MIN_CHARS / 4)}`;
  if (body.length >= text.length) return void 0;
  return { text: body, total: lines.length, kept: order.length };
}
function parseTrimHookInput(raw) {
  try {
    const d = JSON.parse(raw);
    const input = d.tool_input ?? {};
    const response = d.tool_response;
    return {
      toolName: typeof d.tool_name === "string" ? d.tool_name : void 0,
      command: typeof input.command === "string" ? input.command : "",
      sessionId: typeof d.session_id === "string" ? d.session_id : "session",
      toolUseId: typeof d.tool_use_id === "string" ? d.tool_use_id : `call-${Date.now()}`,
      response: response && typeof response === "object" && !Array.isArray(response) ? response : void 0
    };
  } catch {
    return void 0;
  }
}
function trimOutputDir() {
  return path.join(os.tmpdir(), "minnimemory-output");
}
var safe = (s) => s.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120) || "x";
function trimHookOutput(input, dir = trimOutputDir()) {
  try {
    if (!input || input.toolName !== "Bash" || !input.response) return "";
    const r = input.response;
    if (r.isImage === true || !isTrimmableCommand(input.command)) return "";
    const streams = [["stdout", typeof r.stdout === "string" ? r.stdout : ""], ["stderr", typeof r.stderr === "string" ? r.stderr : ""]];
    const out = { ...r };
    let any = false;
    for (const [name, text] of streams) {
      const t = trimText(text);
      if (!t) continue;
      const folder = path.join(dir, safe(input.sessionId));
      fs.mkdirSync(folder, { recursive: true, mode: 448 });
      const file = path.join(folder, `${safe(input.toolUseId)}.${name}.txt`);
      fs.writeFileSync(file, text, { mode: 384 });
      if (fs.readFileSync(file, "utf8") !== text) return "";
      const stopped = r.interrupted === true ? " The command was stopped before it finished." : "";
      out[name] = `[minnimemory trimmed this ${name}: ${t.total.toLocaleString("en-US")} lines to ${t.kept.toLocaleString("en-US")}. Full ${name}: ${file}. Read it for anything not shown.${stopped}]
${t.text}`;
      any = true;
    }
    if (!any) return "";
    return JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUse", updatedToolOutput: out } });
  } catch {
    return "";
  }
}

export {
  parseTrimHookInput,
  trimHookOutput,
  trimOutput_exports
};
