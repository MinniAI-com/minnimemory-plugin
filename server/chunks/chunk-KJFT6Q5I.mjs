/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  PIECE_MIN_TOKENS
} from "./chunk-GDEX2WPM.mjs";
import {
  COMPILED_DIR_NAME,
  driftHash
} from "./chunk-GUNIQAIF.mjs";
import {
  splitRules
} from "./chunk-5Z7OW35Z.mjs";
import {
  DEFAULT_CONFIG
} from "./chunk-BE6IBHP7.mjs";
import {
  sections,
  splitFrontmatter
} from "./chunk-YRGRV5ZX.mjs";
import {
  estimateTokens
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
var gaps = (text2) => text2.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
var holds = (text2, rule) => text2.includes(rule) || gaps(text2).includes(gaps(rule));
function insertUnder(body, text2) {
  let lines = body.trimEnd().split("\n");
  const above = [];
  const incoming = text2.split("\n");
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
function rulesInMoved(root, manifest, all = false) {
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
      const text2 = fileLines.slice(bodyStartLine - 1).join("\n");
      const left = new Set(all ? [] : r.rulesOut ?? []);
      const isLoaded = (t) => holds(loaded, t);
      const split = splitRules(text2, { headings: all || manifest.ruleHeadings !== true, led: (own) => left.has(driftHash(own)), fits: (t) => !isLoaded(t) && !left.has(driftHash(t)) });
      for (const m of split.moved) if (!isLoaded(m.text)) out.named.push({ file: r.file, line: bodyStartLine + m.line, text: m.text, why: m.why });
      if (split.rules.length === 0) continue;
      for (const m of split.rules) rules.push({ file: r.file, line: bodyStartLine + m.line, text: m.text });
      const small = split.rest === "" || r.reason !== "volatile" && estimateTokens(split.rest) < PIECE_MIN_TOKENS;
      texts.push(small ? text2 : split.kept);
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

// src/audit/policy.ts
var policy_exports = {};
__export(policy_exports, {
  MAX_PATTERN_CHARS: () => MAX_PATTERN_CHARS,
  PolicyError: () => PolicyError,
  collapse: () => collapse,
  loadPolicy: () => loadPolicy,
  parsePolicy: () => parsePolicy
});
import fs2 from "node:fs";
var PolicyError = class extends Error {
};
var MAX_FILE_BYTES = 256 * 1024;
var MAX_ENTRIES = 200;
var MAX_PATTERN_CHARS = 200;
var MAX_TEXT_CHARS = 1e3;
var MAX_TOKENS = 1e6;
var MAX_ACCEPT = 10;
var ID = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
function isObj(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function onlyKeys(o, allowed, where) {
  for (const key of Object.keys(o)) {
    if (key === "regex") {
      throw new PolicyError(
        `${where}: "regex" is not supported; a banned pattern is plain text, matched ignoring case and spacing. List each variant as its own entry`
      );
    }
    if (!allowed.includes(key)) throw new PolicyError(`${where}: unknown key "${key}"`);
  }
}
function text(o, key, where, max, optional = false) {
  const v = o[key];
  if (v === void 0 && optional) return void 0;
  if (typeof v !== "string" || collapse(v) === "") throw new PolicyError(`${where}.${key} must be non-empty text`);
  if (v.length > max) throw new PolicyError(`${where}.${key} is over ${max} characters`);
  return v;
}
function tokens(o, key) {
  const v = o[key];
  if (v === void 0) return void 0;
  if (typeof v !== "number" || !Number.isInteger(v) || v <= 0 || v > MAX_TOKENS) {
    throw new PolicyError(`budgets.${key} must be a whole number of tokens from 1 to ${MAX_TOKENS.toLocaleString("en-US")}`);
  }
  return v;
}
function entries(o, key) {
  const v = o[key];
  if (v === void 0) return [];
  if (!Array.isArray(v)) throw new PolicyError(`${key} must be a list`);
  if (v.length > MAX_ENTRIES) throw new PolicyError(`${key} has more than ${MAX_ENTRIES} entries`);
  const ids = /* @__PURE__ */ new Set();
  return v.map((e, i) => {
    const where = `${key}[${i}]`;
    if (!isObj(e)) throw new PolicyError(`${where} must be an object`);
    const id = e["id"];
    if (typeof id !== "string" || !ID.test(id)) throw new PolicyError(`${where}.id must be a short name of letters, digits, "-", "_" or "."`);
    if (ids.has(id)) throw new PolicyError(`${where}.id "${id}" is used twice`);
    ids.add(id);
    return e;
  });
}
function parsePolicy(raw) {
  if (!isObj(raw)) throw new PolicyError("the policy must be a JSON object");
  onlyKeys(raw, ["budgets", "required", "banned", "fleet_duplicates"], "policy");
  const b = raw["budgets"] ?? {};
  if (!isObj(b)) throw new PolicyError("budgets must be an object");
  onlyKeys(b, ["always_on_tokens", "on_demand_file_tokens"], "budgets");
  const required = entries(raw, "required").map((e, i) => {
    const where = `required[${i}]`;
    onlyKeys(e, ["id", "text", "section", "accept"], where);
    const rule = {
      id: e["id"],
      text: text(e, "text", where, MAX_TEXT_CHARS),
      section: text(e, "section", where, MAX_PATTERN_CHARS)
    };
    const accept = e["accept"];
    if (accept !== void 0) {
      const ok = Array.isArray(accept) && accept.length <= MAX_ACCEPT && accept.every((a) => typeof a === "string" && collapse(a) !== "" && a.length <= MAX_PATTERN_CHARS);
      if (!ok) throw new PolicyError(`${where}.accept must be a list of at most ${MAX_ACCEPT} phrases, each non-empty text of at most ${MAX_PATTERN_CHARS} characters`);
      rule.accept = accept;
    }
    return rule;
  });
  const banned = entries(raw, "banned").map((e, i) => {
    const where = `banned[${i}]`;
    onlyKeys(e, ["id", "pattern", "reason", "replace_with", "strict"], where);
    const rule = { id: e["id"], pattern: text(e, "pattern", where, MAX_PATTERN_CHARS) };
    const reason = text(e, "reason", where, MAX_PATTERN_CHARS, true);
    if (reason !== void 0) rule.reason = reason;
    if (e["replace_with"] !== void 0) {
      const r = e["replace_with"];
      if (typeof r !== "string" || r.length > MAX_PATTERN_CHARS) throw new PolicyError(`${where}.replace_with must be text of at most ${MAX_PATTERN_CHARS} characters`);
      rule.replace_with = r;
    }
    if (e["strict"] !== void 0) {
      if (typeof e["strict"] !== "boolean") throw new PolicyError(`${where}.strict must be true or false`);
      rule.strict = e["strict"];
    }
    return rule;
  });
  const fleet = raw["fleet_duplicates"] ?? false;
  if (typeof fleet !== "boolean") throw new PolicyError("fleet_duplicates must be true or false");
  const budgets = {};
  const always = tokens(b, "always_on_tokens");
  const onDemand = tokens(b, "on_demand_file_tokens");
  if (always !== void 0) budgets.always_on_tokens = always;
  if (onDemand !== void 0) budgets.on_demand_file_tokens = onDemand;
  return { budgets, required, banned, fleet_duplicates: fleet };
}
function loadPolicy(file) {
  let size;
  try {
    size = fs2.statSync(file).size;
  } catch {
    throw new PolicyError(`no policy file at ${file}`);
  }
  if (size > MAX_FILE_BYTES) throw new PolicyError(`the policy file is over ${MAX_FILE_BYTES / 1024} KB`);
  let raw;
  try {
    raw = JSON.parse(fs2.readFileSync(file, "utf8"));
  } catch {
    throw new PolicyError("the policy file is not valid JSON");
  }
  return parsePolicy(raw);
}
function collapse(s) {
  return s.replace(/\s+/g, " ").trim();
}

// src/audit/policyMatch.ts
var policyMatch_exports = {};
__export(policyMatch_exports, {
  bannedFindings: () => bannedFindings,
  forbids: () => forbids,
  normalize: () => normalize,
  requiredPhrases: () => requiredPhrases,
  requiredPresent: () => requiredPresent
});
function normalize(content) {
  const norm = [];
  const at = [];
  for (let i = 0; i < content.length; i++) {
    const c = content[i];
    if (/\s/.test(c)) {
      if (norm.length > 0 && norm[norm.length - 1] !== " ") {
        norm.push(" ");
        at.push(i);
      }
      continue;
    }
    for (const low of c.toLowerCase()) {
      norm.push(low);
      at.push(i);
    }
  }
  return { hay: norm.join(""), at };
}
function needleOf(text2) {
  return collapse(text2).toLowerCase();
}
function occurrences(hay, needle) {
  const out = [];
  if (needle === "") return out;
  for (let k = hay.indexOf(needle); k !== -1; k = hay.indexOf(needle, k + needle.length)) out.push(k);
  return out;
}
function requiredPhrases(rule) {
  return [rule.text, ...rule.accept ?? []].map(needleOf).filter((p) => p !== "");
}
function requiredPresent(hay, rule) {
  return requiredPhrases(rule).some((p) => hay.includes(p));
}
var CUE_BEFORE = /\b(?:never|not|no|cannot|avoid(?:s|ed|ing)?|forbid(?:s|den)?|prohibit(?:s|ed)?|refus(?:e|es|ed)|ban(?:s|ned)?|block(?:s|ed)?|reject(?:s|ed)?|disallow(?:s|ed)?|without|instead of|rather than|stop using|dont)\b|\b\w+n['’]t\b/;
var CUE_AFTER = /^[^a-z0-9]*(?:is|are|stays?|remains?)\s+(?:never|not|forbidden|prohibited|banned|refused|disallowed|blocked)\b/;
var ITEM = /^[ \t]*(?:[-*+]|\d+[.)])[ \t]/;
var HEADING = /^[ \t]*#{1,6}[ \t]/;
var MAX_LEAD_IN_LINES = 50;
function lineStartOf(content, offset) {
  return content.lastIndexOf("\n", offset - 1) + 1;
}
function lineAt(content, start) {
  const end = content.indexOf("\n", start);
  return content.slice(start, end === -1 ? content.length : end).replace(/\r$/, "");
}
function isSpace(c) {
  return c === void 0 || /\s/.test(c);
}
function sentenceStart(content, offset) {
  for (let i = offset - 1; i >= 0; i--) {
    const c = content[i];
    if (".!?;".includes(c) && isSpace(content[i + 1])) return i + 1;
    if (c === "\n") {
      const line = lineAt(content, i + 1);
      if (line.trim() === "" || ITEM.test(line) || HEADING.test(line)) return i + 1;
    }
  }
  return 0;
}
function sentenceEnd(content, offset) {
  for (let i = offset; i < content.length; i++) {
    const c = content[i];
    if (".!?;".includes(c) && isSpace(content[i + 1])) return i;
    if (c === "\n") {
      const line = lineAt(content, i + 1);
      if (line.trim() === "" || ITEM.test(line) || HEADING.test(line)) return i;
    }
  }
  return content.length;
}
function leadIn(content, itemStart) {
  let at = itemStart;
  let blank = false;
  for (let n = 0; n < MAX_LEAD_IN_LINES && at > 0; n++) {
    at = lineStartOf(content, at - 1);
    const line = lineAt(content, at);
    if (line.trim() === "") {
      if (blank) return "";
      blank = true;
      continue;
    }
    if (ITEM.test(line) || /^[ \t]+\S/.test(line)) {
      blank = false;
      continue;
    }
    return HEADING.test(line) || line.trimEnd().endsWith(":") ? line : "";
  }
  return "";
}
function forbids(content, start, end) {
  const from = sentenceStart(content, start);
  if (CUE_BEFORE.test(content.slice(from, start).toLowerCase())) return true;
  if (CUE_AFTER.test(content.slice(end, sentenceEnd(content, end)).toLowerCase())) return true;
  const first = lineAt(content, lineStartOf(content, from === 0 ? 0 : from));
  if (from === lineStartOf(content, from) && ITEM.test(first)) {
    return CUE_BEFORE.test(leadIn(content, from).toLowerCase());
  }
  return false;
}
function bannedFindings(content, entry, required, norm = normalize(content)) {
  const needle = needleOf(entry.pattern);
  const hits = occurrences(norm.hay, needle);
  if (hits.length === 0) return [];
  const own = [];
  if (!entry.strict) {
    for (const r of required) {
      for (const p of requiredPhrases(r)) for (const k of occurrences(norm.hay, p)) own.push([k, k + p.length]);
    }
  }
  const out = [];
  for (const k of hits) {
    const start = norm.at[k];
    const end = norm.at[k + needle.length - 1] + 1;
    if (!entry.strict) {
      if (own.some(([a, b]) => a <= k && k + needle.length <= b)) continue;
      if (forbids(content, start, end)) continue;
    }
    out.push({ start, end });
  }
  return out;
}

export {
  hookText,
  cutHook,
  cutIndexLine,
  rewriteLinks,
  withoutTargets,
  indexLine_exports,
  rulesInMoved,
  cutsARule,
  cutIndexLines,
  rulesBack_exports,
  PolicyError,
  loadPolicy,
  policy_exports,
  normalize,
  requiredPresent,
  bannedFindings,
  policyMatch_exports
};
