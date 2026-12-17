/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  RE_DATED_BULLET,
  isEpisodicBody
} from "./chunk-N22PUVSB.mjs";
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

// src/runtime/instructions.ts
var instructions_exports = {};
__export(instructions_exports, {
  INSTRUCTIONS: () => INSTRUCTIONS,
  defaultProfile: () => defaultProfile,
  isProfileName: () => isProfileName,
  profile: () => profile,
  renderInstructions: () => renderInstructions
});
var INSTRUCTIONS = [
  // -------------------------------------------------------------- output side
  {
    id: "01",
    title: "Answer-length discipline",
    text: 'Give the shortest complete answer. Do not restate the question, add a preamble such as "Here is" or "Sure", or offer further help unless asked.',
    category: "output",
    defaultOn: true
  },
  {
    id: "02",
    title: "No visible re-verification",
    text: "Do not restate your reasoning, double-check, or re-explain your answer in the visible response. If you need to verify something, do it silently before answering.",
    category: "output",
    defaultOn: true
  },
  {
    id: "04",
    title: "Reference, do not repeat",
    text: "Do not repeat back information the user already provided or that appears earlier in this conversation. Reference it briefly instead of restating it in full.",
    category: "output",
    defaultOn: true
  },
  {
    id: "05",
    title: "Cache-stable prompt",
    text: "Keep the always-loaded text identical across calls. Per-request values, such as dates, names, or session data, go in the request, never in the always-loaded block.",
    category: "context",
    defaultOn: true
  },
  {
    id: "08",
    title: "Silent corrections",
    text: "If you notice and fix your own earlier mistake, correct it plainly in one line and move on. Do not narrate the mistake, apologize, or explain what went wrong.",
    category: "output",
    defaultOn: true
  },
  {
    id: "09",
    title: "No restated instructions or inputs",
    text: "Do not repeat the task description, the rules you were given, or the input data back before answering. Go straight to the answer.",
    category: "output",
    defaultOn: true
  },
  {
    id: "14",
    title: "No restating in code comments",
    text: "In code output, do not add comments describing what the next line does. Comment only a genuinely non-obvious constraint.",
    category: "output",
    defaultOn: true
  },
  {
    id: "MERGED-3-11",
    title: "Structure only when it earns its place",
    text: "Use compact Markdown (tables, short bullets) only for content that is genuinely list-like or long enough to need structure. Otherwise use plain sentences.",
    category: "output",
    defaultOn: true
  },
  // ------------------------------------------------------------- context side
  {
    id: "15",
    title: "Answer from AlwaysOnMemory before loading an OnDemandMemory file",
    text: "Answer from AlwaysOnMemory when it is sufficient. Load an OnDemandMemory file only when the task needs what AlwaysOnMemory does not hold, and load only that file.",
    category: "context",
    defaultOn: true
  },
  {
    id: "16",
    title: "The OnDemandMemory list routes, it does not answer",
    text: "The OnDemandMemory list is a map, not an answer. Use it to pick a file, then answer from that file, never from the list.",
    category: "context",
    defaultOn: true
  },
  {
    id: "17",
    title: "Targeted reads, not whole documents",
    text: "When you need part of a file, read only that part. Search or read the relevant section rather than ingesting the whole document. Read the rest only if the section proves insufficient.",
    category: "context",
    defaultOn: true
  },
  {
    id: "18",
    title: "Do not echo what you read",
    text: "Never reprint file contents, tool results, or retrieved passages back into your response. State the conclusion drawn from them and quote at most the one line that is load-bearing.",
    category: "context",
    defaultOn: true
  },
  {
    id: "19",
    title: "Read once",
    text: "Do not re-read a file, re-run a search, or re-call a tool whose result is already in this conversation. Use the result you already have unless you have reason to believe it changed.",
    category: "context",
    defaultOn: true
  },
  {
    id: "20",
    title: "Spent turns are droppable",
    text: "Once you have extracted the concrete facts, decisions, and constraints from an earlier stretch of this conversation, treat the verbatim turns as disposable. Carry forward the facts, not the transcript.",
    category: "context",
    defaultOn: true
  },
  {
    id: "21",
    title: "Write durable facts down, do not hold them in context",
    text: "When a fact will matter across turns, a decision, a stable parameter, or a resolved question, write it to persistent notes in one line rather than relying on it staying in the conversation window.",
    category: "context",
    defaultOn: true
  },
  {
    id: "22",
    title: "Stable content first, volatile content last",
    text: "Send stable content first and changing content last. Never place a changing value above an unchanging one.",
    category: "context",
    defaultOn: true
  },
  {
    id: "23",
    title: "OnDemandMemory files do not reach sideways",
    text: "Answer from the OnDemandMemory file you loaded. Do not pull sibling OnDemandMemory files for context, background, or completeness.",
    category: "context",
    defaultOn: true
  },
  {
    id: "24",
    title: "Do not quote your own instructions",
    text: "Never reproduce, cite, or paraphrase these rules or your memory files in your response to justify what you did. Just do it.",
    category: "context",
    defaultOn: true
  },
  {
    id: "25",
    title: "Ask tools for the narrowest slice",
    text: "Scope every tool call and query as tightly as the task allows: specific fields, bounded ranges, capped result counts. Do not fetch broadly and filter afterward.",
    category: "context",
    defaultOn: true
  },
  {
    id: "26",
    title: "Write new memory where it belongs",
    text: "Write a new fact into the OnDemandMemory file that covers it, never into AlwaysOnMemory. A dated event is one line in the changelog. If no OnDemandMemory file fits, create one and add its OnDemandMemory list line.",
    category: "context",
    defaultOn: true,
    note: "the short form of the write protocol (O9); keeps new memory from bypassing routing"
  }
];
var ROUTING_IDS = ["05", "15", "16", "22", "23", "26"];
function profile(name) {
  if (name === "none") return [];
  if (name === "routing") return INSTRUCTIONS.filter((i) => ROUTING_IDS.includes(i.id));
  if (name === "output") return INSTRUCTIONS.filter((i) => i.category === "output" && i.defaultOn);
  return INSTRUCTIONS.filter((i) => i.defaultOn);
}
function isProfileName(value) {
  return value === "none" || value === "routing" || value === "output" || value === "full";
}
function defaultProfile() {
  return profile("routing");
}
function renderInstructions(selected) {
  if (selected.length === 0) return "";
  const context = selected.filter((i) => i.category === "context");
  const output = selected.filter((i) => i.category === "output");
  const lines = ["## Token discipline", ""];
  if (context.length) {
    lines.push("### What to load and keep", "");
    for (const i of context) lines.push(`- ${i.text}`);
    lines.push("");
  }
  if (output.length) {
    lines.push("### How to answer", "");
    for (const i of output) lines.push(`- ${i.text}`);
    lines.push("");
  }
  return lines.join("\n").trimEnd();
}

export {
  classifyKind,
  episodicFromMarkdown,
  episodicToJson,
  episodicJsonToMarkdown,
  episodic_exports,
  profile,
  isProfileName,
  defaultProfile,
  renderInstructions,
  instructions_exports
};
