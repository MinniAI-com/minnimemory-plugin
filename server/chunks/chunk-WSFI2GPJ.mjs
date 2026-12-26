/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  creationDiff,
  lineDelta,
  unifiedDiff
} from "./chunk-USQYEEL4.mjs";
import {
  repoRecordContent,
  repoRecordPath
} from "./chunk-PCS7L2LZ.mjs";
import {
  CODEX_HOST_FILES,
  codexFileIn,
  codexLoadedFiles,
  codexMemoriesDir,
  codexNestedFiles,
  codexProjectRoot,
  codexUserHostFile,
  inCodexMemories,
  readCodexConfig,
  readLoadLog
} from "./chunk-IPNLJRP5.mjs";
import {
  MAX_WALK_DEPTH,
  MAX_WALK_DIRS,
  claudeLoadedFiles,
  isFile
} from "./chunk-66Y7UIV3.mjs";
import {
  bannedFindings,
  cutHook,
  cutIndexLine,
  cutIndexLines,
  cutsARule,
  hookText,
  normalize,
  requiredPresent,
  rewriteLinks,
  rulesInMoved,
  withoutTargets
} from "./chunk-KJFT6Q5I.mjs";
import {
  ALWAYS_ON_DIR_NAME,
  BOOKKEEPING_GITIGNORE,
  DEFAULT_HOST_BUDGET,
  DEFAULT_INDEX_NAME,
  DIFF_MAX_LINES,
  FOLDER_LIST_BASE_COST,
  FolderError,
  HOSTS_FILE,
  INDEX_WARN_LINES,
  LIST_LINE_COST,
  PIECE_MIN_TOKENS,
  ROUTED_PER_SOURCE_GUESS,
  eolOf,
  listMdFiles,
  normalised,
  planMoves,
  readSavedHosts,
  readSavedReport,
  samePath,
  stem,
  toRel,
  withEol
} from "./chunk-GDEX2WPM.mjs";
import {
  readUsage,
  summarizeUsage
} from "./chunk-RDOEKF6O.mjs";
import {
  bounds
} from "./chunk-PJL4IUW6.mjs";
import {
  COMPILED_DIR_NAME,
  GRAPH_FILE_NAME,
  KEEP_SHARE,
  ON_DEMAND_DIR_NAME,
  RANGED_READ_TOKENS,
  READS_PER_TASK,
  TURNS_PER_TASK,
  compile,
  defaultHostBudget,
  driftHash,
  hash,
  mergedParts,
  spanHeading
} from "./chunk-GUNIQAIF.mjs";
import {
  RULE_LINE_MAX_TOKENS,
  ruleTexts,
  splitRules
} from "./chunk-5Z7OW35Z.mjs";
import {
  buildGraph,
  buildSearchIndex,
  entryScores,
  selectTriggers,
  serializeGraph,
  unitsOf
} from "./chunk-5AJYHFWG.mjs";
import {
  DEFAULT_CONFIG,
  MM010_NOT_IMPORTED,
  alwaysLoaded,
  loadedBeside,
  looksLikeCopyName
} from "./chunk-BE6IBHP7.mjs";
import {
  GRANULARITY_TOKENS,
  INSTRUCTIONS_END,
  INSTRUCTIONS_START,
  LIST_END,
  LIST_START,
  blocks,
  generatedRegion,
  isEpisodicBody,
  keywords,
  normalise,
  regionOnly,
  sectionVolatilityReasons,
  sections,
  slugify,
  splitFrontmatter,
  strictSectionVolatilityReasons,
  stripGeneratedRegions
} from "./chunk-YRGRV5ZX.mjs";
import {
  TOKENIZER_ID,
  estimateTokens,
  formatTokens
} from "./chunk-3GZ4H2PH.mjs";
import {
  applyCommand,
  cliInvocation,
  runFromNote,
  undoCommand
} from "./chunk-QJ5E5S5T.mjs";
import {
  claudeConfigDir,
  containedIn,
  containmentOf,
  currentHost,
  hostConfigDir,
  isAppleDouble,
  pathKey,
  realPathOf
} from "./chunk-54YQEXEG.mjs";
import {
  __export
} from "./chunk-FBGDUD5V.mjs";

// src/workspace/claudeMap.ts
var claudeMap_exports = {};
__export(claudeMap_exports, {
  ON_DEMAND_CHAR_LIMIT: () => ON_DEMAND_CHAR_LIMIT,
  SKIP_BYTES: () => SKIP_BYTES,
  buildClaudeMap: () => buildClaudeMap,
  claudeMapJson: () => claudeMapJson,
  memoryFolderMap: () => memoryFolderMap,
  renderClaudeMap: () => renderClaudeMap,
  setupLines: () => setupLines,
  setupOf: () => setupOf
});
import fs11 from "node:fs";
import path13 from "node:path";

// src/workspace/discover.ts
var discover_exports = {};
__export(discover_exports, {
  CODEX_REPORT_RULE: () => CODEX_REPORT_RULE,
  DiscoveryError: () => DiscoveryError,
  HASHES_FILE: () => HASHES_FILE,
  HOST_FILES: () => HOST_FILES,
  IN_PROGRESS_FILE: () => IN_PROGRESS_FILE,
  LIST_FILE_NAMES: () => LIST_FILE_NAMES,
  MANIFEST_ROUTED_FILE: () => MANIFEST_ROUTED_FILE,
  OTHER_BRANCH_BACKUPS: () => OTHER_BRANCH_BACKUPS,
  claudeConfigDir: () => claudeConfigDir,
  claudeProjectSlug: () => claudeProjectSlug,
  codexReportedFiles: () => codexReportedFiles,
  codexUserTarget: () => codexUserTarget,
  codexUserTargetNote: () => codexUserTargetNote,
  detectPhase: () => detectPhase,
  discover: () => discover,
  findHostFile: () => findHostFile,
  hostFilesFor: () => hostFilesFor,
  hostLinkTarget: () => hostLinkTarget,
  isClaudeMemoryFolder: () => isClaudeMemoryFolder,
  isPlainFile: () => isPlainFile,
  isUtf16: () => isUtf16,
  isValidUtf8: () => isValidUtf8,
  manifestLost: () => manifestLost,
  manifestLostState: () => manifestLostState,
  namesRoot: () => namesRoot,
  otherBranchBackups: () => otherBranchBackups,
  parseManifest: () => parseManifest,
  pointerTargetOf: () => pointerTargetOf,
  projectKeyRoots: () => projectKeyRoots,
  readFolderManifest: () => readFolderManifest,
  readOldManifestVersion: () => readOldManifestVersion,
  resolveImports: () => resolveImports,
  resolveReported: () => resolveReported
});
import fs10 from "node:fs";
import os3 from "node:os";
import path12 from "node:path";

// src/workspace/folder.ts
var folder_exports = {};
__export(folder_exports, {
  ALWAYS_ON_DIR_NAME: () => ALWAYS_ON_DIR_NAME,
  DEFAULT_INDEX_NAME: () => DEFAULT_INDEX_NAME,
  DETAIL_MAX_PIECES: () => DETAIL_MAX_PIECES,
  DETAIL_PIECE_TOKENS: () => DETAIL_PIECE_TOKENS,
  DETAIL_SPLIT_ABOVE_TOKENS: () => DETAIL_SPLIT_ABOVE_TOKENS,
  DIFF_MAX_LINES: () => DIFF_MAX_LINES,
  FolderError: () => FolderError,
  HOSTS_FILE: () => HOSTS_FILE,
  MANIFEST_LOST: () => MANIFEST_LOST,
  MANIFEST_LOST_NO_BACKUP: () => MANIFEST_LOST_NO_BACKUP,
  PIECE_MIN_TOKENS: () => PIECE_MIN_TOKENS,
  ROUTED_PIECE_MAX_TOKENS: () => ROUTED_PIECE_MAX_TOKENS,
  applyFolderPlan: () => applyFolderPlan,
  applyFolderUndo: () => applyFolderUndo,
  backupBeforeForcedUndo: () => backupBeforeForcedUndo,
  codexChainFolders: () => codexChainFolders,
  codexHomeNote: () => codexHomeNote,
  codexListNote: () => codexListNote,
  cutHook: () => cutHook,
  damagedOriginalMessage: () => damagedOriginalMessage,
  fileDiff: () => fileDiff,
  fixIndexLines: () => fixIndexLines,
  folderPlanDeletes: () => folderPlanDeletes,
  folderPlanMoves: () => folderPlanMoves,
  folderPlanSummary: () => folderPlanSummary,
  hostRoutedDir: () => hostRoutedDir,
  keptBackupsNote: () => keptBackupsNote,
  keptOnlyMessage: () => keptOnlyMessage,
  leaveReason: () => leaveReason,
  listLine: () => listLine,
  manifestLostMessage: () => manifestLostMessage,
  planApplyCommand: () => planApplyCommand,
  planFolder: () => planFolder,
  planFolderUndo: () => planFolderUndo,
  planLostManifestUndo: () => planLostManifestUndo,
  planMoves: () => planMoves,
  planOldManifestUndo: () => planOldManifestUndo,
  planOperations: () => planOperations,
  readSavedHosts: () => readSavedHosts,
  readSavedReport: () => readSavedReport,
  readUndoManifest: () => readUndoManifest,
  renamedNote: () => renamedNote,
  renderFolderFiles: () => renderFolderFiles,
  renderFolderPlan: () => renderFolderPlan,
  renderOperations: () => renderOperations,
  ruleLineIn: () => ruleLineIn,
  samePath: () => samePath,
  summarizeOperations: () => summarizeOperations,
  undoBackupsLabel: () => undoBackupsLabel,
  undoNoBackupMessage: () => undoNoBackupMessage,
  undoOperations: () => undoOperations,
  undoRefusal: () => undoRefusal,
  writesCodexHome: () => writesCodexHome
});

// src/workspace/folderPlan.ts
var folderPlan_exports = {};
__export(folderPlan_exports, {
  ACTS: () => ACTS,
  DETAIL_MAX_PIECES: () => DETAIL_MAX_PIECES,
  DETAIL_PIECE_TOKENS: () => DETAIL_PIECE_TOKENS,
  DETAIL_SPLIT_ABOVE_TOKENS: () => DETAIL_SPLIT_ABOVE_TOKENS,
  ROUTED_PIECE_MAX_TOKENS: () => ROUTED_PIECE_MAX_TOKENS,
  codexChainFolders: () => codexChainFolders,
  codexListNote: () => codexListNote,
  cutHook: () => cutHook,
  encodeAbsolutePath: () => encodeAbsolutePath,
  fixIndexLines: () => fixIndexLines,
  hostRoutedDir: () => hostRoutedDir,
  listLine: () => listLine,
  planFolder: () => planFolder,
  planOperations: () => planOperations,
  readIfExists: () => readIfExists,
  ruleLineIn: () => ruleLineIn,
  unrewriteImportLines: () => unrewriteImportLines
});
import { createHash as createHash2 } from "node:crypto";
import fs9 from "node:fs";
import os2 from "node:os";
import path10 from "node:path";

// src/workspace/codexMap.ts
var codexMap_exports = {};
__export(codexMap_exports, {
  CODEX_HOOKS_NOT_RUN: () => CODEX_HOOKS_NOT_RUN,
  buildCodexMap: () => buildCodexMap,
  chainTop: () => chainTop,
  codexMapJson: () => codexMapJson,
  renderCodexMap: () => renderCodexMap
});
import fs2 from "node:fs";
import path2 from "node:path";

// src/runtime/codexHookSeen.ts
var codexHookSeen_exports = {};
__export(codexHookSeen_exports, {
  codexHookSeenPath: () => codexHookSeenPath,
  codexHookState: () => codexHookState,
  markCodexHookRan: () => markCodexHookRan
});
import fs from "node:fs";
import path from "node:path";

// src/runtime/install.plugin.ts
var install_plugin_exports = {};
__export(install_plugin_exports, {
  RUNS_AS_PLUGIN: () => RUNS_AS_PLUGIN,
  hookCapable: () => hookCapable,
  isMemoryHookCommand: () => isMemoryHookCommand,
  processRunner: () => processRunner,
  runInstall: () => runInstall,
  runUninstall: () => runUninstall
});
function hookCapable(host) {
  return host === void 0 || host === "codex";
}
function processRunner() {
  return () => ({ code: null, stdout: "", stderr: "", error: Object.assign(new Error("the plugin runs no other program"), { code: "ENOENT" }) });
}
var RUNS_AS_PLUGIN = true;
function isMemoryHookCommand(command) {
  return typeof command === "string" && /cli\.m?js"?\s+hook(?:\s+--host\s+codex)?$/.test(command.trim());
}
var PLUGIN_INSTALL_REFUSAL = "install and uninstall are for the npm package. This copy runs as a Claude Code plugin, which Claude Code registers and removes itself: use /plugin to enable, disable or uninstall it. Nothing was changed.";
function runInstall(_options, _env, _runner) {
  return { exitCode: 2, output: PLUGIN_INSTALL_REFUSAL };
}
function runUninstall(_options, _env, _runner) {
  return { exitCode: 2, output: PLUGIN_INSTALL_REFUSAL };
}

// src/runtime/codexHookSeen.ts
function codexHookSeenPath(configDir) {
  return path.join(configDir, "minnimemory", "codex-hook-seen");
}
function mtime(file) {
  try {
    return fs.statSync(file).mtimeMs;
  } catch {
    return void 0;
  }
}
function hooksFiles(configDir, projectRoot) {
  return [path.join(configDir, "hooks.json"), path.join(projectRoot, ".codex", "hooks.json")];
}
function markCodexHookRan(configDir, cwd) {
  const marker = codexHookSeenPath(configDir);
  const seen = mtime(marker);
  const newest = Math.max(0, ...hooksFiles(configDir, codexProjectRoot(cwd)).map((f) => mtime(f) ?? 0));
  if (seen !== void 0 && seen >= newest) return;
  fs.mkdirSync(path.dirname(marker), { recursive: true });
  fs.writeFileSync(marker, `${(/* @__PURE__ */ new Date()).toISOString()}
`);
}
function registersMemoryHook(file) {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    const entries = parsed?.hooks?.UserPromptSubmit;
    if (!Array.isArray(entries)) return false;
    return entries.some((e) => Array.isArray(e?.hooks) && e.hooks.some((h) => isMemoryHookCommand(h?.command)));
  } catch {
    return false;
  }
}
function codexHookState(configDir, projectRoot) {
  const files = hooksFiles(configDir, projectRoot).filter(registersMemoryHook);
  if (files.length === 0) return { registered: false, ran: false };
  const seen = mtime(codexHookSeenPath(configDir));
  const newest = Math.max(...files.map((f) => mtime(f) ?? 0));
  return { registered: true, ran: seen !== void 0 && seen >= newest };
}

// src/workspace/codexMap.ts
function chainTop(root) {
  const top = codexProjectRoot(root);
  return containedIn(top, root) ? top : root;
}
function tokensOf(abs) {
  try {
    return estimateTokens(fs2.readFileSync(abs, "utf8"));
  } catch {
    return 0;
  }
}
function buildCodexMap(cwd, options) {
  const root = path2.resolve(options.projectRoot);
  const configDir = options.configDir ?? hostConfigDir("codex");
  const config = readCodexConfig(configDir, root);
  const leaf = containedIn(root, cwd) ? path2.resolve(cwd) : root;
  const chain = codexLoadedFiles(leaf, { projectRoot: chainTop(root), configDir, config }).map((c) => ({ ...c, tokens: tokensOf(c.abs) }));
  const onChain = new Set(chain.map((c) => path2.resolve(c.abs).toLowerCase()));
  const nested = codexNestedFiles(root, config).filter((n) => !onChain.has(path2.resolve(n.abs).toLowerCase()));
  const onDemand = [];
  for (const dir of [path2.join(root, "OnDemandMemory"), path2.join(root, ".claude", "OnDemandMemory")]) {
    let names = [];
    try {
      names = fs2.readdirSync(dir).filter((n) => n.toLowerCase().endsWith(".md"));
    } catch {
      continue;
    }
    for (const n of names.sort()) onDemand.push({ abs: path2.join(dir, n), tokens: tokensOf(path2.join(dir, n)) });
  }
  const rel = (abs) => path2.relative(root, abs).split(path2.sep).join("/");
  const memories = codexMemoriesDir(configDir);
  return {
    host: "codex",
    cwd: path2.resolve(cwd),
    root,
    configDir,
    config,
    chain,
    nested,
    // bytes against the cap: project files only, the cut file's kept start included
    sessionBytes: chain.filter((c) => c.layer === "project").reduce((n, c) => n + (c.loaded ? c.bytes : c.keptBytes ?? 0), 0),
    sessionTokens: chain.reduce((n, c) => n + (c.loaded ? c.tokens ?? 0 : Math.round((c.tokens ?? 0) * (c.keptBytes ?? 0) / Math.max(1, c.bytes))), 0),
    onDemand,
    hooks: codexHookState(configDir, root),
    ...memories ? { memories } : {},
    setup: setupOf(root, rel, (abs) => onChain.has(path2.resolve(abs).toLowerCase()), "codex")
  };
}
var num = (n) => n.toLocaleString("en-US");
var CODEX_HOOKS_NOT_RUN = "the minnimemory hooks have not run in Codex since they were registered: Codex skips a hook until you trust it. Type /hooks in Codex and trust both minnimemory hooks; until then the memory in OnDemandMemory/ never reaches a turn";
function renderCodexMap(map, options = {}) {
  const limit = options.limit ?? 40;
  const show = (abs) => containedIn(map.root, abs) ? path2.relative(map.root, abs).split(path2.sep).join("/") || "." : abs.replace(/\\/g, "/");
  const capFrom = map.config.capSource === "default" ? "Codex's default" : show(map.config.capSource);
  const lines = ["", `  memory map for ${map.cwd}: every file Codex loads, by its own rules`];
  if (map.setup) lines.push("", ...setupLines(map.setup, "Codex"), "");
  lines.push(`  every session: ${formatTokens(map.sessionTokens)} tokens, ${num(map.sessionBytes)} of the ${num(map.config.projectDocMaxBytes)}-byte cap (project_doc_max_bytes, ${capFrom})`);
  lines.push("", `  the AGENTS.md chain (${map.chain.length} file(s)), user file first, then root to leaf; the cap counts project files, and Codex cuts the file that crosses it`);
  lines.push(`    ${"layer".padEnd(8)} ${"file".padEnd(48)} ${"bytes".padStart(8)}  loaded`);
  for (const c of map.chain.slice(0, limit)) {
    const loaded = c.loaded ? "yes" : c.keptBytes ? `PART: first ${num(c.keptBytes)} bytes, cut at the cap` : "NO, past the cap";
    const shadow = c.shadows ? `  (shadows ${show(c.shadows)})` : "";
    lines.push(`    ${c.layer.padEnd(8)} ${show(c.abs).padEnd(48)} ${num(c.bytes).padStart(8)}  ${loaded}${shadow}`);
  }
  if (map.chain.length > limit) lines.push(`    and ${map.chain.length - limit} more`);
  if (map.chain.length === 0) lines.push("    none: Codex loads no AGENTS.md here");
  if (map.nested.length > 0) {
    lines.push("", `  not on the chain (${map.nested.length} file(s)): each loads when Codex starts at or below its folder`);
    for (const n of map.nested.slice(0, limit)) lines.push(`    ${show(n.abs).padEnd(57)} ${num(n.bytes).padStart(8)}`);
    if (map.nested.length > limit) lines.push(`    and ${map.nested.length - limit} more`);
  }
  if (map.onDemand.length > 0) {
    const total = map.onDemand.reduce((n, f) => n + f.tokens, 0);
    lines.push("", `  on demand (the agent opens it) (${map.onDemand.length} file(s), ${formatTokens(total)} tokens)`);
    for (const f of map.onDemand.slice(0, limit)) lines.push(`    ${show(f.abs).padEnd(57)} ${formatTokens(f.tokens).padStart(7)}`);
  }
  lines.push("");
  lines.push("  Codex has no imports, rules folder or on-demand loading: the chain above is the whole always-loaded set");
  if (map.memories) {
    lines.push(
      `  Codex memories: ${map.memories.files} file(s), ${num(map.memories.bytes)} bytes in ${map.memories.abs.replace(/\\/g, "/")} (${map.config.memoriesEnabled ? "on: Codex adds them to sessions" : "off in config.toml"}); Codex generates and rewrites them, so they are listed here and never compiled`
    );
  } else if (map.config.memoriesEnabled) lines.push("  Codex memories are on in config.toml; Codex manages them and they are not touched");
  if (!map.config.hooksEnabled) lines.push("  features.hooks is off in config.toml: the minnimemory hooks will not run until it is on");
  else if (map.hooks.registered && !map.hooks.ran) lines.push(`  ${CODEX_HOOKS_NOT_RUN}`);
  lines.push("");
  return lines.join("\n");
}
function codexMapJson(map, options = {}) {
  const limit = options.limit ?? 40;
  const show = (abs) => containedIn(map.root, abs) ? path2.relative(map.root, abs).split(path2.sep).join("/") || "." : abs.replace(/\\/g, "/");
  return {
    host: "codex",
    cwd: map.cwd,
    ...map.setup ? { setup: { host: map.setup.host, pointerTo: map.setup.pointerTo, target: map.setup.target, compiled: map.setup.compiled, routed: map.setup.routed } } : {},
    sessionTokens: map.sessionTokens,
    sessionBytes: map.sessionBytes,
    cap: { bytes: map.config.projectDocMaxBytes, source: map.config.capSource === "default" ? "default" : show(map.config.capSource) },
    chain: map.chain.slice(0, limit).map((c) => ({ layer: c.layer, path: show(c.abs), bytes: c.bytes, loaded: c.loaded, ...c.tokens !== void 0 ? { tokens: c.tokens } : {}, ...c.shadows ? { shadows: show(c.shadows) } : {} })),
    nested: map.nested.slice(0, limit).map((n) => ({ path: show(n.abs), bytes: n.bytes })),
    onDemand: map.onDemand.slice(0, limit).map((f) => ({ path: show(f.abs), tokens: f.tokens })),
    ...map.memories ? { memories: { path: show(map.memories.abs), files: map.memories.files, bytes: map.memories.bytes, enabled: map.config.memoriesEnabled, compiled: false } } : {},
    ...map.hooks.registered ? { hooksRan: map.hooks.ran } : {}
  };
}

// src/workspace/hosts/index.ts
var hosts_exports = {};
__export(hosts_exports, {
  currentTraits: () => currentTraits,
  hostTraits: () => hostTraits,
  nonDefaultHost: () => nonDefaultHost,
  traitsOrNone: () => traitsOrNone
});

// src/workspace/hosts/claude.ts
var claude_exports = {};
__export(claude_exports, {
  CLAUDE_WORK_REQUEST_TERMS: () => CLAUDE_WORK_REQUEST_TERMS,
  claudeTraits: () => claudeTraits
});

// src/runtime/claudeHookState.ts
var claudeHookState_exports = {};
__export(claudeHookState_exports, {
  claudeHookNote: () => claudeHookNote
});
import fs3 from "node:fs";
import path3 from "node:path";
var DAY = 864e5;
function read(file) {
  try {
    const parsed = JSON.parse(fs3.readFileSync(file, "utf8"));
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}
var registers = (s) => Array.isArray(s.hooks?.UserPromptSubmit) && s.hooks.UserPromptSubmit.some((e) => Array.isArray(e?.hooks) && e.hooks.some((h) => isMemoryHookCommand(h?.command)));
var hasPlugin = (s) => Object.entries(s.enabledPlugins ?? {}).some(([name, on]) => on === true && name.startsWith("minnimemory@"));
function ranLately(now) {
  const dir = path3.join(claudeConfigDir(), "minnimemory", "hook-sessions");
  try {
    return fs3.readdirSync(dir).some((f) => f.endsWith(".ran") && now - fs3.statSync(path3.join(dir, f)).mtimeMs < DAY);
  } catch {
    return false;
  }
}
function claudeHookNote(folder, now = Date.now()) {
  const files = [
    path3.join(claudeConfigDir(), "settings.json"),
    ...[.../* @__PURE__ */ new Set([folder, process.cwd()])].flatMap((d) => ["settings.json", "settings.local.json"].map((f) => path3.join(d, ".claude", f)))
  ];
  const settings = files.map((file) => ({ file, s: read(file) }));
  const off = settings.find(({ s }) => s.disableAllHooks === true);
  const missing = "It gives Claude the notes that match each prompt, and in our tests most of the saving came from it.";
  if (off) return `memory hook: off, because ${off.file.split(path3.sep).join("/")} turns every hook off (disableAllHooks). ${missing}`;
  if (RUNS_AS_PLUGIN || settings.some(({ s }) => registers(s) || hasPlugin(s)) || ranLately(now)) return void 0;
  return `memory hook: off. ${missing} Turn it on: ${cliInvocation()} install`;
}

// src/workspace/hosts/claude.ts
var BASIC_INSTRUCTIONS = "Call init() first, with loaded from your context for the dev's memory. apply()/undo() return the command to run and the operations; pass content: true only if you cannot run commands. Later, doctor() shows drift.";
var INIT_TOOL_DESCRIPTION = `First call. For the dev's memory set loaded from your context: your auto memory folder and each "Contents of <path>" file. Saves them, then maps, audits, previews.`;
var NOTHING_FOUND_HINT = `or a directory holding at least 3 markdown files (2 in a Claude Code memory folder with its MEMORY.md)
  only this folder and the folders below it are read; to audit a Claude Code memory folder, name it`;
var CLAUDE_WORK_REQUEST_TERMS = 4;
var claudeTraits = {
  id: "claude",
  displayName: "Claude Code",
  agentName: "Claude",
  commandFlags: [],
  chainLoaded: false,
  readsImports: true,
  logsLoadsAndUsage: true,
  reportsHeaders: false,
  workRequestTerms: CLAUDE_WORK_REQUEST_TERMS,
  workRequestMustAsk: true,
  workRequestMainFile: true,
  hookExtras: false,
  pollAdvice: false,
  keepsWholeFiles: false,
  serverInstructions: BASIC_INSTRUCTIONS,
  initToolDescription: INIT_TOOL_DESCRIPTION,
  // No figure here: the measured memory was not a sorted one, and this line prints on sorts.
  costNote: "  best case: kept only on turns that open none of the moved files.",
  configFolder(env, home) {
    return hostConfigDir("claude", env, home);
  },
  memoryFileNames() {
    return HOST_FILES;
  },
  userMemoryFolder() {
    return void 0;
  },
  generatedByHost() {
    return false;
  },
  sandboxBlocks() {
    return void 0;
  },
  listHeaderLine() {
    return void 0;
  },
  readBareLoaded() {
    return void 0;
  },
  nothingFoundMessage(abs) {
    return `no memory files found in ${abs}
  looked for: ${HOST_FILES.join(", ")}, a ${COMPILED_DIR_NAME}/ directory, ${NOTHING_FOUND_HINT}`;
  },
  hookOffNote(folder) {
    return claudeHookNote(folder);
  },
  noteHookRan() {
  }
};

// src/workspace/hosts/codex.ts
var codex_exports = {};
__export(codex_exports, {
  CODEX_WORK_REQUEST_TERMS: () => CODEX_WORK_REQUEST_TERMS,
  codexTraits: () => codexTraits
});
import path4 from "node:path";
var SERVER_INSTRUCTIONS = [
  'Start with init(). In loaded.files put one entry for each "# AGENTS.md instructions" header Codex showed you:',
  'the folder the header names after "for", or "user" when it names no folder (that header is your user AGENTS.md, shown when no project file loads).',
  "Send files: [] when Codex showed no such header, and never construct a path.",
  "apply() and undo() give back the command to run and its operations; doctor() reports drift later.",
  "Call these tools rather than a minnimemory command in a shell, and pass on what doctor() finds rather than editing memory files yourself."
].join(" ");
var INIT_TOOL_DESCRIPTION2 = [
  'First call. Fill loaded.files from your context with one entry for each "# AGENTS.md instructions" header Codex showed you:',
  'the folder named after "for", or "user" for a header that names no folder; send loaded: { files: [] } when Codex showed none.',
  "Saves them, then maps, audits, previews."
].join(" ");
var CODEX_WORK_REQUEST_TERMS = 4;
var posix = (p) => p.split(path4.sep).join("/");
var codexTraits = {
  id: "codex",
  displayName: "Codex",
  agentName: "Codex",
  commandFlags: ["--host codex"],
  chainLoaded: true,
  readsImports: false,
  logsLoadsAndUsage: false,
  reportsHeaders: true,
  workRequestTerms: CODEX_WORK_REQUEST_TERMS,
  workRequestMustAsk: false,
  workRequestMainFile: false,
  hookExtras: true,
  pollAdvice: true,
  keepsWholeFiles: true,
  serverInstructions: SERVER_INSTRUCTIONS,
  initToolDescription: INIT_TOOL_DESCRIPTION2,
  // No ledger row for Codex sessions, so the note gives no figure.
  costNote: "  best case: kept only on turns that open none of the moved files. Whole-session cost is not measured on Codex yet.",
  configFolder(env, home) {
    return hostConfigDir("codex", env, home);
  },
  memoryFileNames() {
    const rest = HOST_FILES.filter((name) => !CODEX_HOST_FILES.includes(name));
    return CODEX_HOST_FILES.concat(rest);
  },
  userMemoryFolder() {
    return hostConfigDir("codex");
  },
  generatedByHost(dir) {
    return inCodexMemories(hostConfigDir("codex"), dir);
  },
  sandboxBlocks(operations) {
    return writesCodexHome(operations);
  },
  listHeaderLine(root) {
    return codexListNote(root);
  },
  readBareLoaded(entries) {
    return { files: entries };
  },
  nothingFoundMessage(abs) {
    const dir = hostConfigDir("codex");
    const memories = codexMemoriesDir(dir);
    return `no memory files found in ${abs}
  Codex loads ${CODEX_HOST_FILES.join(" or ")} from ${posix(dir)} and from each folder from the repo root down to here; there is none.
` + (memories ? `  Codex's own memories (${memories.files} file(s) in ${posix(memories.abs)}) are generated by Codex and are not compiled; Codex keeps them itself.` : `  write an AGENTS.md here (or in ${posix(dir)} for every project), then run init again`);
  },
  hookOffNote() {
    return void 0;
  },
  noteHookRan(cwd) {
    markCodexHookRan(hostConfigDir("codex"), cwd);
  }
};

// src/workspace/hosts/index.ts
var BY_ID = { claude: claudeTraits, codex: codexTraits };
function hostTraits(id) {
  return BY_ID[id];
}
function currentTraits() {
  return BY_ID[currentHost()];
}
function traitsOrNone(id) {
  if (id === void 0) return void 0;
  return BY_ID[id];
}
function nonDefaultHost(id) {
  if (id === void 0) return void 0;
  return BY_ID[id].commandFlags.length === 0 ? void 0 : id;
}

// src/workspace/claudeIndex.ts
var claudeIndex_exports = {};
__export(claudeIndex_exports, {
  CLAUDE_INDEX_MAX_BYTES: () => CLAUDE_INDEX_MAX_BYTES,
  CLAUDE_INDEX_MAX_LINES: () => CLAUDE_INDEX_MAX_LINES,
  claudeIndexCut: () => claudeIndexCut
});
var CLAUDE_INDEX_MAX_LINES = 200;
var CLAUDE_INDEX_MAX_BYTES = 25 * 1024;
function claudeIndexCut(content) {
  const lines = content.split(/\r?\n/);
  let bytes = 0;
  for (let i = 0; i < lines.length; i++) {
    bytes += Buffer.byteLength(lines[i], "utf8") + 1;
    if (i >= CLAUDE_INDEX_MAX_LINES || bytes > CLAUDE_INDEX_MAX_BYTES) {
      return lines.slice(i).some((l) => l.trim() !== "") ? i : void 0;
    }
  }
  return void 0;
}

// src/audit/rules.ts
var rules_exports = {};
__export(rules_exports, {
  GRANULARITY_TOKENS: () => GRANULARITY_TOKENS,
  RULES: () => RULES,
  TWIN_OVERLAP_SHARE: () => TWIN_OVERLAP_SHARE,
  USAGE_MIN_SESSIONS: () => USAGE_MIN_SESSIONS,
  USAGE_PROMOTE_RATE: () => USAGE_PROMOTE_RATE,
  USAGE_PROMOTE_RATE_SMALL: () => USAGE_PROMOTE_RATE_SMALL,
  USAGE_SMALL_TOKENS: () => USAGE_SMALL_TOKENS,
  bannedHits: () => bannedHits,
  findDuplicateBlocks: () => findDuplicateBlocks,
  hookTerms: () => hookTerms,
  hookText: () => hookText,
  listLinkTarget: () => listLinkTarget,
  misroutedListLines: () => misroutedListLines,
  ruleById: () => ruleById,
  secretFindings: () => secretFindings,
  swappedListPairs: () => swappedListPairs,
  twinPairs: () => twinPairs
});
import fs4 from "node:fs";
import path5 from "node:path";
function fileBlocks(file) {
  return blocks(file.lines);
}
var mm001 = {
  id: "MM001",
  severity: "high",
  title: "always-loaded memory exceeds the token budget",
  run({ workspace, config }) {
    const loaded = alwaysLoaded(workspace);
    const total = loaded.reduce((n, f) => n + f.tokens, 0);
    if (total <= config.budget) return [];
    const biggest = [...loaded].sort((a, b) => b.tokens - a.tokens)[0];
    const where = loaded.length === 1 ? `${biggest?.rel} is ${formatTokens(total)} tokens` : `${loaded.length} always-loaded files total ${formatTokens(total)} tokens`;
    return [
      {
        rule: "MM001",
        severity: "high",
        message: `${where}, resent every turn`,
        file: biggest?.rel ?? ".",
        tokens: total,
        hint: `budget is ${formatTokens(config.budget)}; move task-specific content into routed OnDemandMemory files`
      }
    ];
  }
};
var TREE_CHAR = /[│├└┌┐┘┬┴┼]/;
var PATH_TOKEN = /`?([\w.@+\-<>]+(?:[/\\][\w.@+\-<>*]*)*[/\\]?)`?/;
var TREE_LINE = new RegExp(`^[\u2502\u251C\u2514\u2500|\\s]*${PATH_TOKEN.source}\\s*(?:(?:#|//|-|\u2014|:)\\s.*)?$`);
var TABLE_ROW = new RegExp(`^\\s*\\|\\s*${PATH_TOKEN.source}\\s*\\|`);
function pathLike(token) {
  return /[/\\]/.test(token) || /\.[a-z]{1,5}$/i.test(token);
}
var COMMAND_CELL = /\|[^|`]*`[^`|]* [^`|]*`/;
function treeRuns(file) {
  const out = [];
  let start = -1;
  let treeChars = 0;
  let paths = 0;
  let tableRows = 0;
  const close = (end) => {
    if (start >= 0) {
      const len = end - start + 1;
      if (len >= 6 && (treeChars > 0 || paths >= 3)) {
        const text = file.lines.slice(start - 1, end).join("\n");
        const what = tableRows > len / 2 ? "a directory listing" : "a directory tree";
        out.push({
          rule: "MM002",
          severity: "med",
          message: `lines ${start}-${end} are ${what} derivable from the repo itself`,
          file: file.rel,
          startLine: start,
          endLine: end,
          tokens: estimateTokens(text),
          hint: "delete it; the agent can list the directory, and this copy goes stale silently"
        });
      }
    }
    start = -1;
    treeChars = 0;
    paths = 0;
    tableRows = 0;
  };
  file.lines.forEach((line, i) => {
    const n = i + 1;
    if (line.trim() === "") return close(i);
    const row = TABLE_ROW.exec(line);
    if (row && COMMAND_CELL.test(line.slice(row[0].length - 1))) return close(i);
    const tree = row ? null : TREE_LINE.exec(line);
    const token = row?.[1] ?? tree?.[1];
    const isTree = tree !== null && tree !== void 0 && TREE_CHAR.test(line);
    if (token && (isTree || pathLike(token))) {
      if (start < 0) start = n;
      if (isTree) treeChars++;
      if (pathLike(token)) paths++;
      if (row) tableRows++;
    } else {
      close(i);
    }
  });
  close(file.lines.length);
  return out;
}
function duplicatedScripts(file, root) {
  const pkgPath = path5.join(root, "package.json");
  if (!fs4.existsSync(pkgPath)) return [];
  let names = [];
  try {
    const pkg = JSON.parse(fs4.readFileSync(pkgPath, "utf8"));
    names = Object.keys(pkg.scripts ?? {});
  } catch {
    return [];
  }
  if (names.length === 0) return [];
  const hits = names.filter((n) => file.content.includes(`npm run ${n}`));
  if (hits.length < 3) return [];
  return [
    {
      rule: "MM002",
      severity: "med",
      message: `${hits.length} npm scripts are restated here and already exist in package.json`,
      file: file.rel,
      hint: "point the agent at package.json instead of copying the script list"
    }
  ];
}
var mm002 = {
  id: "MM002",
  severity: "med",
  title: "content derivable from the repo itself",
  run({ workspace }) {
    const out = [];
    for (const file of workspace.files) {
      out.push(...treeRuns(file));
      if (file.alwaysLoaded) out.push(...duplicatedScripts(file, workspace.root));
    }
    return out.sort((a, b) => (b.tokens ?? 0) - (a.tokens ?? 0));
  }
};
var mm003 = {
  id: "MM003",
  severity: "high",
  title: "volatile content in the always-loaded prefix",
  run({ workspace }) {
    const out = [];
    for (const file of alwaysLoaded(workspace)) {
      const listed = stripGeneratedRegions(file.lines);
      const lines = file.kind === "onDemandList" ? listed.map((l) => listLinkTarget(l) !== void 0 && !/\b20\d{2}-\d{2}/.test(l) ? "" : l) : listed;
      const volatilityOf = file.kind === "onDemandList" ? sectionVolatilityReasons : strictSectionVolatilityReasons;
      for (const s of sections(lines)) {
        const sectionLines = lines.slice(s.startLine - 1, s.endLine);
        const reasons = volatilityOf(sectionLines);
        if (reasons.length === 0) continue;
        const text = sectionLines.join("\n");
        out.push({
          rule: "MM003",
          severity: "high",
          message: `"${s.heading}" (lines ${s.startLine}-${s.endLine}) holds ${reasons.join(" and ")} in the always-loaded prefix`,
          file: file.rel,
          startLine: s.startLine,
          endLine: s.endLine,
          tokens: estimateTokens(text),
          hint: "move it to an OnDemandMemory file; editing it here invalidates the prompt cache every time"
        });
      }
    }
    return out.sort((a, b) => (b.tokens ?? 0) - (a.tokens ?? 0));
  }
};
function referenceIndex(candidates) {
  const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const byName = /* @__PURE__ */ new Map();
  for (const c of candidates) {
    const stem2 = path5.basename(c.rel).replace(/\.md$/i, "");
    for (const name of /* @__PURE__ */ new Set([c.rel, path5.basename(c.rel), `[[${stem2}]]`, `[[${stem2}|`])) {
      const list = byName.get(name);
      if (list) list.push(c);
      else byName.set(name, [c]);
    }
  }
  const names = [...byName.keys()].sort((a, b) => b.length - a.length);
  const pattern = names.length === 0 ? void 0 : new RegExp(names.map(escapeRegExp).join("|"), "g");
  return { byName, pattern };
}
function referencedIn(source, candidates, index = referenceIndex(candidates)) {
  const found = /* @__PURE__ */ new Set();
  if (!index.pattern) return found;
  const allowed = new Set(candidates);
  for (const match of source.content.matchAll(index.pattern)) {
    for (const c of index.byName.get(match[0]) ?? []) if (allowed.has(c)) found.add(c);
  }
  return found;
}
function reachableFrom(list, files) {
  const candidates = files.filter((f) => f !== list);
  const sources = [list, ...candidates];
  const index = referenceIndex(candidates);
  const edges = /* @__PURE__ */ new Map();
  for (const source of sources) {
    const targets = candidates.filter((target) => target !== source);
    edges.set(source, [...referencedIn(source, targets, index)]);
  }
  const reached = /* @__PURE__ */ new Set([list]);
  const queue = [list];
  while (queue.length > 0) {
    const current = queue.shift();
    for (const next of edges.get(current) ?? []) {
      if (reached.has(next)) continue;
      reached.add(next);
      queue.push(next);
    }
  }
  return reached;
}
var mm004 = {
  id: "MM004",
  severity: "low",
  title: "OnDemandMemory file unreachable from any OnDemandMemory list",
  run({ workspace }) {
    const out = [];
    const cache = /* @__PURE__ */ new Map();
    for (const file of workspace.files) {
      const list = workspace.onDemandList;
      if (!list || file === list || file.alwaysLoaded) continue;
      if (file.generated || file.kind === "alwaysOn" || file.kind === "onDemandList") continue;
      let reached = cache.get(list);
      if (!reached) {
        reached = reachableFrom(list, workspace.files);
        cache.set(list, reached);
      }
      if (reached.has(file)) continue;
      out.push({
        rule: "MM004",
        severity: "low",
        message: `${file.rel} is not reachable from ${list.rel}`,
        file: file.rel,
        tokens: file.tokens,
        hint: "reference it from the OnDemandMemory list, or from a file the list already routes to; unroutable content is invisible to the agent"
      });
    }
    return out.sort((a, b) => (b.tokens ?? 0) - (a.tokens ?? 0));
  }
};
var MIN_DUPLICATE_CHARS = 80;
function findDuplicateBlocks(files) {
  const seen = /* @__PURE__ */ new Map();
  for (const file of files) {
    if (file.generated) continue;
    for (const block of fileBlocks(file)) {
      const key2 = normalise(block.text);
      if (key2.length < MIN_DUPLICATE_CHARS) continue;
      const list = seen.get(key2) ?? [];
      list.push({ file, block });
      seen.set(key2, list);
    }
  }
  const out = [];
  for (const occurrences of seen.values()) {
    if (occurrences.length < 2) continue;
    const first = occurrences[0];
    if (!first) continue;
    const wastedTokens = estimateTokens(first.block.text) * (occurrences.length - 1);
    out.push({ occurrences, wastedTokens });
  }
  return out.sort((a, b) => b.wastedTokens - a.wastedTokens);
}
var mm005 = {
  id: "MM005",
  severity: "med",
  title: "duplicated content across memory files",
  run({ workspace }) {
    const groups = findDuplicateBlocks(workspace.files);
    const out = groups.map(({ occurrences, wastedTokens }) => {
      const first = occurrences[0];
      const where = occurrences.slice(1).map((o) => `${o.file.rel}:${o.block.startLine}`).join(", ");
      return {
        rule: "MM005",
        severity: "med",
        message: `this block appears ${occurrences.length} times, also at ${where}`,
        file: first.file.rel,
        startLine: first.block.startLine,
        endLine: first.block.endLine,
        tokens: wastedTokens,
        hint: "keep one copy and reference it; duplicates drift apart over time"
      };
    });
    return out;
  }
};
var mm006 = {
  id: "MM006",
  severity: "low",
  title: "OnDemandMemory list line exceeds the character cap",
  run({ workspace, config }) {
    const lists = workspace.onDemandList ? [workspace.onDemandList] : [];
    const out = [];
    for (const list of lists) {
      list.lines.forEach((line, i) => {
        if (!/^\s*[-*+]\s+/.test(line)) return;
        const hook = hookText(line);
        if (hook.length <= config.maxListLine) return;
        const short = cutIndexLine(line);
        const rule = short !== void 0 && cutsARule(line, short);
        out.push({
          rule: "MM006",
          severity: "low",
          message: `OnDemandMemory list hook is ${hook.length} characters, over the ${config.maxListLine} cap (line is ${line.length})`,
          file: list.rel,
          startLine: i + 1,
          endLine: i + 1,
          hint: rule ? "it ends in a rule, so apply leaves it whole; to shorten it, cut the words before the rule" : "an OnDemandMemory list line is a hook, not a summary, and it is charged every turn"
        });
      });
    }
    return out;
  }
};
var mm007 = {
  id: "MM007",
  severity: "med",
  title: "flat memory directory with no OnDemandMemory list",
  run({ workspace }) {
    if (workspace.shape !== "memory-dir" || workspace.onDemandList) return [];
    if (workspace.files.length < 5) return [];
    const total = workspace.files.reduce((n, f) => n + f.tokens, 0);
    return [
      {
        rule: "MM007",
        severity: "med",
        message: `${workspace.files.length} memory files with no OnDemandMemory list, so all ${formatTokens(total)} tokens get read`,
        file: ".",
        tokens: total,
        hint: "add an OnDemandMemory list with one routing line per file so the agent can load on demand"
      }
    ];
  }
};
var SECRETS = [
  { re: /\bsk-ant-[A-Za-z0-9_-]{16,}/g, what: "an Anthropic API key" },
  { re: /\bsk-[A-Za-z0-9]{32,}/g, what: "an OpenAI-style API key" },
  // The current OpenAI shape: the hyphen after `proj` kept it out of the pattern above.
  { re: /\bsk-proj-[A-Za-z0-9_-]{20,}/g, what: "an OpenAI project key" },
  { re: /\bnvapi-[A-Za-z0-9_-]{16,}/g, what: "an NVIDIA API key" },
  { re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}/g, what: "a GitHub token" },
  { re: /\bgithub_pat_[A-Za-z0-9_]{20,}/g, what: "a GitHub fine-grained token" },
  { re: /\bAKIA[0-9A-Z]{16}\b/g, what: "an AWS access key id" },
  { re: /\bAIza[A-Za-z0-9_-]{35}\b/g, what: "a Google API key" },
  { re: /\bxox[abprs]-[A-Za-z0-9-]{10,}/g, what: "a Slack token" },
  // Stripe: underscore-separated, so the OpenAI-style `sk-` pattern above never matched these.
  { re: /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}/g, what: "a Stripe secret key" },
  { re: /\bwhsec_[A-Za-z0-9]{16,}/g, what: "a Stripe webhook secret" },
  { re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/g, what: "a private key block" },
  { re: /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g, what: "a JSON Web Token" },
  { re: /\brnd_[A-Za-z0-9]{20,}\b/g, what: "a Render API key" },
  // The AWS secret half has no prefix of its own; it is only ever recognisable next to its name.
  { re: /\baws_secret_access_key\s*[=:]\s*["']?[A-Za-z0-9/+=]{40}\b/gi, what: "an AWS secret access key" },
  // A plain assignment of a password or key. The value has to look like one: 8+ characters
  // holding a digit or a symbol, never a placeholder (`${VAR}`, `<your key>`) or a word
  // ("password: required" is prose). Added 2026-09-27 after the pre-publish audit found
  // `password: hunter2secretpass` and `OPENAI_API_KEY=sk-proj-...` sailing through.
  // No word boundary in front: `DB_PASSWORD=` and `STRIPE_API_KEY=` are how these are really
  // written, and `_` is a word character, so `\b` never matched them (issue #288).
  {
    re: /(?<![A-Za-z0-9])(?:password|passwd|client_secret|api[_-]?key|access[_-]?token|auth[_-]?token)\s*[:=]\s*["']?(?=[^\s"'$<{}]*[0-9_\-/+=])[^\s"'$<{}]{8,}/gi,
    what: "a password or key assignment"
  },
  { re: /\bnpm_[A-Za-z0-9]{36}\b/g, what: "an npm access token" },
  // A URL with a password before the host. The password has to look like one (a digit or a
  // symbol), so the usual doc placeholder `postgres://user:password@localhost` is left alone.
  { re: /\b[a-z][a-z0-9+.-]{1,20}:\/\/[^\s:/@]{1,64}:(?=[^\s@]*[0-9_\-+=!#%^&*])[^\s:/@$<{}]{6,}@/gi, what: "a URL with a password in it" },
  // A bearer token in a header. A digit is required, so `Bearer YOUR_TOKEN_HERE` is left alone.
  { re: /\bAuthorization:\s*Bearer\s+(?=[A-Za-z0-9._~+/-]*[0-9])[A-Za-z0-9._~+/-]{20,}/gi, what: "a bearer token" }
];
function located(what, line) {
  return `looks like ${what} on line ${line}`;
}
function secretFindings(file) {
  const out = [];
  file.lines.forEach((line, i) => {
    const seen = [];
    for (const { re, what } of SECRETS) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (!m[0]) break;
        const from = m.index;
        const to = m.index + m[0].length;
        if (seen.some(([a, b]) => from < b && to > a)) continue;
        seen.push([from, to]);
        out.push({
          rule: "MM008",
          severity: "high",
          message: located(what, i + 1),
          file: file.rel,
          startLine: i + 1,
          endLine: i + 1,
          hint: "memory files get committed and pasted into prompts; rotate it and remove it"
        });
      }
    }
  });
  return out;
}
var mm008 = {
  id: "MM008",
  severity: "high",
  title: "credential-shaped string in a memory file",
  run({ workspace }) {
    return workspace.files.flatMap(secretFindings);
  }
};
var mm009 = {
  id: "MM009",
  severity: "low",
  title: "flat section over the granularity threshold",
  run({ workspace }) {
    const out = [];
    for (const file of workspace.files) {
      if (file.alwaysLoaded || file === workspace.onDemandList) continue;
      if (file.generated || file.kind === "alwaysOn" || file.kind === "onDemandList") continue;
      for (const s of sections(file.lines)) {
        if (s.level === 0) continue;
        const tokens = estimateTokens(file.lines.slice(s.startLine - 1, s.endLine).join("\n"));
        if (tokens < GRANULARITY_TOKENS) continue;
        const body = file.lines.slice(s.startLine, s.endLine);
        if (isEpisodicBody(body)) continue;
        out.push({
          rule: "MM009",
          severity: "low",
          message: `"${s.heading}" is ${formatTokens(tokens)} tokens with no subheading, so a recall that touches it pays all of it`,
          file: file.rel,
          startLine: s.startLine,
          endLine: s.endLine,
          tokens,
          hint: "add H3 subheadings so retrieval can return the part the task needs (O7)"
        });
      }
    }
    return out.sort((a, b) => (b.tokens ?? 0) - (a.tokens ?? 0));
  }
};
function normalised2(content) {
  return content.replace(/\r\n/g, "\n");
}
var mm010 = {
  id: "MM010",
  severity: "med",
  title: "compiled workspace has drifted since apply",
  run({ workspace }) {
    const root = workspace.folderRoot;
    const manifest = workspace.manifest;
    if (!root || !manifest) return [];
    const out = [];
    const remedy = `re-apply with: ${applyCommand(void 0, root)}  (recompiles the always-loaded files, keeps every routed file, rewrites the list and manifest)`;
    const inside = containmentOf(root);
    const byName = new Map(
      workspace.files.filter((f) => inside(f.abs)).map((f) => [path5.basename(f.abs), f])
    );
    const check = (file, hash2, verbatim) => {
      const found = byName.get(path5.basename(file));
      if (!found) {
        out.push({ rule: "MM010", severity: "med", message: `${file} is in the manifest but missing on disk`, file, hint: remedy });
        return;
      }
      const actual = verbatim ? hash(normalised2(found.content)) : driftHash(found.content);
      if (actual !== hash2) {
        out.push({
          rule: "MM010",
          severity: "med",
          message: `${file} was edited since apply wrote it`,
          file: found.rel,
          tokens: found.tokens,
          hint: remedy
        });
      }
    };
    const change = workspace.hostChange;
    const nowNamed = (file) => change?.kind === "renamed" && file === change.from ? change.to : file;
    if (change?.kind === "renamed") {
      out.push({ rule: "MM010", severity: "med", message: `${change.from} was renamed to ${change.to} since the last apply`, file: change.to, hint: remedy });
    } else if (change?.kind === "pointer-broken") {
      out.push({
        rule: "MM010",
        severity: "med",
        message: `${change.host} no longer points at ${change.compiled}: Claude Code now loads ${change.host} and not the compiled ${change.compiled}`,
        file: change.host,
        hint: `put the pointer back (${change.host} holding only @${change.compiled}), or run undo and then apply to compile ${change.host}`
      });
    }
    const sourceFiles = new Set(manifest.sources.map((s) => s.file));
    if (!sourceFiles.has(manifest.index.file)) check(nowNamed(manifest.index.file), manifest.index.hash, true);
    for (const src of manifest.sources) {
      if (src.compiled) check(nowNamed(src.file), src.hash, true);
      for (const r of src.routed) check(r.file, r.hash, false);
    }
    for (const rel of workspace.alwaysOnNotImported ?? []) {
      const file = workspace.files.find((f) => f.rel === rel && inside(f.abs));
      out.push({
        rule: "MM010",
        severity: "med",
        message: `${rel} ${MM010_NOT_IMPORTED}`,
        file: rel,
        ...file ? { tokens: file.tokens } : {},
        hint: `put the import back: a line "@${path5.join(root, rel).split(path5.sep).join("/")}" in the file that imported it (usually the user CLAUDE.md); or move the file to OnDemandMemory/ with a list line in ${manifest.index.file} and re-apply. A re-apply alone does not change this`
      });
    }
    return out;
  }
};
var RE_ANCHOR_LINE = /^\s+-\s`[^#`]+#[^`]+`\sL\d+-\d+$/;
function anchorLinesIn(workspace) {
  const out = [];
  for (const f of alwaysLoaded(workspace)) {
    for (const line of f.lines) {
      if (RE_ANCHOR_LINE.test(line)) out.push({ line, tokens: estimateTokens(line) });
    }
  }
  return out;
}
var mm014 = {
  id: "MM014",
  severity: "med",
  title: "the anchor list costs more than it saves",
  run({ workspace }) {
    const anchors = anchorLinesIn(workspace);
    if (anchors.length === 0) return [];
    const cost = anchors.reduce((n, a) => n + a.tokens, 0) * TURNS_PER_TASK;
    const onDemandFiles = workspace.files.filter((f) => !f.alwaysLoaded && f.rel.includes("OnDemandMemory/"));
    const meanFile = onDemandFiles.length === 0 ? 0 : onDemandFiles.reduce((n, f) => n + f.tokens, 0) / onDemandFiles.length;
    const saving = READS_PER_TASK * Math.max(0, meanFile - RANGED_READ_TOKENS);
    if (cost <= saving) return [];
    const loaded = alwaysLoaded(workspace);
    const file = loaded[0]?.rel ?? "AlwaysOnMemory.md";
    return [
      {
        rule: "MM014",
        severity: "med",
        message: `${anchors.length} anchor lines cost about ${Math.round(cost)} tokens per task against about ${Math.round(saving)} saved`,
        file,
        tokens: Math.round(cost - saving),
        hint: "cut the anchor list to the sections a task actually starts at, or drop anchors for this workspace"
      }
    ];
  }
};
var TWIN_OVERLAP_SHARE = 0.5;
function skipForTwin(file) {
  return Boolean(file.generated) || file.kind === "alwaysOn" || file.kind === "onDemandList";
}
function pairSharedBlocks(files) {
  const shared = /* @__PURE__ */ new Map();
  const bump = (a, b) => {
    let row = shared.get(a);
    if (!row) {
      row = /* @__PURE__ */ new Map();
      shared.set(a, row);
    }
    row.set(b, (row.get(b) ?? 0) + 1);
  };
  for (const { occurrences } of findDuplicateBlocks(files)) {
    const distinctFiles = [...new Set(occurrences.map((o) => o.file))];
    for (let i = 0; i < distinctFiles.length; i++) {
      for (let j = i + 1; j < distinctFiles.length; j++) {
        bump(distinctFiles[i], distinctFiles[j]);
        bump(distinctFiles[j], distinctFiles[i]);
      }
    }
  }
  return shared;
}
function fileGraphStats(files) {
  const units = [];
  const owner = [];
  for (const file of files) {
    const name = path5.basename(file.rel).replace(/\.md$/i, "");
    for (const unit of unitsOf({ name, file: file.rel }, file.content)) {
      units.push(unit);
      owner.push(file);
    }
  }
  const graph = buildGraph(buildSearchIndex(units));
  const scores = entryScores(graph);
  const entry = /* @__PURE__ */ new Map();
  scores.forEach((score, i) => {
    const file = owner[i];
    entry.set(file, (entry.get(file) ?? 0) + score);
  });
  const inboundSources = /* @__PURE__ */ new Map();
  for (const edge of graph.edges) {
    if (edge.kind !== "link") continue;
    const from = owner[edge.from];
    const to = owner[edge.to];
    if (from === to) continue;
    let sources = inboundSources.get(to);
    if (!sources) {
      sources = /* @__PURE__ */ new Set();
      inboundSources.set(to, sources);
    }
    sources.add(from);
  }
  const inboundLinks = /* @__PURE__ */ new Map();
  for (const file of files) inboundLinks.set(file, inboundSources.get(file)?.size ?? 0);
  return { entry, inboundLinks };
}
function twinPairs(workspace) {
  const shared = pairSharedBlocks(workspace.files);
  const { entry, inboundLinks } = fileGraphStats(workspace.files);
  const reachCache = /* @__PURE__ */ new Map();
  const out = [];
  for (const dead of workspace.files) {
    if (skipForTwin(dead) || dead.alwaysLoaded) continue;
    const deadBlockCount = blocks(dead.lines).length;
    if (deadBlockCount === 0) continue;
    const list = workspace.onDemandList;
    if (!list || dead === list) continue;
    let reached = reachCache.get(list);
    if (!reached) {
      reached = reachableFrom(list, workspace.files);
      reachCache.set(list, reached);
    }
    if (reached.has(dead)) continue;
    const sharedWithDead = shared.get(dead);
    if (!sharedWithDead) continue;
    let best;
    for (const [live, count2] of sharedWithDead) {
      const share = count2 / deadBlockCount;
      if (share < TWIN_OVERLAP_SHARE) continue;
      const deadScore = entry.get(dead) ?? 0;
      const liveScore = entry.get(live) ?? 0;
      if (!(liveScore > deadScore)) continue;
      if (!best || share > best.share) best = { live, share };
    }
    if (!best) continue;
    out.push({
      dead,
      live: best.live,
      share: best.share,
      deadLinks: inboundLinks.get(dead) ?? 0,
      liveLinks: inboundLinks.get(best.live) ?? 0
    });
  }
  return out;
}
var mm015 = {
  id: "MM015",
  severity: "med",
  title: "a duplicate file that nothing links to",
  run({ workspace }) {
    const pairs = twinPairs(workspace);
    return pairs.map(({ dead, live, share, deadLinks, liveLinks }) => ({
      rule: "MM015",
      severity: "med",
      message: `${dead.rel} duplicates ${live.rel} (${Math.round(share * 100)}% of its blocks) and nothing links to it`,
      file: dead.rel,
      tokens: dead.tokens,
      hint: `delete ${dead.rel} to save ${dead.tokens} tokens, or reference it from the index if it is still wanted (${live.rel} has ${liveLinks} inbound links, this file has ${deadLinks})`
    }));
  }
};
var mm017 = {
  id: "MM017",
  severity: "high",
  title: "MEMORY.md lines past what Claude Code loads",
  run({ workspace }) {
    const index = workspace.files.find((f) => f.notLoadedFrom !== void 0);
    if (!index || index.notLoadedFrom === void 0) return [];
    const from = index.notLoadedFrom;
    const lost = index.lines.slice(from - 1);
    const last = from + lost.map((l) => l.trim() !== "").lastIndexOf(true);
    const links = lost.filter((l) => /\]\([^)]+\)|`[^`]+\.md`/.test(l)).length;
    return [
      {
        rule: "MM017",
        severity: "high",
        message: `Claude Code loads only the first ${CLAUDE_INDEX_MAX_LINES} lines / ${CLAUDE_INDEX_MAX_BYTES / 1024} KB of ${index.rel}: lines ${from}-${last} are never loaded` + (links > 0 ? `, ${links} of them pointing at a file the agent will not hear of` : ""),
        file: index.rel,
        startLine: from,
        endLine: last,
        tokens: estimateTokens(lost.join("\n")),
        hint: `cut ${last - from + 1} line(s) from ${index.rel}: shorten or merge hook lines, or move detail into a topic file`
      }
    ];
  }
};
function renamedTwin(deadStem, files) {
  const dead = deadStem.toLowerCase();
  return files.find((f) => {
    const stem2 = path5.basename(f.rel).replace(/\.md$/i, "").toLowerCase();
    if (stem2 === dead || !stem2.startsWith(dead)) return false;
    return /^[\s._-]*(\(?old\)?|copy|bak|backup|v?\d+)$/.test(stem2.slice(dead.length));
  });
}
var mm018 = {
  id: "MM018",
  severity: "med",
  title: "OnDemandMemory list links a file that does not exist",
  run({ workspace }) {
    const list = workspace.onDemandList;
    if (!list) return [];
    const out = [];
    list.lines.forEach((line, i) => {
      for (const m of line.matchAll(/\]\(\s*<?([^)\s>#]+\.md)(?:#[^)\s>]*)?>?\s*\)/gi)) {
        const raw = m[1];
        if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) continue;
        let target = raw;
        try {
          target = decodeURI(raw);
        } catch {
          target = raw;
        }
        const tries = [path5.resolve(path5.dirname(list.abs), target), path5.resolve(workspace.root, target)];
        if (tries.some((p) => fs4.existsSync(p))) continue;
        const twin = renamedTwin(path5.basename(target).replace(/\.md$/i, ""), workspace.files);
        out.push({
          rule: "MM018",
          severity: "med",
          message: `${list.rel} links ${raw}, which does not exist` + (twin ? `; ${twin.rel} looks like the file it meant` : ""),
          file: list.rel,
          startLine: i + 1,
          endLine: i + 1,
          hint: twin ? `point the line at ${twin.rel}, or remove it` : "point the line at the file it meant, or remove it"
        });
      }
    });
    return out;
  }
};
var HOOK_STOP = new Set(
  "about after also and any are been before being both but can does each every file from have here into just like more most much must only other over same some such than that their them then there these they this those through under used uses using very what when where which while with your notes note full".split(" ")
);
function hookTerms(hook) {
  const words = hook.toLowerCase().match(/[a-z0-9][a-z0-9'-]{3,}/g) ?? [];
  return [...new Set(words.map((w) => w.replace(/'s$/, "").replace(/(?<=.{4})s$/, "")).filter((w) => !HOOK_STOP.has(w)))];
}
var MM019_MIN_TERMS = 4;
var MM019_OTHER_SHARE = 0.75;
var MM019_GAP = 0.4;
var MM019_SIZE_RATIO = 3;
function listLinkTarget(line) {
  return line.match(/^\s*[-*+]\s+\[[^\]]*\]\(\s*<?([^)\s>#]+\.md)(?:#[^)\s>]*)?>?\s*\)/i)?.[1];
}
function misroutedListLines(workspace) {
  const list = workspace.onDemandList;
  if (!list) return [];
  const others = workspace.files.filter((f) => f !== list && /\.md$/i.test(f.rel));
  const text = new Map(others.map((f) => [path5.resolve(f.abs), f.content.toLowerCase()]));
  let headingText;
  const headingsOf = (key2) => {
    headingText ??= new Map(others.map((f) => [path5.resolve(f.abs), text.get(path5.resolve(f.abs)).split("\n").filter((l) => /^\s*#/.test(l)).join("\n")]));
    return headingText.get(key2);
  };
  const holders = /* @__PURE__ */ new Map();
  const headingHolders = /* @__PURE__ */ new Map();
  const holdersOf = (t, inHeadings) => {
    const cache = inHeadings ? headingHolders : holders;
    let set = cache.get(t);
    if (!set) {
      const re = new RegExp(`(?<![a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
      set = new Set([...text.keys()].filter((key2) => re.test(inHeadings ? headingsOf(key2) : text.get(key2))));
      cache.set(t, set);
    }
    return set;
  };
  const weight = (t) => Math.log(1 + others.length / Math.max(1, holdersOf(t, false).size));
  const share = (terms, key2, inHeadings = false) => {
    const total = terms.reduce((s, t) => s + weight(t), 0);
    return total === 0 ? 0 : terms.filter((t) => holdersOf(t, inHeadings).has(key2)).reduce((s, t) => s + weight(t), 0) / total;
  };
  const resolveTarget = (written) => {
    let target = written;
    try {
      target = decodeURI(target);
    } catch {
    }
    return [path5.resolve(path5.dirname(list.abs), target), path5.resolve(workspace.root, target)].find((p) => text.has(p));
  };
  const listed = new Set(list.lines.flatMap((line) => {
    const t = listLinkTarget(line);
    const abs = t === void 0 ? void 0 : resolveTarget(t);
    return abs ? [abs] : [];
  }));
  const out = [];
  list.lines.forEach((line, i) => {
    const linked = listLinkTarget(line);
    if (linked === void 0) return;
    const abs = resolveTarget(linked);
    if (!abs) return;
    const terms = hookTerms(hookText(line));
    if (terms.length < MM019_MIN_TERMS) return;
    const ownLength = text.get(abs).length;
    const own = share(terms, abs);
    let best;
    for (const f of others) {
      const p = path5.resolve(f.abs);
      if (p === abs) continue;
      const s = share(terms, p, text.get(p).length > MM019_SIZE_RATIO * ownLength);
      if (!best || s > best.share) best = { file: f, share: s };
    }
    if (!best || best.share < MM019_OTHER_SHARE || best.share - own < MM019_GAP) return;
    const plainOwn = terms.filter((t) => holdersOf(t, false).has(abs)).length / terms.length;
    if (plainOwn >= 0.5 && listed.has(path5.resolve(best.file.abs))) return;
    out.push({ index: i, linked, linkedAbs: abs, best: best.file, bestShare: best.share, ownShare: own, plainOwn });
  });
  return out;
}
function swappedListPairs(workspace) {
  const lines = misroutedListLines(workspace);
  const pairs = [];
  const used = /* @__PURE__ */ new Set();
  for (const a of lines) {
    if (used.has(a.index)) continue;
    const b = lines.find(
      (x) => !used.has(x.index) && x.index !== a.index && path5.resolve(x.linkedAbs) === path5.resolve(a.best.abs) && path5.resolve(x.best.abs) === path5.resolve(a.linkedAbs)
    );
    if (!b) continue;
    used.add(a.index).add(b.index);
    pairs.push([a, b]);
  }
  return pairs;
}
var mm019 = {
  id: "MM019",
  severity: "med",
  title: "OnDemandMemory list line describes another file better than the one it links",
  run({ workspace }) {
    const list = workspace.onDemandList;
    if (!list) return [];
    const swapped = new Set(swappedListPairs(workspace).flat().map((l) => l.index));
    return misroutedListLines(workspace).map((l) => ({
      rule: "MM019",
      // the linked file still holds half the words: likely a loose description, not a wrong link
      severity: l.plainOwn >= 0.5 ? "low" : "med",
      message: `${list.rel} line ${l.index + 1} links ${l.linked}, but its description reads like ${l.best.rel} (${Math.round(l.bestShare * 100)}% of its words there, ${Math.round(l.ownShare * 100)}% in the linked file)`,
      file: list.rel,
      startLine: l.index + 1,
      endLine: l.index + 1,
      hint: swapped.has(l.index) ? `this line and the one linking ${l.best.rel} describe each other's file: apply swaps their links` : `point the line at the file it describes, or rewrite the description to match ${l.linked}`
    }));
  }
};
function inRoot(f) {
  return !f.rel.startsWith("(");
}
function requiredHome(workspace, loaded) {
  if (workspace.pointerTarget) return workspace.pointerTarget;
  const host = loaded.find((f) => f.kind === "host" && !f.rel.replace(/^\.claude\//, "").includes("/"));
  return (host ?? loaded[0])?.rel ?? ".";
}
var mm020 = {
  id: "MM020",
  severity: "med",
  title: "a line the company's rule pack requires is not in the always-loaded memory",
  run({ workspace, config }) {
    const required = config.policy?.required ?? [];
    if (required.length === 0) return [];
    const loaded = alwaysLoaded(workspace).filter(inRoot);
    const hay = normalize(loaded.map((f) => f.content).join("\n")).hay;
    const home = requiredHome(workspace, loaded);
    return required.filter((r) => !requiredPresent(hay, r)).map((r) => ({
      rule: "MM020",
      severity: "med",
      message: `the rule pack's required line "${r.id}" is not in the always-loaded memory`,
      file: home,
      hint: `add the pack's text for "${r.id}" under the heading "${r.section}"`,
      ref: r.id
    }));
  }
};
function bannedHits(content, pattern) {
  return lineRanges(content, bannedFindings(content, { id: "-", pattern, strict: true }, []));
}
function lineRanges(content, hits) {
  if (hits.length === 0) return [];
  const lineStarts = [0];
  for (let i = 0; i < content.length; i++) if (content[i] === "\n") lineStarts.push(i + 1);
  const lineOf = (offset) => {
    let lo = 0;
    let hi = lineStarts.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (lineStarts[mid] <= offset) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  return hits.map((h) => ({ startLine: lineOf(h.start), endLine: lineOf(h.end - 1) }));
}
var mm021 = {
  id: "MM021",
  severity: "med",
  title: "a memory file holds text the company's rule pack bans",
  run({ workspace, config }) {
    const banned = config.policy?.banned ?? [];
    if (banned.length === 0) return [];
    const required = config.policy?.required ?? [];
    const out = [];
    for (const f of workspace.files.filter(inRoot)) {
      const norm = normalize(f.content);
      for (const b of banned) {
        for (const hit of lineRanges(f.content, bannedFindings(f.content, b, required, norm))) {
          out.push({
            rule: "MM021",
            severity: "med",
            // the pack's own id and reason, never the memory text it matched
            message: `the rule pack bans "${b.id}"` + (b.reason ? `: ${b.reason}` : ""),
            file: f.rel,
            startLine: hit.startLine,
            endLine: hit.endLine,
            hint: b.replace_with !== void 0 ? `replace it with the pack's replace_with for "${b.id}"` : "remove the line",
            ref: b.id
          });
        }
      }
    }
    return out;
  }
};
var mm022 = {
  id: "MM022",
  severity: "high",
  title: "the AGENTS.md chain is over Codex's project_doc_max_bytes; files past the cap never reach the model",
  run({ workspace }) {
    const codex = workspace.codex;
    if (!traitsOrNone(workspace.host)?.chainLoaded || !codex) return [];
    const out = [];
    const show = (abs) => containedIn(workspace.root, abs) ? path5.relative(workspace.root, abs).split(path5.sep).join("/") : abs;
    const capFrom = codex.capSource === "default" ? "Codex's default" : codex.capSource;
    for (const c of codex.chain.filter((f) => !f.loaded)) {
      const file = workspace.files.find((f) => f.dropped && path5.resolve(f.abs) === path5.resolve(c.abs));
      out.push({
        rule: "MM022",
        severity: "high",
        message: c.keptBytes ? `${show(c.abs)} (${c.bytes.toLocaleString("en-US")} bytes) crosses the ${codex.cap.toLocaleString("en-US")}-byte cap set in ${capFrom}; Codex keeps only its first ${c.keptBytes.toLocaleString("en-US")} bytes` : `${show(c.abs)} (${c.bytes.toLocaleString("en-US")} bytes) is past the ${codex.cap.toLocaleString("en-US")}-byte cap set in ${capFrom}; Codex adds nothing after the cap`,
        file: file?.rel ?? show(c.abs),
        tokens: file?.tokens,
        hint: "apply brings the always-loaded body under the cap; or raise project_doc_max_bytes in ~/.codex/config.toml"
      });
    }
    return out;
  }
};
var mm023 = {
  id: "MM023",
  severity: "low",
  title: "AGENTS.override.md shadows AGENTS.md in this directory",
  run({ workspace }) {
    const codex = workspace.codex;
    if (!traitsOrNone(workspace.host)?.chainLoaded || !codex) return [];
    const show = (abs) => containedIn(workspace.root, abs) ? path5.relative(workspace.root, abs).split(path5.sep).join("/") : abs;
    return codex.chain.filter((c) => c.shadows !== void 0).map((c) => ({
      rule: "MM023",
      severity: "low",
      message: `${show(c.abs)} is the file Codex reads here; ${show(c.shadows)} beside it is dead weight in the repo (not in context)`,
      file: show(c.abs),
      hint: "the compile targets the override file; fold the two or delete the shadowed one"
    }));
  }
};
var USAGE_MIN_SESSIONS = 10;
var USAGE_PROMOTE_RATE = 0.8;
var USAGE_PROMOTE_RATE_SMALL = 0.5;
var USAGE_SMALL_TOKENS = 400;
var mm024 = {
  id: "MM024",
  severity: "low",
  title: "an OnDemandMemory file is read in most sessions; always-loaded it would cost less",
  run({ workspace }) {
    const root = workspace.folderRoot;
    if (!root) return [];
    const usage = summarizeUsage(readUsage(root));
    if (usage.sessions < USAGE_MIN_SESSIONS) return [];
    const out = [];
    for (const [rel, opened] of [...usage.opened].sort((a, b) => b[1] - a[1])) {
      const file = workspace.files.find((f) => f.kind === "onDemand" && f.rel === rel);
      if (!file || !file.tokens) continue;
      const rate = opened / usage.sessions;
      if (rate < (file.tokens <= USAGE_SMALL_TOKENS ? USAGE_PROMOTE_RATE_SMALL : USAGE_PROMOTE_RATE)) continue;
      out.push({
        rule: "MM024",
        severity: "low",
        message: `${rel} was read in ${opened} of the last ${usage.sessions} sessions (${Math.round(rate * 100)}%): each Read adds its ${file.tokens.toLocaleString("en-US")} tokens mid-session plus a tool call, while always-loaded text is read from the cache`,
        file: rel,
        tokens: file.tokens,
        hint: "if most sessions need it, move it into AlwaysOnMemory (or import it from the host file); counted from this machine's usage log"
      });
    }
    return out;
  }
};
var MM025_QUOTED = 3;
var mm025 = {
  id: "MM025",
  severity: "med",
  title: "a never or always rule stands only in a file that loads when a task matches its words",
  run({ workspace }) {
    const root = workspace.folderRoot;
    const manifest = workspace.manifest;
    if (!root || !manifest) return [];
    const out = [];
    const quote = (texts) => {
      const short = texts.slice(0, MM025_QUOTED).map((t) => {
        const line = t.replace(/\s+/g, " ").replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "");
        return `"${line.length > 80 ? `${line.slice(0, 77)}...` : line}"`;
      });
      return `${short.join(", ")}${texts.length > MM025_QUOTED ? ` and ${texts.length - MM025_QUOTED} more` : ""}`;
    };
    for (const back of rulesInMoved(root, manifest).back) {
      if (!workspace.files.some((f) => f.alwaysLoaded && path5.resolve(f.abs) === path5.resolve(root, back.source))) continue;
      for (const f of back.files) {
        const rules = back.rules.filter((r) => r.file === f.routed.file);
        const n = rules.length;
        out.push({
          rule: "MM025",
          severity: "med",
          message: `${n} rule${n === 1 ? " stands" : "s stand"} only in ${f.routed.file}, which is opened when a task matches its words: ${quote(rules.map((r) => r.text))}`,
          file: f.routed.file,
          startLine: rules[0]?.line,
          hint: `apply puts ${n === 1 ? "it" : "them"} back into ${back.source}: ${applyCommand(void 0, root)}`
        });
      }
    }
    const index = workspace.files.find((f) => f.rel === manifest.index.file || path5.resolve(f.abs) === path5.resolve(root, manifest.index.file));
    if (manifest.mode === "folder" && index) {
      const lines = index.content.split(/\r?\n/);
      const cut = cutIndexLines(root, manifest, lines, cutIndexLine);
      if (cut.size > 0) {
        out.push({
          rule: "MM025",
          severity: "med",
          message: `${cut.size} line${cut.size === 1 ? "" : "s"} of ${manifest.index.file} lost the end of a rule when an earlier version cut ${cut.size === 1 ? "it" : "them"} to fit: ${quote([...cut].map(([i, whole]) => whole.slice(lines[i].trimEnd().length).replace(/^[\s,;:.]+/, "")))}`,
          file: index.rel,
          startLine: Math.min(...cut.keys()) + 1,
          hint: `apply puts the whole line${cut.size === 1 ? "" : "s"} back: ${applyCommand(void 0, root)}`
        });
      }
    }
    return out;
  }
};
var RULES = [mm001, mm002, mm003, mm004, mm005, mm006, mm007, mm008, mm009, mm010, mm014, mm015, mm017, mm018, mm019, mm020, mm021, mm022, mm023, mm024, mm025];
function ruleById(id) {
  return RULES.find((r) => r.id.toLowerCase() === id.toLowerCase());
}

// src/workspace/folderUndo.ts
var folderUndo_exports = {};
__export(folderUndo_exports, {
  MANIFEST_LOST: () => MANIFEST_LOST,
  MANIFEST_LOST_NO_BACKUP: () => MANIFEST_LOST_NO_BACKUP,
  applyFolderUndo: () => applyFolderUndo,
  backupBeforeForcedUndo: () => backupBeforeForcedUndo,
  damagedOriginalMessage: () => damagedOriginalMessage,
  keptBackupsNote: () => keptBackupsNote,
  keptOnlyMessage: () => keptOnlyMessage,
  manifestLostMessage: () => manifestLostMessage,
  planFolderUndo: () => planFolderUndo,
  planLostManifestUndo: () => planLostManifestUndo,
  planOldManifestUndo: () => planOldManifestUndo,
  readUndoManifest: () => readUndoManifest,
  undoBackupsLabel: () => undoBackupsLabel,
  undoNoBackupMessage: () => undoNoBackupMessage,
  undoRefusal: () => undoRefusal
});
import fs8 from "node:fs";
import os from "node:os";
import path9 from "node:path";

// src/workspace/folderApply.ts
var folderApply_exports = {};
__export(folderApply_exports, {
  applyFolderPlan: () => applyFolderPlan,
  codexHomeNote: () => codexHomeNote,
  folderPlanDeletes: () => folderPlanDeletes,
  folderPlanMoves: () => folderPlanMoves,
  refuseSymlink: () => refuseSymlink,
  renderFolderFiles: () => renderFolderFiles,
  undoOperations: () => undoOperations,
  writesCodexHome: () => writesCodexHome
});
import fs7 from "node:fs";
import path8 from "node:path";

// src/workspace/applyRecord.ts
var applyRecord_exports = {};
__export(applyRecord_exports, {
  fileHash: () => fileHash,
  hashesPath: () => hashesPath,
  inProgress: () => inProgress,
  inProgressPath: () => inProgressPath,
  interruptedManifest: () => interruptedManifest,
  originalsDir: () => originalsDir,
  readHashes: () => readHashes
});
import fs6 from "node:fs";
import path7 from "node:path";

// src/workspace/safeWrite.ts
var safeWrite_exports = {};
__export(safeWrite_exports, {
  bytesHash: () => bytesHash,
  clearTemps: () => clearTemps,
  isTempName: () => isTempName,
  removeFolder: () => removeFolder,
  writeFileSafely: () => writeFileSafely
});
import { createHash } from "node:crypto";
import fs5 from "node:fs";
import path6 from "node:path";
var TEMP = /^\..+\.minnimemory-(\d+)-\d+\.tmp$/;
var count = 0;
var isTempName = (name) => TEMP.test(name);
function bytesHash(content) {
  return createHash("sha256").update(content).digest("hex");
}
function renameOver(tmp, abs) {
  for (let tries = 0; ; tries++) {
    try {
      fs5.renameSync(tmp, abs);
      return;
    } catch (err) {
      const busy = process.platform === "win32" && ["EPERM", "EACCES", "EBUSY"].includes(err.code ?? "");
      if (!busy || tries >= 20) throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 25);
    }
  }
}
function flushFolder(dir) {
  try {
    const fd = fs5.openSync(dir, "r");
    try {
      fs5.fsyncSync(fd);
    } finally {
      fs5.closeSync(fd);
    }
  } catch {
  }
}
function writeFileSafely(abs, content) {
  let mode;
  try {
    mode = fs5.statSync(abs).mode & 4095;
  } catch {
  }
  if (mode !== void 0) fs5.accessSync(abs, fs5.constants.W_OK);
  const tmp = path6.join(path6.dirname(abs), `.${path6.basename(abs)}.minnimemory-${process.pid}-${++count}.tmp`);
  try {
    const fd = fs5.openSync(tmp, "wx", mode ?? 438);
    try {
      const bytes = typeof content === "string" ? Buffer.from(content, "utf8") : content;
      for (let at = 0; at < bytes.length; ) at += fs5.writeSync(fd, bytes, at);
      if (mode !== void 0) fs5.fchmodSync(fd, mode);
      fs5.fsyncSync(fd);
    } finally {
      fs5.closeSync(fd);
    }
    renameOver(tmp, abs);
  } catch (err) {
    try {
      fs5.rmSync(tmp, { force: true });
    } catch {
    }
    const e = err;
    if (e.path === tmp) e.path = abs;
    throw err;
  }
  flushFolder(path6.dirname(abs));
}
function removeFolder(dir) {
  let target = dir;
  try {
    const gone = path6.join(path6.dirname(dir), `.${path6.basename(dir)}.minnimemory-${process.pid}-${++count}.tmp`);
    fs5.renameSync(dir, gone);
    target = gone;
  } catch {
  }
  fs5.rmSync(target, { recursive: true, force: true });
}
function clearTemps(dirs) {
  for (const dir of new Set(dirs)) {
    let names;
    try {
      names = fs5.readdirSync(dir);
    } catch {
      continue;
    }
    for (const name of names) {
      const pid = Number(TEMP.exec(name)?.[1]);
      if (!pid || pid !== process.pid && isRunning(pid)) continue;
      try {
        fs5.rmSync(path6.join(dir, name), { recursive: true, force: true });
      } catch {
      }
    }
  }
}
function isRunning(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err.code === "EPERM";
  }
}

// src/workspace/applyRecord.ts
var originalsDir = (root) => path7.join(root, COMPILED_DIR_NAME, "original");
var hashesPath = (root) => path7.join(originalsDir(root), HASHES_FILE);
var inProgressPath = (root) => path7.join(originalsDir(root), IN_PROGRESS_FILE);
function readHashes(root) {
  try {
    const raw = JSON.parse(fs6.readFileSync(hashesPath(root), "utf8"));
    if (typeof raw !== "object" || raw === null) return {};
    return Object.fromEntries(Object.entries(raw).filter((e) => typeof e[1] === "string"));
  } catch {
    return {};
  }
}
function fileHash(abs) {
  try {
    return bytesHash(fs6.readFileSync(abs));
  } catch {
    return void 0;
  }
}
function inProgress(root, manifest) {
  try {
    const startedFrom = parseManifest(fs6.readFileSync(path7.join(root, COMPILED_DIR_NAME, "manifest.json"), "utf8"));
    if (startedFrom) return `${JSON.stringify({ ...JSON.parse(manifest), startedFrom }, null, 2)}
`;
  } catch {
  }
  return manifest;
}
function interruptedManifest(root) {
  try {
    const next = parseManifest(fs6.readFileSync(inProgressPath(root), "utf8"));
    if (!next?.startedFrom) return next;
    const { startedFrom, ...rest } = next;
    const checked = parseManifest(JSON.stringify(startedFrom));
    return checked ? { ...rest, startedFrom: checked } : rest;
  } catch {
    return void 0;
  }
}

// src/workspace/folderApply.ts
function refuseSymlink(abs, what) {
  try {
    if (fs7.lstatSync(abs).isSymbolicLink()) throw new FolderError(`${what} is a symlink (${abs}); refusing to write through it`);
  } catch (err) {
    if (err instanceof FolderError) throw err;
  }
}
function containedInEither(root, extra, abs) {
  return containedIn(root, abs) || extra.some((e) => path8.resolve(abs) === path8.resolve(e));
}
function applyFolderPlan(plan, options = {}) {
  if (plan.chain) {
    if (plan.secrets.length > 0 && !options.allowSecrets) applyOneFolderPlan(plan, options);
    if (plan.self && ACTS.has(plan.self.verdict)) applyOneFolderPlan(plan.self, options);
    for (const part of plan.chain) applyOneFolderPlan(part, options);
    return;
  }
  applyOneFolderPlan(plan, options);
}
function applyOneFolderPlan(plan, options = {}) {
  if (plan.secrets.length > 0 && !options.allowSecrets) {
    throw new FolderError(
      `${plan.secrets.length} credential-shaped string(s) in the files to rewrite; refusing to copy them into routed files
  rotate and remove them, or pass --allow-secrets to proceed anyway`
    );
  }
  const extraRoot = (plan.hostImportRewrites ?? []).map((r) => r.file);
  const originalDir = path8.join(plan.root, COMPILED_DIR_NAME, "original");
  for (const op of plan.operations) {
    const target = op.op === "copy" ? op.to : op.op === "write" ? op.path : void 0;
    if (target && containedIn(originalDir, target) && fs7.existsSync(target)) {
      throw new FolderError(`refusing to apply: ${target} already exists, and it is the backup undo restores from; nothing was changed`);
    }
  }
  const takeBack = [];
  const priorOf = (abs) => {
    try {
      return fs7.statSync(abs).isFile() ? fs7.readFileSync(abs) : void 0;
    } catch {
      return void 0;
    }
  };
  const putBack = (abs, prior) => () => prior === void 0 ? fs7.rmSync(abs, { force: true }) : writeFileSafely(abs, prior);
  const makeDir = (dir) => {
    const made = [];
    for (let d = dir; !fs7.existsSync(d) && path8.dirname(d) !== d; d = path8.dirname(d)) made.push(d);
    fs7.mkdirSync(dir, { recursive: true });
    for (const d of made.reverse()) {
      takeBack.push(() => {
        try {
          fs7.rmdirSync(d);
        } catch {
        }
      });
    }
  };
  let ownFiles;
  const write = (target, content) => {
    refuseSymlink(target, target);
    makeDir(path8.dirname(target));
    if (ownFiles === void 0 && !containedIn(path8.join(plan.root, COMPILED_DIR_NAME), target)) ownFiles = takeBack.length;
    const step = putBack(target, priorOf(target));
    writeFileSafely(target, content);
    takeBack.push(step);
  };
  clearTemps(plan.operations.map((op) => path8.dirname(op.op === "copy" || op.op === "move" ? op.to : op.path)));
  try {
    const manifestOp = plan.operations.find((op) => op.op === "write" && op.path === path8.join(plan.root, COMPILED_DIR_NAME, "manifest.json"));
    if (manifestOp) {
      const before = readHashes(plan.root);
      const hashes = { ...before };
      const name = (abs) => path8.relative(originalDir, abs).split(path8.sep).join("/");
      for (const op of plan.operations) {
        if (op.op === "copy" && containedIn(originalDir, op.to)) hashes[name(op.to)] = bytesHash(op.content);
        const moved = op.op === "move" && containedIn(originalDir, op.from) ? before[name(op.from)] : void 0;
        if (op.op === "move" && moved !== void 0) hashes[name(op.to)] = moved;
      }
      if (Object.keys(hashes).length > 0) write(hashesPath(plan.root), `${JSON.stringify(hashes, null, 2)}
`);
      write(inProgressPath(plan.root), inProgress(plan.root, manifestOp.content));
    }
    for (const op of plan.operations) {
      if (op.op === "copy" || op.op === "write") {
        const target = op.op === "copy" ? op.to : op.path;
        refuseSymlink(target, target);
        if (!containedInEither(plan.root, extraRoot, target)) throw new FolderError(`refusing to write outside the workspace: ${target}`);
        write(target, op.content);
      } else if (op.op === "move") {
        refuseSymlink(op.to, op.to);
        if (!containedInEither(plan.root, extraRoot, op.to) || !containedInEither(plan.root, extraRoot, op.from)) {
          throw new FolderError(`refusing to move outside the workspace: ${op.from} -> ${op.to}`);
        }
        makeDir(path8.dirname(op.to));
        ownFiles ??= takeBack.length;
        const priorTo = priorOf(op.to);
        const { from, to } = op;
        fs7.renameSync(from, to);
        takeBack.push(() => {
          fs7.renameSync(to, from);
          if (priorTo !== void 0) writeFileSafely(to, priorTo);
        });
      } else {
        if (!containedInEither(plan.root, extraRoot, op.path)) throw new FolderError(`refusing to delete outside the workspace: ${op.path}`);
        ownFiles ??= takeBack.length;
        const step = putBack(op.path, priorOf(op.path));
        fs7.rmSync(op.path, { force: true });
        takeBack.push(step);
      }
    }
    if (manifestOp) fs7.rmSync(inProgressPath(plan.root), { force: true });
  } catch (err) {
    let stuck;
    for (let i = takeBack.length - 1; i >= (stuck === void 0 ? 0 : ownFiles ?? 0); i--) {
      try {
        takeBack[i]();
      } catch (failed) {
        stuck ??= failed.path ?? "a file";
      }
    }
    const e = err;
    if (stuck !== void 0) {
      throw new FolderError(
        `apply stopped at ${e.path ?? "a file"} (${e.code ?? e.message}) and could not put everything back: ${stuck} is not as it was. Your originals are in ${originalsDir(plan.root).split(path8.sep).join("/")}/. Run undo: it puts every file back.`
      );
    }
    if (err instanceof FolderError) throw err;
    const home = e.path && (e.code === "EPERM" || e.code === "EACCES") ? currentTraits().sandboxBlocks([{ op: "delete", path: e.path }]) : void 0;
    throw new FolderError(
      `apply could not write ${e.path ?? "a file"} (${e.code ?? e.message}). Everything this run had written was put back, so nothing was changed. ` + (home ? codexHomeNote(home) : `Check that the file is not read-only or open in another program, then run apply again.`)
    );
  }
}
function renderFolderFiles(plan) {
  return plan.operations.filter((op) => op.op === "copy" || op.op === "write").map((op) => ({ path: op.op === "copy" ? op.to : op.path, content: op.content }));
}
function folderPlanMoves(plan) {
  return planOperations(plan).filter((op) => op.op === "move").map((op) => ({ from: op.from, to: op.to }));
}
function folderPlanDeletes(plan) {
  return planOperations(plan).filter((op) => op.op === "delete").map((op) => op.path);
}
function undoOperations(plan) {
  return [...plan.operations, ...(plan.chain ?? []).flatMap((p) => p.operations)];
}
function writesCodexHome(operations) {
  const home = path8.resolve(hostConfigDir("codex"));
  const touches = (abs) => containedIn(home, abs);
  return operations.some((op) => op.op === "move" ? touches(op.from) || touches(op.to) : op.op === "copy" ? touches(op.to) : touches(op.path)) ? home : void 0;
}
function codexHomeNote(home) {
  return `This command writes your Codex home (${home}), where your user AGENTS.md lives, and Codex's sandbox does not let commands write there. Run it outside the sandbox: ask to run it with escalated permissions (one approval), or have the person run it in their own terminal. Do not drop the home with --only-this-folder to get past the sandbox: that leaves the user file, loaded in every session, uncompiled.`;
}

// src/workspace/importLine.ts
var importLine_exports = {};
__export(importLine_exports, {
  importPath: () => importPath,
  leadingImport: () => leadingImport
});
var importPath = (written) => written.replace(/\\ /g, " ");
function leadingImport(line) {
  const m = /^(\s*@(?:\\ |\S)*([\\/]))((?:\\ |[\p{L}\p{M}\p{N}_.-])+\.md)(\s.*)?$/u.exec(line);
  if (!m) return void 0;
  const [, prefix, sep, name, rest] = m;
  return { prefix, sep, name, rest: rest ?? "", path: importPath(`${prefix.trimStart().slice(1)}${name}`) };
}

// src/workspace/indexCarry.ts
var indexCarry_exports = {};
__export(indexCarry_exports, {
  indexSince: () => indexSince
});
var comesFrom = (line, original) => {
  const [a, b] = [withoutTargets(line), withoutTargets(original)];
  return a === b || /^\s*[-*]\s+\[/.test(a) && a.includes("]()") && b.startsWith(a);
};
function indexSince(current, backup, appliedHash, known) {
  if (hash(normalised(current)) === appliedHash) return { kind: "restore", content: backup, added: [] };
  if (backup !== void 0 && backup.startsWith(current)) return { kind: "restore", content: backup, added: [] };
  const lines = normalised(current).split("\n");
  const originals = backup === void 0 ? [] : normalised(backup).split("\n").filter((l) => l.trim() !== "");
  const region = generatedRegion(lines, LIST_START, LIST_END);
  const inRegion = (i) => region !== void 0 && i >= region.from && i <= region.to;
  const blank = (i) => (lines[i] ?? "x").trim() === "";
  const outside = lines.flatMap((l, i) => blank(i) || inRegion(i) || originals.some((o) => comesFrom(l, o)) ? [] : [i]);
  const inList = lines.flatMap((l, i) => inRegion(i) && /\.md\b/.test(l) && /^\s*[-*]\s/.test(l) && !known.some((name) => l.includes(name)) ? [i] : []);
  const wanted = [appliedHash, ...backup === void 0 ? [] : [hash(normalised(backup))]];
  const proven = (removed) => {
    const left = lines.filter((_, i) => !removed.has(i)).join("\n");
    return [left, `${left}
`, left.replace(/\n$/, "")].some((t) => wanted.includes(hash(t)));
  };
  for (const added of inList.length > 0 ? [outside, [...outside, ...inList]] : [outside]) {
    if (added.length === 0) continue;
    for (const before of [0, 1, Infinity]) {
      for (const after of [0, 1, Infinity]) {
        const removed = new Set(added);
        for (const at of added) {
          for (let i = at - 1, n = 0; n < before && i >= 0 && blank(i); i--, n++) removed.add(i);
          for (let i = at + 1, n = 0; n < after && i < lines.length && blank(i); i++, n++) removed.add(i);
        }
        if (!proven(removed)) continue;
        return { kind: "restore", content: carried(lines, removed, inRegion, backup), added: added.sort((a, b) => a - b).map((i) => lines[i].trim()) };
      }
    }
  }
  return { kind: "changed", lines: originals.filter((o) => !lines.some((l, i) => !inRegion(i) && comesFrom(l, o))) };
}
function carried(lines, removed, inRegion, backup) {
  const segments = backup?.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const eol = eolOf(backup ?? "");
  const blankSegment = (j) => segments[j] !== void 0 && segments[j].trim() === "";
  const inserts = /* @__PURE__ */ new Map();
  let at = -1;
  let blanks = 0;
  let place;
  lines.forEach((line, i) => {
    if (removed.has(i)) {
      if (place === void 0) {
        place = at;
        let n = 0;
        for (; n < blanks && blankSegment(place + 1); n++) place++;
        if (n < blanks && at >= 0 && !/^\s*[-*]\s/.test(line)) inserts.set(place, [...inserts.get(place) ?? [], ""]);
      }
      inserts.set(place, [...inserts.get(place) ?? [], line]);
      return;
    }
    if (inRegion(i)) return;
    place = void 0;
    if (line.trim() === "") {
      blanks++;
      return;
    }
    const next = segments.findIndex((s, j) => j > at && s.trim() !== "" && comesFrom(line, s.replace(/\r?\n$/, "")));
    if (next >= 0) [at, blanks] = [next, 0];
  });
  let out = "";
  for (let j = -1; j < segments.length; j++) {
    if (j >= 0) out += segments[j];
    const block = inserts.get(j);
    if (!block) continue;
    if (j === segments.length - 1) while (block.at(-1)?.trim() === "") block.pop();
    const closed = out === "" || out.endsWith("\n");
    out += `${closed ? "" : eol}${block.join(eol)}${closed ? eol : ""}`;
  }
  return out;
}

// src/workspace/folderUndo.ts
var MANIFEST_LOST = "Restore it from git, or run undo to put the original back from .minnimemory/original/.";
var MANIFEST_LOST_NO_BACKUP = "Restore it from git. The backups are not on this machine (.minnimemory/original/ stays on the machine that ran apply), so undo cannot put the original back here.";
function undoNoBackupMessage(root) {
  return `undo cannot run here: ${COMPILED_DIR_NAME}/${manifestLostState(root)}, and the backups are not on this machine (${COMPILED_DIR_NAME}/original/ stays on the machine that ran apply). Restore manifest.json from git, or go back to the commit before the compile.`;
}
function manifestLostMessage(root) {
  if (interruptedManifest(root)) return `apply refused: ${manifestLostState(root)}. Run undo first: it puts every file back as it was before that apply. Nothing was changed.`;
  const { restorable, kept } = lostManifestBackups(root);
  const head = `apply refused: ${COMPILED_DIR_NAME}/${manifestLostState(root)}, so nothing was changed. `;
  if (restorable.length > 0) return head + MANIFEST_LOST;
  if (kept.length === 0) return head + MANIFEST_LOST_NO_BACKUP;
  return head + `Undo has nothing left to restore: ` + keptOnlyMessage(kept.map((rel) => `${COMPILED_DIR_NAME}/original/${rel}`)) + " Then run apply again.";
}
function hostRestoreRefusal(root, backup) {
  const host = backup.abs;
  if (!/\.md$/i.test(path9.basename(host))) {
    return `manifest.json names ${host}, which is not a markdown file`;
  }
  if (backup.backupFile !== encodeAbsolutePath(host)) return "manifest.json names a backup that is not the one apply writes for that file";
  const current = readIfExists(host);
  if (current === void 0) return `${host} no longer exists, so undo does not create it again`;
  const importsFromHere = current.split(/\r?\n/).some((line) => {
    const m = /^\s*@((?:\\ |\S)+)/.exec(line);
    if (!m) return false;
    const named = importPath(m[1]);
    const expanded = named.startsWith("~/") || named.startsWith("~\\") ? path9.join(os.homedir(), named.slice(2)) : named;
    return containedIn(root, path9.isAbsolute(expanded) ? expanded : path9.resolve(path9.dirname(host), expanded));
  });
  if (!importsFromHere) return `${host} imports no file from this folder, so there is nothing of this folder's to put back in it`;
  return void 0;
}
function refuseOutside(plan) {
  const ok = (p) => containedIn(plan.root, p) || (plan.hostRestored ?? []).some((h) => path9.resolve(p) === path9.resolve(h));
  for (const op of plan.operations) {
    if (op.op === "copy" && ok(op.from) && path9.resolve(op.to).startsWith(path9.resolve(undoBackupsDir()) + path9.sep)) continue;
    const bad = (op.op === "move" || op.op === "copy" ? [op.from, op.to] : [op.path]).find((p) => !ok(p));
    if (bad) throw new FolderError(`undo refused: ${COMPILED_DIR_NAME}/manifest.json names a path outside this folder (${bad}). Nothing was changed.`);
  }
}
function restore(plan) {
  refuseOutside(plan);
  return { kind: "restore", plan };
}
function undoRefusal(plan) {
  const parts = [];
  if (plan.manifestLost) {
    parts.push(`${manifestLostState(plan.root)}, so undo cannot tell whether the files it restores were edited since the last apply`);
  }
  if (plan.edited.length > 0) {
    parts.push(`${plan.edited.length} file(s) were edited since the last apply and undo would discard those edits: ${plan.edited.join(", ")}`);
  }
  if (plan.recreated?.length) {
    parts.push(`${plan.recreated.length} file(s) were made again since apply where undo puts the original back, and undo would replace them: ${plan.recreated.join(", ")}`);
  }
  if (plan.reapplied) {
    parts.push("this workspace was re-applied since the first apply, and undo restores the originals from before the first apply, so every change folded in since would be discarded");
  }
  if (parts.length === 0) return void 0;
  return `undo refused: ${parts.join("; ")}. Copy what you want to keep out of those files first (nothing changes until undo runs), or pass --force: undo then copies the current files to ${undoBackupsLabel()} first, so the discarded changes can still be read.`;
}
var undoBackupsDir = () => path9.join(hostConfigDir(), "minnimemory", "undo-backups");
var undoBackupsStamp = (now) => path9.join(undoBackupsDir(), now.toISOString().replace(/[:.]/g, "-"));
function undoBackupsLabel() {
  const dir = undoBackupsDir();
  const rel = path9.relative(os.homedir(), dir);
  const shown = rel && !rel.startsWith("..") && !path9.isAbsolute(rel) ? `~/${rel}` : dir;
  return `${shown.split(path9.sep).join("/")}/`;
}
function backupBeforeForcedUndo(plan, now = /* @__PURE__ */ new Date()) {
  const dest = undoBackupsStamp(now);
  const bookkeeping = path9.join(plan.root, COMPILED_DIR_NAME);
  const files = /* @__PURE__ */ new Set();
  const collect = (abs) => {
    if (abs === bookkeeping || containedIn(bookkeeping, abs)) return;
    let st;
    try {
      st = fs8.lstatSync(abs);
    } catch {
      return;
    }
    if (st.isDirectory()) for (const e of fs8.readdirSync(abs)) collect(path9.join(abs, e));
    else if (st.isFile()) files.add(path9.resolve(abs));
  };
  for (const op of plan.operations) if (op.op !== "copy") collect(op.op === "move" ? op.to : op.path);
  if (files.size === 0) return void 0;
  for (const abs of files) {
    const rel = containedIn(plan.root, abs) ? path9.relative(plan.root, abs) : path9.join("outside", abs.replace(/[^a-zA-Z0-9._-]/g, "-"));
    fs8.mkdirSync(path9.dirname(path9.join(dest, rel)), { recursive: true });
    writeFileSafely(path9.join(dest, rel), fs8.readFileSync(abs));
  }
  return dest;
}
function readUndoManifest(root) {
  const next = interruptedManifest(root);
  const done = next?.startedFrom ?? readFolderManifest(root);
  if (!next || !done) return next ?? done;
  const named = new Set(next.sources.flatMap((s) => s.routed.map((r) => r.file)));
  return {
    ...next,
    startedFrom: done,
    sources: next.sources.map((s) => {
      const older = done.sources.find((d) => d.origin === s.origin)?.routed.filter((r) => !named.has(r.file)) ?? [];
      return older.length > 0 ? { ...s, routed: [...s.routed, ...older] } : s;
    })
  };
}
function damagedOriginalMessage(root, files) {
  return `undo stopped, nothing was changed: the backup of ${files.join(", ")} under ${toRel(root, originalsDir(root))}/ is not the file apply backed up (it is damaged or was edited), so undo does not put it over your file. Both are left as they are. Your text is still here: in the file itself and in the ${ON_DEMAND_DIR_NAME}/ pieces its list names. If you have a whole copy of the original, put it in place of that backup and run undo again.`;
}
function planFolderUndo(root, manifest) {
  const self = planOneFolderUndo(root, manifest);
  const recorded = manifest?.host;
  const traits = recorded === void 0 ? currentTraits() : hostTraits(recorded);
  if (manifest?.chainOf || !traits.chainLoaded) return self;
  const start = pathKey(path9.resolve(root));
  const parts = [];
  for (const dir of codexChainFolders(root)) {
    const m = readFolderManifest(dir);
    if (!m?.chainOf || pathKey(path9.resolve(m.chainOf)) !== start) continue;
    const part = planOneFolderUndo(dir, m);
    if (part.kind !== "restore") return part;
    parts.push(part.plan);
  }
  if (parts.length === 0) return self;
  if (self.kind === "restore") return { kind: "restore", plan: { ...self.plan, chain: parts } };
  if (self.kind !== "none") return self;
  const [first, ...rest] = parts;
  return { kind: "restore", plan: { ...first, chain: rest } };
}
function planOneFolderUndo(root, manifest) {
  if (!manifest) return { kind: "none" };
  const originalDir = path9.join(root, COMPILED_DIR_NAME, "original");
  const operations = [];
  const missing = [];
  const damaged = [];
  const hashes = readHashes(root);
  const wantBackup = (rel) => {
    const bak = path9.join(originalDir, `${rel}.bak`);
    const content = readIfExists(bak);
    const hash2 = hashes[`${rel}.bak`];
    if (hash2 !== void 0 && fileHash(bak) !== hash2) {
      if (fileHash(path9.join(root, rel)) === hash2) {
        operations.push({ op: "write", path: path9.join(root, rel), content: fs8.readFileSync(path9.join(root, rel), "utf8") });
        return;
      }
      if (content !== void 0) {
        damaged.push(rel);
        return;
      }
    }
    if (content === void 0 || content.includes(LIST_START)) missing.push(rel);
    else operations.push({ op: "write", path: path9.join(root, rel), content });
  };
  const indexIsASource = manifest.sources.some((s) => s.origin === manifest.index.file);
  if (!manifest.index.created && !indexIsASource) wantBackup(manifest.index.file);
  for (const s of manifest.sources) {
    if (s.compiled) {
      wantBackup(s.origin);
      if (s.file !== s.origin) operations.push({ op: "delete", path: path9.join(root, s.file) });
    } else if (s.origin !== s.file) {
      operations.push({ op: "move", from: path9.join(root, s.file), to: path9.join(root, s.origin) });
    }
  }
  const hostBackups = [];
  const notes = [];
  const copies = [];
  for (const backup of manifest.hostImportBackups ?? (manifest.hostImportBackup ? [manifest.hostImportBackup] : [])) {
    const back = hostBack(root, backup, hashes[backup.backupFile]);
    if (back.missing) missing.push(backup.abs);
    if (back.content !== void 0) hostBackups.push({ abs: backup.abs, content: back.content });
    if (back.copy) copies.push(back.copy);
    if (back.note) notes.push(back.note);
  }
  if (damaged.length > 0) return { kind: "damaged-original", files: damaged };
  if (missing.length > 0) return { kind: "missing-original", files: missing };
  const edited = [];
  const indexNote = carryIndex(root, manifest, indexIsASource, operations, edited);
  if (indexNote) notes.push(indexNote);
  const indexAbs = path9.join(root, manifest.index.file);
  const restoredIndex = operations.find((o) => o.op === "write" && path9.resolve(o.path) === path9.resolve(indexAbs));
  const addedLater = new Set(manifest.sources.filter((s) => s.addedAfterFirstApply).map((s) => path9.resolve(root, s.origin)));
  if (restoredIndex && addedLater.size > 0) {
    const unlisted = operations.filter((o) => o.op === "move" && addedLater.has(path9.resolve(o.to)) && path9.dirname(path9.resolve(o.to)) === path9.resolve(path9.dirname(indexAbs))).map((o) => path9.basename(o.to)).filter((name) => !new RegExp(`(^|[^A-Za-z0-9_.-])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(restoredIndex.content));
    for (const s of manifest.sources) {
      if (!s.addedAfterFirstApply || s.file !== s.origin || !fs8.existsSync(path9.join(root, s.file))) continue;
      if (!restoredIndex.content.includes(s.file)) unlisted.push(s.file);
    }
    if (unlisted.length > 0) {
      notes.push(`${unlisted.join(", ")} kept, but the restored ${manifest.index.file} has no line for ${unlisted.length === 1 ? "it" : "them"} (added after the first apply); add one by hand`);
    }
  }
  const before = new Map((manifest.startedFrom?.sources ?? []).flatMap((s) => [[s.file, s.hash], ...s.routed.map((r) => [r.file, r.hash])]));
  const startedAs = (file) => before.get(file);
  for (const s of manifest.sources) {
    if (s.compiled) {
      const current = readIfExists(path9.join(root, s.file));
      if (current !== void 0 && hash(normalised(current)) !== s.hash && hash(normalised(current)) !== startedAs(s.file) && !(s.file === s.origin && startsOriginal(current, path9.join(root, s.origin), operations))) edited.push(s.file);
    }
    for (const r of s.routed) {
      const abs = path9.join(root, r.file);
      const content = readIfExists(abs);
      if (content === void 0) continue;
      if (driftHash(content) !== r.hash && driftHash(content) !== startedAs(r.file)) edited.push(r.file);
      operations.push({ op: "delete", path: abs });
    }
  }
  const recreated = operations.flatMap((o) => {
    if (o.op !== "move" && o.op !== "write") return [];
    const to = o.op === "move" ? o.to : o.path;
    const there = fileHash(to);
    if (there === void 0 || manifest.index.file === toRel(root, to)) return [];
    if (o.op === "move") return fs8.existsSync(o.from) && fileHash(o.from) !== there ? [toRel(root, to)] : [];
    const sortedAway = manifest.sources.some((s) => s.compiled && s.file !== s.origin && path9.join(root, s.origin) === to);
    return sortedAway && there !== bytesHash(o.content) && !o.content.startsWith(readIfExists(to) ?? "") ? [toRel(root, to)] : [];
  });
  const reapplied = manifest.nothingToLose !== true && fs8.existsSync(path9.join(root, COMPILED_DIR_NAME, "previous"));
  for (const b of hostBackups) operations.push({ op: "write", path: b.abs, content: b.content });
  operations.unshift(...copies);
  operations.push({ op: "delete", path: path9.join(root, COMPILED_DIR_NAME) });
  const leaving = new Set(
    operations.flatMap((o) => o.op === "delete" ? [path9.resolve(o.path)] : o.op === "move" ? [path9.resolve(o.from)] : [])
  );
  const allLeaving = (dir) => {
    let entries;
    try {
      entries = fs8.readdirSync(dir, { withFileTypes: true });
    } catch {
      return false;
    }
    return entries.every((e) => {
      const abs = path9.resolve(dir, e.name);
      return isTempName(e.name) || leaving.has(abs) || e.isDirectory() && allLeaving(abs);
    });
  };
  const dirsToClean = /* @__PURE__ */ new Set([path9.join(root, ALWAYS_ON_DIR_NAME), path9.join(root, ON_DEMAND_DIR_NAME), path9.join(root, manifest.routedDir)]);
  for (const abs of dirsToClean) {
    if (fs8.existsSync(abs) && allLeaving(abs)) {
      operations.push({ op: "delete", path: abs });
      leaving.add(path9.resolve(abs));
    }
  }
  const routedParent = path9.dirname(path9.join(root, manifest.routedDir));
  if (routedParent !== root && path9.basename(routedParent) === ".claude" && fs8.existsSync(routedParent) && allLeaving(routedParent)) {
    operations.push({ op: "delete", path: routedParent });
  }
  const moved = manifest.sources.filter((s) => s.file !== s.origin).map((s) => ({ from: path9.join(root, s.file), to: path9.join(root, s.origin) }));
  return restore({ root, operations, edited, ...recreated.length > 0 ? { recreated } : {}, reapplied, ...moved.length > 0 ? { moved } : {}, hostRestored: hostBackups.length > 0 ? hostBackups.map((b) => b.abs) : void 0, notes: notes.length > 0 ? notes : void 0 });
}
function startsOriginal(current, abs, operations) {
  const back = operations.find((o) => o.op === "write" && o.path === abs);
  return back !== void 0 && back.content.startsWith(current);
}
function carryIndex(root, manifest, indexIsASource, operations, edited) {
  if (indexIsASource) return void 0;
  const file = manifest.index.file;
  const abs = path9.join(root, file);
  const current = readIfExists(abs);
  const queued = operations.find((o) => o.op === "write" && o.path === abs);
  if (current === void 0) return void 0;
  if (!manifest.index.created && !queued) return void 0;
  const known = manifest.sources.flatMap((s) => [s.file, s.origin, ...s.routed.map((r) => r.file)]).map((f) => path9.posix.basename(f));
  const started = manifest.startedFrom?.index.hash;
  const since = indexSince(current, queued?.content, started !== void 0 && hash(normalised(current)) === started ? started : manifest.index.hash, known);
  if (since.kind === "changed") {
    const shown = since.lines.slice(0, 3).map((l) => `"${l.length > 80 ? `${l.slice(0, 77)}...` : l}"`);
    const more2 = since.lines.length - shown.length;
    edited.push(`${file}${shown.length > 0 ? ` (changed or removed: ${shown.join(", ")}${more2 > 0 ? ` and ${more2} more` : ""})` : ""}`);
  }
  const content = since.kind === "restore" ? since.content : void 0;
  if (queued) queued.content = content ?? queued.content;
  else operations.push(content === void 0 ? { op: "delete", path: abs } : { op: "write", path: abs, content });
  if (since.kind !== "restore" || since.added.length === 0) return void 0;
  const lines = since.added.slice(0, 5).map((l) => `"${l.length > 80 ? `${l.slice(0, 77)}...` : l}"`);
  const more = since.added.length - lines.length;
  return `kept in ${file}, added since apply: ${lines.join(", ")}${more > 0 ? ` and ${more} more` : ""}`;
}
function hostBack(root, backup, hash2) {
  const name = path9.basename(backup.abs);
  const bak = path9.join(originalsDir(root), backup.backupFile);
  const own = backup.backupFile === encodeAbsolutePath(backup.abs);
  const original = own ? readIfExists(bak) : void 0;
  const current = readIfExists(backup.abs);
  const whole = original !== void 0 && (hash2 === void 0 || fileHash(bak) === hash2);
  const kept = () => {
    if (original === void 0 || current !== void 0 && original === current) return { note: "" };
    const to = path9.join(undoBackupsStamp(/* @__PURE__ */ new Date()), "outside", backup.backupFile.replace(/\.bak$/, ""));
    return { note: `. Its text from before apply is kept in ${to.split(path9.sep).join("/")}`, copy: { op: "copy", from: bak, to, content: original } };
  };
  const why = hostRestoreRefusal(root, backup);
  if (why || current === void 0) {
    const k2 = kept();
    return { note: `${name} was not restored: ${why ?? "it no longer exists"}${k2.note}`, copy: k2.copy };
  }
  const back = withEol(unrewriteImportLines(current, backup.abs, root), eolOf(current));
  if (original === void 0) {
    return hash2 !== void 0 && fileHash(backup.abs) === hash2 ? {} : { missing: true };
  }
  if (back === original || hash2 !== void 0 && bytesHash(back) === hash2) return { content: back };
  if (!whole) {
    const k2 = kept();
    return { content: back, note: `the backup of ${name} is damaged, so undo could not check it. Your version is kept, with its imports put back${k2.note.replace("Its text from before apply", "The damaged backup")}`, copy: k2.copy };
  }
  if (isFirstPart(back, original)) {
    return { content: original, note: `${name} held only the first ${Buffer.byteLength(current)} of ${Buffer.byteLength(original)} bytes (a write was cut off), so it was put back whole from the backup` };
  }
  const plain = (l) => (/^\s*@/.test(l) ? l.replace(new RegExp(`([\\\\/])${ALWAYS_ON_DIR_NAME}[\\\\/]`), "$1") : l).trimEnd();
  const lines = (t) => normalised(t).split("\n").map(plain).filter((l) => l !== "");
  const now = new Set(lines(back));
  if (lines(original).every((l) => now.has(l))) return { content: back };
  const k = kept();
  return { content: back, note: `${name} no longer has every line it had before apply. Your version is kept, with its imports put back${k.note}`, copy: k.copy };
}
function isFirstPart(text, original) {
  if (original.startsWith(text)) return true;
  const head = text.slice(0, text.lastIndexOf("\n") + 1);
  const next = original.slice(head.length).split(/\r?\n/)[0];
  const rewritten = next.replace(/([\\/])([^\\/]+)$/, (_m, sep, name) => `${sep}${ALWAYS_ON_DIR_NAME}${sep}${name}`);
  return original.startsWith(head) && /^\s*@/.test(next) && rewritten.startsWith(text.slice(head.length));
}
function listBackups(dir, prefix = "") {
  let entries;
  try {
    entries = fs8.readdirSync(path9.join(dir, prefix), { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.flatMap((e) => {
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) return listBackups(dir, rel);
    return e.isFile() && e.name.endsWith(".bak") ? [rel] : [];
  });
}
function planLostManifestUndo(root) {
  const compiledDir = path9.join(root, COMPILED_DIR_NAME);
  const originalDir = path9.join(compiledDir, "original");
  const { restorable, kept: unmatched, damaged } = lostManifestBackups(root);
  if (damaged.length > 0) return { kind: "damaged-original", files: damaged };
  if (restorable.length === 0 && unmatched.length === 0) return { kind: "none" };
  const hosts = lostHostBackups(root, unmatched);
  const kept = unmatched.filter((rel) => !hosts.some((h) => h.rel === rel));
  if (restorable.length === 0 && hosts.length === 0) return { kind: "kept-only", kept: kept.map((rel) => `${COMPILED_DIR_NAME}/original/${rel}`) };
  const operations = [
    ...hosts.flatMap((h) => h.copy ? [h.copy] : []),
    ...restorable.map((b) => ({ op: "write", path: b.dest, content: b.content })),
    ...hosts.map((h) => ({ op: "write", path: h.abs, content: h.content }))
  ];
  const restored = [...restorable, ...hosts].map((b) => b.rel);
  const notes = hosts.flatMap((h) => h.note ? [h.note] : []);
  const reapplied = fs8.existsSync(path9.join(compiledDir, "previous"));
  if (kept.length === 0) {
    for (const name of fs8.readdirSync(compiledDir)) operations.push({ op: "delete", path: path9.join(compiledDir, name) });
    operations.push({ op: "delete", path: compiledDir });
  } else {
    for (const name of fs8.readdirSync(compiledDir)) if (name !== "original") operations.push({ op: "delete", path: path9.join(compiledDir, name) });
    for (const rel of restored) operations.push({ op: "delete", path: path9.join(originalDir, rel) });
  }
  const left = [path9.join(root, ".claude", ON_DEMAND_DIR_NAME), path9.join(root, ALWAYS_ON_DIR_NAME), path9.join(root, ON_DEMAND_DIR_NAME)].filter((d) => fs8.existsSync(d)).map((d) => toRel(root, d));
  const keptBackups = kept.length > 0 ? kept.map((rel) => `${COMPILED_DIR_NAME}/original/${rel}`) : void 0;
  return restore({ root, operations, edited: [], reapplied, manifestLost: true, left, keptBackups, hostRestored: hosts.length > 0 ? hosts.map((h) => h.abs) : void 0, notes: notes.length > 0 ? notes : void 0 });
}
function lostHostBackups(root, kept) {
  const loaded = [path9.join(claudeConfigDir(), "CLAUDE.md"), ...readSavedReport(root).files];
  const candidates = [.../* @__PURE__ */ new Set([...loaded, ...loaded.map(realPathOf)])];
  const hashes = readHashes(root);
  return kept.flatMap((rel) => {
    const abs = candidates.find((c) => encodeAbsolutePath(c) === rel);
    if (abs === void 0 || hostRestoreRefusal(root, { abs, backupFile: rel })) return [];
    const back = hostBack(root, { abs, backupFile: rel }, hashes[rel]);
    return back.content === void 0 ? [] : [{ rel, abs, content: back.content, note: back.note, copy: back.copy }];
  });
}
function lostManifestBackups(root) {
  const originalDir = path9.join(root, COMPILED_DIR_NAME, "original");
  const hashes = readHashes(root);
  const damaged = [];
  const restorable = [];
  const kept = [];
  const knownHere = (name) => [root, path9.join(root, ALWAYS_ON_DIR_NAME), path9.join(root, ON_DEMAND_DIR_NAME)].some((d) => fs8.existsSync(path9.join(d, name)));
  for (const rel of listBackups(originalDir)) {
    const original = rel.slice(0, -".bak".length);
    const content = readIfExists(path9.join(originalDir, rel));
    const dest = path9.join(root, original);
    const encodedShape = !original.includes("/") && /^([A-Za-z]--|-)/.test(original);
    const ours = containedIn(root, dest) && (!encodedShape || knownHere(original));
    if (content === void 0 || !ours) {
      kept.push(rel);
      continue;
    }
    const hash2 = hashes[rel];
    const current = readIfExists(dest);
    const partial = current !== void 0 && current.length > content.length && current.startsWith(content) && !current.includes(LIST_START);
    if (partial || hash2 !== void 0 && fileHash(path9.join(originalDir, rel)) !== hash2 && fileHash(dest) === hash2) restorable.push({ rel, dest, content: current });
    else if (hash2 !== void 0 && fileHash(path9.join(originalDir, rel)) !== hash2) damaged.push(original);
    else restorable.push({ rel, dest, content });
  }
  return { restorable, kept, damaged };
}
function keptOnlyMessage(kept) {
  return `the only backup left is ${kept.join(", ")}: the copy of a file outside this folder (the user-level CLAUDE.md, from before apply changed its @import lines). Undo does not write outside the folder without manifest.json. Put it back by hand if you want it, then delete ${COMPILED_DIR_NAME}/.`;
}
function keptBackupsNote(plan) {
  const lines = [...plan.notes ?? []];
  if (plan.keptBackups?.length) {
    lines.push(`kept, not restored: ${plan.keptBackups.join(", ")} (undo could not match a backup to a file of this folder; put it back by hand, then delete ${COMPILED_DIR_NAME}/)`);
  }
  return lines.length > 0 ? lines.join("; ") : void 0;
}
function applyFolderUndo(plan) {
  applyOneFolderUndo(plan);
  for (const part of plan.chain ?? []) applyOneFolderUndo(part);
}
function applyOneFolderUndo(plan) {
  refuseOutside(plan);
  const bookkeepingDir = path9.join(plan.root, COMPILED_DIR_NAME);
  let at = "";
  try {
    clearTemps(plan.operations.flatMap((op) => op.op === "copy" || op.op === "move" ? [path9.dirname(op.to)] : [path9.dirname(op.path), op.path]));
    const back = /* @__PURE__ */ new Map();
    for (const op of plan.operations) {
      if (op.op === "write" || op.op === "copy") {
        at = op.op === "copy" ? op.to : op.path;
        refuseSymlink(at, at);
        fs8.mkdirSync(path9.dirname(at), { recursive: true });
        const bytes = Buffer.from(op.content, "utf8");
        writeFileSafely(at, bytes);
        back.set(path9.resolve(at), bytes);
      } else if (op.op === "move" && fs8.existsSync(op.from)) {
        at = op.to;
        const bytes = fs8.readFileSync(op.from);
        fs8.mkdirSync(path9.dirname(op.to), { recursive: true });
        fs8.renameSync(op.from, op.to);
        back.set(path9.resolve(op.to), bytes);
      }
    }
    for (const [abs, bytes] of back) {
      at = abs;
      if (!fs8.readFileSync(abs).equals(bytes)) {
        throw new FolderError(
          `undo stopped: ${abs} does not read back as undo wrote it (another program changed it, or the disk did not keep it). No backup was removed: the originals are in ${originalsDir(plan.root).split(path9.sep).join("/")}/. Run undo again.`
        );
      }
    }
    const deletes = plan.operations.flatMap((op) => op.op === "delete" && !back.has(path9.resolve(op.path)) ? [op.path] : []);
    for (const abs of deletes.filter((d) => !containedIn(bookkeepingDir, d))) {
      at = abs;
      let st;
      try {
        st = fs8.statSync(abs);
      } catch {
        continue;
      }
      if (st.isDirectory() && fs8.readdirSync(abs).length > 0) continue;
      fs8.rmSync(abs, { recursive: true, force: true });
    }
    const inside = deletes.filter((d) => containedIn(bookkeepingDir, d));
    at = bookkeepingDir;
    if (!inside.some((d) => path9.resolve(d) === path9.resolve(bookkeepingDir))) {
      for (const abs of inside) fs8.rmSync(abs, { recursive: true, force: true });
    } else if (fs8.existsSync(bookkeepingDir)) {
      const named = new Set(inside.map((d) => path9.resolve(d)));
      const ours = fs8.existsSync(path9.join(bookkeepingDir, "manifest.json")) || interruptedManifest(plan.root) !== void 0 || plan.manifestLost === true && fs8.readdirSync(bookkeepingDir).every((n) => named.has(path9.resolve(bookkeepingDir, n)));
      if (!ours) throw new FolderError(`refusing to delete ${bookkeepingDir}: no manifest.json found there`);
      removeFolder(bookkeepingDir);
    }
  } catch (err) {
    if (err instanceof FolderError) throw err;
    const e = err;
    throw new FolderError(
      `undo could not finish at ${e.path ?? at} (${e.code ?? e.message}). Every file is whole, as it was or put back, and nothing undo still needs was removed. Check that the file and its folder are not read-only or open in another program, then run undo again.`
    );
  }
}
function planOldManifestUndo(root, version) {
  const compiledDir = path9.join(root, COMPILED_DIR_NAME);
  const originalDir = path9.join(compiledDir, "original");
  let raw;
  try {
    raw = JSON.parse(fs8.readFileSync(path9.join(compiledDir, "manifest.json"), "utf8"));
  } catch {
    return { kind: "none" };
  }
  if (version === 4) {
    const stubFile = raw.stub?.file;
    if (!stubFile) return { kind: "none" };
    const bak = path9.join(originalDir, `${stubFile}.bak`);
    const content = readIfExists(bak);
    if (content === void 0) return { kind: "missing-original", files: [stubFile] };
    return {
      kind: "restore",
      plan: {
        root,
        operations: [
          { op: "write", path: path9.join(root, stubFile), content },
          { op: "delete", path: compiledDir }
        ],
        edited: [],
        reapplied: false
      }
    };
  }
  const manifest = raw;
  const operations = [];
  const missing = [];
  const wantBackup = (rel) => {
    const bak = path9.join(originalDir, `${rel}.bak`);
    const content = readIfExists(bak);
    if (content === void 0) missing.push(rel);
    else operations.push({ op: "write", path: path9.join(root, rel), content });
  };
  if (!manifest.index.created) wantBackup(manifest.index.file);
  for (const s of manifest.sources) wantBackup(s.file);
  if (missing.length > 0) return { kind: "missing-original", files: missing };
  const edited = [];
  for (const s of manifest.sources) {
    for (const r of s.routed) {
      const abs = path9.join(root, r.file);
      const content = readIfExists(abs);
      if (content === void 0) continue;
      if (driftHash(content) !== r.hash) edited.push(r.file);
      operations.push({ op: "delete", path: abs });
    }
  }
  if (manifest.index.created) operations.push({ op: "delete", path: path9.join(root, manifest.index.file) });
  operations.push({ op: "delete", path: compiledDir });
  return restore({ root, operations, edited, reapplied: false });
}

// src/workspace/folderPlan.ts
function ruleLineIn(content) {
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim().replace(/^[-*]\s+/, "");
    if (line === "" || line.startsWith("#") || /^\**\d{4}-\d{2}-\d{2}/.test(line)) continue;
    if (/\b(?:always|never|must|do not|don't)\b/i.test(line) || /`(?:npm|npx|pnpm|yarn|git|make|python|node|cargo|go) [^`]+`/.test(line)) {
      return line.length > 80 ? `${line.slice(0, 77)}...` : line;
    }
  }
  return void 0;
}
function readIfExists(abs) {
  try {
    return fs9.readFileSync(abs, "utf8");
  } catch {
    return void 0;
  }
}
function frontmatterType(content) {
  const { frontmatter } = splitFrontmatter(content.split(/\r?\n/));
  for (const line of frontmatter) {
    const m = /^\s*type:\s*([^\s#]+)/.exec(line);
    if (m?.[1]) return m[1];
  }
  return void 0;
}
function frontmatterDescription(content) {
  const { frontmatter } = splitFrontmatter(content.split(/\r?\n/));
  for (const line of frontmatter) {
    const m = /^description:\s*(.*)$/.exec(line);
    if (m?.[1] !== void 0) return m[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  }
  return void 0;
}
var hookWords = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
function fixIndexLines(ws, root, indexRel, content, manifest) {
  const lines = content.split(/\r?\n/);
  const region = generatedRegion(lines, LIST_START, LIST_END);
  const inRegion = (i) => region !== void 0 && i >= region.from && i <= region.to;
  const list = ws.onDemandList;
  let swapped = 0;
  if (list && pathKey(path10.resolve(list.abs)) === pathKey(path10.resolve(root, indexRel))) {
    for (const [a, b] of swappedListPairs(ws)) {
      const la = lines[a.index];
      const lb = lines[b.index];
      if (la === void 0 || lb === void 0 || la !== list.lines[a.index] || lb !== list.lines[b.index] || inRegion(a.index) || inRegion(b.index)) continue;
      const swapTarget = (line, from, to) => line.replace(`(${from}`, `(${to}`).replace(`(<${from}`, `(<${to}`);
      lines[a.index] = swapTarget(la, a.linked, b.linked);
      lines[b.index] = swapTarget(lb, b.linked, a.linked);
      swapped++;
    }
  }
  const whole = manifest ? cutIndexLines(root, manifest, lines, cutIndexLine) : /* @__PURE__ */ new Map();
  for (const [i, line] of whole) lines[i] = line;
  let trimmed = 0;
  const cap = DEFAULT_CONFIG.maxListLine;
  const indexDir = path10.dirname(path10.join(root, indexRel));
  lines.forEach((line, i) => {
    if (inRegion(i)) return;
    const target = listLinkTarget(line);
    if (target === void 0) return;
    const hook = hookText(line);
    if (hook.length <= cap) return;
    let decoded = target;
    try {
      decoded = decodeURI(target);
    } catch {
    }
    const description = frontmatterDescription(readIfExists(path10.resolve(indexDir, decoded)) ?? "");
    if (description === void 0) return;
    const kept = new Set(hookWords(description));
    if (!hookWords(hook).every((w) => kept.has(w))) return;
    const short = cutIndexLine(line);
    if (short === void 0 || cutsARule(line, short)) return;
    lines[i] = short;
    trimmed++;
  });
  return { content: lines.join(eolOf(content) === "\r\n" ? "\r\n" : "\n"), swapped, trimmed, restored: whole.size };
}
function stripGeneratedContent(content) {
  const lines = content.split(/\r?\n/);
  const drop = /* @__PURE__ */ new Set();
  for (const [s, e] of [
    [INSTRUCTIONS_START, INSTRUCTIONS_END],
    [LIST_START, LIST_END]
  ]) {
    const r = generatedRegion(lines, s, e);
    if (r) for (let i = r.from; i <= r.to; i++) drop.add(i);
  }
  if (drop.size === 0) return content;
  return lines.filter((_, i) => !drop.has(i)).join("\n");
}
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
function routedFrontmatter(name, heading, parentRel, type) {
  const lines = ["---", `name: ${name}`, `description: "${heading.replace(/"/g, "'")} (routed from ${path10.basename(parentRel)} by minnimemory)"`];
  if (type) lines.push("metadata:", `  type: ${type}`);
  lines.push("---", "");
  return lines.join("\n");
}
function listLine(r) {
  const build = (n2) => `- \`${r.file}\`: ${r.triggers.slice(0, n2).join(", ")}`;
  let n = r.triggers.length;
  while (n > 1 && hookText(build(n)).length > DEFAULT_CONFIG.maxListLine) n--;
  return build(n);
}
function renderList(routed, routedDirLabel, isFolder, folderNote, handLines = []) {
  const lines = [
    LIST_START,
    "# OnDemandMemory",
    "",
    "AlwaysOnMemory ends here. Read one file below only when the task matches its words.",
    `New memory files go in ${routedDirLabel}/.`
  ];
  if (isFolder) {
    if (folderNote) lines.push(folderNote);
    lines.push("Answer from AlwaysOnMemory first.", "Read one file, not its siblings.");
  }
  if (!isFolder && folderNote) lines.push(folderNote);
  lines.push("", ...routed.map(listLine), ...handLines, LIST_END, "");
  return lines.join("\n");
}
function codexListNote(root) {
  const top = chainTop(root);
  const below = path10.relative(top, root);
  const parts = below === "" ? [path10.basename(top)] : [path10.basename(top), below];
  const folder = parts.filter((part) => part !== "").join("/").split(path10.sep).join("/");
  return "Paths below are relative to this file's folder, `" + folder + "/`.";
}
function listedOnDisk(root, indexDir, content) {
  return listLinesOnDisk(root, indexDir, content).map((l) => l.named);
}
function listLinesOnDisk(root, indexDir, content) {
  const lines = content.split(/\r?\n/);
  const r = generatedRegion(lines, LIST_START, LIST_END);
  if (!r) return [];
  const out = [];
  for (const line of lines.slice(r.from, r.to + 1)) {
    const m = /^- `([^`]+)`:/.exec(line);
    if (!m) continue;
    const named = m[1];
    const abs = [path10.resolve(root, named), path10.resolve(indexDir, named)].find((p) => containedIn(root, p) && fs9.existsSync(p));
    if (abs) out.push({ line, named, abs });
  }
  return out;
}
function listNames(content) {
  const lines = content.split(/\r?\n/);
  const r = generatedRegion(lines, LIST_START, LIST_END);
  if (!r) return [];
  return lines.slice(r.from, r.to + 1).flatMap((line) => {
    const m = /^- `([^`]+)`:/.exec(line);
    return m ? [m[1]] : [];
  });
}
function handListLines(root, indexDir, content, routedFiles) {
  const routed = new Set(routedFiles.map((f) => path10.resolve(root, f)));
  return listLinesOnDisk(root, indexDir, content).filter((l) => !routed.has(l.abs)).map((l) => l.line);
}
function indexNamesFile(body, fileName) {
  const stem2 = fileName.replace(/\.md$/i, "");
  const esc = stem2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const asPath = `(^|[^A-Za-z0-9_-])${esc}\\.md(?![A-Za-z0-9_-])`;
  const asCode = `\`${esc}\``;
  const asWikilink = `\\[\\[\\s*${esc}\\s*(\\|[^\\]]*)?\\]\\]`;
  return new RegExp(`${asPath}|${asCode}|${asWikilink}`, "i").test(body);
}
function withoutList(content) {
  const lines = content.split(/\r?\n/);
  const r = generatedRegion(lines, LIST_START, LIST_END);
  if (r) lines.splice(r.from, r.to - r.from + 1);
  return lines.join("\n").replace(/\n+$/, "");
}
function renderIndex(existing, routed, moves, routedDirLabel, isFolder, folderNote, handLines = []) {
  const relinked = rewriteLinks(existing, moves);
  const hadList = generatedRegion(relinked.split(/\r?\n/), LIST_START, LIST_END) !== void 0;
  const listed = routed.length + handLines.length;
  if (listed === 0 && !hadList && !isFolder) return relinked;
  const base = withoutList(relinked);
  if (listed === 0 && !isFolder) return base ? `${base}
` : "";
  return `${base ? `${base}

` : ""}${renderList(routed, routedDirLabel, isFolder, folderNote, handLines)}`;
}
function hostRoutedDir(root, hostRel) {
  if (path10.basename(root) === ".claude") return ON_DEMAND_DIR_NAME;
  const agentsHost = hostRel !== void 0 && CODEX_HOST_FILES.includes(path10.basename(hostRel)) && !path10.dirname(hostRel).includes(".claude");
  if (agentsHost && !fs9.existsSync(path10.join(root, ".claude"))) return ON_DEMAND_DIR_NAME;
  return `.claude/${ON_DEMAND_DIR_NAME}`;
}
function manifestUnderNewName(manifest, from, to) {
  const name = (file) => file === from ? to : file;
  return {
    ...manifest,
    index: { ...manifest.index, file: name(manifest.index.file) },
    sources: manifest.sources.map((s) => ({ ...s, file: name(s.file), origin: name(s.origin) }))
  };
}
function fairShares(sources, pool) {
  const out = /* @__PURE__ */ new Map();
  const order = [...sources].sort((a, b) => a.tokens - b.tokens);
  let remaining = Math.max(0, pool);
  let left = order.length;
  for (const src of order) {
    const fair = left > 0 ? Math.floor(remaining / left) : 0;
    const share = left === 1 ? Math.min(src.tokens, remaining) : Math.min(src.tokens, fair);
    out.set(src.abs, share);
    remaining -= share;
    left--;
  }
  return out;
}
function planInputs(ws) {
  if (ws.shape === "memory-dir") {
    const root2 = ws.folderRoot;
    if (!root2) throw new FolderError(`not a memory folder: ${ws.root}`);
    const indexFile = ws.onDemandList;
    const routedAlready = new Set((ws.manifest?.sources ?? []).flatMap((s) => s.routed.map((r) => r.file)));
    const sortedAlready = new Set((ws.manifest?.sources ?? []).filter((s) => !s.compiled).map((s) => s.file));
    const sources = ws.files.filter((f) => f !== indexFile && f.alwaysLoaded && containedIn(root2, f.abs) && !routedAlready.has(toRel(root2, f.abs))).sort((a, b) => a.abs.localeCompare(b.abs));
    const loose = ws.files.filter(
      (f) => f !== indexFile && !f.alwaysLoaded && containedIn(root2, f.abs) && f.kind === "loose" && !routedAlready.has(toRel(root2, f.abs)) && !sortedAlready.has(toRel(root2, f.abs))
    ).sort((a, b) => a.abs.localeCompare(b.abs));
    const hostRewrites = (ws.hosts ?? []).filter((h) => h.rewrite).flatMap((h) => {
      const content = readIfExists(h.abs);
      const file = ws.files.find((f) => samePath(f.abs, h.abs));
      return content === void 0 ? [] : [{ abs: h.abs, content, utf8: file?.utf8 !== false }];
    });
    const namingHosts = (ws.hosts ?? []).flatMap((h) => {
      const content = readIfExists(h.abs);
      return content === void 0 ? [] : [{ abs: h.abs, rel: h.rel, content }];
    });
    return {
      root: root2,
      mode: "folder",
      index: indexFile ? { rel: toRel(root2, indexFile.abs), content: indexFile.content } : void 0,
      sources,
      loose,
      hostRewrites,
      namingHosts,
      // the memory folder comes from the workspace, so an init told it and an apply that reads the
      // record plan the same bytes, and the same hash
      reported: ws.reported ? { files: [...ws.reported.files].sort(), ...ws.claudeMemoryFolder ? { memoryDir: root2 } : {} } : void 0
    };
  }
  const hostFile = ws.files.find((f) => f.kind === "host");
  if (!hostFile) throw new FolderError(`not a compilable workspace: ${ws.root}`);
  const root = ws.folderRoot ?? path10.dirname(hostFile.abs);
  const pointerFrom = ws.pointerTarget ? toRel(root, hostFile.abs) : void 0;
  const host = ws.pointerTarget ? ws.files.find((f) => toRel(root, f.abs) === ws.pointerTarget) ?? hostFile : hostFile;
  refuseList(host);
  return {
    root,
    mode: "host",
    index: { rel: toRel(root, host.abs) || path10.basename(host.abs), content: host.content },
    sources: [host],
    loose: [],
    pointerFrom,
    hostRewrites: [],
    reported: void 0,
    repoRecord: repoRecordContent(root, ws.files.filter((f) => f.alwaysLoaded).map((f) => f.abs))
  };
}
var RE_LIST_LINE = /^\s*[-*+]\s*\[[^\]]+\]\(([^)\s]+\.md)\)/i;
function refuseList(host) {
  const dir = path10.dirname(host.abs);
  const named = path10.basename(host.abs).toLowerCase() === "memory.md";
  const lines = host.content.split(/\r?\n/).filter((l) => l.trim() !== "" && !/^\s*#/.test(l));
  let links = 0;
  for (const l of lines) {
    const m = RE_LIST_LINE.exec(l);
    if (m && fs9.existsSync(path10.join(dir, m[1]))) links++;
  }
  const mostlyLinks = links >= 3 && links * 2 >= lines.length;
  if (!named && !mostlyLinks) return;
  throw new FolderError(
    `${host.rel} is a memory index (a list of topic files), not a memory file
  the host path compiles one file into an always-on body plus routed pieces; a list routes
  to topic files that already exist beside it. Compiling it would re-file its hook lines
  as content and orphan every topic file, so apply refuses. Point at the folder instead:
    minnimemory init "${dir}"       map it and preview the sorted layout, change nothing
    minnimemory apply "${dir}"      sort it into AlwaysOnMemory/ and OnDemandMemory/`
  );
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
    const key2 = REASON_PIECE_NAME[m.reason];
    if (!buckets.has(key2)) {
      buckets.set(key2, []);
      order.push(key2);
    }
    buckets.get(key2)?.push(m);
  }
  for (const key2 of order) {
    const bucket = buckets.get(key2) ?? [];
    const total = bucket.reduce((n, m) => n + m.tokens, 0);
    const perSection = key2 === "detail" && bucket.length > 1 && total > DETAIL_SPLIT_ABOVE_TOKENS;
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
      (piece, i) => out.push(mergeBucket(piece, perSection ? `${key2}-${slugify(piece[0].heading)}` : i === 0 ? key2 : `${key2}_${i + 1}`))
    );
  }
  return out;
}
var ROUTED_PIECE_MAX_TOKENS = 2e4;
var DETAIL_SPLIT_ABOVE_TOKENS = 1500;
var DETAIL_PIECE_TOKENS = 800;
var DETAIL_MAX_PIECES = 12;
function mergeBucket(bucket, key2) {
  const first = bucket[0];
  if (bucket.length === 1) return { ...first, name: key2 };
  const last = bucket[bucket.length - 1] ?? first;
  const content = bucket.map((b) => b.content).join("\n\n");
  return {
    // only the first piece's made-up heading can open the merged content
    syntheticHeading: first.syntheticHeading,
    name: key2,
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
function planOneFolder(ws, options = {}) {
  if (ws.oldManifestVersion) {
    throw new FolderError(
      `${ws.root} was compiled by an older version (manifest v${ws.oldManifestVersion}, the pre-reorganization layout); run undo, then apply to compile it into the current layout.`
    );
  }
  if (ws.manifestLost) throw new FolderError(manifestLostMessage(ws.folderRoot ?? ws.root));
  if (ws.otherBranchBackups) throw new FolderError(OTHER_BRANCH_BACKUPS);
  const inputs = planInputs(ws);
  const { root, mode } = inputs;
  const renamed = mode === "host" && ws.hostChange?.kind === "renamed" ? { from: ws.hostChange.from, to: ws.hostChange.to } : void 0;
  const existingManifest = renamed && ws.manifest ? manifestUnderNewName(ws.manifest, renamed.from, renamed.to) : ws.manifest;
  const broken = mode === "host" && ws.hostChange?.kind === "pointer-broken" ? ws.hostChange : void 0;
  const hostNote = broken ? [
    `${broken.host} no longer points at ${broken.compiled}: Claude Code now loads ${broken.host} and not the compiled ${broken.compiled}.`,
    `Put the pointer back (${broken.host} holding only @${broken.compiled}), or run undo and then apply to compile ${broken.host}.`
  ] : void 0;
  const existing = existingManifest !== void 0;
  const warnings = [];
  const isFolder = mode === "folder";
  if (isFolder && existingManifest?.fixOnly && options.sortAnyway) {
    throw new FolderError(
      `${ws.folderRoot ?? ws.root} was applied as a fix-only plan (its files were left where they are). To sort it anyway, run undo, then apply --force. Nothing was changed.`
    );
  }
  const fixOnly = isFolder && inputs.sources.length === 0 && (options.fixOnly === true || existingManifest?.fixOnly === true);
  const indexRel = inputs.index?.rel ?? DEFAULT_INDEX_NAME;
  const routedDir = isFolder ? ON_DEMAND_DIR_NAME : existingManifest?.routedDir ?? hostRoutedDir(root, indexRel);
  const indexCreated = inputs.index === void 0;
  const indexContent = inputs.index?.content ?? "";
  if (!existing) {
    const listed = listedOnDisk(root, path10.dirname(path10.join(root, indexRel)), indexContent);
    if (listed.length > 0) {
      throw new FolderError(
        `apply refused: ${indexRel} already holds a minnimemory list that names ${listed.length} file(s) still on disk (${listed.join(", ")}), but ${COMPILED_DIR_NAME}/ is missing, so this would be a first compile and that list would be dropped. Restore ${COMPILED_DIR_NAME}/ from git. To start over instead, delete the list block from ${indexRel} (from "${LIST_START}" to "${LIST_END}"), then run this again. Nothing was changed.`
      );
    }
  }
  const loaded = alwaysLoaded(ws);
  const sourceTokens = inputs.sources.reduce((n, f) => n + f.tokens, 0);
  const before = isFolder ? loaded.reduce((n, f) => n + f.tokens, 0) : sourceTokens;
  const listCost = FOLDER_LIST_BASE_COST + LIST_LINE_COST * ROUTED_PER_SOURCE_GUESS * inputs.sources.length;
  const fixed = isFolder ? before - sourceTokens + listCost : listCost;
  const appliedAt = existingManifest && !broken ? existingManifest.budget : void 0;
  const host = isFolder ? void 0 : inputs.sources[0];
  const beside = host ? loadedBeside(ws, host) : [];
  const besideTokens = beside.reduce((n, f) => n + f.tokens, 0);
  const freshBudget = isFolder ? fixed + sourceTokens : appliedAt ?? defaultHostBudget(sourceTokens + besideTokens);
  const inMoved = existingManifest && !broken ? rulesInMoved(root, existingManifest, appliedAt !== void 0 && (options.budget ?? freshBudget) > appliedAt) : { back: [], named: [] };
  inMoved.back = inMoved.back.filter((b) => inputs.sources.some((f) => toRel(root, f.abs) === b.source && f.utf8 !== false));
  const defaultBudget = inMoved.back.length > 0 ? Math.max(freshBudget, appliedAt ?? 0) : freshBudget;
  const budget = options.budget ?? defaultBudget;
  const budgetNote = options.budget !== void 0 ? "" : isFolder ? ` (default: every stable section stays, only volatile sections move; pass a lower --budget to demote the largest stable sections too)` : appliedAt !== void 0 ? ` (as last applied; pass --budget to change it)` : ` (default: ${Math.round(KEEP_SHARE * 100)}% of the file${beside.some((f) => f.kind === "import") ? " and what it imports" : ""}, at least ${formatTokens(DEFAULT_HOST_BUDGET)}; pass --budget to change it)`;
  const half = Math.ceil(budget / 2);
  const tighter = options.tighter ?? { by: 0, tries: 0 };
  const room = besideTokens > 0 ? Math.max(budget - besideTokens - tighter.by, half) : budget;
  const pool = Math.max(0, room - fixed);
  const shares = fairShares(inputs.sources, pool);
  const shareFor = (f) => shares.get(f.abs) ?? 0;
  const fixedNames = loaded.filter((f) => !inputs.sources.some((s) => s.abs === f.abs)).map((f) => path10.basename(f.abs));
  const fixedWho = fixedNames.length === 0 ? "the OnDemandMemory list" : fixedNames.length === 1 ? fixedNames[0] : `${fixedNames.slice(0, -1).join(", ")} and ${fixedNames[fixedNames.length - 1]}`;
  const shareNote = pool === 0 ? `${fixedWho} alone ${fixedNames.length === 1 ? "uses" : "use"} ${formatTokens(before - sourceTokens)} of the ${formatTokens(budget)} token budget, so every source keeps only its title and stable preamble; raise --budget to keep more` : pool >= sourceTokens ? `${formatTokens(pool)} tokens of the ${formatTokens(budget)} budget cover all ${formatTokens(sourceTokens)} tokens of the ${inputs.sources.length} always-loaded file(s); nothing is demoted for size` : `${formatTokens(pool)} tokens of the ${formatTokens(budget)} budget are shared among ${inputs.sources.length} always-loaded file(s): a file that fits an equal share keeps every stable section, the largest files split the rest`;
  const taken = /* @__PURE__ */ new Set();
  for (const f of ws.files) if (containedIn(root, f.abs)) taken.add(toRel(root, f.abs));
  for (const dirName of isFolder ? [ALWAYS_ON_DIR_NAME, ON_DEMAND_DIR_NAME] : [routedDir]) {
    for (const abs of listMdFiles(path10.join(root, dirName))) taken.add(toRel(root, abs));
  }
  const keptRouted = [];
  const refreshedHash = /* @__PURE__ */ new Map();
  if (existingManifest) {
    for (const s of existingManifest.sources) {
      for (const r of s.routed) {
        const content = readIfExists(path10.join(root, r.file));
        if (content === void 0) continue;
        refreshedHash.set(r.file, driftHash(content));
        keptRouted.push(r);
      }
    }
  }
  const editedByHand = existingManifest !== void 0 && (inputs.sources.some((f) => existingManifest.sources.some((e) => e.compiled && e.file === toRel(root, f.abs) && e.hash !== hash(normalised(f.content)))) || existingManifest.index.hash !== hash(normalised(indexContent)) || keptRouted.some((r) => refreshedHash.get(r.file) !== r.hash));
  const leads = new Map(inMoved.back.flatMap((b) => b.files).filter((f) => f.leads.length > 0).map((f) => [f.routed.file, f.leads]));
  const withRefreshedHash = (r) => ({
    ...r,
    hash: refreshedHash.get(r.file) ?? r.hash,
    tokens: shorter.get(r.file) ?? r.tokens,
    ...leads.has(r.file) ? { rulesOut: [.../* @__PURE__ */ new Set([...r.rulesOut ?? [], ...leads.get(r.file) ?? []])] } : {}
  });
  const refreshedSourceHash = /* @__PURE__ */ new Map();
  const accepted = [];
  const secrets = [];
  const sourcePlans = [];
  const newRouted = [];
  const firstWrite = /* @__PURE__ */ new Map();
  const manifestSources = [];
  const moves = /* @__PURE__ */ new Map();
  const collisions = [];
  const bakDir = existing ? "previous" : "original";
  const hasOriginal = (rel) => {
    const entry = existingManifest?.sources.find((e) => e.file === rel || e.origin === rel);
    const oldName = renamed && rel === renamed.to ? renamed.from : void 0;
    return [rel, entry?.origin, entry?.file, oldName].some((r) => r !== void 0 && fs9.existsSync(path10.join(root, COMPILED_DIR_NAME, "original", `${r}.bak`)));
  };
  const bakDirFor = (rel) => bakDir === "previous" && !hasOriginal(rel) ? "original" : bakDir;
  const operations = [];
  const copies = [];
  const writes = [];
  const moveOps = [];
  const deleteOps = [];
  for (const r of keptRouted) {
    const now = refreshedHash.get(r.file);
    if (now === void 0 || now === r.hash) continue;
    const content = readIfExists(path10.join(root, r.file));
    if (content === void 0) continue;
    copies.push({ op: "copy", from: path10.join(root, r.file), to: path10.join(root, COMPILED_DIR_NAME, "previous", `${r.file}.bak`), content });
  }
  const shorter = /* @__PURE__ */ new Map();
  const trimmedPieces = [];
  const trimmedText = /* @__PURE__ */ new Map();
  for (const f of inMoved.back.flatMap((b) => b.files)) {
    const abs = path10.join(root, f.routed.file);
    const now = readIfExists(abs) ?? f.before;
    copies.push({ op: "copy", from: abs, to: path10.join(root, COMPILED_DIR_NAME, "previous", `${f.routed.file}.bak`), content: now });
    if (f.after === void 0) {
      keptRouted.splice(keptRouted.findIndex((r) => r.file === f.routed.file), 1);
      deleteOps.push({ op: "delete", path: abs });
    } else {
      refreshedHash.set(f.routed.file, driftHash(f.after));
      shorter.set(f.routed.file, estimateTokens(f.after.split("\n").slice(splitFrontmatter(f.after.split("\n")).bodyStartLine - 1).join("\n").trim()));
      trimmedPieces.push({ op: "write", path: abs, content: withEol(f.after, eolOf(now)) });
      trimmedText.set(f.routed.file, f.after);
    }
  }
  let hostBodyAfter;
  const claim = (rel, why) => {
    if (taken.has(rel)) {
      collisions.push([rel, why]);
      return false;
    }
    taken.add(rel);
    return true;
  };
  const sameBudget = existing && (options.budget === void 0 || options.budget === existingManifest?.budget);
  const undrifted = (originRel, content) => sameBudget === true && (existingManifest?.sources ?? []).some((e) => e.compiled && e.file === originRel && e.hash === hash(normalised(content)));
  let compiledHere = false;
  const rules = { stay: [], back: inMoved.back.flatMap((b) => b.rules), move: [] };
  for (const onDisk2 of inputs.sources) {
    let src = onDisk2;
    const originRel = toRel(root, src.abs);
    const destRel = isFolder ? `${ALWAYS_ON_DIR_NAME}/${path10.basename(originRel)}` : originRel;
    if (destRel !== originRel && fs9.existsSync(path10.join(root, destRel))) collisions.push([destRel, `sorting ${originRel}`]);
    const back = inMoved.back.find((b) => b.source === originRel);
    if (back) {
      const body = normalised(isFolder ? src.content : withoutList(src.content));
      const together = back.into(body);
      const tokens = estimateTokens(together);
      const added = inMoved.back.reduce((n, b) => {
        const f = inputs.sources.find((x) => toRel(root, x.abs) === b.source);
        const was = f ? normalised(isFolder ? f.content : withoutList(f.content)) : "";
        return f ? n + estimateTokens(b.into(was)) - estimateTokens(was) : n;
      }, 0);
      if (undrifted(originRel, src.content) && destRel === originRel && before + added <= budget) {
        const previous2 = existingManifest?.sources.find((e) => e.file === originRel);
        copies.push({ op: "copy", from: src.abs, to: path10.join(root, COMPILED_DIR_NAME, bakDirFor(originRel), `${originRel}.bak`), content: src.content });
        if (isFolder) writes.push({ op: "write", path: src.abs, content: withEol(together, eolOf(src.content)) });
        else hostBodyAfter = together;
        sourcePlans.push({ rel: destRel, originRel, before: src.tokens, after: tokens, share: shareFor(src), routed: [], demoted: [], moveOnly: false, unchanged: false });
        manifestSources.push({ ...previous2, hash: hash(together), routed: previous2.routed.filter((r) => keptRouted.includes(r)).map(withRefreshedHash) });
        continue;
      }
      src = { ...src, content: withEol(together, eolOf(src.content)) };
    }
    if (undrifted(originRel, src.content) && destRel === originRel) {
      sourcePlans.push({ rel: destRel, originRel, before: src.tokens, after: src.tokens, share: shareFor(src), routed: [], demoted: [], moveOnly: false, unchanged: true });
      continue;
    }
    if (src.utf8 === false) {
      throw new FolderError(
        `${originRel} is not valid UTF-8, so compiling it would corrupt it (every invalid byte sequence would become U+FFFD in the rewrite and in the backup); convert it to UTF-8 first`
      );
    }
    compiledHere = true;
    const eol = eolOf(src.content);
    const sourceContent = stripGeneratedContent(src.content);
    const compiled = compile(sourceContent, {
      sourceName: path10.basename(originRel),
      profileName: isFolder ? "none" : options.profileName ?? "none",
      // A project host file is the one source, so it gets the whole pool, not a share capped at
      // its own size. Its compile charges the title and the list on top of its sections
      // (compile.ts `used`), so with the cap a file of kept sections that fit the budget could
      // never keep them all: a 371-token file of five lost the largest inside a 2,000 budget,
      // and --budget did not help (2026-10-27). The pool still sets the list's cost aside
      // (`fixed`), which covers the compile's low estimate of it. Shares split a folder's pool
      // between its sources; a folder source charges no list.
      budget: isFolder ? shareFor(src) : pool,
      episodicJson: options.episodicJson,
      // A folder's sources are the user's own always-on files: every stable section is a
      // candidate and volatility is the strict test (compile.ts, alwaysOnSource); the hint list
      // and the lenient scorer apply to a project host file only.
      alwaysOnSource: isFolder
    });
    let after2 = compiled.alwaysOnBody;
    if (!hasH1(sourceContent)) after2 = dropSyntheticTitle(after2, compiled.title);
    const folded = foldTinyPieces(after2, mergeByReason(compiled.onDemandFiles));
    after2 = `${folded.body.trimEnd()}
`;
    const routed = folded.kept;
    const inWhole = (text) => folded.whole.some((w) => w.includes(text));
    for (const r of compiled.keptRules) if (!inWhole(r.text)) rules.stay.push({ file: originRel, ...r });
    const leaving = compiled.movedRules.filter((r) => !inWhole(r.text) && routed.some((m) => m.content.includes(r.text)));
    const unchanged = existing && !back && (routed.length === 0 || normalised(after2) === normalised(sourceContent)) && destRel === originRel;
    sourcePlans.push({
      rel: destRel,
      originRel,
      before: src.tokens,
      after: unchanged ? src.tokens : estimateTokens(after2),
      share: shareFor(src),
      routed,
      // Only a section really moved out is "kept out": one folded back as a tiny piece stayed
      // (issue #254).
      demoted: compiled.demoted.filter((d) => routed.some((r) => r.sourceStartLine <= d.startLine && d.startLine <= r.sourceEndLine)).map((d) => ({ heading: d.heading, tokens: d.tokens, ...d.rule ? { rule: true } : {} })),
      moveOnly: false,
      unchanged
    });
    if (unchanged) {
      const previousHash = existingManifest?.sources.find((e) => e.compiled && e.file === originRel)?.hash;
      const nowHash = hash(normalised(src.content));
      if (previousHash !== void 0 && previousHash !== nowHash) {
        refreshedSourceHash.set(originRel, nowHash);
        accepted.push(originRel);
        copies.push({ op: "copy", from: path10.join(root, originRel), to: path10.join(root, COMPILED_DIR_NAME, bakDirFor(originRel), `${originRel}.bak`), content: src.content });
      }
      continue;
    }
    secrets.push(...secretFindings({ ...src, rel: destRel }));
    const type = frontmatterType(src.content);
    const s = stem(destRel);
    const previous = existingManifest?.sources.find((e) => e.origin === originRel || e.file === originRel);
    const entry = {
      file: destRel,
      // The true pre-sort top-level path, preserved across every re-apply (undo restores here,
      // never to wherever a re-apply found the file this time).
      origin: previous?.origin ?? originRel,
      compiled: true,
      hash: hash(normalised(after2)),
      routed: previous ? previous.routed.filter((r) => keptRouted.includes(r)).map(withRefreshedHash) : []
    };
    for (const m of routed) {
      const isJson = m.file.endsWith(".json");
      let piece = m.name;
      if (m.reason === "generated" || m.split || isJson) {
        const titleSlug = slugify(compiled.title);
        piece = m.name.startsWith(`${titleSlug}_`) ? m.name.slice(titleSlug.length + 1) : m.name === titleSlug ? "overview" : m.name;
      }
      const ext = isJson ? "json" : "md";
      let name = `${s}__${piece}`;
      let file = `${routedDir}/${name}.${ext}`;
      const priorAt = existing && !isJson && m.reason === "volatile" ? entry.routed.findIndex((r) => r.file === file) : -1;
      const prior = priorAt >= 0 ? entry.routed[priorAt] : void 0;
      const onDisk3 = prior ? readIfExists(path10.join(root, prior.file)) : void 0;
      const priorContent = onDisk3 !== void 0 && estimateTokens(onDisk3) + m.tokens <= ROUTED_PIECE_MAX_TOKENS ? onDisk3 : void 0;
      if (prior && priorContent !== void 0) {
        entry.routed.splice(priorAt, 1);
        const keptAt = keptRouted.findIndex((r) => r.file === prior.file);
        if (keptAt >= 0) keptRouted.splice(keptAt, 1);
      } else {
        for (let n = 2; taken.has(file); n++) {
          name = `${s}__${piece}_${n}`;
          file = `${routedDir}/${name}.${ext}`;
        }
        taken.add(file);
      }
      m.name = name;
      m.file = file;
      const added = (base) => withEol(`${base.replace(/\r\n/g, "\n").trimEnd()}

${m.content.trimEnd()}
`, eol);
      const trimmed = prior && priorContent !== void 0 ? trimmedText.get(prior.file) : void 0;
      if (trimmed !== void 0) firstWrite.set(file, added(priorContent));
      const content = prior && priorContent !== void 0 ? added(trimmed ?? priorContent) : withEol(isJson ? `${m.content.trimEnd()}
` : `${routedFrontmatter(name, m.heading, destRel, type)}${m.content.trimEnd()}
`, eol);
      if (prior && priorContent !== void 0) m.tokens = estimateTokens(content);
      if (m.reason === "volatile") {
        const rule = ruleLineIn(m.content);
        if (rule) {
          warnings.push(
            `"${m.heading}" goes to ${file} with a rule in it ("${rule}"); put a rule that must always apply in its own section with no dates, and it stays`
          );
        }
      }
      newRouted.push({ source: destRel, m, content });
      const here = leaving.filter((r) => m.content.includes(r.text));
      for (const { text, line, why } of here) rules.move.push({ file: originRel, text, line, why, to: file });
      const out = new Set((prior && priorContent !== void 0 ? prior.rulesOut ?? [] : []).concat(here.filter((r) => r.why === "budget" || r.lead).flatMap((r) => [r.text, ...ruleTexts(r.text)]).map(driftHash)));
      if (!isJson) {
        const next = splitRules(m.content, { headings: false, led: (own) => out.has(driftHash(own)), fits: (t) => !out.has(driftHash(t)) });
        for (const r of next.rules) for (const t of [r.text, ...ruleTexts(r.text)]) out.add(driftHash(t));
      }
      const rulesOut = [...out];
      entry.routed.push({
        name,
        file,
        hash: driftHash(content),
        tokens: m.tokens,
        triggers: m.triggers,
        reason: m.reason,
        kind: m.kind,
        sourceLines: [m.sourceStartLine, m.sourceEndLine],
        ...rulesOut.length > 0 ? { rulesOut } : {}
      });
    }
    copies.push({ op: "copy", from: path10.join(root, originRel), to: path10.join(root, COMPILED_DIR_NAME, bakDirFor(originRel), `${originRel}.bak`), content: onDisk2.content });
    if (isFolder) writes.push({ op: "write", path: path10.join(root, destRel), content: withEol(after2, eol) });
    else hostBodyAfter = after2;
    if (destRel !== originRel) {
      moves.set(path10.basename(originRel), destRel);
      deleteOps.push({ op: "delete", path: path10.join(root, originRel) });
    }
    manifestSources.push(entry);
  }
  for (const b of inMoved.back) {
    const written = `${isFolder ? writes.map((o) => o.op === "write" ? o.content : "").join("\n") : hostBodyAfter ?? ""}
${newRouted.map((r) => r.content).join("\n")}`;
    const stands = new Set(written.split(/\r?\n/).map((l) => l.trim()));
    const lost = b.rules.find((r) => r.text.split("\n").some((l) => l.trim() !== "" && !stands.has(l.trim())));
    if (lost) throw new FolderError(`apply refused: "${lost.text.split("\n")[0]}" would leave ${lost.file} and not reach ${b.source}. Nothing was changed. This is a fault in minnimemory, please report it.`);
  }
  const looseContent = /* @__PURE__ */ new Map();
  for (const f of inputs.loose) {
    const originRel = toRel(root, f.abs);
    const destRel = fixOnly ? originRel : `${routedDir}/${path10.basename(originRel)}`;
    if (destRel === originRel) {
      manifestSources.push({ file: destRel, origin: originRel, compiled: false, hash: hash(normalised(f.content)), routed: [] });
      continue;
    }
    if (!claim(destRel, `moving ${originRel}`)) continue;
    looseContent.set(destRel, f.content);
    moveOps.push({ op: "move", from: path10.join(root, originRel), to: path10.join(root, destRel) });
    moves.set(path10.basename(originRel), destRel);
    manifestSources.push({ file: destRel, origin: originRel, compiled: false, hash: hash(normalised(f.content)), routed: [] });
  }
  if (collisions.length > 0) {
    const [rel, why] = collisions[0];
    throw new FolderError(`refusing to apply: ${rel} already exists at the destination (${why})`);
  }
  if (indexCreated && fs9.existsSync(path10.join(root, indexRel))) {
    const clash = fs9.readdirSync(root).find((n) => n.toLowerCase() === indexRel.toLowerCase()) ?? indexRel;
    throw new FolderError(
      `apply refused: this folder has no ${indexRel}, so apply would create one, but this disk ignores letter case and ${clash} is the same file, so ${clash} would be overwritten. Rename ${clash} (for example to ${clash.replace(/\.md$/i, "_notes.md")}), then run init again. Nothing was changed.`
    );
  }
  if (isFolder && moves.size > 0) {
    for (const host2 of inputs.namingHosts ?? []) {
      const named = [...moves.keys()].filter((name) => namesRoot(host2.abs, host2.content, path10.join(root, name))).sort();
      if (named.length === 0) continue;
      throw new FolderError(
        `apply refused: ${host2.rel} names ${named.join(", ")} by path, and this sort moves ${named.length === 1 ? "it" : "them"} into ${ALWAYS_ON_DIR_NAME}/ or ${ON_DEMAND_DIR_NAME}/, so ${host2.rel} would point at files that are no longer there. Leave this folder as it is, or change those lines in ${host2.abs} to name the folder instead of its files, then run init again. Nothing was changed.`
      );
    }
  }
  const allRoutedForTriggers = [
    ...keptRouted.map((r) => ({ name: r.name, heading: r.name, content: readIfExists(path10.join(root, r.file)) ?? "" })),
    ...newRouted.map((r) => ({ name: r.m.name, heading: r.m.heading, content: r.m.content }))
  ];
  const chosen = selectTriggers(allRoutedForTriggers);
  const isNew = new Set(newRouted.map((r) => r.m.name));
  for (const r of newRouted) {
    r.m.triggers = chosen.get(r.m.name) ?? r.m.triggers;
    for (const s of manifestSources) for (const e of s.routed) if (isNew.has(e.name) && e.name === r.m.name) e.triggers = r.m.triggers;
  }
  for (const r of newRouted) {
    const at = path10.join(root, r.m.file);
    writes.push({ op: "write", path: at, content: firstWrite.get(r.m.file) ?? r.content });
    for (const op of trimmedPieces) if (op.path === at) op.content = r.content;
  }
  const mergedSources = [];
  const replacedOrigins = new Set(manifestSources.map((s) => s.origin));
  if (existingManifest) {
    const prior = new Map(existingManifest.sources.map((s) => [s.origin, s]));
    for (const s of manifestSources) {
      const was = prior.get(s.origin);
      if (!was || was.addedAfterFirstApply) s.addedAfterFirstApply = true;
    }
  }
  for (const s of existingManifest?.sources ?? []) {
    if (replacedOrigins.has(s.origin)) continue;
    const stillThere = s.routed.filter((r) => keptRouted.includes(r)).map(withRefreshedHash);
    if (stillThere.length === 0 && !s.compiled && !fs9.existsSync(path10.join(root, s.file))) continue;
    mergedSources.push({ ...s, hash: (s.compiled ? refreshedSourceHash.get(s.file) : void 0) ?? s.hash, routed: stillThere });
  }
  mergedSources.push(...manifestSources);
  const unnamed = { listed: [], skipped: [] };
  const unnamedCandidates = [];
  if (isFolder && !fixOnly) {
    const body = withoutList(rewriteLinks(indexContent, moves));
    for (const s of mergedSources) {
      if (s.compiled || !s.file.startsWith(`${routedDir}/`) || !s.file.toLowerCase().endsWith(".md")) continue;
      const base = path10.basename(s.file);
      if (indexNamesFile(body, base)) continue;
      if (looksLikeCopyName(base)) {
        unnamed.skipped.push(s.file);
        continue;
      }
      const content = looseContent.get(s.file) ?? readIfExists(path10.join(root, s.file)) ?? "";
      const h1 = /^#\s+(.+)$/m.exec(content)?.[1]?.trim();
      unnamedCandidates.push({ name: base.replace(/\.md$/i, ""), heading: h1 ?? base.replace(/\.md$/i, ""), content, file: s.file });
      unnamed.listed.push(s.file);
    }
  }
  const unnamedTriggers = unnamedCandidates.length > 0 ? selectTriggers([...allRoutedForTriggers, ...unnamedCandidates]) : /* @__PURE__ */ new Map();
  const listedBefore = /* @__PURE__ */ new Map();
  if (existing) {
    for (const l of listLinesOnDisk(root, path10.dirname(path10.join(root, indexRel)), indexContent)) {
      const words = l.line.slice(l.line.indexOf("`:") + 2).split(",").map((w) => w.trim()).filter(Boolean);
      if (words.length > 0) listedBefore.set(pathKey(l.abs), words);
    }
  }
  const unnamedEntries = unnamedCandidates.map((c) => ({
    file: c.file,
    triggers: listedBefore.get(pathKey(path10.join(root, c.file))) ?? unnamedTriggers.get(c.name) ?? keywords(c.heading, c.content)
  })).sort((a, b) => a.file.localeCompare(b.file));
  if (unnamed.skipped.length > 0) {
    const shown = unnamed.skipped.slice(0, 5).join(", ") + (unnamed.skipped.length > 5 ? `, and ${unnamed.skipped.length - 5} more` : "");
    warnings.push(
      `${unnamed.skipped.length} OnDemandMemory file(s) the index never names stay off the list because their names mark them as copies, old versions or scratch (${shown}); rename or delete one to change that`
    );
  }
  const listEntries = [...mergedSources.flatMap((s) => s.routed.map((r) => ({ file: r.file, triggers: r.triggers }))), ...unnamedEntries];
  const folderNote = isFolder ? containedIn(claudeConfigDir(), root) ? `Paths below are relative to this file's folder, ${root}.` : "Paths below are relative to this file's folder." : void 0;
  const handLines = existing ? handListLines(root, path10.dirname(path10.join(root, indexRel)), indexContent, [...listEntries.map((e) => e.file), ...inMoved.back.flatMap((b) => b.files.map((f) => f.routed.file))]) : [];
  const indexFix = isFolder && !indexCreated ? fixIndexLines(ws, root, indexRel, indexContent, existingManifest) : { content: indexContent, swapped: 0, trimmed: 0, restored: 0 };
  const userHost = !isFolder && [claudeConfigDir(), hostConfigDir("codex")].some((d) => pathKey(path10.resolve(d)) === pathKey(path10.resolve(root)));
  const shownEntries = userHost ? listEntries.map((e) => ({ ...e, file: path10.join(root, e.file).split(path10.sep).join("/") })) : listEntries;
  const anchorLine = isFolder || userHost ? void 0 : currentTraits().listHeaderLine(root);
  const newIndex = fixOnly ? indexFix.content : renderIndex(hostBodyAfter ?? indexFix.content, shownEntries, moves, routedDir, isFolder, folderNote ?? anchorLine, handLines);
  const onDisk = existing ? new Set(listedOnDisk(root, path10.dirname(path10.join(root, indexRel)), indexContent)) : /* @__PURE__ */ new Set();
  const dropped = existing ? listNames(indexContent).filter((n) => !onDisk.has(n) && !listNames(newIndex).includes(n)) : [];
  if (dropped.length > 0) {
    warnings.push(
      `${indexRel}: dropped ${dropped.length} OnDemandMemory list line(s) whose file is gone: ${dropped.join(", ")}` + (listNames(newIndex).length === 0 && !isFolder ? "; no routed file is left, so the list block is removed too" : "")
    );
  }
  const forceIndexWrite = !isFolder && sourcePlans.some((s) => !s.unchanged);
  const indexChanged = normalised(newIndex) !== normalised(indexContent) || forceIndexWrite;
  if (!isFolder && traitsOrNone(ws.host)?.chainLoaded && ws.codex) {
    const indexAbs = path10.resolve(path10.join(root, indexRel));
    const self = ws.codex.chain.find((c) => pathKey(path10.resolve(c.abs)) === pathKey(indexAbs));
    const ahead = ws.codex.chain.filter((c) => self !== void 0 && c.order < self.order && c.layer === "project" && c.loaded).reduce((n, c) => n + c.bytes, 0);
    const after2 = ahead + Buffer.byteLength(newIndex, "utf8");
    if (self && self.layer === "project" && after2 > ws.codex.cap) {
      const largest = [...sourcePlans].sort((a, b) => b.after - a.after)[0];
      throw new FolderError(
        `apply refused: ${indexRel} would still be ${(after2 - ws.codex.cap).toLocaleString("en-US")} bytes over Codex's cap after this plan (project_doc_max_bytes = ${ws.codex.cap.toLocaleString("en-US")}, from ${ws.codex.capSource}; ${ahead.toLocaleString("en-US")} bytes load ahead of it). Cut the always-loaded body${largest ? ` (largest piece: ${largest.rel})` : ""} with a lower --budget, or raise project_doc_max_bytes in ~/.codex/config.toml. Nothing was changed.`
      );
    }
  }
  if (indexChanged) {
    if (!indexCreated && hostBodyAfter === void 0) {
      copies.push({ op: "copy", from: path10.join(root, indexRel), to: path10.join(root, COMPILED_DIR_NAME, bakDirFor(indexRel), `${indexRel}.bak`), content: indexContent });
    }
    writes.push({ op: "write", path: path10.join(root, indexRel), content: withEol(newIndex, eolOf(indexContent)) });
    const lines = newIndex.split("\n").length;
    const cut = ws.claudeMemoryFolder && path10.basename(indexRel) === "MEMORY.md" ? claudeIndexCut(newIndex) : void 0;
    const listEnd = newIndex.split(/\r?\n/).indexOf(LIST_END);
    if (cut !== void 0 && listEnd >= cut) {
      throw new FolderError(
        `apply refused: ${indexRel} would be ${lines} lines and its OnDemandMemory list would end on line ${listEnd + 1}, but Claude Code loads only the first ${CLAUDE_INDEX_MAX_LINES} lines / ${CLAUDE_INDEX_MAX_BYTES / 1024} KB of it, so the list and the files it routes to would never be seen. Cut at least ${listEnd + 1 - cut} line(s) from ${indexRel} (shorten or merge hook lines, or move detail into a topic file), then run this again. Nothing was changed.`
      );
    }
    if (lines > INDEX_WARN_LINES) {
      warnings.push(`${indexRel} would be ${lines} lines, over ${INDEX_WARN_LINES}; every routed piece is an index line, so keep pieces few and large`);
    }
  }
  writes.push(...trimmedPieces);
  const hostImportRewrites = [];
  const manifestHostImportBackups = [...existingManifest?.hostImportBackups ?? (existingManifest?.hostImportBackup ? [existingManifest.hostImportBackup] : [])];
  if (isFolder) {
    const alwaysOnMoves = new Map(
      [...moves.entries()].filter(([, to]) => to.startsWith(`${ALWAYS_ON_DIR_NAME}/`))
    );
    for (const host2 of alwaysOnMoves.size > 0 ? inputs.hostRewrites : []) {
      const rewritten = withEol(rewriteImportLines(host2.content, alwaysOnMoves, host2.abs, root), eolOf(host2.content));
      if (rewritten === host2.content) continue;
      if (!host2.utf8) {
        throw new FolderError(`${host2.abs} is not valid UTF-8, so rewriting its @import lines would corrupt it; convert it to UTF-8 first`);
      }
      const backupFile = encodeAbsolutePath(host2.abs);
      const backupAbs = path10.join(root, COMPILED_DIR_NAME, "original", backupFile);
      if (!fs9.existsSync(backupAbs)) copies.push({ op: "copy", from: host2.abs, to: backupAbs, content: host2.content });
      writes.push({ op: "write", path: host2.abs, content: rewritten });
      hostImportRewrites.push({ file: host2.abs, before: host2.content, after: rewritten });
      if (!manifestHostImportBackups.some((b) => samePath(b.abs, host2.abs))) manifestHostImportBackups.push({ abs: host2.abs, backupFile });
    }
  }
  const movedTo = new Map(sourcePlans.filter((s) => s.rel !== s.originRel).map((s) => [pathKey(path10.join(root, s.originRel)), path10.join(root, s.rel)]));
  const toSave = isFolder && inputs.reported ? { ...inputs.reported, files: inputs.reported.files.map((f) => movedTo.get(pathKey(path10.resolve(f))) ?? f) } : void 0;
  const savedNow = isFolder ? readSavedReport(root) : { files: [] };
  const savedPresent = savedNow.files.filter((f) => fs9.existsSync(f));
  const savedShape = { files: [...savedPresent].sort(), ...savedNow.memoryDir ? { memoryDir: savedNow.memoryDir } : {} };
  const hostsChanged = toSave !== void 0 && JSON.stringify(toSave) !== JSON.stringify(savedShape);
  if (hostsChanged && toSave) {
    writes.push({
      op: "write",
      path: path10.join(root, COMPILED_DIR_NAME, HOSTS_FILE),
      content: `${JSON.stringify({ hosts: toSave.files, ...toSave.memoryDir ? { memoryDir: toSave.memoryDir } : {} }, null, 2)}
`
    });
  }
  const changedSources = sourcePlans.filter((s) => !s.unchanged);
  for (const s of changedSources) {
    if (s.routed.length > 0 && s.before > 0 && s.after * 10 < s.before) {
      warnings.push(
        `${s.rel} keeps ${formatTokens(s.after)} of ${formatTokens(s.before)} tokens, so almost the whole file moves out. ${hostTraits(ws.host ?? "claude").agentName} will see only the list and must pick a file from its keywords. Lines that say never, always, must or do not stay. Put any other rule that must always apply in a short section with no dates, so it stays too.`
      );
    }
  }
  const indexBaseline = hostBodyAfter ?? indexContent;
  const hostRewriteDelta = hostImportRewrites.reduce((n, r) => n + estimateTokens(r.after) - estimateTokens(r.before), 0);
  const after = before - changedSources.reduce((n, s) => n + (s.before - s.after), 0) + (indexChanged ? estimateTokens(newIndex) - estimateTokens(indexBaseline) : 0) + hostRewriteDelta;
  if (!isFolder) {
    const hostSource = mergedSources.find((s) => s.file === indexRel);
    if (hostSource) hostSource.hash = hash(normalised(newIndex));
  }
  const nothingToLose = existing && !editedByHand && (existingManifest?.nothingToLose === true || !fs9.existsSync(path10.join(root, COMPILED_DIR_NAME, "previous"))) && (existingManifest?.nothingToLose === true || inMoved.back.length > 0 || indexFix.restored > 0);
  const manifest = {
    version: 6,
    mode,
    tokenizer: TOKENIZER_ID,
    index: { file: indexRel, hash: hash(normalised(newIndex)), created: existingManifest?.index.created ?? indexCreated },
    routedDir,
    prefix: { before: existingManifest?.prefix.before ?? before, after },
    budget,
    sources: mergedSources,
    hostImportBackups: manifestHostImportBackups.length > 0 ? manifestHostImportBackups : void 0,
    // Also the first one in the single field 1.1.0 reads: without it, a 1.1.0 undo of this folder
    // restored the files but left the user CLAUDE.md importing a moved file, so that rule stopped
    // loading (pre-publish audit, 2026-10-08). This version reads the list first.
    hostImportBackup: manifestHostImportBackups[0],
    ...fixOnly ? { fixOnly: true } : {},
    ruleHeadings: true,
    ...nothingToLose ? { nothingToLose: true } : {},
    ...options.chainOf ? { chainOf: options.chainOf } : {},
    ...nonDefaultHost(ws.host) ? { host: ws.host } : {}
  };
  const manifestSourcesChanged = existingManifest !== void 0 && JSON.stringify(mergedSources) !== JSON.stringify(existingManifest.sources);
  const indexHashChanged = existingManifest !== void 0 && existingManifest.index.hash !== manifest.index.hash;
  const hostRecompiled = !isFolder && sourcePlans.some((s) => s.rel === indexRel && !s.unchanged);
  if (indexHashChanged && !isFolder && !hostRecompiled && !accepted.includes(indexRel)) accepted.push(indexRel);
  if (indexHashChanged && isFolder && !indexChanged) {
    accepted.push(indexRel);
    copies.push({ op: "copy", from: path10.join(root, indexRel), to: path10.join(root, COMPILED_DIR_NAME, bakDirFor(indexRel), `${indexRel}.bak`), content: indexContent });
  }
  const graphMissing = existing && !fs9.existsSync(path10.join(root, COMPILED_DIR_NAME, GRAPH_FILE_NAME));
  const changed = !broken && (writes.length > 0 || moveOps.length > 0 || deleteOps.length > 0 || manifestSourcesChanged || indexHashChanged || renamed !== void 0 || graphMissing);
  if (changed) {
    const gitignore = path10.join(root, COMPILED_DIR_NAME, ".gitignore");
    const stale = hostsChanged && !(readIfExists(gitignore) ?? "").split(/\r?\n/).includes("hosts.json");
    if (!existing || !fs9.existsSync(gitignore) || stale) copies.unshift({ op: "write", path: gitignore, content: BOOKKEEPING_GITIGNORE });
    const newContentByFile = new Map(newRouted.map((r) => [r.m.file, r.content]));
    const routedEntries = mergedSources.flatMap((s) => s.routed);
    const units = routedEntries.flatMap((r) => {
      const content = newContentByFile.get(r.file) ?? readIfExists(path10.join(root, r.file)) ?? "";
      return unitsOf({ name: r.name, file: r.file }, content);
    });
    const triggers = new Map(routedEntries.map((r) => [r.name, r.triggers]));
    const graph = serializeGraph(buildGraph(buildSearchIndex(units, triggers)));
    writes.push({ op: "write", path: path10.join(root, COMPILED_DIR_NAME, GRAPH_FILE_NAME), content: `${JSON.stringify(graph, null, 1)}
` });
    writes.push({
      op: "write",
      path: path10.join(root, COMPILED_DIR_NAME, "manifest.json"),
      content: `${JSON.stringify(manifest, null, 2)}
`
    });
    if (!isFolder && inputs.repoRecord !== void 0 && readIfExists(repoRecordPath(root)) !== inputs.repoRecord) {
      writes.push({ op: "write", path: repoRecordPath(root), content: inputs.repoRecord });
    }
  }
  const seenCopies = /* @__PURE__ */ new Set();
  const uniqueCopies = copies.filter((op) => {
    if (op.op !== "copy") return true;
    const key2 = `${path10.resolve(op.from)}\0${path10.resolve(op.to)}`;
    if (seenCopies.has(key2)) return false;
    seenCopies.add(key2);
    return true;
  });
  const bookkeeping = [];
  if (renamed) {
    for (const dirName of ["original", "previous"]) {
      const fromBak = path10.join(root, COMPILED_DIR_NAME, dirName, `${renamed.from}.bak`);
      const toBak = path10.join(root, COMPILED_DIR_NAME, dirName, `${renamed.to}.bak`);
      if (!fs9.existsSync(fromBak)) continue;
      const taken2 = fs9.existsSync(toBak) || uniqueCopies.some((op) => op.op === "copy" && path10.resolve(op.to) === path10.resolve(toBak));
      if (!taken2) bookkeeping.push({ op: "move", from: fromBak, to: toBak });
      else if (dirName === "previous") bookkeeping.push({ op: "delete", path: fromBak });
    }
  }
  operations.push(...uniqueCopies, ...writes, ...moveOps, ...bookkeeping, ...deleteOps);
  const anySourceRecompiled = sourcePlans.some((s) => !s.unchanged);
  let verdict = fixOnly ? changed ? "fix" : "nothing" : !changed ? existing ? "nothing" : "leave" : !anySourceRecompiled && (moveOps.length > 0 || indexFix.swapped + indexFix.trimmed + indexFix.restored > 0) ? (
    // A first sort that grows the prefix is a token cost with no saving behind it: it waits
    // behind the leave gate like any other compile that does not pay (2026-10-22 outside dev
    // test: 137 files moved, index 150 -> 170 lines, +492 tokens per turn, and apply ran).
    // A re-apply keeps "sort": it also brings the index and manifest back in step.
    !existing && after > before ? "leave" : "sort"
  ) : (
    // A first compile that routes nothing and moves nothing only trims blank lines: that is
    // not a saving worth four bookkeeping files (issue #276: a blank file got "compile").
    !existing && newRouted.length === 0 && moveOps.length === 0 ? "leave" : existing || after < before ? "compile" : "leave"
  );
  let leftWhole;
  if (verdict === "compile" && !existing && !isFolder && traitsOrNone(ws.host)?.keepsWholeFiles && ws.codex && process.env.MINNIMEMORY_SIZE_GATE !== "off") {
    const indexAbs = path10.resolve(path10.join(root, indexRel));
    const own = ws.codex.chain.find((c) => pathKey(path10.resolve(c.abs)) === pathKey(indexAbs));
    const whole = own !== void 0 && (own.layer === "project" ? own.loaded : own.bytes <= ws.codex.cap);
    if (own && whole) leftWhole = { bytes: own.bytes, cap: ws.codex.cap };
  }
  if (leftWhole) verdict = "leave";
  const over = after + besideTokens - budget;
  if (compiledHere && besideTokens > 0 && over > 0 && room > half && tighter.tries < 8) {
    return planOneFolder(ws, { ...options, tighter: { by: tighter.by + over * 2 ** tighter.tries, tries: tighter.tries + 1 } });
  }
  const planHash = hashOperations(operations);
  const firstSort = !existing && !anySourceRecompiled && moveOps.length > 0 && (verdict === "leave" || verdict === "sort");
  if (isFolder && firstSort && !fixOnly && !options.sortAnyway && inputs.sources.length === 0 && indexFix.swapped + indexFix.trimmed > 0) {
    const fix = planOneFolder(ws, { ...options, fixOnly: true });
    if (fix.verdict === "fix" && fix.after < Math.min(before, after)) return { ...fix, sortCost: after - before };
  }
  let suggestion;
  if (isFolder && options.budget === void 0 && verdict === "leave" && sourceTokens > 0) {
    const half2 = Math.round(fixed + sourceTokens / 2);
    const alt = planOneFolder(ws, { ...options, budget: half2 });
    suggestion = { budget: half2, after: alt.after, saves: alt.before - alt.after, routed: alt.sources.reduce((n, s) => n + s.routed.length, 0) };
  }
  return {
    root,
    mode,
    ...nonDefaultHost(ws.host) ? { host: ws.host } : {},
    shape: ws.shape,
    indexRel,
    indexCreated,
    routedDir,
    sources: sourcePlans,
    operations: changed ? operations : [],
    plan: planHash,
    before,
    after,
    bounds: planBounds(manifest, before, after),
    ...beside.some((f) => f.kind === "import") ? { imported: { tokens: besideTokens, files: beside.map((f) => ({ file: toRel(root, f.abs), tokens: f.tokens })), ...room === half ? { halfKept: true } : {} } } : {},
    budget,
    budgetNote,
    shareNote,
    secrets,
    existing,
    accepted,
    updated: existing ? { kept: keptRouted.length, added: newRouted.length } : void 0,
    warnings,
    unnamed: isFolder ? unnamed : void 0,
    manifest,
    renamed,
    hostNote,
    hostImportRewrites: hostImportRewrites.length > 0 ? hostImportRewrites : void 0,
    reported: toSave,
    indexFixes: indexFix.swapped + indexFix.trimmed + indexFix.restored > 0 ? { swapped: indexFix.swapped, trimmed: indexFix.trimmed, ...indexFix.restored > 0 ? { restored: indexFix.restored } : {} } : void 0,
    rules: rules.stay.length + rules.back.length + rules.move.length > 0 ? rules : void 0,
    verdict,
    ...leftWhole ? { leftWhole } : {},
    suggestion,
    pointerFrom: inputs.pointerFrom
  };
}
function planBounds(manifest, before, after) {
  const b = bounds({ ...manifest, prefix: { before, after } }, 1);
  return {
    // never under zero: a plan that saves nothing has no break-even point (issue #276 printed -1)
    breakEvenCarriedTokens: Math.max(0, b.breakEvenCarriedTokens),
    totalOnDemandTokens: b.totalOnDemandTokens,
    worstCaseExtraPerTurn: Math.max(0, -b.worstCaseSaving)
  };
}
function encodeAbsolutePath(abs) {
  return `${abs.replace(/[/\\:]/g, "-")}.bak`;
}
function rewriteImportLines(content, moves, hostAbs, root) {
  const movedByKey = new Map([...moves.entries()].map(([from, to]) => [pathKey(from), to]));
  const realRoot = pathKey(realPathOf(root));
  return content.split(/\r?\n/).map((line) => {
    const m = leadingImport(line);
    if (!m) return line;
    const { prefix, sep, name, rest, path: raw } = m;
    const target = raw.startsWith("~/") ? path10.join(os2.homedir(), raw.slice(2)) : path10.resolve(path10.dirname(hostAbs), raw);
    if (!containedIn(root, target)) return line;
    const rel = path10.relative(realRoot, pathKey(realPathOf(target)));
    const newRel = movedByKey.get(rel.split(path10.sep).join("/"));
    if (!newRel) return line;
    return `${prefix}${ALWAYS_ON_DIR_NAME}${sep}${name}${rest}`;
  }).join("\n");
}
function unrewriteImportLines(content, hostAbs, root) {
  const alwaysOn = path10.join(root, ALWAYS_ON_DIR_NAME);
  return content.split(/\r?\n/).map((line) => {
    const m = leadingImport(line);
    if (!m) return line;
    const { prefix, sep, name, rest, path: raw } = m;
    if (!prefix.endsWith(`${ALWAYS_ON_DIR_NAME}${sep}`)) return line;
    const stripped = prefix.slice(0, -(ALWAYS_ON_DIR_NAME.length + 1));
    if (!/[\\/]$/.test(stripped)) return line;
    const target = raw.startsWith("~/") ? path10.join(os2.homedir(), raw.slice(2)) : path10.resolve(path10.dirname(hostAbs), raw);
    return containedIn(alwaysOn, target) ? `${stripped}${name}${rest}` : line;
  }).join("\n");
}
function hashedPath(p) {
  return path10.join(realPathOf(path10.dirname(p)), path10.basename(p));
}
var ACTS = /* @__PURE__ */ new Set(["compile", "fix", "sort"]);
function codexChainFolders(start) {
  const files = codexLoadedFiles(start, { projectRoot: chainTop(start), configDir: hostConfigDir("codex") });
  const own = pathKey(path10.resolve(start));
  const out = [];
  for (const f of files) {
    const dir = path10.dirname(path10.resolve(f.abs));
    if (pathKey(dir) !== own && !out.some((d) => pathKey(d) === pathKey(dir))) out.push(dir);
  }
  return out;
}
function planFolder(ws, options = {}) {
  const self = planOneFolder(ws, options);
  if (!traitsOrNone(ws.host)?.chainLoaded || options.oneFolder || ws.reported?.onlyThisFolder || self.mode !== "host") return self;
  const start = path10.resolve(self.root);
  const parts = [];
  for (const dir of codexChainFolders(start)) {
    const partWs = discover(dir, { host: "codex" });
    const part = planOneFolder(partWs, { ...options, budget: partWs.manifest?.budget, oneFolder: true, chainOf: start });
    if (ACTS.has(part.verdict)) parts.push(part);
  }
  if (parts.length === 0) return self;
  const all = [ACTS.has(self.verdict) ? self : void 0, ...parts].filter((p) => p !== void 0);
  const sum = (f) => all.reduce((n, p) => n + f(p), 0);
  return {
    ...self,
    self,
    chain: parts,
    verdict: ACTS.has(self.verdict) ? self.verdict : "compile",
    plan: createHash2("sha256").update([self.plan, ...parts.map((p) => p.plan)].join("|")).digest("hex").slice(0, 16),
    before: self.before + parts.reduce((n, p) => n + p.before, 0),
    after: (ACTS.has(self.verdict) ? self.after : self.before) + parts.reduce((n, p) => n + p.after, 0),
    bounds: {
      breakEvenCarriedTokens: sum((p) => p.bounds.breakEvenCarriedTokens),
      totalOnDemandTokens: sum((p) => p.bounds.totalOnDemandTokens),
      worstCaseExtraPerTurn: sum((p) => p.bounds.worstCaseExtraPerTurn)
    },
    secrets: all.flatMap((p) => p.secrets),
    warnings: all.flatMap((p) => p === self ? p.warnings : p.warnings.map((w) => `${p.root}: ${w}`))
  };
}
function planOperations(plan) {
  if (!plan.chain) return plan.operations;
  return [...plan.self && ACTS.has(plan.self.verdict) ? plan.self.operations : [], ...plan.chain.flatMap((p) => p.operations)];
}
function hashOperations(operations) {
  const canonical = operations.map((op) => {
    if (op.op === "copy") return { op: op.op, from: hashedPath(op.from), to: hashedPath(op.to), content: op.content };
    if (op.op === "move") return { op: op.op, from: hashedPath(op.from), to: hashedPath(op.to) };
    if (op.op === "write") return { op: op.op, path: hashedPath(op.path), content: op.content };
    return { op: op.op, path: hashedPath(op.path) };
  });
  return createHash2("sha256").update(JSON.stringify(canonical)).digest("hex").slice(0, 16);
}

// src/workspace/folderRender.ts
var folderRender_exports = {};
__export(folderRender_exports, {
  fileDiff: () => fileDiff,
  folderPlanSummary: () => folderPlanSummary,
  leaveReason: () => leaveReason,
  planApplyCommand: () => planApplyCommand,
  renamedNote: () => renamedNote,
  renderFolderPlan: () => renderFolderPlan,
  renderOperations: () => renderOperations,
  summarizeOperations: () => summarizeOperations
});
import path11 from "node:path";
function fileDiff(op) {
  if (op.op === "copy" || op.op === "move" || op.op === "delete") return "";
  const previous = readIfExists(op.path);
  return previous === void 0 ? creationDiff(op.content, op.path) : unifiedDiff(previous, op.content, op.path);
}
function summarizeOperations(operations) {
  return operations.map((op) => {
    if (op.op === "copy") return { op: op.op, from: op.from, to: op.to };
    if (op.op === "move") return { op: op.op, from: op.from, to: op.to };
    if (op.op === "write") {
      const { added, removed } = lineDelta(readIfExists(op.path), op.content);
      return { op: op.op, path: op.path, added, removed };
    }
    return { op: op.op, path: op.path };
  });
}
function folderPlanSummary(plan, target, flags) {
  return {
    root: plan.root,
    mode: plan.mode,
    index: plan.indexRel,
    before: plan.before,
    after: plan.after,
    bounds: plan.bounds,
    ...plan.imported ? { imported: plan.imported } : {},
    budget: plan.budget,
    budgetNote: plan.budgetNote,
    verdict: plan.verdict,
    plan: plan.plan,
    command: planApplyCommand(plan, target, flags),
    sources: plan.sources.filter((s) => !s.unchanged).map((s) => ({
      file: s.rel,
      before: s.before,
      after: s.after,
      share: s.share,
      routed: s.routed.map((m) => ({ file: m.file, tokens: m.tokens, reason: m.reason, triggers: m.triggers })),
      demoted: s.demoted
    })),
    warnings: plan.warnings,
    // a long rule is named, not repeated: its line says where to read it
    ...plan.rules ? { rules: { ...plan.rules, move: plan.rules.move.map((r) => ({ ...r, text: cutText(r.text, 160) })) } } : {},
    ...plan.renamed ? { renamed: plan.renamed } : {},
    ...plan.hostNote ? { hostNote: plan.hostNote } : {},
    secretsCount: plan.secrets.length,
    operations: summarizeOperations(planOperations(plan)),
    ...plan.chain ? { chain: plan.chain.map((p) => ({ root: p.root, index: p.indexRel, before: p.before, after: p.after, verdict: p.verdict })) } : {}
  };
}
var cutText = (text, max) => {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > max ? `${line.slice(0, max - 3)}...` : line;
};
var IMPORTS_NAMED = 3;
function importLines(plan, budgetOpt) {
  if (!plan.imported) return [];
  const { tokens, files, halfKept } = plan.imported;
  const total = plan.after + tokens;
  const names = files.slice(0, IMPORTS_NAMED).map((f) => f.file).join(", ") + (files.length > IMPORTS_NAMED ? ` and ${files.length - IMPORTS_NAMED} more` : "");
  const out = [`  every session, with what it imports: ${formatTokens(plan.before + tokens)} -> ${formatTokens(total)} tokens; ${formatTokens(tokens)} of them stand in ${names}, which this plan does not change`];
  if (total > plan.budget) {
    out.push(
      `  ${formatTokens(total - plan.budget)} over the budget of ${formatTokens(plan.budget)}: ` + (halfKept ? `the imported files take ${formatTokens(tokens)} of it, and this plan does not cut ${plan.indexRel} further. To get under it, shorten those files or take an import line out.` : `the imported files count and stay as they are. A lower ${budgetOpt} moves more out of ${plan.indexRel}.`)
    );
  }
  return out;
}
var RULES_SHOWN = 5;
function ruleLines(plan, budgetOpt) {
  const rules = plan.rules;
  if (!rules) return [];
  const out = [];
  const list = (items) => {
    for (const r of items.slice(0, RULES_SHOWN)) out.push(`    ${r.file}:${r.line}  ${cutText(r.text, 80)}`);
    if (items.length > RULES_SHOWN) out.push(`    and ${items.length - RULES_SHOWN} more`);
  };
  const n = (k) => `${k} rule${k === 1 ? "" : "s"}`;
  if (rules.stay.length > 0) {
    out.push(`  ${n(rules.stay.length)} stay${rules.stay.length === 1 ? "s" : ""} loaded every session, though the rest of the section moves:`);
    list(rules.stay);
  }
  if (rules.back.length > 0) {
    out.push(`  ${n(rules.back.length)} come${rules.back.length === 1 ? "s" : ""} back into the always-loaded file, from a file that loads only when a task matches its words:`);
    list(rules.back);
  }
  const long = rules.move.filter((r) => r.why !== "budget");
  if (long.length > 0) {
    out.push(`  ${n(long.length)} move${long.length === 1 ? "s" : ""} with ${long.length === 1 ? "its" : "their"} section (over ${RULE_LINE_MAX_TOKENS} tokens, or in a table):`);
    list(long);
    out.push("    to keep one loaded, put <!-- minnimemory:keep --> on the line under its heading");
  }
  const over = rules.move.filter((r) => r.why === "budget");
  if (over.length > 0) {
    out.push(`  ${n(over.length)} move${over.length === 1 ? "s" : ""}, because the rules alone are over the budget (raise ${budgetOpt}):`);
    list(over);
  }
  return out;
}
var MOVES_NAMED = 5;
function renamedNote(renamed) {
  return `host file renamed: ${renamed.from} -> ${renamed.to} (the manifest and the backups follow)`;
}
function renderOperations(operations, root, indent = "    ") {
  const rel = (abs) => containedIn(root, abs) ? toRel(root, abs) || "." : abs;
  const lines = [];
  const grouped = (kind, byDir) => {
    for (const [dir, names] of byDir) {
      const shown = names.slice(0, MOVES_NAMED).join(", ");
      const rest = names.length > MOVES_NAMED ? ` and ${names.length - MOVES_NAMED} more` : "";
      lines.push(`${indent}${kind === "copy" ? "copy     " : "move     "} ${names.length} file(s) -> ${dir}/ (${shown}${rest})`);
    }
  };
  const copiesByDir = /* @__PURE__ */ new Map();
  const movesByDir = /* @__PURE__ */ new Map();
  const add = (map, from, to) => {
    const dir = path11.posix.dirname(rel(to).split(path11.sep).join("/"));
    const names = map.get(dir) ?? [];
    const name = path11.basename(from);
    names.push(name === path11.basename(to) ? name : `${name} -> ${path11.basename(to)}`);
    map.set(dir, names);
  };
  const flushCopies = () => {
    if (copiesByDir.size === 0) return;
    grouped("copy", copiesByDir);
    copiesByDir.clear();
  };
  for (const s of summarizeOperations(operations)) {
    if (s.op === "copy") {
      add(copiesByDir, s.from ?? "", s.to ?? "");
      continue;
    }
    flushCopies();
    if (s.op === "write") lines.push(`${indent}write     ${rel(s.path ?? "")}  +${s.added ?? 0} -${s.removed ?? 0}`);
    else if (s.op === "delete") lines.push(`${indent}delete    ${rel(s.path ?? "")}`);
    else add(movesByDir, s.from ?? "", s.to ?? "");
  }
  flushCopies();
  grouped("move", movesByDir);
  return lines;
}
function leaveReason(plan) {
  if (plan.leftWhole) {
    const n = (x) => x.toLocaleString("en-US");
    return `the file loads whole (${n(plan.leftWhole.bytes)} bytes, inside the ${n(plan.leftWhole.cap)}-byte cap), and splitting a file that loads whole costs recall`;
  }
  const routed = plan.sources.reduce((n, s) => n + s.routed.length, 0);
  const recompiled = plan.sources.some((s) => !s.unchanged);
  if (!recompiled && plan.after > plan.before && plan.operations.some((op) => op.op === "move")) {
    return `sorting the topic files would add ${plan.after - plan.before} tokens to every turn (the index gets longer)`;
  }
  return routed === 0 && plan.after < plan.before ? "there is nothing to move out of the always-loaded prefix (only blank lines would be trimmed)" : "the compile would not shrink the always-loaded prefix";
}
function planApplyCommand(plan, target, flags) {
  const hostFlag = (flags ?? []).some((f) => f.startsWith("--host")) ? [] : [...traitsOrNone(plan.host)?.commandFlags ?? []];
  return applyCommand(plan.plan, target, { budget: plan.budget, force: plan.verdict === "leave", flags: [...hostFlag, ...flags ?? []] });
}
function renderFolderPlan(plan, options) {
  if (plan.chain && plan.self) {
    const self = plan.self;
    const out = [
      `  Codex loads ${plan.chain.length + 1} AGENTS.md file(s) in every session started here; this plan writes every one that has something to change (DESIGN.md 7.2 decision 13).`,
      ""
    ];
    out.push(ACTS.has(self.verdict) ? renderFolderPlan(self, { ...options, bodyOnly: true }) : `  ${path11.join(self.root, self.indexRel)}: nothing to change here (verdict ${self.verdict}).
`);
    for (const part of plan.chain) out.push(`  also in this session's chain: ${path11.join(part.root, part.indexRel)}`, "", renderFolderPlan(part, { ...options, bodyOnly: true }));
    out.push(`  the whole chain: ${formatTokens(plan.before)} -> ${formatTokens(plan.after)} always-loaded tokens.`, "");
    out.push(renderFolderPlanFooter(plan, options, false));
    return out.join("\n");
  }
  const lines = [""];
  const mcp = options.mcp === true;
  const budgetOpt = mcp ? "budget" : "--budget";
  const forceOpt = mcp ? "force: true" : "--force";
  const ours = (text) => mcp ? text.replace(/--budget/g, "budget") : text;
  lines.push(`  ${plan.mode === "folder" ? "memory folder" : "project root"}: ${plan.root}`);
  lines.push(`  index: ${plan.indexRel}${plan.indexCreated ? " (will be created)" : ""}`);
  if (plan.updated) lines.push(`  re-apply: ${plan.updated.kept} routed file(s) kept from disk, ${plan.updated.added} new`);
  lines.push("");
  if (plan.verdict === "nothing" && plan.hostNote) {
    lines.push(...plan.hostNote.map((l) => `  ${l}`), "");
    return lines.join("\n");
  }
  if (plan.verdict === "nothing") {
    lines.push(
      plan.existing ? "  nothing to apply: every always-loaded file is as the last apply left it." : "  nothing to compile: no always-loaded file here has a section to route out.",
      ""
    );
    return lines.join("\n");
  }
  for (const s of plan.sources) {
    if (s.unchanged) continue;
    const moved = s.rel !== s.originRel ? ` (moved from ${s.originRel})` : "";
    lines.push(`  ${s.rel}${moved}  ${formatTokens(s.before)} -> ${formatTokens(s.after)} tokens (share ${formatTokens(s.share)})`);
    for (const m of s.routed) {
      lines.push(`    ${m.file.padEnd(52)}${formatTokens(m.tokens).padStart(7)}  ${m.reason.padEnd(13)} ${m.triggers.slice(0, 4).join(", ")}`);
    }
    if (s.demoted.length > 0) {
      lines.push(`    kept out to fit the share (raise ${budgetOpt}): ${s.demoted.map((d) => `"${d.heading}" (${formatTokens(d.tokens)}${d.rule ? ", a rule" : ""})`).join(", ")}`);
    }
  }
  lines.push(...ruleLines(plan, budgetOpt));
  const unchanged = plan.sources.filter((s) => s.unchanged && !plan.accepted.includes(s.rel));
  if (unchanged.length > 0) lines.push(`  unchanged: ${unchanged.map((s) => s.rel).join(", ")}`);
  if (plan.accepted.length > 0) {
    lines.push(`  hand edits kept as they are (nothing to route out), taken as the new baseline: ${plan.accepted.join(", ")}`);
  }
  if (plan.renamed) lines.push(`  ${renamedNote(plan.renamed)}`);
  lines.push("");
  const saved = plan.before - plan.after;
  const pct = plan.before > 0 ? (Math.abs(saved) / plan.before * 100).toFixed(1) : "0.0";
  const change = saved === 0 ? "no change" : `${saved > 0 ? "-" : "+"}${pct}%`;
  lines.push(`  always-loaded, files this plan rewrites: ${formatTokens(plan.before)} -> ${formatTokens(plan.after)} tokens (${change})`);
  lines.push(...importLines(plan, budgetOpt));
  const routesSomething = plan.bounds.totalOnDemandTokens > 0;
  if (plan.verdict === "compile" && !plan.existing && routesSomething) lines.push(currentTraits().costNote);
  if (plan.verdict !== "sort" && !plan.existing && plan.bounds.breakEvenCarriedTokens > 0) {
    lines.push(`  break-even: ${formatTokens(plan.bounds.breakEvenCarriedTokens)} tokens of OnDemandMemory open all session`);
  }
  lines.push(`  budget: ${formatTokens(plan.budget)}${ours(plan.budgetNote)}`);
  lines.push(`  ${ours(plan.shareNote)}`);
  lines.push(`  tokenizer: ${TOKENIZER_ID}, an offline estimate`);
  lines.push("");
  if (plan.unnamed && plan.unnamed.listed.length > 0) {
    lines.push(`  list: ${plan.unnamed.listed.length} topic file(s) the index never named get a line of their own (${plan.unnamed.listed.map((f) => path11.basename(f)).join(", ")})`);
  }
  for (const w of plan.warnings) lines.push(`  warning: ${w}`);
  if (plan.secrets.length > 0) {
    lines.push(`  warning: ${plan.secrets.length} credential-shaped string(s) in the files to rewrite:`);
    for (const s of plan.secrets) lines.push(`    ${s.file} line ${s.startLine}: ${s.message}`);
    lines.push(
      mcp ? "  apply() will refuse until you rotate and remove them; there is no override over MCP." : "  apply will refuse unless you rotate and remove them, or pass --allow-secrets."
    );
  }
  if (plan.warnings.length > 0 || plan.secrets.length > 0) lines.push("");
  if (plan.verdict === "leave") {
    const reason = leaveReason(plan);
    lines.push(
      reason.startsWith("there is nothing") || reason.startsWith("sorting") || reason.startsWith("the file loads whole") ? `  verdict: leave this as it is. ${reason.charAt(0).toUpperCase()}${reason.slice(1)}.` : "  verdict: leave this as it is. The compile does not shrink the always-loaded prefix."
    );
    if (plan.suggestion) {
      const routedNow = plan.sources.reduce((n, s) => n + s.routed.length, 0);
      lines.push(
        routedNow > 0 ? `  The default budget moves only the volatile sections, and on a folder this small the list overhead costs more than they save (pass ${forceOpt} to write it anyway).` : `  Nothing here is volatile, so the default budget only sorts the folder (pass ${forceOpt} for that).`
      );
      if (plan.suggestion.saves > 0) {
        lines.push(
          `  To trade always-loaded rules for tokens, pass ${budgetOpt}: for example ${budgetOpt} ${formatTokens(plan.suggestion.budget).replace(/,/g, "")} keeps every file that fits an equal share whole, routes the largest stable sections of the rest to ${plan.routedDir}/ (${plan.suggestion.routed} piece(s)) and saves about ${formatTokens(plan.suggestion.saves)} tokens per turn; the plan names every section it moves.`
        );
      } else {
        lines.push(`  A lower ${budgetOpt} would not save tokens here either: the folder is too small for the list overhead to pay for itself.`);
      }
    }
    lines.push("");
  } else if (plan.verdict === "compile" && plan.existing) {
    lines.push(
      `  verdict: re-apply. Your edits are kept. The always-loaded ${plan.mode === "folder" ? "files go" : "file goes"} from ${formatTokens(plan.before)} to ${formatTokens(plan.after)} tokens.`,
      ""
    );
  } else if (plan.verdict === "compile") {
    lines.push(
      `  verdict: compile. Every turn with no routed file open saves ${formatTokens(plan.bounds.breakEvenCarriedTokens)} tokens; a turn with every routed file open (${formatTokens(plan.bounds.totalOnDemandTokens)} tokens) costs ${formatTokens(plan.bounds.worstCaseExtraPerTurn)} more than today. It pays unless routed text is open on nearly every turn.`,
      ""
    );
  } else if (plan.verdict === "sort") {
    const moved = plan.operations.filter((op) => op.op === "move").length;
    const delta = plan.after - plan.before;
    const cost = delta > 0 ? `costs ${formatTokens(delta)} more tokens per turn (the index's link targets get longer)` : delta < 0 ? `saves ${formatTokens(-delta)} tokens per turn` : "leaves the always-loaded prefix the same size";
    const what = [
      ...moved > 0 ? [`${moved} topic file(s) move into ${plan.routedDir}/ and the index's links follow`] : [],
      ...plan.indexFixes?.swapped ? [`${plan.indexFixes.swapped} pair(s) of index lines that describe each other's file swap their links`] : [],
      ...plan.indexFixes?.restored ? [`${plan.indexFixes.restored} index line(s) an earlier version cut through a rule come back whole`] : [],
      ...plan.indexFixes?.trimmed ? [`${plan.indexFixes.trimmed} index hook(s) over the ${DEFAULT_CONFIG.maxListLine} character cap are cut to fit (every word is in the linked file's description)`] : []
    ].join("; ");
    lines.push(
      `  verdict: sort. No always-loaded file is recompiled: ${what}. ` + (delta < 0 ? `It ${cost}. ` : `This is an organising step, not a token saving; it ${cost}. `) + (plan.existing ? "It also brings the index and manifest back in step with your edits." : delta < 0 ? "" : "Skip it if tokens are all you want."),
      ""
    );
  }
  if (plan.verdict === "fix") {
    const fixes = [
      ...plan.indexFixes?.swapped ? [`swaps the links of ${plan.indexFixes.swapped} pair(s) of index lines that describe each other's file`] : [],
      ...plan.indexFixes?.restored ? [`puts back ${plan.indexFixes.restored} index line(s) an earlier version cut through a rule`] : [],
      ...plan.indexFixes?.trimmed ? [`cuts ${plan.indexFixes.trimmed} index hook(s) to the ${DEFAULT_CONFIG.maxListLine} character cap (every word is in the linked file's description)`] : []
    ].join(" and ");
    lines.push(
      `  verdict: fix. ` + (plan.sortCost === void 0 ? "This folder was applied fix-only, so every file stays where it is. " : plan.sortCost > 0 ? `Sorting this folder would add ${formatTokens(plan.sortCost)} tokens to every turn, so every file stays where it is. ` : `Sorting this folder would save only ${formatTokens(-plan.sortCost)} tokens a turn, less than this plan, so every file stays where it is. `) + (fixes ? `This plan only ${fixes}, ` : "This plan only brings the manifest in step, ") + `and the always-loaded prefix goes from ${formatTokens(plan.before)} to ${formatTokens(plan.after)} tokens.` + (plan.sortCost !== void 0 ? ` To sort anyway, pass ${forceOpt}.` : ""),
      ""
    );
  }
  if (plan.indexFixes && plan.verdict !== "sort" && plan.verdict !== "fix") {
    const fixes = [
      ...plan.indexFixes.swapped ? [`swaps the links of ${plan.indexFixes.swapped} pair(s) of index lines that describe each other's file`] : [],
      ...plan.indexFixes.restored ? [`puts back ${plan.indexFixes.restored} index line(s) an earlier version cut through a rule`] : [],
      ...plan.indexFixes.trimmed ? [`cuts ${plan.indexFixes.trimmed} index hook(s) to the ${DEFAULT_CONFIG.maxListLine} character cap (every word is in the linked file's description)`] : []
    ].join(" and ");
    lines.push(`  The index: this plan also ${fixes}.`, "");
  }
  for (const rewrite of plan.hostImportRewrites ?? []) {
    lines.push(`  import rewrite: ${rewrite.file}`);
    lines.push(...unifiedDiff(rewrite.before, rewrite.after, rewrite.file).trimEnd().split("\n").map((l) => `    ${l}`));
    lines.push("");
  }
  const leave = plan.verdict === "leave" && !options.write;
  const diffMode = leave ? "summary" : options.diff ?? "full";
  if (!leave) lines.push("  operations:");
  if (!leave) {
    lines.push(...renderOperations(plan.operations, plan.root));
    lines.push("");
  }
  if (diffMode === "full") {
    const bookkeeping = path11.join(plan.root, COMPILED_DIR_NAME);
    const diffs = plan.operations.filter((op) => !(op.op === "write" && path11.dirname(path11.resolve(op.path)) === path11.resolve(bookkeeping))).map(fileDiff).filter((d) => d !== "");
    if (diffs.length > 0) {
      const body = diffs.flatMap((d) => [...d.trimEnd().split("\n").map((l) => `    ${l}`), ""]);
      lines.push("  diff:");
      if (body.length > DIFF_MAX_LINES) {
        lines.push(...body.slice(0, DIFF_MAX_LINES));
        lines.push(`    ... ${(body.length - DIFF_MAX_LINES).toLocaleString("en-US")} more diff lines not shown; the operations above are complete`, "");
      } else {
        lines.push(...body);
      }
    }
  }
  lines.push(`  plan: ${plan.plan}`);
  if (options.bodyOnly) return lines.join("\n");
  lines.push(renderFolderPlanFooter(plan, options, leave));
  return lines.join("\n");
}
function renderFolderPlanFooter(plan, options, leave) {
  const lines = [];
  const nextCommand = options.applyCommand ?? `"${planApplyCommand(plan, options.target, options.flags)}"`;
  if (options.write) {
    const n = (op) => planOperations(plan).filter((o) => o.op === op).length;
    const parts = [`${n("write")} file(s) written`];
    if (n("move") > 0) parts.push(`${n("move")} moved`);
    if (n("delete") > 0) parts.push(`${n("delete")} deleted`);
    const note = runFromNote(options.target);
    lines.push(`  ${parts.join(", ")}; originals are under ${COMPILED_DIR_NAME}/. Undo any time: ${undoCommand(options.target)}${note ? ` (${note})` : ""}`);
    lines.push("");
  } else {
    if (leave) {
      lines.push(
        options.applyCommand ? "  nothing to apply. To write it anyway, call apply with force: true." : "  nothing to apply. To write it anyway, run:"
      );
      if (!options.applyCommand) lines.push(`    ${planApplyCommand(plan, options.target, options.flags)}`);
    } else if (options.applyCommand) lines.push(`  dry run, nothing written. Run ${nextCommand} to write these files.`);
    else {
      lines.push("  dry run, nothing written. To write these files, run:", `    ${planApplyCommand(plan, options.target, options.flags)}`);
      const note = runFromNote(options.target);
      if (note) lines.push(`    (${note})`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

// src/workspace/discover.ts
var HOST_FILES = ["CLAUDE.md", ".claude/CLAUDE.md", "AGENTS.md", ".claude/AGENTS.md", "GEMINI.md", ".cursorrules"];
function hostFilesFor(host) {
  return hostTraits(host).memoryFileNames();
}
var LIST_FILE_NAMES = ["MEMORY.md", "index.md", "INDEX.md", "README.md"];
var COMPILED_DIR = COMPILED_DIR_NAME;
var DiscoveryError = class extends Error {
};
function compiledWorkspaceOwns(fileAbs) {
  const manifest = readFolderManifest(path12.dirname(fileAbs));
  if (!manifest) return false;
  const base = path12.basename(fileAbs);
  const index = manifest.index?.file;
  const sources = manifest.sources ?? [];
  return index === base || sources.some((src) => src.file === base || src.origin === base);
}
function toRel2(root, abs) {
  return path12.relative(root, abs).split(path12.sep).join("/");
}
function readFile(root, abs, kind, alwaysLoadedFlag, generated = false) {
  const raw = fs10.readFileSync(abs);
  const content = raw.toString("utf8");
  return {
    abs,
    rel: toRel2(root, abs) || path12.basename(abs),
    content,
    lines: content.split(/\r?\n/),
    tokens: estimateTokens(content),
    alwaysLoaded: alwaysLoadedFlag,
    kind,
    generated,
    utf8: isValidUtf8(raw, content)
  };
}
function isValidUtf8(raw, decoded) {
  return Buffer.from(decoded, "utf8").equals(raw);
}
function isUtf16(abs) {
  let fd;
  try {
    fd = fs10.openSync(abs, "r");
    const head = Buffer.alloc(2);
    if (fs10.readSync(fd, head, 0, 2, 0) < 2) return false;
    return head[0] === 255 && head[1] === 254 || head[0] === 254 && head[1] === 255;
  } catch {
    return false;
  } finally {
    if (fd !== void 0) fs10.closeSync(fd);
  }
}
function listMarkdown(dir) {
  let entries;
  try {
    entries = fs10.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md") && !isAppleDouble(e.name)).map((e) => path12.join(dir, e.name)).sort();
}
function readAlwaysLoadedExtras(root, already) {
  const have = new Set(already.map((f) => path12.resolve(f.abs).toLowerCase()));
  const out = [];
  for (const f of claudeLoadedFiles(root, { machine: false, projectRoot: root, subfolders: false })) {
    if (f.when !== "session" || !containedIn(root, f.abs)) continue;
    const key2 = path12.resolve(hostLinkTarget(f.abs, "claude") ?? f.abs).toLowerCase();
    if (have.has(key2)) continue;
    have.add(key2);
    try {
      out.push(readFile(root, f.abs, "rules", true));
    } catch {
      continue;
    }
  }
  return out;
}
function codexExtras(root, cwd, already) {
  const configDir = hostConfigDir("codex");
  const config = readCodexConfig(configDir, root);
  const leaf = cwd && containedIn(root, cwd) ? path12.resolve(cwd) : root;
  const chain = codexLoadedFiles(leaf, { projectRoot: chainTop(root), configDir, config });
  const have = new Map(already.map((f) => [pathKey(path12.resolve(f.abs)), f]));
  const files = [];
  for (const c of chain) {
    if (c.layer !== "project" || !containedIn(root, c.abs)) continue;
    const key2 = pathKey(path12.resolve(c.abs));
    const known = have.get(key2);
    if (known) {
      if (!c.loaded) known.dropped = true;
      continue;
    }
    try {
      const f = readFile(root, c.abs, "rules", c.loaded);
      if (!c.loaded) f.dropped = true;
      have.set(key2, f);
      files.push(f);
    } catch {
      continue;
    }
  }
  return { files, codex: { cap: config.projectDocMaxBytes, capSource: config.capSource, chain } };
}
function listOnDemandFiles(dir) {
  let entries;
  try {
    entries = fs10.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries.filter((e) => e.isFile() && /\.(md|json)$/i.test(e.name)).map((e) => path12.join(dir, e.name)).sort();
}
function isPlainFile(abs) {
  try {
    return fs10.lstatSync(abs).isFile();
  } catch {
    return false;
  }
}
function looksLikeMemoryDir(root) {
  try {
    if (findHostFile(root)) return false;
  } catch {
    return false;
  }
  return isMemoryFolder(root, listMarkdown(root));
}
function detectPhase(root) {
  try {
    const compiledDir = path12.join(root, COMPILED_DIR);
    if (fs10.existsSync(compiledDir) && fs10.statSync(compiledDir).isDirectory()) {
      const manifestPath = path12.join(compiledDir, "manifest.json");
      return fs10.existsSync(manifestPath) && fs10.statSync(manifestPath).isFile() ? "compiled" : "setup";
    }
    return looksLikeMemoryDir(root) ? "memory-dir" : "setup";
  } catch {
    return "setup";
  }
}
function hostLinkTarget(linkAbs, host = currentHost()) {
  try {
    const target = path12.resolve(path12.dirname(linkAbs), fs10.readlinkSync(linkAbs));
    const same = path12.dirname(target) === path12.dirname(path12.resolve(linkAbs));
    return same && hostFilesFor(host).includes(path12.basename(target)) && isPlainFile(target) ? target : void 0;
  } catch {
    return void 0;
  }
}
function findHostFile(dir, host = currentHost()) {
  for (const name of hostFilesFor(host)) {
    const candidate = path12.join(dir, name);
    if (isPlainFile(candidate)) return candidate;
    let link = false;
    try {
      link = fs10.lstatSync(candidate).isSymbolicLink();
    } catch {
      link = false;
    }
    const beside = link ? hostLinkTarget(candidate, host) : void 0;
    if (beside) return beside;
    if (link) {
      throw new DiscoveryError(
        `${name} in ${dir} is a symlink; refusing to follow it
  a cloned repo can point a memory file at anything on your machine`
      );
    }
  }
  return void 0;
}
var RE_IMPORT = /(?:^|[\s(])@((?:~\/|[A-Za-z]:[\\/]|\.{0,2}\/)?[\p{L}\p{M}\p{N}_.\-~](?:\\ |[\p{L}\p{M}\p{N}_.\-~/\\])*)/gu;
var RE_FENCE = /^\s*(```|~~~)/;
var MAX_IMPORT_DEPTH = 5;
function stripCode(content) {
  let inFence = false;
  return content.split(/\r?\n/).map((line) => {
    if (RE_FENCE.test(line)) {
      inFence = !inFence;
      return "";
    }
    return inFence ? "" : line.replace(/`[^`]*`/g, " ");
  }).join("\n");
}
function resolveImports(hostAbs, root, followExternal = false) {
  const seen = /* @__PURE__ */ new Set();
  const files = [];
  const skipped = [];
  const visit = (abs, depth) => {
    if (depth > MAX_IMPORT_DEPTH) return;
    let content;
    try {
      content = fs10.readFileSync(abs, "utf8");
    } catch {
      return;
    }
    const text = stripCode(content);
    const re = new RegExp(RE_IMPORT.source, "gu");
    let m;
    while ((m = re.exec(text)) !== null) {
      const raw = importPath(m[1] ?? "");
      const target = raw.startsWith("~/") ? path12.join(os3.homedir(), raw.slice(2)) : path12.resolve(path12.dirname(abs), raw);
      if (seen.has(target) || target === hostAbs) continue;
      if (!followExternal && (!underPath(root, target, true) || !containedIn(root, target))) {
        seen.add(target);
        if (!skipped.includes(`@${raw}`)) skipped.push(`@${raw}`);
        continue;
      }
      if (!fs10.existsSync(target) || !fs10.statSync(target).isFile()) continue;
      seen.add(target);
      files.push(followExternal ? target : asTyped(root, target));
      visit(target, depth + 1);
    }
  };
  visit(hostAbs, 1);
  return { files, skipped };
}
function pointerTargetOf(hostAbs, content) {
  const meaningful = content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== "" && !l.startsWith("#") && !l.startsWith("<!--"));
  if (meaningful.length === 0 || meaningful.length > 2) return void 0;
  if (content.length > 400) return void 0;
  const line = meaningful[meaningful.length - 1] ?? "";
  const m = /(?:^|[\s`@])([\p{L}\p{M}\p{N}_.\-]+\.md)(?![\p{L}\p{M}\p{N}_])/iu.exec(line);
  if (!m?.[1]) return void 0;
  const target = path12.join(path12.dirname(hostAbs), m[1]);
  if (path12.resolve(target) === path12.resolve(hostAbs)) return void 0;
  if (!fs10.existsSync(target) || !fs10.statSync(target).isFile()) return void 0;
  return target;
}
function readHostWithImports(root, hostAbs, followExternal = false) {
  const host = readFile(root, hostAbs, "host", true);
  const files = [host];
  const included = /* @__PURE__ */ new Set([path12.resolve(hostAbs)]);
  const { files: imported, skipped: skippedImports } = resolveImports(hostAbs, root, followExternal);
  for (const abs of imported) {
    if (included.has(path12.resolve(abs))) continue;
    included.add(path12.resolve(abs));
    files.push(readFile(root, abs, "import", true));
  }
  const pointer = pointerTargetOf(hostAbs, host.content);
  let pointerTarget;
  if (pointer && !included.has(path12.resolve(pointer))) {
    files.push(readFile(root, pointer, "import", true));
    pointerTarget = toRel2(root, pointer);
  } else if (pointer) {
    pointerTarget = toRel2(root, pointer);
  }
  return { files, pointerTarget, skippedImports };
}
function isMemoryFolder(root, markdown, reportedMemoryDir) {
  if (markdown.length >= 3) return true;
  const named = reportedMemoryDir !== void 0 && pathKey(path12.resolve(reportedMemoryDir)) === pathKey(path12.resolve(root));
  return markdown.length === 2 && markdown.some((f) => path12.basename(f) === "MEMORY.md") && (named || isClaudeMemoryFolder(root));
}
function findListFile(files) {
  for (const name of LIST_FILE_NAMES) {
    const hit = files.find((f) => path12.basename(f) === name);
    if (hit) return hit;
  }
  return void 0;
}
function findGitRoot(start) {
  let dir = start;
  for (; ; ) {
    if (fs10.existsSync(path12.join(dir, ".git"))) return dir;
    const parent = path12.dirname(dir);
    if (parent === dir) return void 0;
    dir = parent;
  }
}
function projectKeyRoot(start) {
  const root = findGitRoot(start);
  if (!root) return start;
  try {
    const dotGit = path12.join(root, ".git");
    if (!fs10.statSync(dotGit).isFile()) return root;
    const gitdir = /^gitdir:\s*(.+)$/m.exec(fs10.readFileSync(dotGit, "utf8"))?.[1]?.trim();
    if (!gitdir) return root;
    const worktreeGitDir = path12.resolve(root, gitdir);
    const common = path12.resolve(worktreeGitDir, fs10.readFileSync(path12.join(worktreeGitDir, "commondir"), "utf8").trim());
    return path12.basename(common) === ".git" ? path12.dirname(common) : root;
  } catch {
    return root;
  }
}
function projectKeyRoots(target) {
  const abs = path12.resolve(target);
  let real = abs;
  try {
    real = fs10.realpathSync(abs);
  } catch {
  }
  const roots = [projectKeyRoot(real)];
  const typed = projectKeyRoot(abs);
  if (typed !== roots[0]) roots.push(typed);
  return roots;
}
function claudeProjectSlug(absPath) {
  return absPath.replace(/[^a-zA-Z0-9]/g, "-");
}
function expandHome(p) {
  return p.startsWith("~/") || p === "~" ? path12.join(os3.homedir(), p.slice(1)) : p;
}
function resolveReported(p) {
  const abs = path12.resolve(expandHome(p));
  const home = os3.homedir();
  const homeKey = pathKey(home);
  const key2 = pathKey(abs);
  if (key2 === homeKey) return home;
  if (!key2.startsWith(homeKey + path12.sep)) return abs;
  return path12.join(home, ...abs.split(path12.sep).slice(home.split(path12.sep).length));
}
function readJsonKey(settingsPath, key2) {
  try {
    if (!fs10.statSync(settingsPath).isFile()) return void 0;
    const data = JSON.parse(fs10.readFileSync(settingsPath, "utf8"));
    if (data && typeof data === "object") {
      const value = data[key2];
      if (typeof value === "string" && value.length > 0) return value;
    }
  } catch {
  }
  return void 0;
}
function readAutoMemoryDirectorySetting() {
  return readJsonKey(path12.join(claudeConfigDir(), "settings.json"), "autoMemoryDirectory");
}
function discover(target, options = {}) {
  const abs = path12.resolve(target);
  if (!fs10.existsSync(abs)) {
    throw new DiscoveryError(`no such file or directory: ${abs}`);
  }
  const stat = fs10.statSync(abs);
  const given = reportedFrom(options);
  const hostName = options.host ?? currentHost();
  if (stat.isFile() && !compiledWorkspaceOwns(abs)) {
    let isLink = false;
    try {
      isLink = fs10.lstatSync(abs).isSymbolicLink();
    } catch {
      isLink = false;
    }
    const beside = isLink ? hostLinkTarget(abs, hostName) : void 0;
    if (beside) return discover(beside, options);
    if (isLink) {
      throw new DiscoveryError(
        `${path12.basename(abs)} in ${path12.dirname(abs)} is a symlink; refusing to follow it
  a cloned repo can point a memory file at anything on your machine`
      );
    }
    const root2 = path12.dirname(abs);
    const { files, pointerTarget, skippedImports } = readHostWithImports(root2, abs);
    return { root: root2, shape: "single-file", files, pointerTarget, skippedImports, ...reportAgainstRoot(root2, files, given) };
  }
  const root = stat.isFile() ? path12.dirname(abs) : abs;
  const compiledDir = path12.join(root, COMPILED_DIR);
  if (fs10.existsSync(compiledDir) && fs10.statSync(compiledDir).isDirectory()) {
    const manifest = readFolderManifest(root);
    if (manifest?.mode === "folder") {
      return readCompiledFolder(root, manifest, options);
    }
    const ws = readCompiledHost(root, manifest, hostName, options.cwd);
    Object.assign(ws, reportAgainstRoot(root, ws.files, given));
    if (!manifest) ws.oldManifestVersion = readOldManifestVersion(root);
    if (!manifest && !ws.oldManifestVersion && manifestLost(root)) ws.manifestLost = true;
    if (!manifest && !ws.oldManifestVersion && otherBranchBackups(root)) ws.otherBranchBackups = true;
    return ws;
  }
  const host = findHostFile(root, hostName);
  if (host) {
    const read2 = readHostWithImports(root, host);
    const { files, pointerTarget, skippedImports } = hostTraits(hostName).readsImports ? read2 : withoutImports(read2);
    const extras = hostTraits(hostName).chainLoaded ? codexExtras(root, options.cwd, files) : void 0;
    files.push(...extras ? extras.files : readAlwaysLoadedExtras(root, files));
    return {
      root,
      shape: "host-file",
      files,
      pointerTarget,
      skippedImports,
      folderRoot: root,
      ...reportAgainstRoot(root, files, given),
      ...nonDefaultHost(hostName) ? { host: hostName, codex: extras?.codex } : {}
    };
  }
  const markdown = listMarkdown(root);
  if (isMemoryFolder(root, markdown, options.reported?.memoryDir)) {
    const listPath = findListFile(markdown);
    const files = [];
    let onDemandList;
    for (const f of markdown) {
      const isList = f === listPath;
      const always = isList ? true : listPath === void 0;
      const file = readFile(root, f, isList ? "onDemandList" : "loose", always);
      if (isList) onDemandList = file;
      files.push(file);
    }
    const { imported: _imported, loadersKnown: _known, ...links } = linkHosts(files, root, options);
    return { root, shape: "memory-dir", files, onDemandList, folderRoot: root, ...links };
  }
  throw new DiscoveryError(hostTraits(options.host ?? currentHost()).nothingFoundMessage(abs));
}
function codexUserTarget(folder, options = {}) {
  const dir = hostTraits(options.host ?? currentHost()).userMemoryFolder();
  if (!dir) return void 0;
  const user = codexUserHostFile(dir);
  if (!user) return void 0;
  const abs = path12.resolve(folder);
  if (pathKey(abs) === pathKey(path12.resolve(dir))) return void 0;
  try {
    discover(abs, { host: "codex" });
    return void 0;
  } catch (err) {
    if (!(err instanceof DiscoveryError)) return void 0;
  }
  const reported = (options.reported?.files ?? []).some((f) => pathKey(path12.resolve(f)) === pathKey(path12.resolve(user.abs)));
  return { dir, file: user.abs, reported };
}
var CODEX_REPORT_RULE = [
  'Put one entry in loaded.files for each "# AGENTS.md instructions" header Codex showed you and do not construct paths:',
  'the folder after "for" when the header names one, or "user" when it names none (Codex shows that header for your user AGENTS.md when no project file loads).',
  "Add nothing for a header you were not shown, and send [] if Codex showed none."
].join(" ");
function codexReportedFiles(entries, configDir = hostConfigDir("codex")) {
  const files = [];
  const bad = [];
  let user = false;
  for (const raw of entries) {
    const entry = raw.trim();
    if (entry.toLowerCase() === "user") {
      const u = codexUserHostFile(configDir);
      if (u) {
        files.push(u.abs);
        user = true;
      } else bad.push(`user (no AGENTS.md in ${configDir.split(path12.sep).join("/")}, the CODEX_HOME this server was given)`);
      continue;
    }
    const abs = resolveReported(entry);
    let st;
    try {
      st = fs10.statSync(abs);
    } catch {
      st = void 0;
    }
    if (st?.isDirectory()) {
      const f = codexFileIn(abs, readCodexConfig(configDir, abs));
      if (f) files.push(f);
      else bad.push(`${entry} (no AGENTS.md in that folder)`);
    } else if (st?.isFile() && /\.md$/i.test(abs)) files.push(abs);
    else bad.push(`${entry} (does not exist)`);
  }
  return { files: [...new Set(files)], user, bad };
}
function codexUserTargetNote(folder, t) {
  return `${path12.resolve(folder)} has no AGENTS.md of its own; Codex loads your user file ${t.file.split(path12.sep).join("/")} in every session${t.reported ? " (as the agent reported)" : ""}, so that is the file this works on.`;
}
function readCompiledHost(root, manifest, hostName = currentHost(), cwd) {
  const files = [];
  let onDemandList;
  const hostPath = findHostFile(root, hostName);
  let codex;
  let skippedImports = [];
  let pointerTarget;
  let hostChange;
  if (hostPath) {
    const hostRead = hostTraits(hostName).readsImports ? readHostWithImports(root, hostPath) : withoutImports(readHostWithImports(root, hostPath));
    files.push(...hostRead.files);
    if (hostTraits(hostName).chainLoaded) {
      const extras = codexExtras(root, cwd, files);
      files.push(...extras.files);
      codex = extras.codex;
    } else files.push(...readAlwaysLoadedExtras(root, files));
    skippedImports = hostRead.skippedImports;
    pointerTarget = hostRead.pointerTarget;
    hostChange = hostChangeOf(root, manifest, toRel2(root, hostPath), hostRead);
    const indexRel = manifest?.mode === "host" ? manifest.index.file : void 0;
    if (indexRel && path12.resolve(path12.join(root, indexRel)) !== path12.resolve(hostPath) && fs10.existsSync(path12.join(root, indexRel))) {
      pointerTarget = indexRel;
      if (!hostRead.files.some((f) => toRel2(root, f.abs) === indexRel)) files.push(readFile(root, path12.join(root, indexRel), "import", false));
    }
    const found = hostRead.files.find((f) => path12.resolve(f.abs) === path12.resolve(hostPath));
    const hostFile = (pointerTarget ? hostRead.files.find((f) => toRel2(root, f.abs) === pointerTarget) : void 0) ?? found;
    if (hostFile) {
      const listLines = regionOnly(hostFile.lines, LIST_START, LIST_END);
      const listContent = listLines.join("\n");
      if (listContent.trim()) {
        onDemandList = {
          abs: hostFile.abs,
          rel: hostFile.rel,
          content: listContent,
          lines: listLines,
          tokens: estimateTokens(listContent),
          alwaysLoaded: false,
          kind: "onDemandList",
          generated: true
        };
      }
    }
  }
  const routedDirAbs = path12.join(root, manifest?.routedDir ?? (path12.basename(root) === ".claude" ? "OnDemandMemory" : ".claude/OnDemandMemory"));
  for (const m of listOnDemandFiles(routedDirAbs)) files.push(readFile(root, m, "onDemand", false));
  return { root, shape: "compiled", files, onDemandList, manifest, skippedImports, folderRoot: root, pointerTarget, hostChange, ...nonDefaultHost(hostName) ? { host: hostName, codex } : {} };
}
function withoutImports(read2) {
  return { ...read2, files: read2.files.filter((f) => f.kind !== "import"), skippedImports: [] };
}
function hostChangeOf(root, manifest, hostRel, hostRead) {
  if (manifest?.mode !== "host") return void 0;
  const compiledRel = manifest.index.file;
  const nowRel = hostRead.pointerTarget ?? hostRel;
  if (nowRel === compiledRel) return void 0;
  const compiledExists = isPlainFile(path12.join(root, compiledRel));
  const now = hostRead.files.find((f) => toRel2(root, f.abs) === nowRel);
  const carriesList = now !== void 0 && now.content.includes(LIST_START);
  if (carriesList && (!compiledExists || compiledRel === hostRel && hostRead.pointerTarget === nowRel)) {
    return { kind: "renamed", from: compiledRel, to: nowRel };
  }
  if (compiledExists && compiledRel !== hostRel && !hostRead.files.some((f) => toRel2(root, f.abs) === compiledRel)) {
    return { kind: "pointer-broken", host: hostRel, compiled: compiledRel };
  }
  return void 0;
}
function readCompiledFolder(folderRoot, manifest, options) {
  const files = [];
  const routedByFile = new Map(manifest.sources.flatMap((s) => s.routed.map((r) => [r.file, r])));
  for (const dirName of [ALWAYS_ON_DIR_NAME, ON_DEMAND_DIR_NAME]) {
    for (const abs of listMarkdown(path12.join(folderRoot, dirName))) {
      const rel = toRel2(folderRoot, abs);
      const routed = routedByFile.get(rel);
      const alwaysLoadedFlag = dirName === ALWAYS_ON_DIR_NAME;
      const kind = routed ? "onDemand" : "loose";
      files.push(readFile(folderRoot, abs, kind, alwaysLoadedFlag));
    }
  }
  const indexAbs = path12.join(folderRoot, manifest.index.file);
  let index;
  if (fs10.existsSync(indexAbs)) {
    index = readFile(folderRoot, indexAbs, "onDemandList", true);
    files.push(index);
  }
  for (const abs of listMarkdown(folderRoot)) {
    if (index && path12.resolve(abs) === path12.resolve(indexAbs)) continue;
    files.push(readFile(folderRoot, abs, "loose", false));
  }
  const { imported, loadersKnown, ...links } = linkHosts(files, folderRoot, options);
  const alwaysOnNotImported = loadersKnown ? files.filter((f) => f.kind !== "onDemandList" && underPath(path12.join(folderRoot, ALWAYS_ON_DIR_NAME), f.abs) && !imported.has(fold(f.abs))).map((f) => toRel2(folderRoot, f.abs)).sort() : [];
  return {
    root: folderRoot,
    shape: "memory-dir",
    files,
    onDemandList: index,
    folderRoot,
    manifest,
    ...links,
    ...alwaysOnNotImported.length > 0 ? { alwaysOnNotImported } : {}
  };
}
function manifestLost(root) {
  const dir = path12.join(root, COMPILED_DIR);
  if (fs10.existsSync(path12.join(dir, "manifest.json"))) return true;
  if (fs10.existsSync(path12.join(dir, "original", IN_PROGRESS_FILE))) return true;
  try {
    const kept = fs10.readdirSync(path12.join(dir, "original")).filter((n) => n !== HASHES_FILE && !isTempName(n));
    return kept.length > 0 && !backupsMatchDisk(root);
  } catch {
    return false;
  }
}
function otherBranchBackups(root) {
  if (fs10.existsSync(path12.join(root, COMPILED_DIR, "manifest.json"))) return false;
  try {
    return backupsMatchDisk(root);
  } catch {
    return false;
  }
}
var OTHER_BRANCH_BACKUPS = "apply refused: .minnimemory/original/ holds the backups of an apply made on another branch (its manifest.json is committed there, not on this checkout). Both branches would share one set of backups, so undo on one would take them from the other. Undo on that branch first, or merge it, then apply here. Nothing was changed.";
var HASHES_FILE = "hashes.json";
var IN_PROGRESS_FILE = "apply-in-progress.json";
function backupsMatchDisk(root) {
  const originalDir = path12.join(root, COMPILED_DIR, "original");
  const backups = [];
  const walk = (d) => {
    for (const e of fs10.readdirSync(d, { withFileTypes: true })) {
      const abs = path12.join(d, e.name);
      if (e.isDirectory()) walk(abs);
      else if (abs !== path12.join(originalDir, HASHES_FILE) && !isTempName(e.name)) backups.push(abs);
    }
  };
  walk(originalDir);
  return backups.length > 0 && backups.every((bak) => {
    if (!bak.endsWith(".bak")) return false;
    const current = path12.join(root, path12.relative(originalDir, bak).slice(0, -".bak".length));
    try {
      const text = (f) => fs10.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
      return text(bak) === text(current);
    } catch {
      return false;
    }
  });
}
function manifestLostState(root) {
  const file = path12.join(root, COMPILED_DIR, "manifest.json");
  let text;
  try {
    text = fs10.readFileSync(file, "utf8");
  } catch {
    if (fs10.existsSync(path12.join(root, COMPILED_DIR, "original", IN_PROGRESS_FILE))) return "the last apply was cut off before it finished";
    return "manifest.json is missing";
  }
  try {
    JSON.parse(text);
  } catch {
    return "manifest.json is unreadable (not valid JSON: a merge conflict or a hand edit)";
  }
  return "manifest.json was refused (it names a path apply may not touch, or it is not a manifest this version reads: a hand edit or a tampered file)";
}
var MANIFEST_ROUTED_FILE = /^(?:\.claude\/)?OnDemandMemory\/[A-Za-z0-9_][A-Za-z0-9_ .()-]*\.(md|json)$/;
function isSafeManifestPath(file) {
  return typeof file === "string" && file.length > 0 && !file.includes("\\") && !file.includes("\0") && !path12.isAbsolute(file) && !path12.posix.isAbsolute(file) && !/^[A-Za-z]:/.test(file) && !file.split("/").some((seg) => seg === ".." || seg === "");
}
function manifestPathsSafe(raw) {
  if (!raw.index || !isSafeManifestPath(raw.index.file)) return false;
  for (const s of raw.sources ?? []) {
    if (!s || !isSafeManifestPath(s.file) || !isSafeManifestPath(s.origin) || !Array.isArray(s.routed)) return false;
    for (const r of s.routed) if (!r || typeof r.file !== "string" || !MANIFEST_ROUTED_FILE.test(r.file)) return false;
  }
  return true;
}
function readFolderManifest(root) {
  try {
    return parseManifest(fs10.readFileSync(path12.join(root, COMPILED_DIR, "manifest.json"), "utf8"));
  } catch {
    return void 0;
  }
}
function parseManifest(text) {
  try {
    const raw = JSON.parse(text);
    if (raw && raw.version === 6 && (raw.mode === "host" || raw.mode === "folder") && raw.index && raw.routedDir && Array.isArray(raw.sources) && manifestPathsSafe(raw)) {
      return raw;
    }
  } catch {
  }
  return void 0;
}
function readOldManifestVersion(root) {
  try {
    const raw = JSON.parse(fs10.readFileSync(path12.join(root, COMPILED_DIR, "manifest.json"), "utf8"));
    if (raw.version === 4 || raw.version === 5) return raw.version;
  } catch {
  }
  return void 0;
}
var LINK_HOST_NAMES = /* @__PURE__ */ new Set(["CLAUDE.md", "AGENTS.md", "CLAUDE.local.md"]);
var fold = (x) => pathKey(path12.resolve(x));
var realRoots = /* @__PURE__ */ new Map();
function realRootOf(root) {
  let real = realRoots.get(root);
  if (real === void 0) {
    try {
      real = fs10.realpathSync(root);
    } catch {
      real = path12.resolve(root);
    }
    realRoots.set(root, real);
  }
  return real;
}
function asTyped(root, p) {
  if (underPath(root, p)) return path12.resolve(p);
  return path12.join(path12.resolve(root), path12.relative(realRootOf(root), path12.resolve(p)));
}
function underPath(root, p, viaReal = false) {
  const q = fold(p);
  const roots = viaReal ? [root, realRootOf(root)] : [root];
  return roots.some((r) => {
    const k = fold(r);
    return q === k || q.startsWith(k.endsWith(path12.sep) ? k : k + path12.sep);
  });
}
function samePathString(a, b) {
  return fold(a) === fold(b);
}
function importTarget(fromAbs, raw) {
  return raw.startsWith("~/") ? path12.join(os3.homedir(), raw.slice(2)) : path12.resolve(path12.dirname(fromAbs), raw);
}
function pointerText(content) {
  const out = [];
  let fence;
  for (const line of content.split(/\r?\n/)) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker && (fence === void 0 || marker[0] === fence[0])) {
      fence = fence === void 0 ? marker : void 0;
      continue;
    }
    if (fence !== void 0) continue;
    if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(line)) out.push(line);
    for (const m of line.matchAll(/\]\(\s*<?([^)\s>]+)/g)) out.push(m[1]);
  }
  return out.join("\n");
}
function namesRoot(fileAbs, content, root) {
  const low = (x) => pathKey(x);
  const text = low(pointerText(content).replace(/\\/g, "/"));
  const forms = /* @__PURE__ */ new Set([low(root.split(path12.sep).join("/")), low(realRootOf(root).split(path12.sep).join("/"))]);
  const rel = path12.relative(path12.dirname(fileAbs), root).split(path12.sep).join("/");
  if (rel && rel.includes("/") && !path12.isAbsolute(rel)) forms.add(low(rel.replace(/^(\.\/)+/, "")));
  if (underPath(os3.homedir(), root)) forms.add(low(`~/${path12.relative(os3.homedir(), root).split(path12.sep).join("/")}`));
  for (const form of forms) {
    let at = text.indexOf(form);
    while (at >= 0) {
      const next = text[at + form.length];
      if (next === void 0 || !/[\w.-]/.test(next)) return true;
      at = text.indexOf(form, at + 1);
    }
  }
  return false;
}
function pointerName(content) {
  const meaningful = content.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== "" && !l.startsWith("#") && !l.startsWith("<!--"));
  if (meaningful.length === 0 || meaningful.length > 2 || content.length > 400) return void 0;
  return /(?:^|[\s`@])([\p{L}\p{M}\p{N}_.\-]+\.md)(?![\p{L}\p{M}\p{N}_])/iu.exec(meaningful[meaningful.length - 1] ?? "")?.[1];
}
function traceLink(start, root, seen, allowed) {
  const unreported = /* @__PURE__ */ new Set();
  const into = /* @__PURE__ */ new Set();
  const importers = /* @__PURE__ */ new Set();
  const chain = /* @__PURE__ */ new Set();
  const leadsTo = /* @__PURE__ */ new Map();
  const visit = (abs, depth) => {
    if (depth > MAX_IMPORT_DEPTH || seen.has(fold(abs))) return false;
    if (allowed && !allowed.has(fold(abs)) && !underPath(root, abs, true)) {
      unreported.add(path12.resolve(abs));
      return false;
    }
    seen.add(fold(abs));
    let content;
    try {
      if (!isPlainFile(abs)) return false;
      content = fs10.readFileSync(abs, "utf8");
    } catch {
      return false;
    }
    let linked = namesRoot(abs, content, root);
    let direct = linked;
    let next;
    const re = new RegExp(RE_IMPORT.source, "gu");
    const text = stripCode(content);
    let m;
    while ((m = re.exec(text)) !== null) {
      const target = importTarget(abs, importPath(m[1] ?? ""));
      if (underPath(root, target, true)) {
        if (containedIn(root, target) && isPlainFile(target)) {
          into.add(asTyped(root, target));
          importers.add(path12.resolve(abs));
          linked = true;
          direct = true;
        }
      } else if (/\.md$/i.test(target) && visit(target, depth + 1)) {
        linked = true;
        next ??= target;
      }
    }
    const pointer = pointerName(content);
    if (pointer && LINK_HOST_NAMES.has(pointer) && visit(path12.join(path12.dirname(abs), pointer), depth + 1)) {
      linked = true;
      next ??= path12.join(path12.dirname(abs), pointer);
    }
    if (linked) chain.add(path12.resolve(abs));
    if (linked && !direct && next) leadsTo.set(path12.resolve(abs), path12.resolve(next));
    return linked;
  };
  visit(start, 1);
  return { chain: [...chain], into: [...into], importers: [...importers], leadsTo, unreported: [...unreported] };
}
function configuredAutoMemoryDir() {
  const configured = readAutoMemoryDirectorySetting();
  return configured ? path12.resolve(expandHome(configured)) : void 0;
}
function isClaudeMemoryFolder(dir) {
  const abs = path12.resolve(dir);
  const projects = path12.join(claudeConfigDir(), "projects");
  if (path12.basename(abs) === "memory" && fold(path12.dirname(path12.dirname(abs))) === fold(projects)) return true;
  const configured = configuredAutoMemoryDir();
  return configured !== void 0 && fold(configured) === fold(abs);
}
function linkHosts(files, root, options) {
  const config = claudeConfigDir();
  const given = reportedFrom(options);
  const saved = readSavedReport(root);
  const missing = [];
  const emptyGiven = given !== void 0 && given.files.length === 0 && given.onlyThisFolder !== true;
  let active = emptyGiven ? void 0 : given;
  if (!active && !saved.exists) {
    const manifest = readFolderManifest(root);
    const rewritten = (manifest?.hostImportBackups ?? (manifest?.hostImportBackup ? [manifest.hostImportBackup] : [])).map((b) => b.abs);
    if (manifest) {
      saved.files = rewritten;
      saved.exists = true;
    }
  }
  if (!active && saved.exists) {
    const present = saved.files.filter((f) => {
      if (isPlainFile(f)) return true;
      missing.push(f);
      return false;
    });
    active = { files: present, memoryDir: saved.memoryDir, source: "saved", savedBy: "apply" };
  }
  const namedMemoryDir = (active ?? given)?.memoryDir;
  const claude = isClaudeMemoryFolder(root) || namedMemoryDir !== void 0 && samePathString(path12.resolve(namedMemoryDir), root);
  const gitTop = options.cwd ? findGitRoot(path12.resolve(options.cwd)) : void 0;
  const label = (abs) => {
    const rel = (base) => path12.relative(base, abs).split(path12.sep).join("/");
    if (underPath(config, abs)) return `(user)/${rel(config)}`;
    if (gitTop && underPath(gitTop, abs)) return `(project)/${rel(gitTop)}`;
    return `(linked)/${path12.basename(abs)}`;
  };
  const links = [];
  const into = /* @__PURE__ */ new Set();
  const unreported = /* @__PURE__ */ new Set();
  const outside = (active?.files ?? []).filter((f) => !underPath(root, f, true));
  const inside = (active?.files ?? []).filter((f) => underPath(root, f, true));
  const allowed = new Set(outside.map((f) => fold(f)));
  const linkedSet = /* @__PURE__ */ new Set();
  for (const f of outside) {
    const t = traceLink(f, root, /* @__PURE__ */ new Set(), allowed);
    for (const u of t.unreported) unreported.add(u);
    for (const c of t.chain) {
      if (linkedSet.has(fold(c))) continue;
      linkedSet.add(fold(c));
      links.push({
        abs: path12.resolve(c),
        rel: label(c),
        link: t.into.length > 0 ? "import" : "mention",
        rewrite: t.importers.includes(c),
        ...t.leadsTo.get(path12.resolve(c)) ? { via: t.leadsTo.get(path12.resolve(c)) } : {}
      });
    }
    for (const x of t.into) into.add(x);
  }
  const notLinked = outside.filter((f) => !linkedSet.has(fold(f)));
  const unreportedHosts = [];
  const userFile = path12.join(config, "CLAUDE.md");
  if (active && !allowed.has(fold(userFile)) && isPlainFile(userFile)) {
    const t = traceLink(userFile, root, /* @__PURE__ */ new Set(), /* @__PURE__ */ new Set([fold(userFile)]));
    if (t.into.length > 0 && !linkedSet.has(fold(userFile))) {
      linkedSet.add(fold(userFile));
      links.push({ abs: path12.resolve(userFile), rel: label(userFile), link: "import", rewrite: t.importers.includes(userFile) });
      for (const x of t.into) into.add(x);
      for (const u of t.unreported) unreported.add(u);
      unreportedHosts.push(path12.resolve(userFile));
    }
  }
  let userHost;
  for (const l of links) {
    try {
      const file = readFile(path12.dirname(l.abs), l.abs, "import", true);
      file.rel = l.rel;
      files.push(file);
      if (samePathString(l.abs, path12.join(config, "CLAUDE.md"))) userHost = file;
    } catch {
      continue;
    }
  }
  if (!claude && links.length > 0) {
    for (const f of files) {
      if (underPath(root, f.abs) && f.alwaysLoaded) f.alwaysLoaded = false;
    }
  }
  const byAbs = new Map(files.map((f) => [fold(f.abs), f]));
  for (const abs of into) {
    const known = byAbs.get(fold(abs));
    if (known) {
      known.alwaysLoaded = true;
      if (known.kind === "loose") known.kind = "import";
      continue;
    }
    try {
      const file = readFile(root, abs, "import", true);
      files.push(file);
      byAbs.set(fold(abs), file);
    } catch {
      continue;
    }
  }
  if (claude) {
    const index = byAbs.get(fold(path12.join(root, "MEMORY.md")));
    const cut = index ? claudeIndexCut(index.content) : void 0;
    if (index && cut !== void 0) {
      index.notLoadedFrom = cut + 1;
      index.tokens = estimateTokens(index.lines.slice(0, cut).join("\n"));
    }
  }
  const reportedNotLoaded = inside.filter((f) => !byAbs.get(fold(f))?.alwaysLoaded);
  const reportedKeys = new Set((active?.files ?? []).map((f) => fold(f)));
  const loadedNotReported = active && active.source !== "saved" ? [...into].filter((f) => !reportedKeys.has(fold(f))) : [];
  const imported = new Set([...into].map((f) => fold(f)));
  let loadersKnown = active !== void 0 && (active.source === "saved" || into.size > 0);
  if (active && !loadersKnown) {
    const rewritten = readFolderManifest(root)?.hostImportBackups?.map((b) => fold(b.abs)) ?? [];
    const named = new Set([...active.files, ...missing].map((f) => fold(f)));
    loadersKnown = rewritten.some((h) => named.has(h));
  }
  return {
    imported,
    loadersKnown,
    hosts: links,
    hostsMissing: missing.length > 0 ? missing : void 0,
    userHost,
    claudeMemoryFolder: claude || void 0,
    reported: active,
    notLinked: notLinked.length > 0 ? notLinked : void 0,
    reportedNotLoaded: reportedNotLoaded.length > 0 ? reportedNotLoaded : void 0,
    loadedNotReported: loadedNotReported.length > 0 ? loadedNotReported : void 0,
    unreportedImports: unreported.size > 0 ? [...unreported] : void 0,
    unreportedHosts: unreportedHosts.length > 0 ? unreportedHosts : void 0
  };
}
function reportAgainstRoot(root, files, given) {
  if (!given) return {};
  const byKey = new Map(files.map((f) => [fold(f.abs), f]));
  const outside = given.files.filter((f) => !underPath(root, f, true));
  const inside = given.files.filter((f) => underPath(root, f, true));
  const reportedKeys = new Set(given.files.map((f) => fold(f)));
  const reportedNotLoaded = inside.filter((f) => !byKey.get(fold(f))?.alwaysLoaded);
  const loadedNotReported = given.source === "saved" ? [] : files.filter((f) => f.alwaysLoaded && !reportedKeys.has(fold(f.abs))).map((f) => path12.resolve(f.abs));
  return {
    reported: given,
    notLinked: outside.length > 0 ? outside : void 0,
    reportedNotLoaded: reportedNotLoaded.length > 0 ? reportedNotLoaded : void 0,
    loadedNotReported: loadedNotReported.length > 0 ? loadedNotReported : void 0
  };
}
function reportedFrom(options) {
  const r = options.reported;
  const legacy = (options.hostFiles ?? []).map((h) => path12.resolve(h));
  if (!r && legacy.length === 0) return void 0;
  const files = [...new Set([...(r?.files ?? []).map(resolveReported), ...legacy].map((f) => hostLinkTarget(f, options.host ?? currentHost()) ?? f))];
  const bad = files.filter((f) => !/\.md$/i.test(f) || !isPlainFile(f));
  if (bad.length > 0) {
    throw new DiscoveryError(`these reported files do not exist or are not markdown files: ${bad.join(", ")}. Report each path exactly as ${hostTraits(options.host ?? currentHost()).displayName} shows it.`);
  }
  const memoryDir = r?.memoryDir ? resolveReported(r.memoryDir) : void 0;
  if (memoryDir && !(fs10.existsSync(memoryDir) && fs10.statSync(memoryDir).isDirectory())) {
    throw new DiscoveryError(`the reported memory folder does not exist: ${memoryDir}`);
  }
  return { files, ...memoryDir ? { memoryDir } : {}, source: r?.source ?? "terminal", ...r?.savedBy ? { savedBy: r.savedBy } : {}, ...r?.onlyThisFolder ? { onlyThisFolder: true } : {} };
}

// src/workspace/claudeMap.ts
var ON_DEMAND_CHAR_LIMIT = 4e4;
var SKIP_BYTES = 4 * 1024 * 1024;
function cutOf(e) {
  try {
    if (fs11.statSync(e.abs).size > SKIP_BYTES) return "skipped";
    if (e.when !== "path-rule" && e.when !== "subfolder") return void 0;
    return fs11.readFileSync(e.abs, "utf8").length > ON_DEMAND_CHAR_LIMIT ? "start-only" : void 0;
  } catch {
    return void 0;
  }
}
function tokensOf2(abs) {
  try {
    return estimateTokens(fs11.readFileSync(abs, "utf8"));
  } catch {
    return 0;
  }
}
var key = (abs) => path13.resolve(abs).toLowerCase();
function buildClaudeMap(cwd, options = { machine: true }) {
  const root = path13.resolve(options.projectRoot ?? cwd);
  const entries = [];
  const byKey = /* @__PURE__ */ new Map();
  const add = (e) => {
    const k = key(e.abs);
    if (byKey.has(k)) return;
    byKey.set(k, e);
    entries.push(e);
  };
  const report = { walkCapped: false, agentsNotLoaded: [] };
  for (const f of claudeLoadedFiles(cwd, { machine: options.machine, projectRoot: root, report })) {
    add({ abs: f.abs, owner: f.owner, when: f.when, tokens: tokensOf2(f.abs), via: f.trigger, readOnly: f.owner === "managed" || void 0 });
  }
  const config = claudeConfigDir();
  for (const parent of [...entries]) {
    if (parent.when === "on-demand") continue;
    const scope = parent.owner === "user" ? config : root;
    const { files, skipped } = resolveImports(parent.abs, scope, options.machine);
    for (const abs of files) {
      add({ abs, owner: parent.owner === "user" ? "user" : "project", when: parent.when === "session" ? "import" : parent.when, tokens: tokensOf2(abs), via: parent.abs, external: !containedIn(scope, abs) || void 0 });
    }
    for (const raw of skipped) add({ abs: raw, owner: "project", when: "import", tokens: 0, via: parent.abs, external: true });
  }
  const autoMemoryDir = void 0;
  for (const dir of [path13.join(root, ".claude", "OnDemandMemory"), path13.join(root, "OnDemandMemory")]) {
    let names = [];
    try {
      names = fs11.readdirSync(dir).filter((n) => n.toLowerCase().endsWith(".md"));
    } catch {
      continue;
    }
    for (const n of names.sort()) add({ abs: path13.join(dir, n), owner: "project", when: "on-demand", tokens: tokensOf2(path13.join(dir, n)) });
  }
  for (const e of entries) {
    const cut = cutOf(e);
    if (cut) e.cut = cut;
  }
  const log = options.machine ? readLoadLog(cwd) : void 0;
  const unaccounted = [];
  if (log) {
    for (const [abs, seen] of Object.entries(log.files)) {
      const e = byKey.get(key(abs));
      if (e) e.seen = { reasons: seen.reasons, count: seen.count };
      else if (isFile(abs)) unaccounted.push({ abs, reasons: seen.reasons, count: seen.count });
    }
    for (const e of entries) {
      if ((e.when === "session" || e.when === "import") && !e.external && e.owner !== "auto-memory" && !e.seen) e.notSeen = true;
    }
  }
  const sessionTokens = entries.filter((e) => e.when === "session" || e.when === "import" && !e.external).reduce((n, e) => n + e.tokens, 0);
  const rel = (abs) => path13.relative(root, abs).split(path13.sep).join("/");
  const notLoaded = report.agentsNotLoaded.filter((a) => !byKey.has(key(a.abs)) && !(a.beside && key(hostLinkTarget(path13.join(a.dir, a.beside), "claude") ?? "") === key(a.abs))).map((a) => {
    const importPath2 = path13.relative(a.dir, a.abs).split(path13.sep).join("/");
    const pointerAt = [rel(a.dir), "CLAUDE.md"].filter(Boolean).join("/");
    const reason = !a.beside ? `a CLAUDE.md on the path to this folder switches AGENTS.md off and none sits beside it; add ${pointerAt} holding @${importPath2}` : namesWithoutImport(path13.join(a.dir, a.beside), a.abs) ? `${a.beside} names it but does not import it; make ${[rel(a.dir), a.beside].filter(Boolean).join("/")} hold @${importPath2}` : `${a.beside} in the same folder takes its place; other coding agents read this file`;
    return { abs: a.abs, tokens: tokensOf2(a.abs), reason };
  });
  return {
    setup: setupOf(root, rel, (abs) => byKey.has(key(abs))),
    notLoaded,
    cwd: path13.resolve(cwd),
    entries,
    sessionTokens,
    autoMemoryDir,
    machineIncluded: options.machine,
    log: log ? { sessions: log.sessions.length, files: Object.keys(log.files).length } : void 0,
    unaccounted,
    walkCapped: report.walkCapped || void 0
  };
}
function setupOf(root, rel, loaded, hostName = "claude") {
  const hostAbs = findHostFile(root, hostName);
  if (!hostAbs) return void 0;
  let content = "";
  try {
    content = fs11.readFileSync(hostAbs, "utf8");
  } catch {
    return void 0;
  }
  const pointerAbs = pointerTargetOf(hostAbs, content);
  const host = rel(hostAbs);
  const link = hostFilesFor(hostName).find((n) => key(hostLinkTarget(path13.join(root, n), hostName) ?? "") === key(hostAbs));
  const pointerTo = pointerAbs ? rel(pointerAbs) : void 0;
  const target = pointerTo ?? host;
  const manifest = readFolderManifest(root);
  const hostManifest = manifest?.mode === "host" ? manifest : void 0;
  return {
    host,
    ...link ? { linkedAs: link } : {},
    pointerTo,
    // a bare mention reads as a pointer (pointerTargetOf), but only an @ import loads the file
    ...pointerAbs && !loaded(pointerAbs) ? { pointerNotImported: true } : {},
    target,
    compiled: hostManifest !== void 0,
    routed: hostManifest ? hostManifest.sources.reduce((n, s) => n + s.routed.length, 0) : 0,
    routedDir: hostManifest?.routedDir,
    compiledAs: hostManifest && hostManifest.index.file !== target ? hostManifest.index.file : void 0
  };
}
function namesWithoutImport(claudeAbs, targetAbs) {
  let content;
  try {
    content = fs11.readFileSync(claudeAbs, "utf8");
  } catch {
    return false;
  }
  const named = pointerTargetOf(claudeAbs, content);
  return named !== void 0 && key(named) === key(targetAbs);
}
function setupLines(setup, hostLabel = "Claude Code") {
  const state = !setup.compiled ? "not compiled" : setup.compiledAs ? `compiled as ${setup.compiledAs}, and the host file has changed since (run doctor)` : `compiled, ${setup.routed} routed file(s) in ${setup.routedDir}/`;
  return [
    "  setup",
    `    host file       ${setup.linkedAs ? `${setup.linkedAs}, a link to ${setup.host}` : setup.host}${!setup.pointerTo ? "" : setup.pointerNotImported ? `, names ${setup.pointerTo} but does not import it` : `, a pointer to ${setup.pointerTo}`}`,
    `    file to change  ${setup.target}${!setup.pointerTo ? setup.linkedAs ? " (the link stays a link)" : "" : setup.pointerNotImported ? ` (${hostLabel} loads it only once ${setup.host} holds @${setup.pointerTo})` : " (the pointer is left as it is)"}`,
    `    state           ${state}`
  ];
}
var WHEN_LABEL = {
  session: "every session",
  import: "every session, imported",
  subfolder: "when Claude works in a subfolder",
  "path-rule": "when a path rule matches",
  "on-demand": "on demand (the agent opens it)"
};
var ORDER = ["session", "import", "path-rule", "subfolder", "on-demand"];
function claudeMapJson(map, options = {}) {
  const limit = options.limit ?? 40;
  const show = (abs) => containedIn(map.cwd, abs) ? path13.relative(map.cwd, abs).split(path13.sep).join("/") : abs;
  return {
    cwd: map.cwd,
    ...map.setup ? { setup: { host: map.setup.host, pointerTo: map.setup.pointerTo, pointerNotImported: map.setup.pointerNotImported, target: map.setup.target, compiled: map.setup.compiled, routed: map.setup.routed } } : {},
    sessionTokens: map.sessionTokens,
    groups: ORDER.map((when) => {
      const group = map.entries.filter((e) => e.when === when);
      return {
        when,
        tokens: group.reduce((n, e) => n + e.tokens, 0),
        files: group.slice(0, limit).map((e) => ({ path: show(e.abs), tokens: e.tokens, owner: e.owner, ...e.cut ? { cut: e.cut } : {} })),
        more: Math.max(0, group.length - limit)
      };
    }).filter((g) => g.files.length > 0),
    ...map.notLoaded.length > 0 ? { notLoaded: map.notLoaded.slice(0, limit).map((n) => ({ file: show(n.abs), tokens: n.tokens, reason: n.reason })) } : {},
    machineIncluded: map.machineIncluded
  };
}
function memoryFolderMap(ws) {
  const owner = (rel) => rel.startsWith("(user)/") ? "user" : /^\((project|above|linked|confirmed)\)\//.test(rel) ? "project" : ws.claudeMemoryFolder ? "auto-memory" : "project";
  const entries = alwaysLoaded(ws).map((f) => ({
    abs: f.abs,
    owner: owner(f.rel),
    when: "session",
    tokens: f.tokens,
    via: f.notLoadedFrom !== void 0 ? `first ${f.notLoadedFrom - 1} lines` : void 0
  }));
  return {
    cwd: ws.folderRoot ?? ws.root,
    entries,
    sessionTokens: entries.reduce((n, e) => n + e.tokens, 0),
    machineIncluded: false,
    unaccounted: [],
    notLoaded: [],
    memoryFolder: true
  };
}
function renderClaudeMap(map, options = {}) {
  const limit = options.limit ?? 40;
  const show = (abs) => containedIn(map.cwd, abs) ? path13.relative(map.cwd, abs).split(path13.sep).join("/") : abs;
  const lines = ["", `  memory map for ${map.cwd}: every file Claude Code loads, by its own rules`];
  if (map.setup) lines.push("", ...setupLines(map.setup), "");
  lines.push(`  every session: ${formatTokens(map.sessionTokens)} tokens`);
  for (const when of ORDER) {
    const group = map.entries.filter((e) => e.when === when);
    if (group.length === 0) continue;
    const total = group.reduce((n, e) => n + e.tokens, 0);
    lines.push("", `  ${WHEN_LABEL[when]} (${group.length} file(s), ${formatTokens(total)} tokens)`);
    for (const e of group.slice(0, limit)) {
      const tags = [e.owner, e.readOnly ? "read-only" : "", e.external ? "external, loads after you approve it" : "", e.seen ? `seen by Claude Code x${e.seen.count}` : "", e.notSeen ? "NOT SEEN by Claude Code" : "", e.cut === "skipped" ? "OVER 4 MiB: Claude Code skips it" : "", e.cut === "start-only" ? `OVER ${ON_DEMAND_CHAR_LIMIT.toLocaleString("en-US")} CHARACTERS: Claude Code loads only its start` : ""].filter(Boolean).join(", ");
      const via = e.via ? `  <- ${e.when === "import" ? show(e.via) : e.via}` : "";
      lines.push(`    ${show(e.abs).padEnd(56)} ${formatTokens(e.tokens).padStart(7)}  ${tags}${via}`);
    }
    if (group.length > limit) lines.push(`    and ${group.length - limit} more`);
  }
  if (map.notLoaded.length > 0) {
    lines.push("", `  not loaded by Claude Code (${map.notLoaded.length} file(s))`);
    for (const n of map.notLoaded.slice(0, limit)) lines.push(`    ${show(n.abs).padEnd(56)} ${formatTokens(n.tokens).padStart(7)}  ${n.reason}`);
    if (map.notLoaded.length > limit) lines.push(`    and ${map.notLoaded.length - limit} more`);
  }
  lines.push("");
  if (map.walkCapped) {
    lines.push(`  subfolder scan stopped at ${MAX_WALK_DIRS.toLocaleString("en-US")} folders or ${MAX_WALK_DEPTH} levels deep: a CLAUDE.md below that is not in this map`);
  }
  if (map.memoryFolder) {
    lines.push("  outside this folder, only the files that load it are read; user rules and parent-folder files are not");
  } else if (!map.machineIncluded) {
    lines.push("  files outside this folder (managed policy, your user CLAUDE.md and rules, folders above it, auto memory) are not read");
  } else if (!map.log) {
    lines.push("  Claude Code's own load log: none yet (install adds the hook; it fills as you use Claude Code here)");
  } else {
    lines.push(`  Claude Code's own load log: ${map.log.files} file(s) over ${map.log.sessions} session(s)`);
    if (map.unaccounted.length === 0) lines.push("  every file Claude Code logged is in the map above");
    const notSeen = map.entries.filter((e) => e.notSeen).length;
    if (notSeen > 0) lines.push(`  ${notSeen} every-session file(s) above were never seen loading: a setting (claudeMdExcludes, --setting-sources) may be keeping them out`);
    for (const u of map.unaccounted.slice(0, limit)) lines.push(`    NOT IN THE MAP: ${show(u.abs)} (${u.reasons.join(", ")}, x${u.count})`);
  }
  lines.push("");
  return lines.join("\n");
}

export {
  buildClaudeMap,
  claudeMapJson,
  memoryFolderMap,
  renderClaudeMap,
  claudeMap_exports,
  hookCapable,
  processRunner,
  runInstall,
  runUninstall,
  install_plugin_exports,
  codexHookSeen_exports,
  buildCodexMap,
  renderCodexMap,
  codexMapJson,
  codexMap_exports,
  claudeHookState_exports,
  claude_exports,
  codex_exports,
  hostTraits,
  currentTraits,
  traitsOrNone,
  hosts_exports,
  claudeIndex_exports,
  secretFindings,
  RULES,
  rules_exports,
  clearTemps,
  safeWrite_exports,
  applyRecord_exports,
  applyFolderPlan,
  folderPlanMoves,
  folderPlanDeletes,
  undoOperations,
  writesCodexHome,
  codexHomeNote,
  folderApply_exports,
  importLine_exports,
  indexCarry_exports,
  undoNoBackupMessage,
  undoRefusal,
  backupBeforeForcedUndo,
  readUndoManifest,
  damagedOriginalMessage,
  planFolderUndo,
  planLostManifestUndo,
  keptOnlyMessage,
  keptBackupsNote,
  applyFolderUndo,
  planOldManifestUndo,
  folderUndo_exports,
  codexChainFolders,
  planFolder,
  planOperations,
  folderPlan_exports,
  summarizeOperations,
  folderPlanSummary,
  renamedNote,
  renderOperations,
  leaveReason,
  planApplyCommand,
  renderFolderPlan,
  folderRender_exports,
  folder_exports,
  LIST_FILE_NAMES,
  DiscoveryError,
  isUtf16,
  detectPhase,
  resolveImports,
  projectKeyRoots,
  claudeProjectSlug,
  resolveReported,
  discover,
  codexUserTarget,
  CODEX_REPORT_RULE,
  codexReportedFiles,
  codexUserTargetNote,
  manifestLost,
  manifestLostState,
  readFolderManifest,
  readOldManifestVersion,
  discover_exports
};
