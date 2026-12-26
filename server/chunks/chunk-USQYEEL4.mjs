/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/diff.ts
var diff_exports = {};
__export(diff_exports, {
  DIFF_CONTEXT: () => DIFF_CONTEXT,
  creationDiff: () => creationDiff,
  lineDelta: () => lineDelta,
  unifiedDiff: () => unifiedDiff
});
var DIFF_CONTEXT = 3;
function splitLines(text) {
  if (text === "") return [];
  const lines = text.split(/\r?\n/);
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
}
function headerLabel(side, filePath) {
  return filePath.startsWith("/") ? `${side}${filePath}` : `${side}/${filePath}`;
}
function editScript(a, b) {
  const n = a.length;
  const m = b.length;
  const width = m + 1;
  const lcs = new Int32Array((n + 1) * width);
  for (let i2 = n - 1; i2 >= 0; i2--) {
    for (let j2 = m - 1; j2 >= 0; j2--) {
      lcs[i2 * width + j2] = a[i2] === b[j2] ? lcs[(i2 + 1) * width + j2 + 1] + 1 : Math.max(lcs[(i2 + 1) * width + j2], lcs[i2 * width + j2 + 1]);
    }
  }
  const out = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ kind: " ", text: a[i] });
      i++;
      j++;
    } else if (lcs[(i + 1) * width + j] >= lcs[i * width + j + 1]) {
      out.push({ kind: "-", text: a[i] });
      i++;
    } else {
      out.push({ kind: "+", text: b[j] });
      j++;
    }
  }
  while (i < n) out.push({ kind: "-", text: a[i++] });
  while (j < m) out.push({ kind: "+", text: b[j++] });
  return out;
}
function unifiedDiff(before, after, filePath, context = DIFF_CONTEXT) {
  const a = splitLines(before);
  const b = splitLines(after);
  const edits = editScript(a, b);
  if (!edits.some((e) => e.kind !== " ")) return "";
  const changed = edits.map((e, idx) => e.kind === " " ? -1 : idx).filter((idx) => idx >= 0);
  const hunks = [];
  for (const idx of changed) {
    const from = Math.max(0, idx - context);
    const to = Math.min(edits.length - 1, idx + context);
    const last = hunks[hunks.length - 1];
    if (last && from <= last.to + 1) last.to = Math.max(last.to, to);
    else hunks.push({ from, to });
  }
  const out = [`--- ${headerLabel("a", filePath)}`, `+++ ${headerLabel("b", filePath)}`];
  let ai = 0;
  let bi = 0;
  let cursor = 0;
  for (const h of hunks) {
    for (; cursor < h.from; cursor++) {
      const e = edits[cursor];
      if (e.kind !== "+") ai++;
      if (e.kind !== "-") bi++;
    }
    const aStart = ai;
    const bStart = bi;
    let aCount = 0;
    let bCount = 0;
    const body = [];
    for (; cursor <= h.to; cursor++) {
      const e = edits[cursor];
      body.push(`${e.kind}${e.text}`);
      if (e.kind !== "+") {
        ai++;
        aCount++;
      }
      if (e.kind !== "-") {
        bi++;
        bCount++;
      }
    }
    out.push(`@@ -${range(aStart, aCount)} +${range(bStart, bCount)} @@`, ...body);
  }
  return `${out.join("\n")}
`;
}
function range(start, count) {
  if (count === 0) return `${start},0`;
  if (count === 1) return `${start + 1}`;
  return `${start + 1},${count}`;
}
function lineDelta(before, after) {
  if (before === void 0) return { added: splitLines(after).length, removed: 0 };
  const edits = editScript(splitLines(before), splitLines(after));
  let added = 0;
  let removed = 0;
  for (const e of edits) {
    if (e.kind === "+") added++;
    else if (e.kind === "-") removed++;
  }
  return { added, removed };
}
function creationDiff(content, filePath) {
  const lines = splitLines(content);
  const out = [`--- /dev/null`, `+++ ${headerLabel("b", filePath)}`, `@@ -0,0 +${range(0, lines.length)} @@`, ...lines.map((l) => `+${l}`)];
  return `${out.join("\n")}
`;
}

export {
  unifiedDiff,
  lineDelta,
  creationDiff,
  diff_exports
};
