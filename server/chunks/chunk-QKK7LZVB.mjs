/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  tokenize
} from "./chunk-GAXT3UBI.mjs";
import {
  estimateTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/runtime/mainFile.ts
var mainFile_exports = {};
__export(mainFile_exports, {
  MAIN_FILE_MAX_PARTS: () => MAIN_FILE_MAX_PARTS,
  MAIN_FILE_MAX_TOKENS: () => MAIN_FILE_MAX_TOKENS,
  matchingLines: () => matchingLines,
  unitsNamedIn: () => unitsNamedIn
});
var MAIN_FILE_MAX_TOKENS = 300;
var MAIN_FILE_MAX_PARTS = 5;
var PAST = /^(changelog|change log|history|log|recent changes|incident notes|timeline)\b|^\d{4}-\d{2}/i;
var HOW_TO_RUN = /`(?:uv|uvx|npm|npx|pnpm|yarn|bun|deno|node|python3?|pip|pytest|poetry|cargo|go|make|just|docker|git|gh|fly|flyctl|railway|vercel|kubectl|terraform|dotnet|mvn|gradle|bundle|rails|php|composer|swift|\.\/)[ \w./-]*`|\bport \d{2,5}\b|`\.env[\w.]*`|`[A-Z][A-Z0-9]*_[A-Z0-9_]+`/;
var RARE_UNITS = 10;
var ASKS_TO_RUN = /\b(?:run|start|boot|build|test|tests|migrate|migration|serve|launch|try)\b/i;
var nameTerms = (file) => tokenize(file.replace(/__.*$/, "").replace(/^project_/, "").replace(/[_.-]+/g, " "));
function unitsNamedIn(units, prompt) {
  const asked = new Set(tokenize(prompt));
  const named = /* @__PURE__ */ new Map();
  return units.filter((u) => {
    if (!named.has(u.onDemandFile)) {
      const own = nameTerms(u.onDemandFile);
      named.set(u.onDemandFile, own.length > 0 && own.every((t) => asked.has(t)));
    }
    return named.get(u.onDemandFile) === true;
  });
}
function matchingLines(units, prompt, df, total, cap = MAIN_FILE_MAX_TOKENS, maxParts = MAIN_FILE_MAX_PARTS) {
  const asked = new Set(tokenize(prompt).flatMap((t) => t.endsWith("ly") && t.length > 5 ? [t, t.slice(0, -2)] : [t]));
  for (const u of units) for (const t of nameTerms(u.onDemandFile)) asked.delete(t);
  const runs = ASKS_TO_RUN.test(prompt);
  const blocks = [];
  for (const unit of units) {
    if (unit.path.some((h) => PAST.test(h))) continue;
    if (unit.path.length === 1 && !unit.onDemandFile.includes("__") && units.some((u) => u.onDemandFile === unit.onDemandFile && u.path.length > 1)) continue;
    const lines = unit.content.split("\n");
    let start = -1;
    const close = (end) => {
      if (start < 0) return;
      const text = lines.slice(start, end + 1).join("\n");
      const words = new Set(tokenize(text));
      const hits = [...asked].filter((t) => words.has(t));
      const command = runs && HOW_TO_RUN.test(text);
      if (!/^#{1,6}\s/.test(text) && (hits.length >= 2 || hits.length === 1 && (command || df(hits[0]) <= RARE_UNITS))) {
        const score = hits.reduce((n, t) => n + Math.log(1 + total / (df(t) + 1)), 0) + (command ? 3 : 0);
        blocks.push({ unit, from: start, to: end, tokens: estimateTokens(text), score });
      }
      start = -1;
    };
    lines.forEach((line, i) => {
      if (!line.trim()) return close(i - 1);
      if (/^\s*([-*+]|\d+[.)]|\|)\s/.test(line) || /^#{1,6}\s/.test(line)) close(i - 1);
      if (start < 0) start = i;
    });
    close(lines.length - 1);
  }
  const taken = [];
  const joins = (a, b) => a.unit === b.unit && (a.to + 1 === b.from || b.to + 1 === a.from);
  let tokens = 0;
  let parts = 0;
  for (const b of blocks.sort((x, y) => y.score - x.score)) {
    if (tokens + b.tokens > cap) continue;
    const beside = taken.filter((t) => joins(t, b)).length;
    if (beside === 0 && parts === maxParts) continue;
    parts += 1 - beside;
    tokens += b.tokens;
    taken.push(b);
  }
  const order = taken.sort((a, b) => units.indexOf(a.unit) - units.indexOf(b.unit) || a.from - b.from);
  const out = [];
  let last;
  for (const b of order) {
    const part = out.at(-1);
    if (part && last && joins(last, b)) part.endLine = b.unit.startLine + b.to;
    else out.push({ unit: b.unit, content: "", tokens: 0, startLine: b.unit.startLine + b.from, endLine: b.unit.startLine + b.to });
    last = b;
  }
  for (const p of out) {
    p.content = p.unit.content.split("\n").slice(p.startLine - p.unit.startLine, p.endLine - p.unit.startLine + 1).join("\n");
    p.tokens = estimateTokens(p.content);
  }
  return out;
}

export {
  unitsNamedIn,
  matchingLines,
  mainFile_exports
};
