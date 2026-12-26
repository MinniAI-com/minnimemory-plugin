/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  loadOnDemandContent
} from "./chunk-EQJ7TUU7.mjs";
import {
  BenchError,
  bounds
} from "./chunk-PJL4IUW6.mjs";
import {
  buildSearchIndex,
  rankOnDemandFiles,
  rankUnits,
  selectUnits,
  unitsOf
} from "./chunk-5AJYHFWG.mjs";
import {
  allRouted
} from "./chunk-BE6IBHP7.mjs";
import {
  formatTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/bench/bench.ts
var bench_exports = {};
__export(bench_exports, {
  BenchError: () => BenchError,
  bounds: () => bounds,
  model: () => model,
  parseWorkload: () => parseWorkload,
  readWorkload: () => readWorkload
});
import fs from "node:fs";
function parseWorkload(content) {
  return content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== "" && !l.startsWith("#"));
}
function readWorkload(file) {
  let content;
  try {
    content = fs.readFileSync(file, "utf8");
  } catch {
    throw new BenchError(`cannot read workload file: ${file}`);
  }
  const tasks = parseWorkload(content);
  if (tasks.length === 0) {
    throw new BenchError(`workload file has no tasks: ${file}
  one task description per line, # for comments`);
  }
  return tasks;
}
function unitId(u) {
  return `${u.onDemandFile}:${u.startLine}`;
}
function unitLabel(u) {
  return `${u.onDemandFile} > ${u.heading}`;
}
function buildIndex(manifest, root) {
  const units = allRouted(manifest).flatMap(
    (m) => unitsOf({ name: m.name, file: m.file }, loadOnDemandContent(root, m.file))
  );
  return buildSearchIndex(units, new Map(allRouted(manifest).map((m) => [m.name, m.triggers])));
}
function model(manifest, tasks, options = {}) {
  const index = options.root ? buildIndex(manifest, options.root) : void 0;
  const unit = index ? "section" : "file";
  const carried = /* @__PURE__ */ new Set();
  const tokensOf = /* @__PURE__ */ new Map();
  const labelOf = /* @__PURE__ */ new Map();
  const onDemandFileOf = /* @__PURE__ */ new Map();
  for (const m of allRouted(manifest)) {
    tokensOf.set(m.name, m.tokens);
    labelOf.set(m.name, m.name);
    onDemandFileOf.set(m.name, m.name);
  }
  if (index) {
    for (const u of index.units) {
      tokensOf.set(unitId(u), u.tokens);
      labelOf.set(unitId(u), unitLabel(u));
      onDemandFileOf.set(unitId(u), u.onDemandFile);
    }
  }
  const turns = [];
  let unroutedTurns = 0;
  tasks.forEach((task, i) => {
    const matched = index ? selectUnits(rankUnits(index, task)).map((r) => unitId(r.unit)) : rankOnDemandFiles(manifest, task).filter((r) => r.score > 0).map((m) => m.name);
    if (matched.length === 0) unroutedTurns++;
    const opened2 = matched.filter((id) => !carried.has(id));
    for (const id of opened2) carried.add(id);
    const carriedTokens2 = [...carried].reduce((n, id) => n + (tokensOf.get(id) ?? 0), 0);
    turns.push({
      turn: i + 1,
      task,
      opened: opened2.map((id) => labelOf.get(id) ?? id),
      carried: [...carried].map((id) => labelOf.get(id) ?? id),
      compiledTokens: manifest.prefix.after + carriedTokens2,
      baselineTokens: manifest.prefix.before
    });
  });
  const compiledTotal = turns.reduce((n, t) => n + t.compiledTokens, 0);
  const baselineTotal = turns.reduce((n, t) => n + t.baselineTokens, 0);
  const touchedOnDemandFiles = new Set([...carried].map((id) => onDemandFileOf.get(id) ?? id));
  const opened = allRouted(manifest).map((m) => m.name).filter((n) => touchedOnDemandFiles.has(n));
  const carriedTokens = [...carried].reduce((n, id) => n + (tokensOf.get(id) ?? 0), 0);
  const steadyStatePerTurn = manifest.prefix.after + carriedTokens;
  const steadyStateGainPerTurn = manifest.prefix.before - steadyStatePerTurn;
  const saving = baselineTotal - compiledTotal;
  let breakEvenTurn;
  if (saving >= 0) {
    breakEvenTurn = turns.findIndex((_, i) => {
      const upTo = turns.slice(0, i + 1);
      return upTo.reduce((n, t) => n + t.baselineTokens - t.compiledTokens, 0) >= 0;
    });
    breakEvenTurn = breakEvenTurn >= 0 ? breakEvenTurn + 1 : void 0;
  } else if (steadyStateGainPerTurn > 0) {
    breakEvenTurn = turns.length + Math.ceil(-saving / steadyStateGainPerTurn);
  }
  return {
    unit,
    turns,
    baselineTotal,
    compiledTotal,
    saving,
    savingPct: baselineTotal === 0 ? 0 : saving / baselineTotal * 100,
    onDemandOpened: opened,
    onDemandNeverOpened: allRouted(manifest).map((m) => m.name).filter((n) => !touchedOnDemandFiles.has(n)),
    unroutedTurns,
    steadyStatePerTurn,
    steadyStateGainPerTurn,
    breakEvenTurn
  };
}

// src/bench/benchReport.ts
var benchReport_exports = {};
__export(benchReport_exports, {
  renderBounds: () => renderBounds,
  renderModel: () => renderModel,
  renderNoWorkload: () => renderNoWorkload
});
function pct(part, whole) {
  if (whole === 0) return "0.0%";
  return `${(part / whole * 100).toFixed(1)}%`;
}
function signed(n) {
  return n >= 0 ? `saves ${formatTokens(n)}` : `costs ${formatTokens(-n)} more`;
}
function renderBounds(b, tokenizer) {
  const out = [""];
  out.push(`  exact, over ${formatTokens(b.turns)} turns. No workload, no assumptions.`);
  out.push("");
  out.push(`    original memory file      ${formatTokens(b.baselinePerTurn).padStart(8)} tokens per turn`);
  out.push(`    compiled always-loaded    ${formatTokens(b.compiledPerTurn).padStart(8)} tokens per turn`);
  out.push(`    OnDemandMemory, all of it   ${formatTokens(b.totalOnDemandTokens).padStart(8)} tokens, on demand`);
  out.push("");
  out.push(`    best case, no OnDemandMemory file ever opened`);
  out.push(
    `      ${formatTokens(b.baselineTotal)} -> ${formatTokens(b.bestCaseTotal)} tokens, ${signed(b.bestCaseSaving)} (${pct(b.bestCaseSaving, b.baselineTotal)})`
  );
  out.push("");
  out.push(`    worst case, every OnDemandMemory file opened on turn 1 and carried`);
  out.push(
    `      ${formatTokens(b.baselineTotal)} -> ${formatTokens(b.worstCaseTotal)} tokens, ${signed(b.worstCaseSaving)}`
  );
  out.push("");
  out.push(`    break-even: ${formatTokens(b.breakEvenCarriedTokens)} tokens of OnDemandMemory can sit in`);
  out.push(`    context from turn 1 to the end and come out even. Past that the compiled`);
  out.push(`    shape costs more than the file it replaced.`);
  out.push("");
  out.push(`  tokenizer: ${tokenizer}, an offline estimate`);
  out.push("");
  return out.join("\n");
}
function renderModel(m, tokenizer) {
  const out = [""];
  const turns = m.turns.length;
  out.push(`  MODEL, not a measurement. ${formatTokens(turns)} turns from the workload you supplied.`);
  out.push(
    m.unit === "section" ? `  routed at section level, as recall() does: a hit carries the section, not the file.` : `  routed at file level, as an agent reading a whole file the OnDemandMemory list named would.`
  );
  out.push("");
  out.push(
    `    memory tokens over the session   ${formatTokens(m.baselineTotal)} -> ${formatTokens(m.compiledTotal)}`
  );
  out.push(`    ${signed(m.saving)}${m.saving >= 0 ? ` (${m.savingPct.toFixed(1)}%)` : ""}`);
  out.push("");
  if (m.onDemandOpened.length > 0) {
    out.push(`    opened and carried (${m.onDemandOpened.length}):`);
    for (const name of m.onDemandOpened) out.push(`      ${name}`);
    out.push("");
  }
  if (m.onDemandNeverOpened.length > 0) {
    out.push(`    never opened (${m.onDemandNeverOpened.length}) - this is where the saving comes from:`);
    for (const name of m.onDemandNeverOpened) out.push(`      ${name}`);
    out.push("");
  }
  out.push(`    one more turn, once everything this workload opens is in context:`);
  out.push(
    `      ${formatTokens(m.steadyStatePerTurn)} vs ${formatTokens(m.turns[0]?.baselineTokens ?? 0)} baseline, ${m.steadyStateGainPerTurn >= 0 ? `saves ${formatTokens(m.steadyStateGainPerTurn)}` : `costs ${formatTokens(-m.steadyStateGainPerTurn)} more`} per turn`
  );
  out.push("");
  if (m.saving < 0 && m.steadyStateGainPerTurn <= 0) {
    out.push(`    this workload never breaks even. The OnDemandMemory files it opens are large enough that`);
    out.push(`    carrying them costs more every turn than the original file did, so a longer`);
    out.push(`    session loses more, not less. Splitting differently, or not compiling this`);
    out.push(`    file at all, is the honest answer here.`);
    out.push("");
  } else if (m.saving < 0 && m.breakEvenTurn !== void 0) {
    out.push(
      `    behind by ${formatTokens(-m.saving)} at turn ${formatTokens(m.turns.length)}, recovering ${formatTokens(m.steadyStateGainPerTurn)} per turn:`
    );
    out.push(`    breaks even around turn ${formatTokens(m.breakEvenTurn)} if nothing further opens.`);
    out.push("");
  } else if (m.saving >= 0 && m.breakEvenTurn !== void 0) {
    out.push(`    ahead from turn ${formatTokens(m.breakEvenTurn)} onward.`);
    out.push("");
  }
  if (m.unroutedTurns > 0) {
    out.push(
      `    ${formatTokens(m.unroutedTurns)} of ${formatTokens(turns)} turns matched no OnDemandMemory file at all.`
    );
    out.push(`    Those turns are cheap here, but a real agent may have needed something and`);
    out.push(`    not been routed to it. Check them before trusting the total.`);
    out.push("");
  }
  out.push(`  what this number is conditional on:`);
  out.push(`    - your workload being what a real session looks like. It is your file;`);
  out.push(`      the tool cannot tell whether it is representative.`);
  if (m.unit === "section") {
    out.push(`    - every section recall() returns being carried for the rest of the session,`);
    out.push(`      up to its token cap per turn. A real agent may widen with outline() or`);
    out.push(`      read the whole file anyway.`);
  } else {
    out.push(`    - every OnDemandMemory file whose triggers match being opened in full. A real`);
    out.push(`      agent may read one and stop, or ignore one the list offered.`);
  }
  out.push(`    - memory tokens only. Reasoning, tool results and conversation are excluded`);
  out.push(`      from both sides, so this ratio is not a session bill.`);
  out.push("");
  out.push(`  For observed usage against a live agent, measure a real multi-turn session with`);
  out.push(`  and without the compile. That is the only path allowed to call a number measured.`);
  out.push("");
  out.push(`  tokenizer: ${tokenizer}, an offline estimate`);
  out.push("");
  return out.join("\n");
}
function renderNoWorkload() {
  return [
    "",
    "  No workload given, so only the exact bounds above are available.",
    "",
    "  A session number needs a workload: a file with one task description per line,",
    "  describing what you actually do in this repo.",
    "",
    "    minnimemory bench --workload tasks.txt",
    "",
    "  minnimemory ships no default task list on purpose. A number produced from tasks",
    "  the tool invented for itself would say more about the tool than about your repo.",
    ""
  ].join("\n");
}

export {
  readWorkload,
  model,
  bench_exports,
  renderBounds,
  renderModel,
  renderNoWorkload,
  benchReport_exports
};
