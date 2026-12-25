/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  classifyKind,
  defaultProfile,
  episodicFromMarkdown,
  episodicToJson,
  profile,
  renderInstructions
} from "./chunk-GRRHYJZC.mjs";
import {
  buildGraph,
  buildSearchIndex,
  entryScores,
  selectTriggers,
  unitsOf
} from "./chunk-7F3O6E2Y.mjs";
import {
  GRANULARITY_TOKENS,
  INSTRUCTIONS_END,
  INSTRUCTIONS_NOTICE,
  INSTRUCTIONS_START,
  blocks,
  estimateTokens,
  keywords,
  sectionVolatilityReasons,
  sections,
  slugify,
  splitFrontmatter,
  strictSectionVolatilityReasons,
  strictVolatilityReasons
} from "./chunk-N22PUVSB.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/compile/compile.ts
var compile_exports = {};
__export(compile_exports, {
  ALWAYS_ON_HINTS: () => ALWAYS_ON_HINTS,
  ANCHOR_MIN_FILE_TOKENS: () => ANCHOR_MIN_FILE_TOKENS,
  COMPILED_DIR_NAME: () => COMPILED_DIR_NAME,
  DEFAULT_BUDGET: () => DEFAULT_BUDGET,
  GRAPH_FILE_NAME: () => GRAPH_FILE_NAME,
  KEEP_MARKER: () => KEEP_MARKER,
  KEEP_SHARE: () => KEEP_SHARE,
  MAX_BUDGET: () => MAX_BUDGET,
  ON_DEMAND_DIR_NAME: () => ON_DEMAND_DIR_NAME,
  RANGED_READ_TOKENS: () => RANGED_READ_TOKENS,
  READS_PER_TASK: () => READS_PER_TASK,
  TURNS_PER_TASK: () => TURNS_PER_TASK,
  anchorsForFile: () => anchorsForFile,
  candidateTier: () => candidateTier,
  chooseAnchors: () => chooseAnchors,
  compile: () => compile,
  defaultHostBudget: () => defaultHostBudget,
  driftHash: () => driftHash,
  importLineIndexes: () => importLineIndexes,
  pinnedSection: () => pinnedSection,
  spanHeading: () => spanHeading,
  verbatimHash: () => hash
});
import { createHash } from "node:crypto";
var DEFAULT_BUDGET = 2e3;
var MAX_BUDGET = 1e6;
var KEEP_SHARE = 0.6;
function defaultHostBudget(sourceTokens) {
  return Math.max(DEFAULT_BUDGET, Math.round(sourceTokens * KEEP_SHARE));
}
var FILL_MIN_TOKENS = 300;
var LIST_LINE_COST = 22;
var LIST_BASE_COST = 40;
var ALWAYS_ON_HINTS = /\b(identity|overview|about|purpose|mission|principles?|conventions?|rules?|constraints?|boundar\w*|guardrails?|guidelines?|style|tone|standards?|polic(?:y|ies)|invariants?|philosophy|decisions?)\b/i;
var OPERATING_HINTS = /\b(commands?|setup|build(?:ing)?|run(?:ning)?|tests?|testing|lint(?:ing)?|architecture|structure|layout|stack|workflow|development|getting started|what this is|how to work|working here)\b/i;
var KEEP_MARKER = /^\s*<!--\s*minnimemory:keep\s*-->\s*$/i;
var RULE_WORDS = /\b(hard stop|never|always|must)\b/i;
function pinnedSection(heading, bodyLines, linesAbove) {
  const firstBody = bodyLines.find((l) => l.trim() !== "") ?? "";
  const lastAbove = [...linesAbove].reverse().find((l) => l.trim() !== "") ?? "";
  return KEEP_MARKER.test(firstBody) || KEEP_MARKER.test(lastAbove) || RULE_WORDS.test(heading) || RULE_WORDS.test(firstBody);
}
var HOW_TO_APPLY_LINE = /^\s*\*\*how to apply:?\*\*/i;
function candidateTier(heading, bodyLines) {
  const ruleShaped = bodyLines.some((l) => HOW_TO_APPLY_LINE.test(l));
  if (ruleShaped || ALWAYS_ON_HINTS.test(heading) || classifyKind(heading, bodyLines) === "procedural") return 1;
  if (OPERATING_HINTS.test(heading)) return 2;
  return 0;
}
var MIN_ON_DEMAND_TOKENS = 400;
var ANCHOR_MIN_FILE_TOKENS = GRANULARITY_TOKENS;
var READS_PER_TASK = 0.5;
var TURNS_PER_TASK = 2;
var RANGED_READ_TOKENS = 300;
function anchorSlug(heading) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function chooseAnchors(graph, options) {
  if (options.fileTokens < ANCHOR_MIN_FILE_TOKENS) return [];
  if (graph.units.length < 2) return [];
  const scores = entryScores(graph);
  const ordered = graph.units.map((unit, i) => ({ unit, score: scores[i] ?? 0, i })).filter((x) => x.unit.kind === "section").sort((a, b) => b.score - a.score || a.i - b.i);
  const out = [];
  let spent = 0;
  for (const { unit } of ordered) {
    const name = unit.file.replace(/^\.?\/?OnDemandMemory\//, "").replace(/\.(md|json)$/, "");
    const line = `- \`${name}#${anchorSlug(unit.heading)}\` L${unit.startLine}-${unit.endLine}`;
    if (line.length > 120) continue;
    const tokens = estimateTokens(`
${line}`);
    if (spent + tokens > options.budgetTokens) break;
    spent += tokens;
    out.push({ heading: unit.heading, startLine: unit.startLine, endLine: unit.endLine, line, tokens });
  }
  return out;
}
function hash(text) {
  return createHash("sha256").update(text).digest("hex").slice(0, 16);
}
function driftHash(content) {
  return hash(content.replace(/\r\n/g, "\n").trimEnd());
}
function detectSplitLevel(all) {
  for (let level = 2; level <= 4; level++) {
    if (all.filter((s) => s.level === level).length >= 2) return level;
  }
  if (all.filter((s) => s.level === 1).length >= 2) return 1;
  return 2;
}
function textOf(lines, startLine, endLine) {
  return lines.slice(startLine - 1, endLine).join("\n").trimEnd();
}
function assignTriggers(onDemandFiles) {
  const chosen = selectTriggers(onDemandFiles.map((m) => ({ name: m.name, heading: m.heading, content: m.content })));
  for (const m of onDemandFiles) m.triggers = chosen.get(m.name) ?? m.triggers;
}
function mergeSmall(onDemandFiles, min) {
  const out = [];
  let bucket = [];
  const flush = () => {
    if (bucket.length === 0) return;
    const first = bucket[0];
    if (!first) {
      bucket = [];
      return;
    }
    if (bucket.length === 1) {
      out.push(first);
      bucket = [];
      return;
    }
    const last = bucket[bucket.length - 1] ?? first;
    const content = bucket.map((b) => b.content).join("\n\n");
    const triggers = [...new Set(bucket.flatMap((b) => b.triggers))].slice(0, 8);
    const name = slugify(`${first.heading} to ${last.heading}`);
    out.push({
      name,
      file: `${ON_DEMAND_DIR_NAME}/${name}.md`,
      heading: spanHeading(first.heading, last.heading),
      content,
      tokens: estimateTokens(content),
      triggers,
      sourceStartLine: first.sourceStartLine,
      sourceEndLine: last.sourceEndLine,
      reason: bucket.some((b) => b.reason === "volatile") ? "volatile" : bucket.some((b) => b.reason === "over-budget") ? "over-budget" : "task-specific",
      kind: first.kind,
      // only the first piece's made-up heading can open the merged content (issue #254)
      syntheticHeading: first.syntheticHeading
    });
    bucket = [];
  };
  for (const m of onDemandFiles) {
    if (m.split || m.kind === "episodic") {
      flush();
      out.push(m);
      continue;
    }
    if (bucket.length > 0 && bucket[0]?.kind !== m.kind) flush();
    if (bucket.length > 0 && bucket[0]?.reason === "volatile" !== (m.reason === "volatile")) flush();
    bucket.push(m);
    if (bucket.reduce((n, b) => n + b.tokens, 0) >= min) flush();
  }
  flush();
  return out;
}
function spanHeading(first, last) {
  const start = first.split(" through ")[0] ?? first;
  const end = last.split(" through ").pop() ?? last;
  return start === end ? start : `${start} through ${end}`;
}
var COMPILED_DIR_NAME = ".minnimemory";
var ON_DEMAND_DIR_NAME = "OnDemandMemory";
var GRAPH_FILE_NAME = "graph.json";
function anchorsForFile(m, budgetTokens) {
  if (budgetTokens <= 0) return [];
  const units = unitsOf({ name: m.name, file: m.file }, m.content);
  const graph = buildGraph(buildSearchIndex(units));
  return chooseAnchors(graph, { budgetTokens, fileTokens: m.tokens });
}
function renderInstructionRegion(profile2) {
  const body = renderInstructions(profile2);
  if (!body) return "";
  return [INSTRUCTIONS_START, INSTRUCTIONS_NOTICE, body.trimEnd(), INSTRUCTIONS_END].join("\n");
}
function renderAlwaysOnBody(frontmatter, title, preamble, alwaysOnSections, profile2) {
  const parts = [];
  if (frontmatter) parts.push(frontmatter, "");
  parts.push(`# ${title}`, "");
  if (preamble.trim()) parts.push(preamble.trim(), "");
  for (const s of alwaysOnSections) parts.push(s.trim(), "");
  const instructions = renderInstructionRegion(profile2);
  if (instructions) parts.push(instructions, "");
  return parts.join("\n");
}
var IMPORT_TOKEN = /(?:^|[\s(])@((?:~\/|\.{0,2}\/)?[\p{L}\p{M}\p{N}_.\-~](?:\\ |[\p{L}\p{M}\p{N}_.\-~/\\])*\.[A-Za-z0-9]+)(?=$|[\s),.;:])/u;
var IMPORTS_HEADING = /^##\s+Imports\s*$/;
function importLineIndexes(lines) {
  const out = /* @__PURE__ */ new Set();
  let fence;
  lines.forEach((line, i) => {
    const f = /^\s*(```|~~~)/.exec(line);
    if (f) {
      if (!fence) fence = f[1];
      else if (f[1] === fence) fence = void 0;
      return;
    }
    if (fence || /^#{1,6}\s/.test(line)) return;
    if (IMPORT_TOKEN.test(line.replace(/`[^`]*`/g, " "))) out.add(i);
  });
  return out;
}
function compile(source, options) {
  const lines = source.split(/\r?\n/);
  const { frontmatter: frontmatterLines, bodyStartLine } = splitFrontmatter(lines);
  const frontmatter = frontmatterLines.join("\n");
  const all = sections(lines).filter((s) => s.startLine >= bodyStartLine);
  const profile2 = options.profile ?? (options.profileName ? profile(options.profileName) : defaultProfile());
  const splitLevel = options.splitLevel ?? detectSplitLevel(all);
  const splits = all.filter((s) => s.level === splitLevel);
  const firstSplitLine = splits[0]?.startLine ?? lines.length + 1;
  const titleSection = all.find((s) => s.level === 1 && s.startLine < firstSplitLine);
  const title = titleSection?.heading ?? options.sourceName.replace(/\.md$/i, "");
  const preambleStart = bodyStartLine;
  const preambleLines = titleSection ? [
    ...lines.slice(bodyStartLine - 1, titleSection.startLine - 1),
    ...lines.slice(titleSection.startLine, firstSplitLine - 1)
  ] : lines.slice(bodyStartLine - 1, firstSplitLine - 1);
  const preamble = preambleLines.join("\n").trimEnd();
  const alwaysOnSections = [];
  const onDemandFiles = [];
  const blockVolatility = strictVolatilityReasons;
  const sectionVolatility = options.alwaysOnSource ? strictSectionVolatilityReasons : sectionVolatilityReasons;
  const preambleBlocks = blocks(preamble.split("\n"));
  const stablePreamble = preambleBlocks.filter((b) => blockVolatility(b.text).length === 0);
  const volatilePreamble = preambleBlocks.filter((b) => blockVolatility(b.text).length > 0);
  if (volatilePreamble.length > 0) {
    const content = ["## Notes", "", ...volatilePreamble.map((b) => b.text)].join("\n\n");
    onDemandFiles.push({
      name: "notes",
      file: `${ON_DEMAND_DIR_NAME}/notes.md`,
      heading: "Notes",
      content,
      tokens: estimateTokens(content),
      triggers: keywords("notes status", content),
      sourceStartLine: preambleStart,
      sourceEndLine: firstSplitLine - 1,
      reason: "volatile"
    });
  }
  const preambleText = stablePreamble.map((b) => b.text).join("\n\n");
  const entryFor = (s, startLine, endLine) => {
    const content = textOf(lines, startLine, endLine);
    const sectionLines = content.split("\n");
    const volatile = sectionVolatility(sectionLines);
    const pinned = pinnedSection(s.heading, sectionLines.slice(1), lines.slice(Math.max(0, s.startLine - 4), s.startLine - 1));
    const tier = options.alwaysOnSource || pinned ? 1 : candidateTier(s.heading, sectionLines.slice(1));
    const alwaysOnCandidate = tier > 0 && strictSectionVolatilityReasons(sectionLines).length === 0;
    const entry = { section: { ...s, endLine }, content, endLine, tokens: estimateTokens(content), volatile, alwaysOnCandidate, tier, pinned };
    return entry;
  };
  const strictlyVolatile = (text) => strictSectionVolatilityReasons(text.split("\n")).length > 0;
  const splitOffStatus = (s, last) => {
    const children = all.filter((x) => x.level === splitLevel + 1 && x.startLine > s.startLine && x.startLine <= last);
    let cut;
    for (let k = 0; k < children.length && cut === void 0; k++) {
      const from = children[k].startLine;
      const to = k + 1 < children.length ? children[k + 1].startLine - 1 : last;
      if (strictlyVolatile(textOf(lines, from, to))) cut = from;
    }
    if (cut === void 0) return void 0;
    const head = entryFor(s, s.startLine, cut - 1);
    const headHasBody = head.content.split("\n").slice(1).some((l) => l.trim() !== "");
    if (!headHasBody || strictlyVolatile(head.content)) return void 0;
    const heading = s.heading + " (continued)";
    const body = "#".repeat(s.level) + " " + heading + "\n\n" + textOf(lines, cut, last);
    const rest = {
      section: { heading, level: s.level, startLine: cut, endLine: last },
      content: body,
      endLine: last,
      tokens: estimateTokens(body),
      volatile: strictSectionVolatilityReasons(body.split("\n")),
      alwaysOnCandidate: false,
      tier: 0,
      statusPart: true
    };
    return [head, rest];
  };
  const entries = [];
  splits.forEach((s, i) => {
    const last = i + 1 < splits.length ? splits[i + 1].startLine - 1 : lines.length;
    const entire = entryFor(s, s.startLine, last);
    const parts = entire.alwaysOnCandidate || !strictlyVolatile(entire.content) ? void 0 : splitOffStatus(s, last);
    entries.push(...parts ?? [entire]);
  });
  if (preambleText.trim()) {
    entries.unshift({
      section: { heading: title, level: 0, startLine: preambleStart, endLine: firstSplitLine - 1 },
      content: preambleText,
      endLine: firstSplitLine - 1,
      tokens: estimateTokens(preambleText),
      volatile: [],
      alwaysOnCandidate: true,
      tier: 1,
      preamble: true
    });
  }
  const before = estimateTokens(source);
  const budget = options.budget ?? (options.alwaysOnSource ? DEFAULT_BUDGET : defaultHostBudget(before));
  const splitHeadTail = (e, limit, subs) => {
    const contentLines = e.content.split("\n");
    const headingLine = e.preamble ? "" : contentLines[0] ?? "";
    const bodyLines = e.preamble ? contentLines : contentLines.slice(1);
    const subsections = !subs || e.preamble ? [] : all.filter((s) => s.level === splitLevel + 1 && s.startLine > e.section.startLine && s.startLine <= e.endLine);
    let parts;
    if (subsections.length > 0) {
      const first = subsections[0];
      const introLines = lines.slice(e.section.startLine, first.startLine - 1);
      parts = blocks(introLines).map((b) => ({
        text: b.text,
        startLine: e.section.startLine + b.startLine,
        endLine: e.section.startLine + b.endLine
      }));
      subsections.forEach((sub, i) => {
        const next = subsections[i + 1];
        const end = next ? next.startLine - 1 : e.endLine;
        parts.push({ text: textOf(lines, sub.startLine, end), startLine: sub.startLine, endLine: end });
      });
    } else {
      const bodyOffset = e.preamble ? 0 : 1;
      parts = blocks(bodyLines).map((b) => ({
        text: b.text,
        startLine: e.section.startLine + bodyOffset + b.startLine - 1,
        endLine: e.section.startLine + bodyOffset + b.endLine - 1
      }));
    }
    if (parts.length < 2) return void 0;
    const head = [];
    let headText = headingLine;
    for (const part of parts) {
      const next = headText ? `${headText}

${part.text}` : part.text;
      if (estimateTokens(next) > limit) break;
      headText = next;
      head.push(part);
    }
    if (head.length === 0 || head.length === parts.length) return void 0;
    const tail = parts.slice(head.length);
    const lastHead = head[head.length - 1];
    const firstTail = tail[0];
    const level = e.section.level > 0 ? e.section.level : 2;
    const tailHeading = `${e.section.heading} (continued)`;
    const tailText = `${"#".repeat(level)} ${tailHeading}

${tail.map((part) => part.text).join("\n\n")}`;
    const headEntry = { ...e, content: headText, tokens: estimateTokens(headText), endLine: e.preamble ? e.endLine : lastHead.endLine };
    const tailEntry = {
      section: { heading: tailHeading, level, startLine: e.preamble ? e.section.startLine : firstTail.startLine, endLine: e.endLine },
      content: tailText,
      endLine: e.endLine,
      tokens: estimateTokens(tailText),
      volatile: [],
      alwaysOnCandidate: false,
      tier: 0,
      tail: true
    };
    return [headEntry, tailEntry];
  };
  if (options.alwaysOnSource) {
    const limit = budget;
    for (let i = 0; i < entries.length && limit > 0; i++) {
      const e = entries[i];
      if (!e.alwaysOnCandidate || e.tokens <= limit) continue;
      const hasSubs = all.some((s) => s.startLine > e.section.startLine && s.startLine <= e.endLine);
      if (hasSubs && !e.preamble) continue;
      const split = splitHeadTail(e, limit, false);
      if (!split) continue;
      entries.splice(i, 1, ...split);
      i++;
    }
  }
  const byTier = (tier) => entries.filter((e) => e.alwaysOnCandidate && !e.pinned && e.tier === tier).sort((a, b) => a.tokens - b.tokens);
  const pinnedFirst = entries.filter((e) => e.alwaysOnCandidate && e.pinned).sort((a, b) => a.tokens - b.tokens);
  const candidates = [...pinnedFirst, ...byTier(1), ...byTier(2)];
  const onDemandEstimate = entries.length - candidates.length + (volatilePreamble.length > 0 ? 1 : 0);
  let used = options.alwaysOnSource ? 0 : estimateTokens(renderAlwaysOnBody("", title, "", [], profile2)) + LIST_BASE_COST + LIST_LINE_COST * onDemandEstimate;
  const kept = /* @__PURE__ */ new Set();
  for (const c of candidates) {
    if (used + c.tokens <= budget) {
      kept.add(c);
      used += c.tokens;
    }
  }
  if (!options.alwaysOnSource && budget - used >= FILL_MIN_TOKENS) {
    const left = entries.filter((e) => e.alwaysOnCandidate && !kept.has(e)).sort((a, b) => Number(b.pinned === true) - Number(a.pinned === true) || a.tier - b.tier || a.section.startLine - b.section.startLine);
    for (const candidate of left) {
      const split = splitHeadTail(candidate, budget - used, true);
      if (!split) continue;
      entries.splice(entries.indexOf(candidate), 1, ...split);
      kept.add(split[0]);
      used += split[0].tokens;
      break;
    }
  }
  const demoted = [...entries.filter((e) => e.alwaysOnCandidate && !kept.has(e)), ...entries.filter((e) => e.tail)];
  const stableText = entries.find((e) => e.preamble && kept.has(e))?.content ?? "";
  for (const e of entries) {
    if (kept.has(e)) {
      if (!e.preamble) alwaysOnSections.push(e.content);
      continue;
    }
    if (e.preamble) {
      const name2 = slugify(`${title} overview`);
      onDemandFiles.push({
        name: name2,
        file: `${ON_DEMAND_DIR_NAME}/${name2}.md`,
        heading: `${title} overview`,
        content: `## ${title} overview

${e.content}`,
        tokens: e.tokens,
        triggers: keywords(`${title} overview`, e.content),
        sourceStartLine: e.section.startLine,
        sourceEndLine: e.endLine,
        reason: "over-budget",
        syntheticHeading: `## ${title} overview`
      });
      continue;
    }
    let reason = "task-specific";
    if (e.statusPart) reason = "volatile";
    else if (e.alwaysOnCandidate || e.tail) reason = "over-budget";
    else if (e.volatile.length > 0) reason = "volatile";
    const subs = e.tokens >= GRANULARITY_TOKENS ? all.filter(
      (s) => {
        if (s.level !== splitLevel + 1 || s.startLine > e.endLine) return false;
        return e.tail || e.statusPart ? s.startLine >= e.section.startLine : s.startLine > e.section.startLine;
      }
    ) : [];
    if (subs.length > 0) {
      const first = subs[0];
      const introEnd = first.startLine - 1;
      const intro = textOf(lines, e.section.startLine, introEnd);
      const introTokens = estimateTokens(intro);
      const introStandsAlone = introTokens >= LIST_LINE_COST * 2;
      if (introStandsAlone) {
        onDemandFiles.push({
          name: slugify(e.section.heading),
          file: `${ON_DEMAND_DIR_NAME}/${slugify(e.section.heading)}.md`,
          heading: e.section.heading,
          content: intro,
          tokens: introTokens,
          triggers: keywords(e.section.heading, intro),
          sourceStartLine: e.section.startLine,
          sourceEndLine: introEnd,
          reason,
          split: true
        });
      }
      subs.forEach((sub, i) => {
        const next = subs[i + 1];
        const end = next ? next.startLine - 1 : e.endLine;
        const isFirst = i === 0;
        const startLine = !introStandsAlone && isFirst ? e.section.startLine : sub.startLine;
        const content = textOf(lines, startLine, end);
        const heading = `${e.section.heading}: ${sub.heading}`;
        const name2 = slugify(heading);
        onDemandFiles.push({
          name: name2,
          file: `${ON_DEMAND_DIR_NAME}/${name2}.md`,
          heading,
          content,
          tokens: estimateTokens(content),
          triggers: keywords(heading, content),
          sourceStartLine: startLine,
          sourceEndLine: end,
          reason,
          split: true
        });
      });
      continue;
    }
    const name = slugify(e.section.heading);
    onDemandFiles.push({
      name,
      file: `${ON_DEMAND_DIR_NAME}/${name}.md`,
      heading: e.section.heading,
      content: e.content,
      tokens: e.tokens,
      triggers: keywords(e.section.heading, e.content),
      sourceStartLine: e.section.startLine,
      sourceEndLine: e.endLine,
      reason
    });
  }
  const importLines = [];
  for (const m of onDemandFiles) {
    if (m.generated) continue;
    const contentLines = m.content.split("\n");
    const moved = importLineIndexes(contentLines);
    if (moved.size === 0) continue;
    const rest = contentLines.filter((_, i) => !moved.has(i));
    const restHasBody = rest.some((l) => l.trim() !== "" && !/^#{1,6}\s/.test(l));
    if (!restHasBody) {
      importLines.push(...contentLines.filter((l) => l.trim() !== "" && !IMPORTS_HEADING.test(l)));
      m.content = "";
      continue;
    }
    importLines.push(...contentLines.filter((_, i) => moved.has(i)));
    m.content = rest.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd();
    m.tokens = estimateTokens(m.content);
  }
  if (importLines.length > 0) {
    const at = alwaysOnSections.findIndex((t) => IMPORTS_HEADING.test(t.split("\n")[0] ?? ""));
    if (at >= 0) alwaysOnSections[at] = [alwaysOnSections[at].trimEnd(), ...importLines].join("\n");
    else alwaysOnSections.push(["## Imports", "", ...importLines].join("\n"));
    for (let i = onDemandFiles.length - 1; i >= 0; i--) if (onDemandFiles[i].content === "") onDemandFiles.splice(i, 1);
  }
  for (const m of onDemandFiles) m.kind = m.kind ?? classifyKind(m.heading, m.content.split("\n").slice(1));
  const merged = options.onDemandFilesOverride ?? mergeSmall(onDemandFiles, MIN_ON_DEMAND_TOKENS);
  const seen = /* @__PURE__ */ new Map();
  for (const m of merged) {
    const n = seen.get(m.name) ?? 0;
    seen.set(m.name, n + 1);
    if (n > 0) {
      m.name = `${m.name}_${n + 1}`;
      m.file = `${ON_DEMAND_DIR_NAME}/${m.name}.md`;
    }
  }
  assignTriggers(merged);
  for (const m of merged) {
    if (m.generated) continue;
    m.kind = m.kind ?? classifyKind(m.heading, m.content.split("\n").slice(1));
    if (options.episodicJson && m.kind === "episodic" && m.file.endsWith(".md")) {
      m.content = episodicToJson(episodicFromMarkdown(m.content)).trimEnd();
      m.file = m.file.replace(/\.md$/, ".json");
      m.tokens = estimateTokens(m.content);
    }
  }
  const alwaysOnBody = renderAlwaysOnBody(frontmatter, title, stableText, alwaysOnSections, profile2);
  return {
    title,
    sourceName: options.sourceName,
    sourceHash: hash(source),
    frontmatter,
    alwaysOnBody,
    onDemandFiles: merged,
    before,
    after: estimateTokens(alwaysOnBody),
    instructionTokens: estimateTokens(renderInstructions(profile2)),
    budget,
    demoted: demoted.sort((a, b) => a.section.startLine - b.section.startLine).map((d) => ({ heading: d.section.heading, tokens: d.tokens, startLine: d.section.startLine, ...d.pinned ? { rule: true } : {} }))
  };
}

// src/workspace/host.ts
var host_exports = {};
__export(host_exports, {
  HOST_NAMES: () => HOST_NAMES,
  currentHost: () => currentHost,
  detectHost: () => detectHost,
  hostConfigDir: () => hostConfigDir,
  hostLabel: () => hostLabel,
  isHostName: () => isHostName,
  setHost: () => setHost
});
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
var HOST_NAMES = ["claude", "codex"];
function isHostName(value) {
  return value === "claude" || value === "codex";
}
var current;
function setHost(host) {
  current = host;
}
function currentHost() {
  return current ?? (process.env.CODEX_HOME ? "codex" : "claude");
}
function hostConfigDir(host = currentHost(), env = process.env, home = os.homedir()) {
  if (host === "codex") return env.CODEX_HOME || path.join(home, ".codex");
  return env.CLAUDE_CONFIG_DIR || path.join(home, ".claude");
}
function hostLabel(host = currentHost()) {
  return host === "codex" ? "Codex" : "Claude Code";
}
function detectHost(h, override) {
  if (override) return override;
  if (h.env.CODEX_HOME) return "codex";
  const codexConfigs = [path.join(h.cwd, ".codex", "config.toml"), path.join(h.home, ".codex", "config.toml")];
  const codexNamesUs = codexConfigs.some((f) => /^\s*\[mcp_servers\.minnimemory\]\s*$/m.test(readText(f)));
  if (codexNamesUs && !readText(path.join(h.home, ".claude.json")).includes('"minnimemory"')) return "codex";
  return "claude";
}
function readText(abs) {
  try {
    return fs.readFileSync(abs, "utf8");
  } catch {
    return "";
  }
}

// src/workspace/paths.ts
var paths_exports = {};
__export(paths_exports, {
  claudeConfigDir: () => claudeConfigDir,
  containedIn: () => containedIn,
  containmentOf: () => containmentOf,
  directCliPath: () => directCliPath,
  hostConfigDir: () => hostConfigDir,
  isAppleDouble: () => isAppleDouble,
  isEscapingRelative: () => isEscapingRelative,
  pathKey: () => pathKey,
  realPathOf: () => realPathOf
});
import fs2 from "node:fs";
import path2 from "node:path";
function claudeConfigDir() {
  return hostConfigDir("claude");
}
var CLI_FILE_NAMES = /* @__PURE__ */ new Set(["cli.js", "cli.mjs"]);
function directCliPath(cliPath) {
  if (!cliPath || !CLI_FILE_NAMES.has(path2.basename(cliPath)) || !fs2.existsSync(cliPath)) return void 0;
  return path2.resolve(cliPath).replace(/\\/g, "/");
}
function realPathOf(abs) {
  if (fs2.existsSync(abs)) return fs2.realpathSync(abs);
  const resolved = path2.resolve(abs);
  const root = path2.parse(resolved).root;
  const segments = resolved.slice(root.length).split(path2.sep).filter((s) => s.length > 0);
  let existing = root;
  let depth = 0;
  for (; depth < segments.length; depth++) {
    const next = path2.join(existing, segments[depth]);
    if (!fs2.existsSync(next)) break;
    existing = next;
  }
  if (!fs2.existsSync(existing)) return abs;
  const real = fs2.realpathSync(existing);
  const rest = segments.slice(depth);
  return rest.length > 0 ? path2.join(real, ...rest) : real;
}
function pathKey(p) {
  const s = p.normalize("NFC");
  return process.platform === "win32" || process.platform === "darwin" ? s.toLowerCase() : s;
}
var isAppleDouble = (name) => name.startsWith("._");
function containedIn(root, abs) {
  const realRoot = pathKey(fs2.existsSync(root) ? fs2.realpathSync(root) : path2.resolve(root));
  const real = pathKey(realPathOf(abs));
  return real === realRoot || real.startsWith(realRoot.endsWith(path2.sep) ? realRoot : realRoot + path2.sep);
}
function containmentOf(root) {
  const realRoot = pathKey(fs2.existsSync(root) ? fs2.realpathSync(root) : path2.resolve(root));
  const prefix = realRoot.endsWith(path2.sep) ? realRoot : realRoot + path2.sep;
  const dirs = /* @__PURE__ */ new Map();
  const realDir = (dir) => {
    let real = dirs.get(dir);
    if (real === void 0) {
      real = realPathOf(dir);
      dirs.set(dir, real);
    }
    return real;
  };
  return (abs) => {
    const resolved = path2.resolve(abs);
    const parent = path2.dirname(resolved);
    let real;
    let plain = false;
    if (parent !== resolved) {
      try {
        plain = !fs2.lstatSync(resolved).isSymbolicLink();
      } catch {
        plain = false;
      }
    }
    if (plain) real = path2.join(realDir(parent), path2.basename(resolved));
    else real = realPathOf(abs);
    const key = pathKey(real);
    return key === realRoot || key.startsWith(prefix);
  };
}
function isEscapingRelative(rel) {
  return path2.isAbsolute(rel) || rel.split(/[/\\]/).includes("..");
}

export {
  DEFAULT_BUDGET,
  MAX_BUDGET,
  KEEP_SHARE,
  defaultHostBudget,
  READS_PER_TASK,
  TURNS_PER_TASK,
  RANGED_READ_TOKENS,
  hash,
  driftHash,
  spanHeading,
  COMPILED_DIR_NAME,
  ON_DEMAND_DIR_NAME,
  GRAPH_FILE_NAME,
  compile,
  compile_exports,
  HOST_NAMES,
  isHostName,
  setHost,
  currentHost,
  hostConfigDir,
  hostLabel,
  detectHost,
  host_exports,
  claudeConfigDir,
  directCliPath,
  realPathOf,
  pathKey,
  isAppleDouble,
  containedIn,
  containmentOf,
  isEscapingRelative,
  paths_exports
};
