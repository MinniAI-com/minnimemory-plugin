/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  RULES,
  discover,
  readFolderManifest
} from "./chunk-WSFI2GPJ.mjs";
import {
  rulesInMoved
} from "./chunk-KJFT6Q5I.mjs";
import {
  defaultHostBudget
} from "./chunk-GUNIQAIF.mjs";
import {
  DEFAULT_CONFIG,
  SEVERITY_ORDER,
  alwaysLoaded,
  loadedBeside
} from "./chunk-BE6IBHP7.mjs";
import {
  TOKENIZER_ID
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
  const compiledAt = readFolderManifest(workspace.root)?.budget;
  if (compiledAt !== void 0) return compiledAt;
  const host = workspace.files.find((f) => f.kind === "host" && f.alwaysLoaded);
  const target = workspace.pointerTarget ? workspace.files.find((f) => path.relative(workspace.root, f.abs).split(path.sep).join("/") === workspace.pointerTarget) : void 0;
  const measured = target ?? host;
  if (measured && workspace.shape !== "memory-dir") return defaultHostBudget(measured.tokens + loadedBeside(workspace, measured).reduce((n, f) => n + f.tokens, 0));
  return DEFAULT_CONFIG.budget;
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
  const named = workspace.folderRoot && workspace.manifest ? rulesInMoved(workspace.folderRoot, workspace.manifest).named : [];
  return {
    workspace,
    findings: sortFindings(withoutFolded),
    alwaysLoadedTokens: loaded.reduce((n, f) => n + f.tokens, 0),
    alwaysLoadedFiles: loaded.length,
    budget: config.budget,
    tokenizer: TOKENIZER_ID,
    ...named.length > 0 ? { movedRules: named } : {}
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
