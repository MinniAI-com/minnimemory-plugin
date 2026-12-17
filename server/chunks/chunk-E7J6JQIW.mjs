/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  directCliPath
} from "./chunk-7IU5XI6E.mjs";
import {
  allRouted
} from "./chunk-N22PUVSB.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/commands.ts
var commands_exports = {};
__export(commands_exports, {
  NPX: () => NPX,
  applyCommand: () => applyCommand,
  cliInvocation: () => cliInvocation,
  doctorCommand: () => doctorCommand,
  initCommand: () => initCommand,
  installCommand: () => installCommand,
  runFromNote: () => runFromNote,
  shellSafe: () => shellSafe,
  shellWord: () => shellWord,
  undoCommand: () => undoCommand
});
var NPX = "npx -y minnimemory";
function cliInvocation(argv1 = process.argv[1]) {
  const direct = directCliPath(argv1);
  return direct && shellSafe(direct) ? `node "${direct}"` : NPX;
}
var BARE = /^[\p{L}\p{N}_./:-][\p{L}\p{N}_./:~-]*$/u;
var NEVER_PLAIN = /[$`"%!\u0000-\u001f\u007f]/;
function shellSafe(target) {
  return !NEVER_PLAIN.test(target);
}
function shellWord(arg) {
  if (!shellSafe(arg)) return void 0;
  return BARE.test(arg) ? arg : `"${arg}"`;
}
function quoted(target) {
  if (!shellSafe(target)) return void 0;
  const slashed = target.replace(/\\/g, "/");
  const t = slashed.startsWith("-") ? `./${slashed}` : slashed;
  return BARE.test(t) ? t : `"${t}"`;
}
function withTarget(command, target) {
  if (!target || target === ".") return `${command} .`;
  return `${command} ${quoted(target) ?? "."}`;
}
function runFromNote(target) {
  if (!target || target === "." || shellSafe(target)) return void 0;
  return 'run it from inside that folder: its path holds a character a shell would act on ($, `, ", % or !), so the command does not name it';
}
function applyCommand(hash, target, options = {}) {
  const cli = cliInvocation();
  const parts = [hash ? `${cli} apply --plan ${hash}` : `${cli} apply`];
  if (options.budget !== void 0) parts.push(`--budget ${options.budget}`);
  if (options.force) parts.push("--force");
  if (options.flags) parts.push(...options.flags.filter((f) => f.length > 0));
  for (const h of options.loaded ?? []) {
    const q = quoted(h);
    if (q !== void 0) parts.push(`--loaded ${q}`);
  }
  if (options.memoryDir) {
    const q = quoted(options.memoryDir);
    if (q !== void 0) parts.push(`--memory-dir ${q}`);
  }
  return withTarget(parts.join(" "), target);
}
function undoCommand(target, options = {}) {
  return withTarget(`${cliInvocation()} undo${options.force ? " --force" : ""}`, target);
}
function installCommand(flags = []) {
  return [`${NPX} install`, ...flags].join(" ");
}
function initCommand(target) {
  return withTarget(`${cliInvocation()} init`, target);
}
function doctorCommand(target) {
  return withTarget(`${cliInvocation()} doctor`, target);
}

// src/audit/bounds.ts
var bounds_exports = {};
__export(bounds_exports, {
  BenchError: () => BenchError,
  bounds: () => bounds
});
var BenchError = class extends Error {
};
function bounds(manifest, turns) {
  if (!Number.isInteger(turns) || turns < 1) {
    throw new BenchError(`--turns must be a positive whole number (got ${turns})`);
  }
  const baselinePerTurn = manifest.prefix.before;
  const compiledPerTurn = manifest.prefix.after;
  const totalOnDemandTokens = allRouted(manifest).reduce((n, m) => n + m.tokens, 0);
  const baselineTotal = baselinePerTurn * turns;
  const bestCaseTotal = compiledPerTurn * turns;
  const worstCaseTotal = (compiledPerTurn + totalOnDemandTokens) * turns;
  return {
    turns,
    baselinePerTurn,
    compiledPerTurn,
    baselineTotal,
    bestCaseTotal,
    worstCaseTotal,
    bestCaseSaving: baselineTotal - bestCaseTotal,
    worstCaseSaving: baselineTotal - worstCaseTotal,
    breakEvenCarriedTokens: baselinePerTurn - compiledPerTurn,
    totalOnDemandTokens
  };
}

export {
  cliInvocation,
  shellSafe,
  runFromNote,
  applyCommand,
  undoCommand,
  initCommand,
  commands_exports,
  BenchError,
  bounds,
  bounds_exports
};
