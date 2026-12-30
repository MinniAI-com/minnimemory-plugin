/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  RULES,
  discover,
  planFolder,
  readFolderManifest
} from "./chunk-NA5YP6JK.mjs";
import {
  besideAdvice,
  movedRules,
  onlyRulesLine,
  plannedHost,
  projectBudget
} from "./chunk-CAUCB7NM.mjs";
import {
  movesOrdinary
} from "./chunk-6O46ADAM.mjs";
import {
  DEFAULT_CONFIG,
  SEVERITY_ORDER,
  alwaysLoaded
} from "./chunk-M52R3N47.mjs";
import {
  TOKENIZER_ID,
  formatTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  initCommand,
  shellSafe
} from "./chunk-QJ5E5S5T.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/audit/doctor.ts
var doctor_exports = {};
__export(doctor_exports, {
  auditWorkspace: () => auditWorkspace,
  doctor: () => doctor,
  resolveConfig: () => resolveConfig
});
import path from "node:path";
import fs from "node:fs";
function resolveConfig(partial = {}) {
  return { ...DEFAULT_CONFIG, ...partial };
}
function budgetFor(workspace, partial) {
  if (partial.budget !== void 0) return partial.budget;
  const manifest = readFolderManifest(workspace.root);
  const host = manifest?.mode === "folder" ? void 0 : plannedHost(workspace);
  if (host) return projectBudget(workspace, host, manifest).total;
  return manifest?.budget ?? DEFAULT_CONFIG.budget;
}
function overWithNothingToMove(workspace, budget, total) {
  const host = plannedHost(workspace);
  if (!host || total <= budget) return void 0;
  const { own, freshRoom, beside } = projectBudget(workspace, host, workspace.manifest);
  const onlyRules = !movesOrdinary(host.content, own, 0);
  if (!onlyRules) {
    const { manifest } = workspace;
    if (manifest) {
      const besideNow = beside.reduce((n, f) => n + f.tokens, 0);
      if (host.tokens + besideNow > manifest.prefix.after + (manifest.beside ?? besideNow) && movesOrdinary(host.content, own, freshRoom)) return void 0;
    } else {
      try {
        if (!["leave", "nothing"].includes(planFolder(workspace, { oneFolder: true }).verdict)) return void 0;
      } catch {
        return void 0;
      }
    }
  }
  const files = beside.map((f) => ({ file: f.rel }));
  const advice = files.length > 0 ? besideAdvice(files, beside.some((f) => f.kind === "import")) : `shorten ${host.rel}`;
  const over = total - budget;
  return {
    tokens: over,
    onlyRules,
    text: onlyRules ? onlyRulesLine(over, budget, host.rel, advice) : `${formatTokens(over)} over the budget of ${formatTokens(budget)}, and apply has nothing to move out of ${host.rel} at this budget. To get under it, ${advice}, or pass a lower budget.`
  };
}
function selectedRules(config) {
  const only = config.only.map((s) => s.toUpperCase());
  const ignore = config.ignore.map((s) => s.toUpperCase());
  return RULES.filter((rule) => {
    const id = rule.id.toUpperCase();
    if (only.length > 0 && !only.includes(id)) return false;
    if (ignore.includes(id)) return false;
    return true;
  });
}
function sortFindings(findings) {
  return [...findings].sort((a, b) => {
    const sev = SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity];
    if (sev !== 0) return sev;
    if (a.rule !== b.rule) return a.rule.localeCompare(b.rule);
    if (a.file !== b.file) return a.file.localeCompare(b.file);
    return (a.startLine ?? 0) - (b.startLine ?? 0);
  });
}
function auditWorkspace(workspace, partial = {}) {
  const config = resolveConfig({ ...partial, budget: budgetFor(workspace, partial) });
  const findings = [];
  for (const rule of selectedRules(config)) {
    try {
      findings.push(...rule.run({ workspace, config }));
    } catch (err) {
      findings.push({
        rule: rule.id,
        severity: "low",
        message: `rule failed to run: ${err.message}`,
        file: "."
      });
    }
  }
  const deadTwins = new Set(findings.filter((f) => f.rule === "MM015").map((f) => f.file));
  const withoutFolded = deadTwins.size === 0 ? findings : findings.filter((f) => {
    if (f.rule === "MM004") return !deadTwins.has(f.file);
    if (f.rule === "MM005") {
      if (deadTwins.has(f.file)) return false;
      for (const dead of deadTwins) if (f.message.includes(dead)) return false;
      return true;
    }
    return true;
  });
  pointAtMemoryFolder(withoutFolded, workspace);
  const loaded = alwaysLoaded(workspace);
  const total = loaded.reduce((n, f) => n + f.tokens, 0);
  const named = workspace.folderRoot && workspace.manifest ? movedRules(workspace, workspace.manifest, workspace.folderRoot).named : [];
  const overBudget = partial.budget === void 0 && withoutFolded.some((f) => f.rule === "MM001") ? overWithNothingToMove(workspace, config.budget, total) : void 0;
  return {
    workspace,
    findings: sortFindings(overBudget ? withoutFolded.filter((f) => f.rule !== "MM001") : withoutFolded),
    alwaysLoadedTokens: total,
    alwaysLoadedFiles: loaded.length,
    budget: config.budget,
    tokenizer: TOKENIZER_ID,
    ...named.length > 0 ? { movedRules: named } : {},
    ...overBudget ? { overBudget } : {}
  };
}
function folderInit(folder) {
  const target = folder.split(path.sep).join("/");
  return shellSafe(target) ? `\`${initCommand(target)}\`` : `\`${initCommand()}\` from inside ${target}`;
}
function pointAtMemoryFolder(findings, workspace) {
  const add = (f, hint) => {
    f.hint = f.hint ? `${f.hint}; ${hint}` : hint;
  };
  for (const f of findings) {
    if (!f.file.startsWith("(user)/")) continue;
    const abs = workspace.files.find((w) => w.rel === f.file)?.abs;
    const folder = abs ? path.dirname(abs) : void 0;
    if (!folder || !fs.existsSync(path.join(folder, "MEMORY.md"))) continue;
    add(
      f,
      `this file is in a memory folder your user-level CLAUDE.md imports from, which a project apply does not compile; in a terminal run ${folderInit(folder)}, then apply what it prints`
    );
  }
}
function doctor(target, partial = {}, discoverOptions = {}) {
  resolveConfig(partial);
  return auditWorkspace(discover(target, discoverOptions), partial);
}

export {
  resolveConfig,
  auditWorkspace,
  doctor,
  doctor_exports
};
