/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  RE_DATED_BULLET,
  isEpisodicBody
} from "./chunk-YRGRV5ZX.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/compile/episodic.ts
var episodic_exports = {};
__export(episodic_exports, {
  classifyKind: () => classifyKind,
  episodicFromMarkdown: () => episodicFromMarkdown,
  episodicJsonToMarkdown: () => episodicJsonToMarkdown,
  episodicToJson: () => episodicToJson,
  episodicToMarkdown: () => episodicToMarkdown
});
var RE_BULLET = /^\s*(?:[-*+]|\d+[.)])\s+/;
var RE_DATE = /\b(20\d{2}-\d{2}(?:-\d{2})?)\b/;
var RE_EPISODIC_HEADING = /\b(changelog|change log|history|log|timeline|journal|diary|sessions?)\b/i;
var RE_PROCEDURAL_HEADING = /\b(rules?|conventions?|guidelines?|feedback|how to|how-to|polic(?:y|ies)|standards?|gotchas?|workflow|practices?|lessons?|corrections?)\b/i;
var RE_IMPERATIVE_LINE = /^\s*(?:[-*+]\s+)?(?:\*\*)?(always|never|do not|don't|when [^,]{1,60},|before [^,]{1,60},|after [^,]{1,60},)\b/i;
function classifyKind(heading, bodyLines) {
  const bullets = bodyLines.filter((l) => RE_BULLET.test(l));
  const dated = bodyLines.filter((l) => RE_DATED_BULLET.test(l));
  const mostlyDated = isEpisodicBody(bodyLines);
  if (mostlyDated || RE_EPISODIC_HEADING.test(heading) && dated.length > 0) return "episodic";
  if (RE_PROCEDURAL_HEADING.test(heading)) return "procedural";
  const imperative = bodyLines.filter((l) => RE_IMPERATIVE_LINE.test(l)).length;
  if (imperative >= 3 && imperative * 2 >= Math.max(bullets.length, 1)) return "procedural";
  return "semantic";
}
function episodicFromMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").trimEnd().split("\n");
  const headingLine = lines[0] ?? "";
  const heading = headingLine.replace(/^#+\s*/, "").trim();
  const body = lines.slice(1);
  const preamble = [];
  const entries = [];
  let current = null;
  for (const line of body) {
    if (RE_DATED_BULLET.test(line)) {
      if (current) entries.push(finishEntry(current));
      current = [line];
    } else if (current) {
      current.push(line);
    } else {
      preamble.push(line);
    }
  }
  if (current) entries.push(finishEntry(current));
  return {
    format: "minnimemory-episodic",
    version: 1,
    heading,
    kind: "episodic",
    preamble: preamble.join("\n"),
    entries
  };
}
function finishEntry(lines) {
  const text = lines.join("\n");
  const m = RE_DATE.exec(lines[0] ?? "");
  return { date: m?.[1] ?? null, text };
}
function episodicToMarkdown(mod, headingLevel = 2) {
  const parts = [`${"#".repeat(headingLevel)} ${mod.heading}`];
  if (mod.preamble) parts.push(mod.preamble);
  for (const e of mod.entries) parts.push(e.text);
  return parts.join("\n");
}
function episodicToJson(mod) {
  return `${JSON.stringify(mod, null, 2)}
`;
}
function episodicJsonToMarkdown(json) {
  let parsed;
  try {
    parsed = JSON.parse(json);
  } catch (err) {
    throw new Error(`not valid JSON: ${err.message}`);
  }
  if (typeof parsed !== "object" || parsed === null) throw new Error("not a minnimemory episodic file");
  const raw = parsed;
  if (raw.format !== "minnimemory-episodic") throw new Error("not a minnimemory episodic file");
  if (typeof raw.heading !== "string") throw new Error("episodic file: heading must be a string");
  if (raw.preamble !== void 0 && typeof raw.preamble !== "string") {
    throw new Error("episodic file: preamble must be a string");
  }
  if (!Array.isArray(raw.entries)) throw new Error("episodic file: entries must be an array");
  const entries = raw.entries.map((e, i) => {
    if (typeof e !== "object" || e === null) throw new Error(`episodic file: entry ${i} is not an object`);
    const entry = e;
    if (typeof entry.text !== "string") throw new Error(`episodic file: entry ${i} has no text`);
    return { date: typeof entry.date === "string" ? entry.date : null, text: entry.text };
  });
  return episodicToMarkdown({
    format: "minnimemory-episodic",
    version: 1,
    heading: raw.heading,
    kind: "episodic",
    preamble: typeof raw.preamble === "string" ? raw.preamble : "",
    entries
  });
}

export {
  classifyKind,
  episodicFromMarkdown,
  episodicToJson,
  episodicJsonToMarkdown,
  episodic_exports
};
