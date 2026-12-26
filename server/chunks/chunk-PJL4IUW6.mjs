/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  allRouted
} from "./chunk-BE6IBHP7.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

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
  BenchError,
  bounds,
  bounds_exports
};
