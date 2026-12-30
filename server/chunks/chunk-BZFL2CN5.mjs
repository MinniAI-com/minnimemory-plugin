/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  renderHuman,
  renderJson
} from "./chunk-G7LERAKI.mjs";
import {
  auditWorkspace,
  resolveConfig
} from "./chunk-AVYEQD72.mjs";
import {
  codexChainFolders,
  currentTraits,
  discover,
  folderPlanSummary,
  isUtf16,
  planFolder,
  renderFolderPlan,
  traitsOrNone
} from "./chunk-NA5YP6JK.mjs";
import {
  FolderError
} from "./chunk-6O46ADAM.mjs";
import {
  formatTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  hostLabel,
  pathKey
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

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
  const budgetHeadline = over ? `always-loaded ${formatTokens(measured.alwaysLoadedTokens)} tokens, ${formatTokens(measured.alwaysLoadedTokens - measured.budget)} over the ${formatTokens(measured.budget)} you asked for` + (plan ? `; the plan below brings it to ${formatTokens(plan.after + (plan.beside?.tokens ?? 0))}` : "") : void 0;
  const extra = budgetHeadline ? { budgetHeadline } : {};
  if (workspace.shape === "compiled" && !workspace.manifestLost && !workspace.otherBranchBackups) {
    const drifted = audit.findings.some((f) => f.rule === "MM010" || f.rule === "MM025");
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
  const planSays = preview.kind === "plan" && preview.plan.verdict !== "nothing" && preview.plan.beside !== void 0 && preview.plan.after + preview.plan.beside.tokens > preview.plan.budget;
  const audit = renderHuman(preview.audit, preview.config, { color: options.color, ci: options.ci, displayLimit: options.displayLimit, mcp: options.mcp, collapse, planSays });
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
  planUnavailableReason,
  buildPreview,
  renderPreviewText,
  renderPreviewJson,
  preview_exports
};
