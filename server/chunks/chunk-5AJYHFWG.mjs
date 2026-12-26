/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  allRouted
} from "./chunk-BE6IBHP7.mjs";
import {
  LIST_TRIGGER_NOISE,
  RE_DATED_BULLET,
  STOPWORDS,
  isEpisodicBody,
  sections,
  weightedFragments
} from "./chunk-YRGRV5ZX.mjs";
import {
  estimateTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/bench/graph.ts
var graph_exports = {};
__export(graph_exports, {
  ADJACENCY_WEIGHT: () => ADJACENCY_WEIGHT,
  AFFINITY_MAX_DF_SHARE: () => AFFINITY_MAX_DF_SHARE,
  AFFINITY_MIN: () => AFFINITY_MIN,
  ENTRY_HOP_DAMPING: () => ENTRY_HOP_DAMPING,
  HIERARCHY_WEIGHT: () => HIERARCHY_WEIGHT,
  LINK_WEIGHT: () => LINK_WEIGHT,
  buildGraph: () => buildGraph,
  entryScores: () => entryScores,
  entryScoresOf: () => entryScoresOf,
  serializeGraph: () => serializeGraph
});
var LINK_WEIGHT = 3;
var HIERARCHY_WEIGHT = 1;
var ADJACENCY_WEIGHT = 0.5;
var AFFINITY_MIN = 0.25;
var AFFINITY_MAX_DF_SHARE = 0.25;
var ENTRY_HOP_DAMPING = 0.3;
var RE_WIKI_LINK = /\[\[([^\]\n]{1,300})\]\]/g;
var RE_MD_LINK = /\]\(([^)\n]{1,300})\)/g;
function referencedNames(content) {
  const out = /* @__PURE__ */ new Set();
  for (const m of content.matchAll(RE_WIKI_LINK)) {
    const name = (m[1] ?? "").trim().replace(/\.md$/i, "");
    if (name) out.add(name);
  }
  for (const m of content.matchAll(RE_MD_LINK)) {
    const raw = (m[1] ?? "").trim();
    if (!raw || raw.startsWith("http")) continue;
    const target = raw.split(/[?#]/)[0] ?? "";
    const name = target.split("/").pop()?.replace(/\.md$/i, "") ?? "";
    if (name) out.add(name);
  }
  return out;
}
function buildGraph(index, opts = {}) {
  const affinityMin = opts.affinityMin ?? AFFINITY_MIN;
  const units = index.units;
  const edges = [];
  if (units.length === 0) return { units, edges };
  for (let j = 0; j < units.length; j++) {
    const child = units[j];
    let bestI = -1;
    let bestLen = -1;
    for (let i = 0; i < units.length; i++) {
      if (i === j) continue;
      const candidate = units[i];
      if (candidate.onDemandFile !== child.onDemandFile) continue;
      if (candidate.path.length >= child.path.length) continue;
      if (!candidate.path.every((h, k) => child.path[k] === h)) continue;
      if (candidate.path.length > bestLen) {
        bestLen = candidate.path.length;
        bestI = i;
      }
    }
    if (bestI < 0) continue;
    edges.push({ from: bestI, to: j, kind: "hierarchy", weight: HIERARCHY_WEIGHT });
    edges.push({ from: j, to: bestI, kind: "hierarchy", weight: HIERARCHY_WEIGHT });
  }
  for (let i = 1; i < units.length; i++) {
    const a = units[i - 1];
    const b = units[i];
    if (a.onDemandFile !== b.onDemandFile) continue;
    edges.push({ from: i - 1, to: i, kind: "adjacency", weight: ADJACENCY_WEIGHT });
    edges.push({ from: i, to: i - 1, kind: "adjacency", weight: ADJACENCY_WEIGHT });
  }
  const byFile = /* @__PURE__ */ new Map();
  units.forEach((u, i) => {
    const list = byFile.get(u.onDemandFile) ?? [];
    list.push(i);
    byFile.set(u.onDemandFile, list);
  });
  for (let i = 0; i < units.length; i++) {
    const names = referencedNames(units[i].content);
    for (const name of [...names].sort()) {
      if (name === units[i].onDemandFile) continue;
      for (const j of byFile.get(name) ?? []) {
        edges.push({ from: i, to: j, kind: "link", weight: LINK_WEIGHT });
      }
    }
  }
  const maxDf = Math.max(1, Math.floor(units.length * AFFINITY_MAX_DF_SHARE));
  const vectors = index.docs.map((doc) => {
    const v = /* @__PURE__ */ new Map();
    let norm = 0;
    for (const [term, tf] of doc.tf) {
      const df = index.df.get(term) ?? 0;
      if (df === 0 || df > maxDf) continue;
      const w = tf * Math.log(units.length / df);
      v.set(term, w);
      norm += w * w;
    }
    return { v, norm: Math.sqrt(norm) };
  });
  for (let i = 0; i < units.length; i++) {
    const a = vectors[i];
    if (a.norm === 0) continue;
    for (let j = i + 1; j < units.length; j++) {
      const b = vectors[j];
      if (b.norm === 0) continue;
      let dot = 0;
      const [small, large] = a.v.size <= b.v.size ? [a.v, b.v] : [b.v, a.v];
      for (const [term, w] of small) {
        const other = large.get(term);
        if (other !== void 0) dot += w * other;
      }
      const cos = dot / (a.norm * b.norm);
      if (cos < affinityMin) continue;
      const weight = Number(cos.toFixed(4));
      edges.push({ from: i, to: j, kind: "affinity", weight });
      edges.push({ from: j, to: i, kind: "affinity", weight });
    }
  }
  return { units, edges };
}
function entryScores(graph, opts = {}) {
  return entryScoresOf(graph.edges, graph.units.length, opts);
}
function entryScoresOf(edges, unitCount, opts = {}) {
  const damping = opts.entryHopDamping ?? ENTRY_HOP_DAMPING;
  const base = new Array(unitCount).fill(0);
  const outDegree = new Array(unitCount).fill(0);
  for (const e of edges) {
    base[e.to] = (base[e.to] ?? 0) + e.weight;
    outDegree[e.from] = (outDegree[e.from] ?? 0) + 1;
  }
  const out = base.slice();
  for (const e of edges) {
    const deg = outDegree[e.from] ?? 0;
    if (deg === 0) continue;
    out[e.to] = (out[e.to] ?? 0) + damping * (base[e.from] ?? 0) * e.weight / deg;
  }
  return out.map((x) => Number(x.toFixed(4)));
}
function serializeGraph(graph) {
  const entry = entryScores(graph);
  return {
    version: 1,
    nodes: graph.units.map((u, i) => ({
      file: u.file,
      heading: u.heading,
      path: u.path,
      startLine: u.startLine,
      endLine: u.endLine,
      tokens: u.tokens,
      entry: entry[i] ?? 0
    })),
    edges: graph.edges
  };
}

// src/compile/router.ts
var router_exports = {};
__export(router_exports, {
  BM25_B: () => BM25_B,
  BM25_K1: () => BM25_K1,
  HEADING_WEIGHT: () => HEADING_WEIGHT,
  RECALL_MAX_TOKENS: () => RECALL_MAX_TOKENS,
  RECALL_MIN_SCORE_RATIO: () => RECALL_MIN_SCORE_RATIO,
  buildSearchIndex: () => buildSearchIndex,
  rankOnDemandFiles: () => rankOnDemandFiles,
  rankUnits: () => rankUnits,
  selectTriggers: () => selectTriggers,
  selectUnits: () => selectUnits,
  stem: () => stem,
  tokenize: () => tokenize,
  unitsOf: () => unitsOf
});
var BM25_K1 = 1.2;
var BM25_B = 0.3;
var HEADING_WEIGHT = 3;
var RECALL_MAX_TOKENS = 1500;
var RECALL_MIN_SCORE_RATIO = 0.5;
var RE_SUFFIX = /(?:ations?|ments?|tions?|ings?|ers?|ed|es|s)$/;
function stem(word) {
  if (word.length <= 4) return word;
  if (word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  const stripped = word.replace(RE_SUFFIX, "");
  return stripped.length >= 3 ? stripped : word;
}
function tokenize(text) {
  const words = text.toLowerCase().match(/[a-z][a-z0-9_-]{1,}/g) ?? [];
  const out = [];
  for (const w of words) {
    if (STOPWORDS.has(w)) continue;
    const s = stem(w);
    if (s.length >= 3 && !STOPWORDS.has(s)) out.push(s);
  }
  return out;
}
var RE_BULLET = /^\s*[-*+]\s+/;
function entryHeading(line) {
  const text = line.replace(RE_BULLET, "").replace(/\*\*/g, "").trim();
  return text.length > 60 ? `${text.slice(0, 57)}...` : text;
}
function unitsOf(onDemandFile, content) {
  const lines = content.split(/\r?\n/);
  const secs = sections(lines);
  const units = [];
  const stack = [];
  for (const sec of secs) {
    while (stack.length > 0 && (stack[stack.length - 1]?.level ?? 0) >= sec.level) stack.pop();
    if (sec.level > 0) stack.push({ level: sec.level, heading: sec.heading });
    const path = stack.map((s) => s.heading);
    const bodyStart = sec.level > 0 ? sec.startLine + 1 : sec.startLine;
    const bodyLines = lines.slice(bodyStart - 1, sec.endLine);
    if (bodyLines.every((l) => l.trim() === "")) continue;
    const episodic = isEpisodicBody(bodyLines);
    if (!episodic) {
      const text = lines.slice(sec.startLine - 1, sec.endLine).join("\n").trimEnd();
      units.push({
        onDemandFile: onDemandFile.name,
        file: onDemandFile.file,
        heading: sec.heading,
        path,
        kind: "section",
        startLine: sec.startLine,
        endLine: sec.endLine,
        tokens: estimateTokens(text),
        content: text
      });
      continue;
    }
    let entryStart = -1;
    const flush = (endLine) => {
      if (entryStart < 0) return;
      const text = lines.slice(entryStart - 1, endLine).join("\n").trimEnd();
      const heading = entryHeading(lines[entryStart - 1] ?? "");
      units.push({
        onDemandFile: onDemandFile.name,
        file: onDemandFile.file,
        heading,
        path: [...path, heading],
        kind: "entry",
        startLine: entryStart,
        endLine,
        tokens: estimateTokens(text),
        content: text
      });
      entryStart = -1;
    };
    const introEnd = bodyLines.findIndex((l) => RE_DATED_BULLET.test(l));
    if (introEnd > 0 && bodyLines.slice(0, introEnd).some((l) => l.trim() !== "")) {
      const text = lines.slice(sec.startLine - 1, bodyStart - 1 + introEnd).join("\n").trimEnd();
      units.push({
        onDemandFile: onDemandFile.name,
        file: onDemandFile.file,
        heading: sec.heading,
        path,
        kind: "section",
        startLine: sec.startLine,
        endLine: bodyStart - 1 + introEnd,
        tokens: estimateTokens(text),
        content: text
      });
    }
    for (let i = 0; i < bodyLines.length; i++) {
      const lineNo = bodyStart + i;
      if (RE_DATED_BULLET.test(bodyLines[i] ?? "")) {
        flush(lineNo - 1);
        entryStart = lineNo;
      }
    }
    flush(sec.endLine);
  }
  return units;
}
function buildSearchIndex(units, triggers = /* @__PURE__ */ new Map()) {
  const docs = units.map((u) => {
    const tf = /* @__PURE__ */ new Map();
    const add = (terms, weight) => {
      for (const t of terms) tf.set(t, (tf.get(t) ?? 0) + weight);
    };
    add(tokenize(u.path.join(" ")), HEADING_WEIGHT);
    add(tokenize((triggers.get(u.onDemandFile) ?? []).join(" ")), HEADING_WEIGHT);
    add(tokenize(u.kind === "section" ? u.content.split("\n").slice(1).join("\n") : u.content), 1);
    let len = 0;
    for (const n of tf.values()) len += n;
    return { tf, len };
  });
  const df = /* @__PURE__ */ new Map();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const avgLen = docs.length === 0 ? 0 : docs.reduce((n, d) => n + d.len, 0) / docs.length;
  return { units, docs, df, avgLen };
}
function rankUnits(index, query, limit = 20) {
  const terms = [...new Set(tokenize(query))];
  if (terms.length === 0 || index.units.length === 0) return [];
  const n = index.units.length;
  const scored = [];
  index.docs.forEach((d, i) => {
    let score = 0;
    let matched = 0;
    for (const t of terms) {
      const f = d.tf.get(t) ?? 0;
      if (f === 0) continue;
      matched++;
      const dfT = index.df.get(t) ?? 0;
      const idf = Math.log(1 + (n - dfT + 0.5) / (dfT + 0.5));
      const norm = 1 - BM25_B + BM25_B * d.len / (index.avgLen || 1);
      score += idf * (f * (BM25_K1 + 1)) / (f + BM25_K1 * norm);
    }
    if (score > 0) scored.push({ i, score: Math.round(score * 1e3) / 1e3, matched });
  });
  return scored.sort((a, b) => b.score - a.score || a.i - b.i).slice(0, limit).map(({ i, score, matched }) => ({ unit: index.units[i], score, matched }));
}
function selectUnits(ranked, maxTokens = RECALL_MAX_TOKENS) {
  const out = [];
  const floor = (ranked[0]?.score ?? 0) * RECALL_MIN_SCORE_RATIO;
  let used = 0;
  for (const r of ranked) {
    if (out.length > 0 && (r.score < floor || used + r.unit.tokens > maxTokens)) break;
    out.push(r);
    used += r.unit.tokens;
  }
  return out;
}
function selectTriggers(onDemandFiles, limit = 6) {
  const surface = /* @__PURE__ */ new Map();
  const perFile = onDemandFiles.map((m) => {
    const tf = /* @__PURE__ */ new Map();
    const add = (text, weight) => {
      const words = text.toLowerCase().match(/[a-z][a-z0-9_-]{2,}/g) ?? [];
      for (const w of words) {
        if (LIST_TRIGGER_NOISE.has(w) || STOPWORDS.has(w)) continue;
        const s = stem(w);
        if (s.length < 3) continue;
        tf.set(s, (tf.get(s) ?? 0) + weight);
        const seen = surface.get(s);
        if (!seen || w.length < seen.length) surface.set(s, w);
      }
    };
    add(m.heading, HEADING_WEIGHT);
    for (const { text, weight } of weightedFragments(m.content)) add(text, weight);
    return tf;
  });
  const df = /* @__PURE__ */ new Map();
  for (const tf of perFile) for (const t of tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const n = onDemandFiles.length;
  const out = /* @__PURE__ */ new Map();
  onDemandFiles.forEach((m, i) => {
    const tf = perFile[i];
    const ranked = [...tf.entries()].map(([t, f]) => {
      const rarity = n >= 3 ? Math.log(n / (df.get(t) ?? 1)) : 1;
      return { t, score: f * rarity };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score || a.t.localeCompare(b.t)).slice(0, limit).map(({ t }) => surface.get(t) ?? t);
    out.set(m.name, ranked.length > 0 ? ranked : [m.name.replace(/_/g, " ")]);
  });
  return out;
}
function rankOnDemandFiles(manifest, query) {
  const words = new Set(query.toLowerCase().match(/[a-z0-9][a-z0-9_-]*/g) ?? []);
  const matches = (trigger) => trigger.toLowerCase().split(/\s+/).filter(Boolean).every((w) => words.has(w));
  return allRouted(manifest).map((m, i) => {
    const score = m.triggers.reduce((n, t) => n + (matches(t) ? 1 : 0), 0);
    return { name: m.name, file: m.file, kind: m.kind, triggers: m.triggers, tokens: m.tokens, score, _i: i };
  }).sort((a, b) => b.score - a.score || a._i - b._i).map(({ _i, ...rest }) => rest);
}

export {
  buildGraph,
  entryScores,
  serializeGraph,
  graph_exports,
  RECALL_MAX_TOKENS,
  tokenize,
  unitsOf,
  buildSearchIndex,
  rankUnits,
  selectUnits,
  selectTriggers,
  rankOnDemandFiles,
  router_exports
};
