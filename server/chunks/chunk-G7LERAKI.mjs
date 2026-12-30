/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  manifestLostState
} from "./chunk-NA5YP6JK.mjs";
import {
  RULE_LINE_MAX_TOKENS
} from "./chunk-UUVPMFLN.mjs";
import {
  MM010_NOT_IMPORTED,
  SEVERITY_ORDER
} from "./chunk-M52R3N47.mjs";
import {
  TOKENIZER_ID,
  formatTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  applyCommand
} from "./chunk-QJ5E5S5T.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/audit/report.ts
var report_exports = {};
__export(report_exports, {
  DISPLAY_LIMIT: () => DISPLAY_LIMIT,
  exitCodeFor: () => exitCodeFor,
  renderHuman: () => renderHuman,
  renderJson: () => renderJson
});
var MSG_WIDTH = 58;
var GUTTER = "         ";
var ANSI = {
  reset: "\x1B[0m",
  dim: "\x1B[2m",
  red: "\x1B[31m",
  yellow: "\x1B[33m",
  blue: "\x1B[34m",
  bold: "\x1B[1m"
};
function paint(text, code, color) {
  return color ? `${code}${text}${ANSI.reset}` : text;
}
function severityColor(s) {
  if (s === "high") return ANSI.red;
  if (s === "med") return ANSI.yellow;
  return ANSI.blue;
}
function wrap(text, width) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (line === "") {
      line = word;
    } else if (line.length + 1 + word.length <= width) {
      line += ` ${word}`;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}
function location(f) {
  if (f.startLine === void 0) return void 0;
  const range = f.endLine !== void 0 && f.endLine !== f.startLine ? `${f.startLine}-${f.endLine}` : `${f.startLine}`;
  return `${f.file}:${range}`;
}
function renderFinding(f, color) {
  const out = [];
  const body = wrap(f.message, MSG_WIDTH);
  const head = body[0] ?? "";
  out.push(
    `  ${paint(f.rule.padEnd(7), ANSI.bold, color)}${head.padEnd(MSG_WIDTH)} ${paint(f.severity, severityColor(f.severity), color)}`
  );
  for (const extra of body.slice(1)) {
    out.push(`${GUTTER}${extra}`);
  }
  const loc = location(f);
  if (loc) out.push(`${GUTTER}${paint(`at ${loc}`, ANSI.dim, color)}`);
  if (f.hint) {
    for (const hintLine of wrap(`-> ${f.hint}`, MSG_WIDTH + 8)) {
      out.push(`${GUTTER}${paint(hintLine, ANSI.dim, color)}`);
    }
  }
  return out;
}
function counts(findings) {
  const c = { high: 0, med: 0, low: 0 };
  for (const f of findings) c[f.severity]++;
  return c;
}
function forReader(f, mcp) {
  if (!mcp || !f.hint) return f;
  const prefix = applyCommand(void 0).replace(/ \.$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return { ...f, hint: f.hint.replace(new RegExp(`${prefix}(?: [^\\n]*?)?(?=  \\(|$)`), "call apply()") };
}
var DISPLAY_LIMIT = 10;
function forDisplay(findings, limit = DISPLAY_LIMIT) {
  const perRule = /* @__PURE__ */ new Map();
  const out = [];
  const hidden = /* @__PURE__ */ new Map();
  for (const f of findings) {
    const n = perRule.get(f.rule) ?? 0;
    perRule.set(f.rule, n + 1);
    if (n < limit) {
      out.push(f);
    } else {
      const rest = hidden.get(f.rule) ?? [];
      rest.push(f);
      hidden.set(f.rule, rest);
    }
  }
  for (const [rule, rest] of hidden) {
    const last = out.filter((f) => f.rule === rule).pop();
    if (!last) continue;
    out.splice(out.lastIndexOf(last) + 1, 0, {
      rule,
      severity: last.severity,
      file: last.file,
      message: `and ${rest.length} more ${rule} finding${rest.length === 1 ? "" : "s"} not shown`,
      hint: "re-run with --json for the full list",
      overflow: true
    });
  }
  return out;
}
function renderHuman(result, config, opts) {
  const { findings } = result;
  const shown = forDisplay(findings, opts.displayLimit ?? DISPLAY_LIMIT);
  const lines = [];
  const color = opts.color;
  lines.push("");
  if (findings.length === 0) {
    lines.push(`  ${paint("no findings", ANSI.blue, color)}`);
  } else if (opts.collapse) {
    const byRule = /* @__PURE__ */ new Map();
    for (const f of findings) byRule.set(f.rule, [...byRule.get(f.rule) ?? [], f]);
    for (const [rule, group] of byRule) {
      const worst = group.reduce((w, f) => SEVERITY_ORDER[f.severity] > SEVERITY_ORDER[w] ? f.severity : w, "low");
      const head = `${group.length} finding${group.length === 1 ? "" : "s"}` + (group.length === 1 ? `: ${group[0]?.message ?? ""}` : "");
      lines.push(`  ${paint(rule.padEnd(7), ANSI.bold, color)}${(wrap(head, MSG_WIDTH)[0] ?? "").padEnd(MSG_WIDTH)} ${paint(worst, severityColor(worst), color)}`);
    }
    lines.push(`${GUTTER}${paint(opts.mcp ? '(format: "json" lists every finding)' : "(--json lists every finding)", ANSI.dim, color)}`);
    if (!opts.ci) lines.push("");
  } else {
    for (const f of shown) {
      lines.push(...renderFinding(forReader(f, opts.mcp), color));
      if (!opts.ci) lines.push("");
    }
  }
  if (!opts.ci && findings.length === 0) lines.push("");
  const c = counts(findings);
  const breakdown = [
    c.high ? `${c.high} high` : "",
    c.med ? `${c.med} med` : "",
    c.low ? `${c.low} low` : ""
  ].filter(Boolean).join(", ");
  const displayed = opts.collapse ? findings.length : shown.filter((f) => !f.overflow).length;
  const truncated = displayed < findings.length ? `, showing ${displayed}` : "";
  const summary = findings.length === 0 ? "  0 findings" : `  ${findings.length} finding${findings.length === 1 ? "" : "s"}${breakdown ? ` (${breakdown})` : ""}${truncated}`;
  lines.push(summary);
  const over = result.alwaysLoadedTokens > result.budget;
  const budgetNote = `budget ${formatTokens(result.budget)}${over ? ", over" : ", within"}`;
  lines.push(
    `  all always-loaded files: ${formatTokens(result.alwaysLoadedTokens)} tokens across ${result.alwaysLoadedFiles} file${result.alwaysLoadedFiles === 1 ? "" : "s"} (${budgetNote})`
  );
  if (result.overBudget && !opts.planSays) lines.push(`  ${result.overBudget.text}`);
  lines.push(paint(`  tokenizer: ${result.tokenizer}, an offline estimate`, ANSI.dim, color));
  const skipped = result.workspace.skippedImports ?? [];
  if (skipped.length > 0) {
    lines.push("");
    lines.push(
      `  ${skipped.length} import${skipped.length === 1 ? "" : "s"} outside this directory not followed, so the total above excludes them:`
    );
    for (const raw of skipped.slice(0, 5)) lines.push(`    ${raw}`);
    if (skipped.length > 5) lines.push(`    and ${skipped.length - 5} more`);
    lines.push("  only this folder and the folders below it are read");
  }
  const sortedFolder = result.workspace.shape === "memory-dir" && result.workspace.manifest !== void 0;
  if (result.workspace.shape === "compiled" || sortedFolder) {
    const onDemandFiles = result.workspace.files.filter((f) => f.kind === "onDemand").length;
    const notImported = findings.filter((f) => f.rule === "MM010" && f.message.endsWith(MM010_NOT_IMPORTED));
    const drift = findings.filter((f) => f.rule === "MM010").length - notImported.length;
    const what = sortedFolder ? "sorted memory folder" : "compiled workspace";
    lines.push("");
    if (result.workspace.oldManifestVersion) {
      lines.push(
        `  old layout: manifest v${result.workspace.oldManifestVersion} (pre-reorganization). Run undo, then apply to compile it into the current layout.`
      );
    } else if (result.workspace.otherBranchBackups) {
      lines.push("  not compiled on this checkout: .minnimemory/original/ holds another branch's backups");
    } else if (result.workspace.manifestLost) {
      lines.push(`  compiled workspace: ${manifestLostState(result.workspace.folderRoot ?? result.workspace.root)}, so drift cannot be checked`);
    } else if (!result.workspace.manifest) {
      lines.push(`  compiled workspace: ${onDemandFiles} routed OnDemandMemory file${onDemandFiles === 1 ? "" : "s"}`);
      lines.push(`  manifest.json unreadable, so drift cannot be checked; re-apply with: ${applyCommand(void 0)}`);
    } else if (drift === 0 && findings.some((f) => f.rule === "MM025")) {
      lines.push(`  ${what}: ${onDemandFiles} routed OnDemandMemory file${onDemandFiles === 1 ? "" : "s"}`);
      lines.push(
        "  no file changed since the last apply, but some rules do not load every session (MM025). " + (opts.mcp ? "Call apply() to put them back." : `Put them back with: ${applyCommand(void 0, result.workspace.folderRoot ?? result.workspace.root)}`)
      );
    } else if (drift === 0) {
      lines.push(`  ${what}: ${onDemandFiles} routed OnDemandMemory file${onDemandFiles === 1 ? "" : "s"}`);
      lines.push("  no drift since the last apply: every compiled file matches the manifest. Nothing to re-apply.");
    } else if (result.workspace.hostChange?.kind === "pointer-broken") {
      const { host, compiled } = result.workspace.hostChange;
      lines.push(`  ${what}: ${onDemandFiles} routed OnDemandMemory file${onDemandFiles === 1 ? "" : "s"}`);
      lines.push(`  drift: ${host} no longer points at the compiled ${compiled} (MM010). A re-apply does not fix this; the finding above says what does.`);
    } else {
      lines.push(`  ${what}: ${onDemandFiles} routed OnDemandMemory file${onDemandFiles === 1 ? "" : "s"}`);
      lines.push(
        `  drift: ${drift} file${drift === 1 ? "" : "s"} changed since the last apply (MM010). ` + (opts.mcp ? "Call apply() to re-apply." : `Re-apply with: ${applyCommand(void 0, result.workspace.folderRoot ?? result.workspace.root)}`)
      );
    }
    lines.push(...movedRuleLines(result.movedRules ?? [], opts.mcp));
    if (notImported.length > 0) {
      const names = notImported.map((f) => f.file).join(", ");
      lines.push(
        `  not loaded: ${notImported.length} AlwaysOnMemory file${notImported.length === 1 ? "" : "s"} no file Claude Code loads imports now (${names}; MM010). A re-apply does not change this; put the import back, or move the file to OnDemandMemory/ and list it.`
      );
    }
  }
  lines.push("");
  return lines.join("\n");
}
var MOVED_RULES_SHOWN = 5;
var oneLine = (text, max) => {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > max ? `${line.slice(0, max - 3)}...` : line;
};
var WHY_MOVED = {
  long: `over ${RULE_LINE_MAX_TOKENS} tokens`,
  table: "in a table",
  budget: "past the budget",
  log: "under a log or status heading, or a dated line",
  dated: "with a date, a checkbox or a status phrase"
};
function movedRuleLines(rules, mcp = false) {
  if (rules.length === 0) return [];
  const one = rules.length === 1;
  const out = [`  ${rules.length} rule${one ? "" : "s"} load${one ? "s" : ""} only when ${one ? "its" : "their"} file is opened:`];
  const shown = [...rules.filter((r) => r.why !== "dated"), ...rules.filter((r) => r.why === "dated")].slice(0, MOVED_RULES_SHOWN);
  for (const r of shown) out.push(`    ${r.file}:${r.line}  ${oneLine(r.text, 80)} (${WHY_MOVED[r.why]})`);
  if (rules.length > MOVED_RULES_SHOWN) out.push(`    and ${rules.length - MOVED_RULES_SHOWN} more (${mcp ? 'format: "json"' : "--json"} lists every one)`);
  out.push("    to keep one loaded, move it into the always-loaded file as a short line of its own, with no date");
  return out;
}
function renderJson(result, config) {
  return JSON.stringify(
    {
      tokenizer: TOKENIZER_ID,
      root: result.workspace.root,
      shape: result.workspace.shape,
      budget: result.budget,
      alwaysLoadedTokens: result.alwaysLoadedTokens,
      alwaysLoadedFiles: result.alwaysLoadedFiles,
      counts: counts(result.findings),
      findings: result.findings,
      ...result.overBudget ? { overBudget: result.overBudget } : {},
      ...result.movedRules ? { movedRules: result.movedRules.map((r) => ({ ...r, text: oneLine(r.text, 160) })) } : {}
    },
    null,
    2
  );
}
function exitCodeFor(findings, failOn) {
  const threshold = SEVERITY_ORDER[failOn];
  return findings.some((f) => SEVERITY_ORDER[f.severity] >= threshold) ? 1 : 0;
}

export {
  renderHuman,
  renderJson,
  exitCodeFor,
  report_exports
};
