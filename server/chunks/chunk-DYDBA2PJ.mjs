/* MinniMemoryMCP (c) 2026 Minni AI Corp. Licensed under the Apache License, Version 2.0, see LICENSE. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  recordedMemoryDir
} from "./chunk-KD73H76C.mjs";
import {
  onDemandOwner
} from "./chunk-4YFNSXF7.mjs";
import {
  pathKey
} from "./chunk-GGNKZKGJ.mjs";
import {
  buildSearchIndex,
  rankUnits,
  tokenize,
  unitsOf
} from "./chunk-CBRZU6OE.mjs";
import {
  estimateTokens
} from "./chunk-OKDNO3ZM.mjs";
import {
  __export
} from "./chunk-I2EADMEQ.mjs";

// src/runtime/preciseRead.ts
var preciseRead_exports = {};
__export(preciseRead_exports, {
  PRECISE_KEEP_TOKENS: () => PRECISE_KEEP_TOKENS,
  PRECISE_MIN_TOKENS: () => PRECISE_MIN_TOKENS,
  lastPromptFrom: () => lastPromptFrom,
  preciseReadOutput: () => preciseReadOutput
});
import fs from "node:fs";
import path from "node:path";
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
    const size = fs.statSync(transcriptPath).size;
    for (const from of size > TRANSCRIPT_TAIL_BYTES ? [size - TRANSCRIPT_TAIL_BYTES, 0] : [0]) {
      const fd = fs.openSync(transcriptPath, "r");
      let text;
      try {
        const buf = Buffer.alloc(size - from);
        fs.readSync(fd, buf, 0, buf.length, from);
        text = buf.toString("utf8");
      } finally {
        fs.closeSync(fd);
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
  const dir = recordedMemoryDir(path.resolve(cwd));
  if (!dir) return void 0;
  const abs = path.resolve(file);
  if (pathKey(path.dirname(abs)) !== pathKey(path.resolve(dir))) return void 0;
  const name = path.basename(abs);
  if (!/\.md$/i.test(name) || /^MEMORY\.md$/i.test(name)) return void 0;
  return { root: path.resolve(dir), rel: name };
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
    const fileText = fs.readFileSync(path.join(owner.root, owner.rel), "utf8");
    if (estimateTokens(fileText) < PRECISE_MIN_TOKENS) return "";
    const prompt = lastPromptFrom(input.transcriptPath);
    if (!prompt) return "";
    const distinct = new Set(tokenize(prompt)).size;
    const needed = Math.min(distinct, Math.max(2, Math.ceil(distinct / 2)));
    const units = unitsOf({ name: path.basename(owner.rel).replace(/\.md$/i, ""), file: owner.rel }, fileText);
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
  preciseReadOutput,
  preciseRead_exports
};
