/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  hasStatusPhrase,
  isStatusHeading
} from "./chunk-W43TO2VY.mjs";
import {
  estimateTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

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

// src/compile/ruleLines.ts
var ruleLines_exports = {};
__export(ruleLines_exports, {
  ASK_FIRST: () => ASK_FIRST,
  RULE_LINE_MAX_TOKENS: () => RULE_LINE_MAX_TOKENS,
  RULE_LIST_MAX_TOKENS: () => RULE_LIST_MAX_TOKENS,
  RULE_WORD: () => RULE_WORD,
  isRuleHeading: () => isRuleHeading,
  ruleTexts: () => ruleTexts,
  splitRules: () => splitRules,
  startsWithNo: () => startsWithNo
});
var RULE_LINE_MAX_TOKENS = 80;
var RULE_LIST_MAX_TOKENS = 160;
var words = (from, to) => String.raw`(?:\s+(?:(?![.!?;:]["'’)\]*_\x60]*\s)\S)+){${from},${to}}?`;
var RULE_WORD = new RegExp(String.raw`\b(?:never|always|must(?:n['’]t)?|do not|don['’]t|may not|not allowed|forbidden|no${words(1, 8)}\s+without)\b`, "i");
var ASK_FIRST = new RegExp(
  [
    String.raw`\bask${words(0, 3)}\s+(?:before|first)\b`,
    String.raw`\b(?:needs?|requires?|get|obtain|seek|wait for|ask for|until|only (?:with|after))${words(0, 5)}\s+(?:approval|buy-in)\b`,
    String.raw`\b(?:approval|buy-in)\s+(?:(?:is|are)\s+(?:needed|required)|before|first)\b`
  ].join("|"),
  "i"
);
var NO_LINE_MAX_CHARS = 100;
var OPENS_WITH_NO = /^\s*(?:(?:[-*+]|\d+[.)])\s+)?(?:\*\*|__|[*_])?no(?:\*\*|__|[*_])?\s+(?!(?:longer|need|known|such|problem|further)\b)[^\s]/i;
var NO_AS_A_FACT = /^[^.!?;]*(?:\b(?:yet|so far|for now|currently|right now)\b|(?<!\b(?:unless|if|when|where|than|as|strictly|absolutely|really) )\b(?:needed|required|necessary)\b)/i;
var startsWithNo = (text) => text.trim().length <= NO_LINE_MAX_CHARS && OPENS_WITH_NO.test(text) && !NO_AS_A_FACT.test(text);
var isRule = (own) => RULE_WORD.test(own) || ASK_FIRST.test(own) || startsWithNo(own);
function isRuleHeading(heading) {
  const h = heading.replace(/[*_`]/g, "").replace(/^[^\p{L}]+/u, "").trim();
  if (/^(?:why|how|when|where)\b|\?$/i.test(h)) return false;
  return /^(?:always|you must)\b(?!-)|^must(?: do)?$|^ask (?:first|before)\b|^don['’]?ts$|(?:^|[:,(]\s*|\bto )(?:do not|don['’]t)\b|\b(?:never|must not|mustn['’]t|may not|not allowed|forbidden)\b(?!-)/i.test(h);
}
var SUBJECT = /\b(?:patients?|customers?|personal|private|privacy|pii|phone numbers?|e-?mail address(?:es)?|date of birth|health|medical|secrets?|(?:api|signing|private|encryption|shop) keys?|keys|tokens?|passwords?|credentials?|\.env|payments?|cards?|charges?|refunds?|money|cents|currency|prod|production|security|permissions?|encrypt\w*|delet\w+|drop(?:s|ped)?|wipe\w*|truncate\w*|destroy\w*|force[- ]push\w*|--force)\b/i;
var isUrgent = (text) => text.replace(/\s+/g, " ").split(/(?<=[.;:!?])\s+/).some((s) => isRule(s) && SUBJECT.test(s));
var DATE = /\b20\d{2}-\d{2}\b/;
var CHECKBOX = /^\s*[-*+]\s*\[[ xX]\]/;
var changes = (text) => DATE.test(text) || CHECKBOX.test(text) || hasStatusPhrase(text);
var RE_HEADING = /^(#{1,6})\s+(.*)$/;
var RE_FENCE = /^\s*(?:```|~~~)/;
var RE_BULLET = /^(\s*)(?:[-*+]|\d+[.)])\s+/;
var RE_ROW = /^\s*\|/;
var indentOf = (line) => (/^\s*/.exec(line)?.[0] ?? "").replace(/\t/g, "    ").length;
function parse(lines) {
  const out = [];
  const heads = [];
  const bullets = [];
  let intro;
  let cur;
  let fence = false;
  const add = (kind, i, depth, parent) => {
    const node = { kind, start: i, end: i, depth, parent, children: [] };
    parent?.children.push(node);
    out.push(node);
    return node;
  };
  const close = () => {
    if (cur?.kind === "para" && cur.parent?.kind !== "bullet") intro = /:\s*$/.test(lines[cur.end] ?? "") ? cur : void 0;
    cur = void 0;
  };
  const holder = (indent) => {
    const b = [...bullets].reverse().find((x) => x.depth < indent);
    return b ?? intro ?? heads.at(-1);
  };
  lines.forEach((line, i) => {
    if (fence) {
      if (cur) cur.end = i;
      if (RE_FENCE.test(line)) {
        fence = false;
        cur = void 0;
      }
      return;
    }
    const h = RE_HEADING.exec(line);
    if (RE_FENCE.test(line)) {
      close();
      cur = add("code", i, 0, holder(indentOf(line)));
      fence = true;
    } else if (h) {
      close();
      intro = void 0;
      bullets.length = 0;
      const level = h[1].length;
      while (heads.length > 0 && heads.at(-1).depth >= level) heads.pop();
      const node = add("heading", i, level, heads.at(-1));
      node.heading = h[2];
      heads.push(node);
    } else if (line.trim() === "") {
      close();
    } else if (RE_BULLET.test(line)) {
      close();
      const indent = indentOf(line);
      while (bullets.length > 0 && bullets.at(-1).depth >= indent) bullets.pop();
      cur = add("bullet", i, indent, holder(indent));
      bullets.push(cur);
    } else if (RE_ROW.test(line)) {
      close();
      add("row", i, 0, holder(indentOf(line)));
    } else if (cur) {
      cur.end = i;
    } else {
      const under = [...bullets].reverse().find((b) => b.depth < indentOf(line));
      if (!under) {
        bullets.length = 0;
        intro = void 0;
      }
      cur = add("para", i, 0, under ?? heads.at(-1));
    }
  });
  close();
  return out;
}
var lastLine = (n) => n.children.reduce((e, c) => Math.max(e, lastLine(c)), n.end);
var everythingUnder = (n) => n.children.flatMap((c) => [c, ...everythingUnder(c)]);
function ruleTexts(text) {
  const lines = text.split("\n");
  return parse(lines).filter((n) => n.kind !== "heading" && n.kind !== "code" && isRule(lines.slice(n.start, n.end + 1).join("\n"))).map((n) => lines.slice(n.start, lastLine(n) + 1).join("\n"));
}
var IMPORT_LINE = /^\s*(?:[-*+]\s+)?@\S+\s*$/;
function splitRules(content, options = {}) {
  const lines = content.split("\n");
  const textOf = (from, to) => lines.slice(from, to + 1).join("\n");
  const rules = [];
  const moved = [];
  const nodes = parse(lines);
  const taken = /* @__PURE__ */ new Set();
  const done = /* @__PURE__ */ new Set();
  const underStatus = (options.under ?? []).some(isStatusHeading);
  const byHeading = /* @__PURE__ */ new Set();
  for (const h of nodes) {
    if (options.headings === false || h.kind !== "heading" || !isRuleHeading(h.heading ?? "")) continue;
    const list = h.children.filter((c) => c.kind !== "heading");
    if (list.length === 0) continue;
    const plain = list.flatMap((c) => [c, ...everythingUnder(c)]).every((c) => c.kind !== "row" && c.kind !== "code" && !IMPORT_LINE.test(textOf(c.start, c.end)) && !lines[c.start]?.trimStart().startsWith("<!--"));
    const size = estimateTokens(textOf(list[0].start, lastLine(list.at(-1))));
    if (plain && size <= RULE_LIST_MAX_TOKENS) for (const c of list) byHeading.add(c);
    else {
      let status = underStatus;
      for (let p = h; p; p = p.parent) status ||= isStatusHeading(p.heading ?? "");
      const why = status ? "log" : list.some((c) => c.kind === "row") ? "table" : "long";
      if (!list.some((c) => isRule(textOf(c.start, c.end)))) moved.push({ text: lines[h.start], line: h.start, urgent: false, why });
    }
  }
  for (const n of nodes) {
    if (done.has(n) || n.kind === "heading" || n.kind === "code") continue;
    const own = textOf(n.start, n.end);
    const listed = byHeading.has(n);
    if (!listed && !isRule(own) || IMPORT_LINE.test(own) || own.trimStart().startsWith("<!--")) continue;
    const above = [];
    for (let p = n.parent; p; p = p.parent) above.push(p);
    const all = everythingUnder(n);
    const text = textOf(n.start, lastLine(n));
    if (changes(own)) {
      moved.push({ text: own, line: n.start, urgent: false, why: "dated" });
      continue;
    }
    const urgent = isUrgent(own) || listed && SUBJECT.test(own);
    const status = underStatus || above.some((a) => a.kind === "heading" ? isStatusHeading(a.heading ?? "") : changes(textOf(a.start, a.end)));
    if (status && !urgent) {
      moved.push({ text: own, line: n.start, urgent, why: "log" });
      continue;
    }
    const rule = { text, line: n.start, urgent };
    const long = !listed && n.kind !== "row" && (estimateTokens(text) > RULE_LINE_MAX_TOKENS || options.led?.(own) === true);
    if (changes(text) || long && all.some((a) => a.kind !== "code" && isRule(textOf(a.start, a.end)))) {
      moved.push({ ...rule, text: own, why: "long", lead: true });
      continue;
    }
    for (const a of all) done.add(a);
    const why = n.kind === "row" ? "table" : long ? "long" : options.fits && !options.fits(text) ? "budget" : void 0;
    if (why) {
      moved.push({ ...rule, why });
      continue;
    }
    rules.push(rule);
    taken.add(n);
    for (const a of all) taken.add(a);
  }
  if (rules.length === 0) return { kept: "", rest: content, rules, moved };
  const context = /* @__PURE__ */ new Set();
  for (const n of taken) for (let p = n.parent; p; p = p.parent) if (!taken.has(p) && !(p.kind === "heading" && isStatusHeading(p.heading ?? ""))) context.add(p);
  const blank = (i) => (lines[i] ?? "").trim() === "";
  let kept = "";
  let before;
  for (const n of nodes) {
    if (!taken.has(n) && !context.has(n)) continue;
    const spaced = n.kind === "heading" || blank(n.start - 1) || before?.kind === "heading" && blank(before.end + 1) || before !== void 0 && before.kind !== n.kind && blank(before.end + 1);
    kept += `${kept === "" ? "" : spaced ? "\n\n" : "\n"}${textOf(n.start, n.end)}`;
    before = n;
  }
  const gone = new Set(taken);
  for (const n of [...nodes].reverse()) if (context.has(n) && n.children.every((c) => gone.has(c))) gone.add(n);
  if (nodes.every((n) => gone.has(n))) return { kept, rest: "", rules, moved };
  const drop = /* @__PURE__ */ new Set();
  for (const n of gone) for (let i = n.start; i <= n.end; i++) drop.add(i);
  const rest = [];
  let cut = false;
  lines.forEach((line, i) => {
    if (drop.has(i)) {
      cut = true;
      return;
    }
    if (cut && line.trim() === "" && (rest.length === 0 || rest.at(-1).trim() === "")) return;
    if (line.trim() !== "") cut = false;
    rest.push(line);
  });
  return { kept, rest: rest.join("\n").trimEnd(), rules, moved };
}

export {
  profile,
  isProfileName,
  defaultProfile,
  renderInstructions,
  instructions_exports,
  RULE_LINE_MAX_TOKENS,
  ruleTexts,
  splitRules,
  ruleLines_exports
};
