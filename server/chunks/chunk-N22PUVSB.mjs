/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/types.ts
var types_exports = {};
__export(types_exports, {
  DEFAULT_CONFIG: () => DEFAULT_CONFIG,
  MM010_NOT_IMPORTED: () => MM010_NOT_IMPORTED,
  ROOT_TOPIC_FILE: () => ROOT_TOPIC_FILE,
  SEVERITY_ORDER: () => SEVERITY_ORDER,
  allRouted: () => allRouted,
  alwaysLoaded: () => alwaysLoaded,
  looksLikeCopyName: () => looksLikeCopyName,
  looseOnDemand: () => looseOnDemand,
  rootTopicSources: () => rootTopicSources
});
var SEVERITY_ORDER = { low: 0, med: 1, high: 2 };
var MM010_NOT_IMPORTED = "is in AlwaysOnMemory/ but no file Claude Code loads imports it now, so it is not loaded every session";
function allRouted(manifest) {
  return manifest.sources.flatMap((s) => s.routed);
}
function looksLikeCopyName(fileName) {
  const stem = fileName.replace(/\.(md|json)$/i, "").trim().toLowerCase();
  if (/^(scratch|untitled|readme)$/.test(stem)) return true;
  if (/\((old|copy|backup)\)$/.test(stem)) return true;
  if (/[\s._-](old|bak|backup|copy|v\d+)([\s._-]|$)/.test(stem)) return true;
  return /^old[\s._-]/.test(stem);
}
function rootTopicSources(manifest) {
  if (manifest.mode !== "folder") return [];
  const index = manifest.index?.file?.toLowerCase();
  return manifest.sources.filter(
    (s) => !s.compiled && ROOT_TOPIC_FILE.test(s.file) && s.file.toLowerCase() !== index && s.file.toLowerCase() !== "readme.md" && !looksLikeCopyName(s.file)
  );
}
var ROOT_TOPIC_FILE = /^[A-Za-z0-9_][A-Za-z0-9_ .()-]*\.md$/;
function looseOnDemand(manifest) {
  return manifest.sources.filter(
    (s) => !s.compiled && /^OnDemandMemory\/[^/]+\.md$/i.test(s.file) && !looksLikeCopyName(s.file.slice("OnDemandMemory/".length))
  );
}
var DEFAULT_CONFIG = {
  budget: 2e3,
  ignore: [],
  only: [],
  failOn: "high",
  maxListLine: 120
};
function alwaysLoaded(ws) {
  return ws.files.filter((f) => f.alwaysLoaded);
}

// src/compile/tokenizer.ts
var tokenizer_exports = {};
__export(tokenizer_exports, {
  TOKENIZER_ID: () => TOKENIZER_ID,
  estimateTokens: () => estimateTokens,
  formatTokens: () => formatTokens
});
var TOKENIZER_ID = "approx-v2";
var RE_PIECES = /\s+|[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9]/g;
var CALIBRATION = 1.05;
function estimateTokens(text) {
  if (!text) return 0;
  const pieces = text.match(RE_PIECES);
  if (!pieces) return 0;
  let tokens = 0;
  let previousSymbol = null;
  for (const piece of pieces) {
    const first = piece.charCodeAt(0);
    if (piece.trimStart() === "") {
      for (let i = 0; i < piece.length; i++) {
        if (piece.charCodeAt(i) === 10) tokens++;
      }
      previousSymbol = null;
      continue;
    }
    if (first >= 65 && first <= 90 || first >= 97 && first <= 122) {
      tokens += 1 + Math.floor(Math.max(0, piece.length - 7) / 5);
      previousSymbol = null;
      continue;
    }
    if (first >= 48 && first <= 57) {
      tokens += Math.ceil(piece.length / 3);
      previousSymbol = null;
      continue;
    }
    tokens += previousSymbol === piece ? 0.35 : 0.7;
    previousSymbol = piece;
  }
  return Math.round(tokens * CALIBRATION);
}
function formatTokens(n) {
  return n.toLocaleString("en-US");
}

// src/compile/text.ts
var text_exports = {};
__export(text_exports, {
  CODE_WEIGHT: () => CODE_WEIGHT,
  GRANULARITY_TOKENS: () => GRANULARITY_TOKENS,
  INSTRUCTIONS_END: () => INSTRUCTIONS_END,
  INSTRUCTIONS_NOTICE: () => INSTRUCTIONS_NOTICE,
  INSTRUCTIONS_START: () => INSTRUCTIONS_START,
  LIST_END: () => LIST_END,
  LIST_START: () => LIST_START,
  LIST_TRIGGER_NOISE: () => LIST_TRIGGER_NOISE,
  RE_DATED_BULLET: () => RE_DATED_BULLET,
  STOPWORDS: () => STOPWORDS,
  VOLATILITY_THRESHOLD: () => VOLATILITY_THRESHOLD,
  blocks: () => blocks,
  generatedRegion: () => generatedRegion,
  isEpisodicBody: () => isEpisodicBody,
  keywords: () => keywords,
  normalise: () => normalise,
  regionOnly: () => regionOnly,
  sectionVolatilityReasons: () => sectionVolatilityReasons,
  sections: () => sections,
  slugify: () => slugify,
  splitFrontmatter: () => splitFrontmatter,
  strictSectionVolatilityReasons: () => strictSectionVolatilityReasons,
  strictVolatilityReasons: () => strictVolatilityReasons,
  stripGeneratedRegions: () => stripGeneratedRegions,
  volatility: () => volatility,
  volatilityReasons: () => volatilityReasons,
  weightedFragments: () => weightedFragments
});
var RE_HEADING = /^(#{1,6})\s+(.*)$/;
var RE_FENCE = /^\s*(?:```|~~~)/;
function sections(lines) {
  const out = [];
  let current;
  let inFence = false;
  lines.forEach((line, i) => {
    if (RE_FENCE.test(line)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    const m = RE_HEADING.exec(line);
    if (!m) return;
    if (current) {
      current.endLine = i;
      out.push(current);
    }
    current = {
      heading: (m[2] ?? "").trim(),
      level: (m[1] ?? "#").length,
      startLine: i + 1,
      endLine: lines.length
    };
  });
  if (current) out.push(current);
  if (out.length === 0) {
    out.push({ heading: "(document)", level: 0, startLine: 1, endLine: lines.length });
  }
  return out;
}
function blocks(lines) {
  const out = [];
  let buf = [];
  let start = 1;
  const flush = (endLine) => {
    const text = buf.join("\n").trim();
    if (text) out.push({ text, startLine: start, endLine });
    buf = [];
  };
  lines.forEach((line, i) => {
    if (line.trim() === "") {
      flush(i);
      start = i + 2;
    } else {
      if (buf.length === 0) start = i + 1;
      buf.push(line);
    }
  });
  flush(lines.length);
  return out;
}
function normalise(text) {
  return text.split("\n").map((l) => l.replace(/^\s*(?:[-*+]|\d+\.|#{1,6})\s*/, "").trim()).join(" ").replace(/\s+/g, " ").toLowerCase().trim();
}
function slugify(heading) {
  const base = heading.toLowerCase().replace(/[`*_~]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").replace(/_{2,}/g, "_");
  const capped = base.length > 40 ? base.slice(0, 40).replace(/_[^_]*$/, "") : base;
  return capped || base || "section";
}
var VOLATILITY_THRESHOLD = 2;
var GRANULARITY_TOKENS = 800;
var RE_DATED_BULLET = /^\s*(?:[-*+]|\d+[.)])\s+(?:\*\*)?[^\n]{0,24}?\b20\d{2}-\d{2}(?:-\d{2})?\b/;
var RE_ANY_BULLET = /^\s*(?:[-*+]|\d+[.)])\s+/;
function isEpisodicBody(lines) {
  const bullets = lines.filter((l) => RE_ANY_BULLET.test(l));
  const dated = bullets.filter((l) => RE_DATED_BULLET.test(l));
  return dated.length >= 3 && dated.length * 2 >= bullets.length;
}
var RE_STATUS_HEADING = /(?:^\s*#*\s*(?:[\w-]+\s){0,2}status\s*$)|\b(?:changelog|change log|roadmap|to-?dos?|open items?|next steps|known issues|in progress|wip|backlog|progress log|session log|current (?:state|work|focus|sprint|plan))\b/i;
var RE_DATE = /\b20\d{2}-\d{2}-\d{2}\b/g;
var RE_CHECKBOX = /^\s*[-*+]\s*\[[ xX]\]/;
var RE_STATUS_STRONG = /\b(?:as of (?:20\d{2}|today|now|this)|in progress|current (?:status|state|sprint|plan)|todo:|wip:|blocked on|still (?:open|pending|unresolved|blocked))\b/gi;
var RE_STATUS_WEAK = /\b(?:currently|pending|next steps|changelog|roadmap|open items?|todo|wip)\b/gi;
var CHECKLIST_CAP = 1;
var RE_VERSION = /\bv\d+\.\d+\.\d+\b/g;
var RE_INLINE_CODE = /`[^`\n]*`/g;
var RE_URL = /\bhttps?:\/\/\S+/g;
function countMatches(re, text) {
  re.lastIndex = 0;
  let n = 0;
  while (re.exec(text)) n++;
  return n;
}
function volatility(heading, bodyLines) {
  const body = bodyLines.join("\n");
  if (body.trim() === "") return { score: 0, reasons: [] };
  let score = 0;
  const found = { heading: 0, dated: 0, checklist: 0, status: 0, version: 0 };
  if (RE_STATUS_HEADING.test(heading)) {
    score += 2;
    found.heading++;
  }
  for (const raw of bodyLines) {
    const line = raw.replace(RE_INLINE_CODE, " ").replace(RE_URL, " ");
    if (line.trim() === "") continue;
    if (RE_DATED_BULLET.test(line)) {
      score += 1;
      found.dated++;
    } else {
      const dates = countMatches(RE_DATE, line);
      if (dates > 0) {
        score += 0.5 * dates;
        found.dated += dates;
      }
    }
    if (RE_CHECKBOX.test(line)) {
      if (found.checklist * 0.25 < CHECKLIST_CAP) score += 0.25;
      found.checklist++;
    }
    const strong = countMatches(RE_STATUS_STRONG, line);
    if (strong > 0) {
      score += strong;
      found.status += strong;
    }
    const weak = countMatches(RE_STATUS_WEAK, line);
    if (weak > 0) {
      score += 0.5 * weak;
      found.status += weak;
    }
    const versions = countMatches(RE_VERSION, line);
    if (versions > 0) {
      score += 0.25 * versions;
      found.version += versions;
    }
  }
  const reasons = [];
  if (found.heading) reasons.push("a status heading");
  if (found.dated) reasons.push("dated entries");
  if (found.checklist) reasons.push("checklist items");
  if (found.status) reasons.push("status language");
  if (found.version) reasons.push("a version string");
  return { score, reasons };
}
function volatilityReasons(text) {
  const v = volatility("", text.split("\n"));
  return v.score >= VOLATILITY_THRESHOLD ? v.reasons : [];
}
function sectionVolatilityReasons(sectionLines) {
  const v = volatility(sectionLines[0] ?? "", sectionLines.slice(1));
  return v.score >= VOLATILITY_THRESHOLD ? v.reasons : [];
}
var STATUS_PER_1K_TOKENS = 1;
function strictSectionVolatilityReasons(sectionLines) {
  const heading = sectionLines[0] ?? "";
  const body = sectionLines.slice(1);
  const bodyText = body.join("\n");
  if (bodyText.trim() === "") return [];
  const reasons = [];
  if (RE_STATUS_HEADING.test(heading)) reasons.push("a status heading");
  if (isEpisodicBody(body)) reasons.push("dated entries");
  let strong = 0;
  for (const raw of body) strong += countMatches(RE_STATUS_STRONG, raw.replace(RE_INLINE_CODE, " ").replace(RE_URL, " "));
  const needed = Math.max(2, Math.ceil(estimateTokens(bodyText) / 1e3 * STATUS_PER_1K_TOKENS));
  if (strong >= needed) reasons.push("status language");
  return reasons;
}
function strictVolatilityReasons(text) {
  return strictSectionVolatilityReasons(["", ...text.split("\n")]);
}
var LIST_START = "<!-- minnimemory:ondemand-list -->";
var LIST_END = "<!-- /minnimemory:ondemand-list -->";
var INSTRUCTIONS_START = "<!-- minnimemory:instructions -->";
var INSTRUCTIONS_END = "<!-- /minnimemory:instructions -->";
var INSTRUCTIONS_NOTICE = "<!-- Written by minnimemory (c) 2026 Minni AI Corp. This file is yours to keep, edit and publish. -->";
function generatedRegion(lines, start, end) {
  const from = lines.findIndex((l) => l.trim() === start);
  if (from < 0) return void 0;
  const to = lines.findIndex((l, i) => i > from && l.trim() === end);
  if (to < 0) return void 0;
  return { from, to };
}
function stripGeneratedRegions(lines) {
  const out = [...lines];
  for (const [s, e] of [
    [LIST_START, LIST_END],
    [INSTRUCTIONS_START, INSTRUCTIONS_END]
  ]) {
    const r = generatedRegion(out, s, e);
    if (!r) continue;
    for (let i = r.from; i <= r.to; i++) out[i] = "";
  }
  return out;
}
function regionOnly(lines, start, end) {
  const region = generatedRegion(lines, start, end);
  if (!region) return lines.map(() => "");
  return lines.map((l, i) => i >= region.from && i <= region.to ? l : "");
}
function splitFrontmatter(lines) {
  if ((lines[0] ?? "").trim() !== "---") return { frontmatter: [], bodyStartLine: 1 };
  for (let i = 1; i < lines.length; i++) {
    if ((lines[i] ?? "").trim() === "---") {
      return { frontmatter: lines.slice(0, i + 1), bodyStartLine: i + 2 };
    }
  }
  return { frontmatter: [], bodyStartLine: 1 };
}
var STOPWORDS = /* @__PURE__ */ new Set([
  "the",
  "and",
  "for",
  "that",
  "this",
  "with",
  "from",
  "are",
  "was",
  "were",
  "you",
  "your",
  "our",
  "its",
  "it",
  "not",
  "but",
  "all",
  "any",
  "can",
  "has",
  "have",
  "had",
  "will",
  "would",
  "should",
  "must",
  "may",
  "when",
  "what",
  "which",
  "who",
  "how",
  "why",
  "into",
  "over",
  "under",
  "then",
  "than",
  "them",
  "they",
  "their",
  "itself",
  "himself",
  "herself",
  "themselves",
  "yourself",
  "yourselves",
  "ourselves",
  "there",
  "here",
  "only",
  "also",
  "just",
  "use",
  "used",
  "using",
  "via",
  "per",
  "one",
  "two",
  "three",
  "new",
  "run",
  "see",
  "get",
  "set",
  "add",
  "make",
  "made",
  "does",
  "did",
  "done",
  "been",
  "being",
  "each",
  "every",
  "some",
  "such",
  "same",
  "other",
  "more",
  "most",
  "less",
  "least",
  "very",
  "much",
  "many",
  "few",
  "own",
  "about",
  "after",
  "before",
  "between",
  "during",
  "without",
  "within",
  "because",
  "while",
  "where",
  "these",
  "those",
  "both",
  "either",
  "neither",
  "however",
  "therefore",
  "instead",
  "rather",
  "always",
  "never",
  "often",
  "already",
  "still",
  "yet",
  "once",
  "first",
  "last",
  "next",
  "file",
  "files",
  "line",
  "lines",
  "code",
  "project",
  "repo",
  "repository",
  "note",
  "notes",
  "md",
  "http",
  "https",
  "www",
  "com",
  // contraction fragments left behind by word splitting
  "don",
  "doesn",
  "isn",
  "aren",
  "wasn",
  "weren",
  "won",
  "wouldn",
  "couldn",
  "shouldn",
  "didn",
  "hasn",
  "haven",
  "hadn",
  "ll",
  "ve",
  "re",
  "ain",
  "let",
  "its",
  // generic filler that ranks high on frequency but routes nowhere
  "actually",
  "enough",
  "happens",
  "result",
  "results",
  "content",
  "thing",
  "things",
  "way",
  "ways",
  "need",
  "needs",
  "want",
  "wants",
  "give",
  "given",
  "gets",
  "goes",
  "going",
  "take",
  "takes",
  "comes",
  "asked",
  "asks",
  "answer",
  "answers",
  "said",
  "says",
  "tell",
  "tells",
  "show",
  "shows",
  "know",
  "known",
  "something",
  "anything",
  "everything",
  "nothing",
  "someone",
  "anyone",
  "everyone",
  "stuff",
  "kind",
  "sort",
  "lot",
  "bit",
  "good",
  "bad",
  "best",
  "worse",
  "worst",
  "real",
  "really",
  "quite",
  "pretty",
  // seen ranking as triggers in the 2026-09-02 real-world sweep; none of them route anywhere
  "etc",
  "foo",
  "bar",
  "baz",
  "important",
  "key",
  "existing",
  "adding",
  "acting",
  "case",
  "empty",
  "closest",
  "check",
  "change",
  "changes",
  "changed",
  "following",
  "above",
  "below",
  "example",
  "examples",
  "section",
  "sections",
  "item",
  "items",
  "step",
  "steps",
  "open",
  "closed",
  "list",
  // the connective in a merged OnDemandMemory file's heading ("Common tasks through Changelog")
  "through"
]);
var LIST_TRIGGER_NOISE = /* @__PURE__ */ new Set([
  "approach",
  "basically",
  "bounced",
  "briefly",
  "caused",
  "causes",
  "common",
  "decided",
  "directly",
  "entirely",
  "especially",
  "eventually",
  "exactly",
  "explicitly",
  "finally",
  "forget",
  "forgot",
  "full",
  "fully",
  "hitting",
  "immediately",
  "keeps",
  "kept",
  "likely",
  "mainly",
  "maybe",
  "mostly",
  "originally",
  "otherwise",
  "previously",
  "probably",
  "properly",
  "simply",
  "usually",
  "whether",
  "whole"
]);
var CODE_WEIGHT = 0.2;
function weightedFragments(body) {
  const out = [];
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (RE_FENCE.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) {
      out.push({ text: line, weight: 1 });
      continue;
    }
    const hash = line.indexOf("#");
    if (hash === -1) {
      out.push({ text: line, weight: CODE_WEIGHT });
      continue;
    }
    out.push({ text: line.slice(0, hash), weight: CODE_WEIGHT });
    out.push({ text: line.slice(hash + 1), weight: 1 });
  }
  return out;
}
function keywords(heading, body, limit = 6) {
  const counts = /* @__PURE__ */ new Map();
  const add = (source, weight) => {
    const words = source.toLowerCase().match(/[a-z][a-z0-9_-]{2,}/g) ?? [];
    for (const w of words) {
      if (LIST_TRIGGER_NOISE.has(w) || STOPWORDS.has(w)) continue;
      counts.set(w, (counts.get(w) ?? 0) + weight);
    }
  };
  add(heading, 5);
  for (const { text, weight } of weightedFragments(body)) add(text, weight);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit).map(([w]) => w);
}

export {
  SEVERITY_ORDER,
  MM010_NOT_IMPORTED,
  allRouted,
  looksLikeCopyName,
  rootTopicSources,
  ROOT_TOPIC_FILE,
  looseOnDemand,
  DEFAULT_CONFIG,
  alwaysLoaded,
  types_exports,
  TOKENIZER_ID,
  estimateTokens,
  formatTokens,
  tokenizer_exports,
  sections,
  blocks,
  normalise,
  slugify,
  GRANULARITY_TOKENS,
  RE_DATED_BULLET,
  isEpisodicBody,
  sectionVolatilityReasons,
  strictSectionVolatilityReasons,
  strictVolatilityReasons,
  LIST_START,
  LIST_END,
  INSTRUCTIONS_START,
  INSTRUCTIONS_END,
  INSTRUCTIONS_NOTICE,
  generatedRegion,
  stripGeneratedRegions,
  regionOnly,
  splitFrontmatter,
  STOPWORDS,
  LIST_TRIGGER_NOISE,
  weightedFragments,
  keywords,
  text_exports
};
