/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  PIECE_MIN_TOKENS,
  listCostFor,
  placeSource
} from "./chunk-6O46ADAM.mjs";
import {
  COMPILED_DIR_NAME,
  MAX_BUDGET,
  defaultHostBudget,
  driftHash
} from "./chunk-DIUKCWU3.mjs";
import {
  ruleTexts,
  splitRules
} from "./chunk-UUVPMFLN.mjs";
import {
  DEFAULT_CONFIG,
  loadedBeside
} from "./chunk-M52R3N47.mjs";
import {
  sections,
  splitFrontmatter,
  stripGeneratedContent
} from "./chunk-W43TO2VY.mjs";
import {
  estimateTokens,
  formatTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/indexLine.ts
var indexLine_exports = {};
__export(indexLine_exports, {
  cutHook: () => cutHook,
  cutIndexLine: () => cutIndexLine,
  hookText: () => hookText,
  rewriteLinks: () => rewriteLinks,
  withoutTargets: () => withoutTargets
});
import path from "node:path";
function hookText(line) {
  return line.replace(/^\s*[-*+]\s+/, "").replace(/^\[[^\]]*\]\([^)]*\)\s*/, "").replace(/^[—–:-]\s*/, "").trim();
}
var MIN_CUT_SHARE = 0.4;
function cutHook(hook, cap) {
  if (hook.length <= cap) return hook;
  let end = -1;
  for (const m of hook.slice(0, cap + 1).matchAll(/[.;,:](?=\s)/g)) end = m.index;
  if (end < Math.ceil(cap * MIN_CUT_SHARE)) return "";
  return hook.slice(0, end).replace(new RegExp(`[\\s,;:(${String.fromCharCode(8212, 8211)}-]+$`, "u"), "");
}
function cutIndexLine(line) {
  const hook = hookText(line);
  if (hook.length <= DEFAULT_CONFIG.maxListLine) return void 0;
  const short = cutHook(hook, DEFAULT_CONFIG.maxListLine);
  const at = line.lastIndexOf(hook);
  return short.length === 0 || at < 0 ? void 0 : line.slice(0, at) + short;
}
function rewriteLinks(content, moves) {
  if (moves.size === 0) return content;
  const anyCase = process.platform === "win32" || process.platform === "darwin";
  const flags = anyCase ? "giu" : "gu";
  let out = content;
  for (const [oldName, newRel] of moves) {
    const forms = process.platform === "darwin" ? [oldName, oldName.normalize("NFC"), oldName.normalize("NFD")] : [oldName];
    const name = `(${[...new Set(forms)].map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`;
    const respelled = (written) => written !== oldName && path.posix.basename(newRel) === oldName ? `${newRel.slice(0, newRel.length - oldName.length)}${written}` : newRel;
    out = out.replace(new RegExp(`\\]\\(${name}(#[^)]*)?\\)`, flags), (_m, written, anchor) => `](${respelled(written)}${anchor ?? ""})`);
    out = out.replace(new RegExp("`" + name + "`", flags), (_m, written) => `\`${respelled(written)}\``);
  }
  return out;
}
var withoutTargets = (line) => line.replace(/(\]\(<?|`)(?:\.claude\/)?(?:OnDemandMemory|AlwaysOnMemory)\//g, "$1").replace(/\]\([^)]*\)/, "]()").trimEnd();

// src/workspace/rulesBack.ts
var rulesBack_exports = {};
__export(rulesBack_exports, {
  cutIndexLines: () => cutIndexLines,
  cutsARule: () => cutsARule,
  insertUnder: () => insertUnder,
  rulesInMoved: () => rulesInMoved
});
import fs from "node:fs";
import path2 from "node:path";
var read = (abs) => {
  try {
    return fs.readFileSync(abs, "utf8").replace(/\r\n/g, "\n");
  } catch {
    return void 0;
  }
};
var gaps = (text) => text.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
var holds = (text, rule) => text.includes(rule) || gaps(text).includes(gaps(rule));
function insertUnder(body, text) {
  let lines = body.trimEnd().split("\n");
  const above = [];
  const incoming = text.split("\n");
  const find = (chain) => {
    const all = sections(lines);
    let from = 0;
    let to = all.length;
    let found;
    for (const line of chain) {
      const want = line.replace(/ \(continued\)\s*$/, "").trimEnd();
      const at = all.findIndex((s, i) => i >= from && i < to && s.level > 0 && (lines[s.startLine - 1] ?? "").replace(/ \(continued\)\s*$/, "").trimEnd() === want);
      if (at < 0) return void 0;
      const level = all[at].level;
      let next = at + 1;
      while (next < to && all[next].level > level) next++;
      from = at + 1;
      to = next;
      found = { textEnd: all[at].endLine, end: next < all.length ? all[next].startLine - 1 : lines.length };
    }
    return found;
  };
  const put = (at, what) => {
    let end = at;
    while (end > 0 && (lines[end - 1] ?? "").trim() === "") end--;
    const bullet = /^\s*(?:[-*+]|\d+[.)])\s/;
    const gap = end === 0 || bullet.test(lines[end - 1] ?? "") && bullet.test(what[0] ?? "") ? [] : [""];
    const tail = lines.slice(at);
    lines = [...lines.slice(0, end), ...gap, ...what, ...tail.length > 0 ? ["", ...tail] : []];
  };
  const parts = sections(incoming);
  const lead = incoming.slice(0, (parts[0]?.level ?? 0) > 0 ? parts[0].startLine - 1 : incoming.length).join("\n").replace(/^\n+/, "").trimEnd();
  if (lead !== "") put(sections(lines)[0]?.endLine ?? lines.length, lead.split("\n"));
  for (const s of parts) {
    const own = incoming.slice(s.level > 0 ? s.startLine : s.startLine - 1, s.endLine).join("\n").replace(/^\n+/, "").trimEnd();
    if (s.level === 0) continue;
    while (above.length > 0 && above.at(-1).level >= s.level) above.pop();
    const line = incoming[s.startLine - 1];
    const here = find([...above.map((a) => a.line), line]);
    if (here) {
      if (own !== "") put(here.textEnd, own.split("\n"));
    } else {
      const parent = above.length > 0 ? find(above.map((a) => a.line)) : void 0;
      put(parent?.end ?? lines.length, [line, ...own === "" ? [] : ["", ...own.split("\n")]]);
    }
    above.push({ level: s.level, line });
  }
  return `${lines.join("\n").trimEnd()}
`;
}
function rulesInMoved(root, manifest, again) {
  const out = { back: [], named: [] };
  for (const s of manifest.sources) {
    if (!s.compiled) continue;
    const loaded = read(path2.join(root, s.file));
    if (loaded === void 0) continue;
    const files = [];
    const rules = [];
    const texts = [];
    for (const r of s.routed) {
      if (r.generated || !r.file.toLowerCase().endsWith(".md")) continue;
      const before = read(path2.join(root, r.file));
      if (before === void 0) continue;
      const fileLines = before.split("\n");
      const { bodyStartLine } = splitFrontmatter(fileLines);
      const text = fileLines.slice(bodyStartLine - 1).join("\n");
      const left = new Set(r.rulesOut ?? []);
      const isLoaded = (t) => holds(loaded, t);
      const mayLoad = again ? (t) => !again.deny.has(driftHash(t)) && (left.has(driftHash(t)) || manifest.ruleHeadings !== true || ruleTexts(t).length > 0) : (t) => !left.has(driftHash(t));
      const split = splitRules(text, {
        headings: again !== void 0 || manifest.ruleHeadings !== true,
        led: (own) => again === void 0 && left.has(driftHash(own)),
        fits: (t) => !isLoaded(t) && mayLoad(t)
      });
      for (const m of split.moved) if (!isLoaded(m.text)) out.named.push({ file: r.file, line: bodyStartLine + m.line, text: m.text, why: m.why });
      if (split.rules.length === 0) continue;
      for (const m of split.rules) rules.push({ file: r.file, line: bodyStartLine + m.line, text: m.text });
      const small = split.rest === "" || r.reason !== "volatile" && estimateTokens(split.rest) < PIECE_MIN_TOKENS;
      texts.push(small ? text : split.kept);
      files.push({ routed: r, before, after: small ? void 0 : `${[...fileLines.slice(0, bodyStartLine - 1), split.rest].join("\n").trimEnd()}
`, leads: split.moved.filter((m) => m.lead).map((m) => driftHash(m.text)) });
    }
    if (rules.length > 0) out.back.push({ source: s.file, rules, files, into: (body) => texts.reduce((b, t) => insertUnder(b, t), body) });
  }
  return out;
}
var RULE_END = /\b(?:never|always|must|do not|don['’]t|only|not|no|without|forbidden|ask|approval|buy-in)\b/i;
function cutsARule(hook, short) {
  return RULE_END.test(hook.slice(short.length));
}
var LISTED = /^\s*[-*+]\s+\[[^\]]*\]\(/;
var pointsTo = (line) => /\]\(\s*<?(?:(?:\.claude\/)?(?:OnDemandMemory|AlwaysOnMemory)\/)?([^)>]*)/.exec(line)?.[1];
function cutIndexLines(root, manifest, lines, cut) {
  const out = /* @__PURE__ */ new Map();
  const moves = new Map(manifest.sources.filter((s) => s.origin !== s.file).map((s) => [s.origin, s.file]));
  const decided = /* @__PURE__ */ new Set();
  for (const dir of ["previous", "original"]) {
    const was = /* @__PURE__ */ new Map();
    for (const line of (read(path2.join(root, COMPILED_DIR_NAME, dir, `${manifest.index.file}.bak`)) ?? "").split("\n")) {
      if (!LISTED.test(line)) continue;
      const short = cut(line) ?? line;
      const key = withoutTargets(short);
      was.set(key, [...was.get(key) ?? [], { to: pointsTo(line), tail: line.slice(short.length), rule: cutsARule(line, short) }]);
    }
    lines.forEach((line, i) => {
      const all = decided.has(i) || !LISTED.test(line) ? [] : was.get(withoutTargets(line)) ?? [];
      const same = all.filter((w) => w.to === pointsTo(line));
      const [one, ...others] = same.length > 0 ? same : all;
      if (one === void 0 || one.tail === "" || others.some((w) => w.tail !== one.tail)) return;
      decided.add(i);
      if (one.rule) out.set(i, line.trimEnd() + rewriteLinks(one.tail, moves));
    });
  }
  return out;
}

// src/workspace/projectBudget.ts
var projectBudget_exports = {};
__export(projectBudget_exports, {
  besideAdvice: () => besideAdvice,
  besideNames: () => besideNames,
  movedRules: () => movedRules,
  onlyRulesLine: () => onlyRulesLine,
  plannedHost: () => plannedHost,
  projectBudget: () => projectBudget
});
import fs2 from "node:fs";
import path3 from "node:path";
var sum = (files) => files.reduce((n, f) => n + f.tokens, 0);
function projectBudget(ws, host, manifest, asked, tighterBy = 0) {
  const beside = loadedBeside(ws, host);
  const tokens = sum(beside);
  let total;
  let own;
  let asApplied = false;
  if (manifest?.budget !== void 0) {
    const counted = manifest.beside !== void 0 ? tokens : manifest.ruleHeadings ? sum(beside.filter((f) => f.kind !== "rules")) : 0;
    total = manifest.budget + tokens - counted;
    own = manifest.ownBudget ?? manifest.budget;
    asApplied = asked === void 0 || asked === manifest.budget || asked === total;
  } else {
    total = defaultHostBudget(host.tokens + tokens);
    own = defaultHostBudget(host.tokens);
  }
  if (asked !== void 0 && !asApplied && asked !== total) total = own = asked;
  const half = Math.ceil(total / 2);
  const left = total - tokens - tighterBy;
  const freshRoom = tokens > 0 ? Math.min(own, Math.max(left, half)) : own;
  return { total, own, room: asApplied ? own : freshRoom, freshRoom, halfKept: tokens > 0 && left <= half && freshRoom < own, asApplied, beside };
}
function plannedHost(ws) {
  if (ws.shape === "memory-dir") return void 0;
  const target = ws.pointerTarget ? ws.files.find((f) => path3.relative(ws.root, f.abs).split(path3.sep).join("/") === ws.pointerTarget) : void 0;
  return target ?? ws.files.find((f) => f.kind === "host" && f.alwaysLoaded);
}
function movedRules(ws, manifest, root, asked) {
  const larger = asked !== void 0 && manifest.budget !== void 0 && asked > manifest.budget;
  const letGo = manifest.sources.some((s) => s.routed.some((r) => (r.rulesOut?.length ?? 0) > 0));
  const host = manifest.mode === "host" ? plannedHost(ws) : void 0;
  const budget = host ? projectBudget(ws, host, manifest, asked) : void 0;
  const again = larger && budget?.asApplied !== true || letGo && manifest.beside === void 0 && manifest.ruleHeadings === true;
  if (!again || !letGo) return rulesInMoved(root, manifest);
  const own = budget ? budget.own : asked ?? manifest.budget ?? MAX_BUDGET;
  const pool = Math.max(0, own - listCostFor(manifest.sources.filter((s) => s.compiled).length));
  const all = rulesInMoved(root, manifest, { deny: /* @__PURE__ */ new Set() });
  const deny = /* @__PURE__ */ new Set();
  let used = 0;
  for (const b of all.back) {
    const file = path3.join(root, b.source);
    const body = readText(file);
    const placed = body === void 0 ? void 0 : placeSource(stripGeneratedContent(b.into(body)), { sourceName: path3.basename(file), profileName: "none", budget: manifest.mode === "host" ? pool : MAX_BUDGET, room: 0, alwaysOnSource: manifest.mode !== "host" });
    used += placed ? estimateTokens(placed.body) : 0;
    for (const r of placed?.compiled.movedRules ?? []) deny.add(driftHash(r.text));
    const original = readText(path3.join(root, COMPILED_DIR_NAME, "original", `${manifest.sources.find((s) => s.file === b.source)?.origin ?? b.source}.bak`));
    for (const r of original === void 0 ? [] : placeSource(original, { sourceName: path3.basename(file), profileName: "none", budget: MAX_BUDGET, room: 0 }).compiled.movedRules) if (r.why === "log" || r.why === "dated") deny.add(driftHash(r.text));
  }
  if (manifest.mode === "folder" && used > pool) return rulesInMoved(root, manifest);
  return rulesInMoved(root, manifest, { deny });
}
var readText = (abs) => {
  try {
    return fs2.readFileSync(abs, "utf8").replace(/\r\n/g, "\n");
  } catch {
    return void 0;
  }
};
var BESIDE_NAMED = 3;
var besideNames = (files) => files.slice(0, BESIDE_NAMED).map((f) => f.file).join(", ") + (files.length > BESIDE_NAMED ? ` and ${files.length - BESIDE_NAMED} more` : "");
function besideAdvice(files, imports) {
  return [
    `shorten what loads beside it (${besideNames(files)})`,
    ...imports ? ["take an import line out"] : [],
    ...files.some((f) => f.file.startsWith(".claude/rules/")) ? ["give a file in .claude/rules a `paths:` line, so it loads only with the files it is about"] : []
  ].join(", or ");
}
var onlyRulesLine = (over, budget, index, advice) => `${formatTokens(over)} over the budget of ${formatTokens(budget)}: only rules and the sections they stand in are left in ${index}, and they stay loaded. To get under it, ${advice}.`;

export {
  hookText,
  cutHook,
  cutIndexLine,
  rewriteLinks,
  withoutTargets,
  indexLine_exports,
  cutsARule,
  cutIndexLines,
  rulesBack_exports,
  projectBudget,
  plannedHost,
  movedRules,
  besideNames,
  besideAdvice,
  onlyRulesLine,
  projectBudget_exports
};
