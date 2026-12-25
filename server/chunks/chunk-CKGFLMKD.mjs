/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  auditWorkspace,
  resolveConfig
} from "./chunk-FJPNV5VR.mjs";
import {
  codexChainFolders,
  currentTraits,
  discover,
  folderPlanSummary,
  isUtf16,
  manifestLostState,
  planFolder,
  renderFolderPlan,
  traitsOrNone
} from "./chunk-ZQF3BW3Q.mjs";
import {
  applyCommand
} from "./chunk-PCIRY6CA.mjs";
import {
  FolderError
} from "./chunk-PHTLHD6D.mjs";
import {
  hostLabel,
  pathKey
} from "./chunk-S5PNDCM3.mjs";
import {
  MM010_NOT_IMPORTED,
  SEVERITY_ORDER,
  TOKENIZER_ID,
  formatTokens
} from "./chunk-N22PUVSB.mjs";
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
      findings: result.findings
    },
    null,
    2
  );
}
function exitCodeFor(findings, failOn) {
  const threshold = SEVERITY_ORDER[failOn];
  return findings.some((f) => SEVERITY_ORDER[f.severity] >= threshold) ? 1 : 0;
}

// src/workspace/preview.ts
var preview_exports = {};
__export(preview_exports, {
  buildPreview: () => buildPreview,
  planUnavailableReason: () => planUnavailableReason,
  renderHosts: () => renderHosts,
  renderPreviewJson: () => renderPreviewJson,
  renderPreviewText: () => renderPreviewText
});
import path from "node:path";
function planUnavailableReason(err) {
  return err.message.split("\n")[0] ?? err.message;
}
function buildPreview(target, options = {}) {
  const workspace = discover(target, options.discover);
  let plan;
  let unavailable;
  try {
    plan = planFolder(workspace, { budget: options.budget, profileName: options.profileName, episodicJson: options.episodicJson });
  } catch (err) {
    if (!(err instanceof FolderError)) throw err;
    unavailable = planUnavailableReason(err);
  }
  const asked = {
    budget: options.budget ?? (plan?.mode === "folder" ? plan.budget : void 0),
    only: options.only ?? [],
    ignore: options.ignore ?? [],
    failOn: options.failOn,
    ...options.policy ? { policy: options.policy } : {}
  };
  const measured = auditWorkspace(workspace, asked);
  const config = resolveConfig({ ...asked, budget: measured.budget });
  const over = options.budget !== void 0 && options.budgetFromPolicy !== true ? measured.findings.find((f) => f.rule === "MM001") : void 0;
  const audit = over ? { ...measured, findings: measured.findings.filter((f) => f !== over) } : measured;
  const budgetHeadline = over ? `always-loaded ${formatTokens(measured.alwaysLoadedTokens)} tokens, ${formatTokens(measured.alwaysLoadedTokens - measured.budget)} over the ${formatTokens(measured.budget)} you asked for` + (plan ? `; the plan below brings it to ${formatTokens(plan.after)}` : "") : void 0;
  const extra = budgetHeadline ? { budgetHeadline } : {};
  if (workspace.shape === "compiled" && !workspace.manifestLost && !workspace.otherBranchBackups) {
    const drifted = audit.findings.some((f) => f.rule === "MM010");
    if (!drifted && options.force !== true) {
      return { kind: "nothing", workspace, audit, config, note: "nothing to apply: no drift since the last apply", ...extra };
    }
  }
  if (!plan) return { kind: "unavailable", workspace, audit, config, note: unavailable ?? "no plan", ...extra };
  if (workspace.shape === "memory-dir" && !workspace.reported) {
    return {
      kind: "unavailable",
      workspace,
      audit,
      config,
      ...extra,
      note: "apply would refuse: nothing reported the files Claude Code loads, so an import of this folder's files from outside it could break. Report them first: in Claude Code the agent passes loaded to init; in a terminal, init with --from-log or --loaded <path> for each file. If nothing outside this folder loads it, init and apply with --only-this-folder."
    };
  }
  return { kind: "plan", workspace, audit, config, plan, ...extra };
}
function renderHosts(ws, mcp) {
  const lines = [""];
  const hosts = ws.hosts ?? [];
  const isFolder = ws.shape === "memory-dir" || ws.hosts !== void 0;
  const show = (p) => p.split(path.sep).join("/");
  const how = {
    import: "imports from this folder",
    mention: "names this folder by path"
  };
  const from = {
    agent: "reported by the agent",
    terminal: "given with --loaded",
    log: "from Claude Code's load log",
    saved: "saved by the last apply"
  };
  if (ws.reported) {
    const saved = ws.reported.source === "saved";
    const by = saved && ws.reported.savedBy === "init" ? "saved by init" : saved && ws.reported.savedBy === "repo" ? "from the record in .minnimemory/discovery.json" : from[ws.reported.source];
    lines.push(`  files ${hostLabel(ws.host ?? "claude")} loads this session: ${ws.reported.files.length}, ${by}`);
  }
  if (hosts.length > 0) {
    lines.push(`  loaded with this folder, counted above (${hosts.length} file${hosts.length === 1 ? "" : "s"} outside it):`);
    for (const h of hosts) {
      const what = h.via ? `loads ${path.basename(h.via)}, which ${h.link === "import" ? "imports from" : "names"} this folder` : how[h.link];
      lines.push(`    ${h.rel}  ${what}  (${show(h.abs)})`);
    }
  }
  const list = (head, items) => {
    if (!items || items.length === 0) return;
    lines.push(`  ${head}:`);
    for (const i of items.slice(0, 10)) lines.push(`    ${show(i)}`);
    if (items.length > 10) lines.push(`    and ${items.length - 10} more`);
  };
  const chainDirs = traitsOrNone(ws.host)?.chainLoaded && !ws.reported?.onlyThisFolder ? codexChainFolders(ws.root).map((d) => pathKey(d)) : [];
  const onChain = (f) => chainDirs.includes(pathKey(path.dirname(path.resolve(f))));
  list("on this session's chain, planned with this folder", ws.notLinked?.filter(onChain));
  list("loaded this session but not linked to this folder (not counted)", ws.notLinked?.filter((f) => !onChain(f)));
  list("reported as loaded, but no line loads it (not counted)", ws.reportedNotLoaded);
  list("a reported file's line loads it, but it was not reported (counted)", ws.loadedNotReported);
  list("imported by a reported file, but not reported itself, so not read", ws.unreportedImports);
  list("a line in this file loads the folder, but it was not reported (counted, its import is rewritten)", ws.unreportedHosts);
  if (isFolder && !ws.reported) {
    lines.push(
      mcp ? '  nothing was reported, so no file outside this folder was read: call again with loaded set to the files Claude Code shows as loaded in your context (each "Contents of <path>") and your auto memory folder.' : "  nothing was reported, so no file outside this folder was read. Give the files Claude Code loads: run from Claude Code (the agent passes them), or add --from-log (Claude Code's own load log for this folder), or --loaded <path> for each file."
    );
  }
  for (const gone of ws.hostsMissing ?? []) lines.push(`  a saved file is gone and is not counted: ${show(gone)}`);
  const utf16 = [.../* @__PURE__ */ new Set([...ws.files.map((f) => f.abs), ...ws.reported?.files ?? []])].filter(isUtf16);
  list("saved as UTF-16: Claude Code reads it as plain text and does not follow its @ imports, so they never load; save it as UTF-8", utf16);
  const chainHost = traitsOrNone(ws.host);
  lines.push(
    chainHost?.chainLoaded && pathKey(path.resolve(ws.root)) === pathKey(path.resolve(chainHost.configFolder())) ? "  covers: your user AGENTS.md, which Codex loads in every session of every project." : chainHost?.chainLoaded && !ws.reported?.onlyThisFolder ? "  covers: every AGENTS.md a session started here loads (your user file, the git root's and this folder's): one apply writes them all, and one undo puts them all back." : chainHost?.chainLoaded ? `  covers: this folder only (the report said nothing outside it loads it); the user AGENTS.md under ${chainHost.configFolder().split(path.sep).join("/")} loads in every session too (the map counts it): to work on it, run init on that folder.` : isFolder ? "  covers: this folder and the files listed above; Claude Code may also load user rules and parent-folder files that this total leaves out." : "  covers: this folder only; Claude Code may also load your user CLAUDE.md, user rules and parent-folder files that this total leaves out."
  );
  lines.push("");
  return lines.join("\n");
}
function renderPreviewText(preview, options) {
  const nothing = preview.kind === "nothing" || preview.kind === "plan" && preview.plan.verdict === "nothing";
  const collapse = options.mcp === true && nothing;
  const audit = renderHuman(preview.audit, preview.config, { color: options.color, ci: options.ci, displayLimit: options.displayLimit, mcp: options.mcp, collapse });
  const plan = preview.kind === "plan" ? renderFolderPlan(preview.plan, { write: false, applyCommand: options.applyCommand, diff: options.diff, target: options.target, flags: options.flags, mcp: options.mcp }) : `
  ${preview.note}

`;
  const hosts = renderHosts(preview.workspace, options.mcp === true);
  const headline = preview.budgetHeadline ? `
  ${preview.budgetHeadline}
` : "";
  const hookOff = currentTraits().hookOffNote(preview.workspace.root);
  const hook = hookOff ? `  ${hookOff}

` : "";
  return collapse ? [headline, plan, audit, hosts, hook].join("") : [headline, audit, hosts, plan, hook].join("");
}
function renderPreviewJson(preview, target, flags) {
  const doctor = JSON.parse(renderJson(preview.audit, preview.config));
  const plan = preview.kind === "plan" ? folderPlanSummary(preview.plan, target, flags) : { note: preview.note };
  return JSON.stringify({ doctor, plan, ...preview.budgetHeadline ? { budgetHeadline: preview.budgetHeadline } : {} }, null, 2);
}

export {
  renderHuman,
  renderJson,
  exitCodeFor,
  report_exports,
  planUnavailableReason,
  buildPreview,
  renderPreviewText,
  renderPreviewJson,
  preview_exports
};
