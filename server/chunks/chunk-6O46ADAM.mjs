/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  COMPILED_DIR_NAME,
  DEFAULT_BUDGET,
  compile,
  mergedParts,
  spanHeading
} from "./chunk-DIUKCWU3.mjs";
import {
  ruleTexts,
  splitRules
} from "./chunk-UUVPMFLN.mjs";
import {
  slugify,
  splitFrontmatter,
  stripGeneratedContent
} from "./chunk-W43TO2VY.mjs";
import {
  estimateTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  isAppleDouble,
  pathKey,
  realPathOf
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/folderCore.ts
var folderCore_exports = {};
__export(folderCore_exports, {
  ALWAYS_ON_DIR_NAME: () => ALWAYS_ON_DIR_NAME,
  BOOKKEEPING_GITIGNORE: () => BOOKKEEPING_GITIGNORE,
  DEFAULT_HOST_BUDGET: () => DEFAULT_HOST_BUDGET,
  DEFAULT_INDEX_NAME: () => DEFAULT_INDEX_NAME,
  DIFF_MAX_LINES: () => DIFF_MAX_LINES,
  FOLDER_LIST_BASE_COST: () => FOLDER_LIST_BASE_COST,
  FolderError: () => FolderError,
  HOSTS_FILE: () => HOSTS_FILE,
  INDEX_WARN_LINES: () => INDEX_WARN_LINES,
  LIST_LINE_COST: () => LIST_LINE_COST,
  PIECE_MIN_TOKENS: () => PIECE_MIN_TOKENS,
  ROUTED_PER_SOURCE_GUESS: () => ROUTED_PER_SOURCE_GUESS,
  eolOf: () => eolOf,
  listCostFor: () => listCostFor,
  listMdFiles: () => listMdFiles,
  normalised: () => normalised,
  planMoves: () => planMoves,
  readSavedHosts: () => readSavedHosts,
  readSavedReport: () => readSavedReport,
  samePath: () => samePath,
  stem: () => stem,
  toRel: () => toRel,
  withEol: () => withEol
});
import fs from "node:fs";
import path from "node:path";
var FolderError = class extends Error {
};
var DEFAULT_INDEX_NAME = "MEMORY.md";
var ALWAYS_ON_DIR_NAME = "AlwaysOnMemory";
var INDEX_WARN_LINES = 150;
var LIST_LINE_COST = 22;
var FOLDER_LIST_BASE_COST = 60;
var ROUTED_PER_SOURCE_GUESS = 2;
var listCostFor = (sources) => FOLDER_LIST_BASE_COST + LIST_LINE_COST * ROUTED_PER_SOURCE_GUESS * sources;
var PIECE_MIN_TOKENS = 80;
var DEFAULT_HOST_BUDGET = DEFAULT_BUDGET;
var BOOKKEEPING_GITIGNORE = "# minnimemory bookkeeping that stays local: verbatim backups, the drift stamp and the confirmed hosts.\noriginal/\nprevious/\ndrift-notice.json\nhosts.json\n";
var HOSTS_FILE = "hosts.json";
function readSavedReport(root) {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(root, COMPILED_DIR_NAME, HOSTS_FILE), "utf8"));
    const files = Array.isArray(raw.hosts) ? raw.hosts.filter((h) => typeof h === "string" && path.isAbsolute(h)) : [];
    const memoryDir = typeof raw.memoryDir === "string" && path.isAbsolute(raw.memoryDir) ? raw.memoryDir : void 0;
    return { files, ...memoryDir ? { memoryDir } : {}, exists: true };
  } catch {
    return { files: [] };
  }
}
function readSavedHosts(root) {
  return readSavedReport(root).files;
}
function planMoves(plan) {
  return plan.sources.filter((s) => s.rel !== s.originRel).map((s) => ({ from: path.join(plan.root, s.originRel), to: path.join(plan.root, s.rel) }));
}
function toRel(root, abs) {
  return path.relative(root, abs).split(path.sep).join("/");
}
function stem(rel) {
  return path.basename(rel).replace(/\.md$/i, "");
}
function normalised(content) {
  return content.replace(/\r\n/g, "\n");
}
function eolOf(content) {
  return content.includes("\r\n") ? "\r\n" : "\n";
}
function withEol(text, eol) {
  return eol === "\n" ? text : text.replace(/\r?\n/g, eol);
}
function listMdFiles(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md") && !isAppleDouble(e.name)).map((e) => path.join(dir, e.name));
  } catch {
    return [];
  }
}
var DIFF_MAX_LINES = 2e3;
function samePath(a, b) {
  return pathKey(realPathOf(a)) === pathKey(realPathOf(b));
}

// src/workspace/pieces.ts
var pieces_exports = {};
__export(pieces_exports, {
  DETAIL_MAX_PIECES: () => DETAIL_MAX_PIECES,
  DETAIL_PIECE_TOKENS: () => DETAIL_PIECE_TOKENS,
  DETAIL_SPLIT_ABOVE_TOKENS: () => DETAIL_SPLIT_ABOVE_TOKENS,
  ROUTED_PIECE_MAX_TOKENS: () => ROUTED_PIECE_MAX_TOKENS,
  movesOrdinary: () => movesOrdinary,
  placeSource: () => placeSource
});
function hasH1(content) {
  const lines = content.split(/\r?\n/);
  const { bodyStartLine } = splitFrontmatter(lines);
  return lines.slice(bodyStartLine - 1).some((l) => /^#\s+\S/.test(l));
}
function dropSyntheticTitle(body, title) {
  const lines = body.split("\n");
  const at = lines.findIndex((l) => l === `# ${title}`);
  if (at < 0) return body;
  lines.splice(at, lines[at + 1] === "" ? 2 : 1);
  return lines.join("\n");
}
var REASON_PIECE_NAME = {
  volatile: "history",
  "task-specific": "detail",
  "over-budget": "detail"
};
function mergeByReason(routed) {
  const order = [];
  const buckets = /* @__PURE__ */ new Map();
  const out = [];
  for (const m of routed) {
    if (m.reason === "generated" || m.split || m.file.endsWith(".json")) {
      out.push(m);
      continue;
    }
    const key = REASON_PIECE_NAME[m.reason];
    if (!buckets.has(key)) {
      buckets.set(key, []);
      order.push(key);
    }
    buckets.get(key)?.push(m);
  }
  for (const key of order) {
    const bucket = buckets.get(key) ?? [];
    const total = bucket.reduce((n, m) => n + m.tokens, 0);
    const perSection = key === "detail" && bucket.length > 1 && total > DETAIL_SPLIT_ABOVE_TOKENS;
    const pack = (target) => {
      const chunks2 = [];
      const sizes2 = [];
      for (const m of bucket) {
        const at = chunks2.length - 1;
        const size = at < 0 ? 0 : sizes2[at];
        const closeSplit = perSection && (size >= target || size + m.tokens > target && size >= target / 2);
        if (at < 0 || closeSplit || size + m.tokens > ROUTED_PIECE_MAX_TOKENS) {
          chunks2.push([m]);
          sizes2.push(m.tokens);
        } else {
          chunks2[at]?.push(m);
          sizes2[at] = size + m.tokens;
        }
      }
      return { chunks: chunks2, sizes: sizes2 };
    };
    let packed = pack(Math.max(DETAIL_PIECE_TOKENS, Math.ceil(total / DETAIL_MAX_PIECES)));
    if (perSection && packed.chunks.length > DETAIL_MAX_PIECES) packed = pack(Math.max(DETAIL_PIECE_TOKENS, Math.ceil(2 * total / DETAIL_MAX_PIECES)));
    const { chunks, sizes } = packed;
    if (perSection && chunks.length > 1 && sizes[sizes.length - 1] < PIECE_MIN_TOKENS) {
      const tail = chunks.pop();
      chunks[chunks.length - 1]?.push(...tail);
    }
    chunks.forEach(
      (piece, i) => out.push(mergeBucket(piece, perSection ? `${key}-${slugify(piece[0].heading)}` : i === 0 ? key : `${key}_${i + 1}`))
    );
  }
  return out;
}
var ROUTED_PIECE_MAX_TOKENS = 2e4;
var DETAIL_SPLIT_ABOVE_TOKENS = 1500;
var DETAIL_PIECE_TOKENS = 800;
var DETAIL_MAX_PIECES = 12;
function mergeBucket(bucket, key) {
  const first = bucket[0];
  if (bucket.length === 1) return { ...first, name: key };
  const last = bucket[bucket.length - 1] ?? first;
  const content = bucket.map((b) => b.content).join("\n\n");
  return {
    // only the first piece's made-up heading can open the merged content
    syntheticHeading: first.syntheticHeading,
    name: key,
    file: first.file,
    heading: spanHeading(first.heading, last.heading),
    content,
    tokens: estimateTokens(content),
    triggers: [...new Set(bucket.flatMap((b) => b.triggers))].slice(0, 8),
    sourceStartLine: first.sourceStartLine,
    sourceEndLine: last.sourceEndLine,
    reason: bucket.some((b) => b.reason === "volatile") ? "volatile" : first.reason,
    // The most specific kind wins, the same priority order O2 already reads a mixed bucket in
    // (an episodic entry inside it is the reason a caller would treat the whole piece as a
    // log; a procedural rule still matters even beside plain semantic prose).
    kind: bucket.some((b) => b.kind === "episodic") ? "episodic" : bucket.some((b) => b.kind === "procedural") ? "procedural" : first.kind,
    ...mergedParts(bucket)
  };
}
function foldTinyPieces(alwaysOnBody, routed) {
  const kept = [];
  const folded = [];
  const whole = [];
  let body = alwaysOnBody;
  for (const m of routed) {
    if (m.tokens < PIECE_MIN_TOKENS && !m.generated && m.reason !== "volatile") {
      let content = m.content.trim();
      if (m.parts) {
        const others = [];
        for (const part of m.parts) {
          if (part.kept !== "" && body.includes(part.kept)) {
            body = body.replace(part.kept, () => part.whole.trimEnd());
            whole.push(part.whole);
          } else others.push(part.rest.trim());
        }
        content = others.join("\n\n");
      }
      if (m.syntheticHeading && content.startsWith(m.syntheticHeading)) content = content.slice(m.syntheticHeading.length).trimStart();
      if (content) folded.push(content);
    } else kept.push(m);
  }
  if (folded.length === 0) return { body, kept, whole };
  return { body: `${body.trimEnd()}

${folded.join("\n\n")}
`, kept, whole };
}
var standing = (body) => {
  const { rules, moved } = splitRules(body);
  return [...new Set([...rules, ...moved].map((r) => r.text).concat(ruleTexts(body)))];
};
function placeSource(source, options) {
  const place = (o) => {
    const compiled = compile(source, o);
    const body = hasH1(source) ? compiled.alwaysOnBody : dropSyntheticTitle(compiled.alwaysOnBody, compiled.title);
    const folded = foldTinyPieces(body, mergeByReason(compiled.onDemandFiles));
    return { compiled, body: `${folded.body.trimEnd()}
`, routed: folded.kept, whole: folded.whole };
  };
  const { room, whole, ...own } = options;
  const alone = place(own);
  if (room === void 0 || room >= (options.budget ?? 0)) return alone;
  const rules = standing(whole ? source : alone.body);
  const stay = [];
  for (; ; ) {
    const placed = place({ ...own, room, stay });
    const lost = rules.filter((r) => !placed.body.includes(r) && !stay.includes(r));
    if (lost.length === 0) return rules.every((r) => placed.body.includes(r)) ? placed : alone;
    stay.push(...lost);
  }
}
function movesOrdinary(content, own, room) {
  const cost = listCostFor(1);
  return placeSource(stripGeneratedContent(content), { sourceName: "CLAUDE.md", profileName: "none", budget: Math.max(0, own - cost), room: Math.max(0, room - cost) }).routed.length > 0;
}

export {
  FolderError,
  DEFAULT_INDEX_NAME,
  ALWAYS_ON_DIR_NAME,
  INDEX_WARN_LINES,
  listCostFor,
  PIECE_MIN_TOKENS,
  DEFAULT_HOST_BUDGET,
  BOOKKEEPING_GITIGNORE,
  HOSTS_FILE,
  readSavedReport,
  readSavedHosts,
  planMoves,
  toRel,
  stem,
  normalised,
  eolOf,
  withEol,
  listMdFiles,
  DIFF_MAX_LINES,
  samePath,
  folderCore_exports,
  ROUTED_PIECE_MAX_TOKENS,
  DETAIL_SPLIT_ABOVE_TOKENS,
  DETAIL_PIECE_TOKENS,
  DETAIL_MAX_PIECES,
  placeSource,
  movesOrdinary,
  pieces_exports
};
