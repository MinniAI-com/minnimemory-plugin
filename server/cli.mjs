#!/usr/bin/env node
/* MinniMemoryMCP (c) 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License, see LICENSE. Free for personal use. Commercial use only with a MinniMemoryAgent agreement. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import {
  mcpOverhead,
  preciseReadOutput,
  readMcpConfig,
  renderMcpOverhead
} from "./chunks/chunk-2I753SCB.mjs";
import {
  buildPreview,
  renderPreviewJson,
  renderPreviewText
} from "./chunks/chunk-SGBL3AHN.mjs";
import {
  exitCodeFor
} from "./chunks/chunk-X6ZZ2IMA.mjs";
import {
  parseTrimHookInput,
  trimHookOutput
} from "./chunks/chunk-EAQDHKC5.mjs";
import {
  buildReport,
  joinCounts,
  pauseCounts,
  renderReport,
  reportJson,
  resumeCounts,
  sendCounts,
  takeCountsNotice
} from "./chunks/chunk-PRWC7PGW.mjs";
import {
  TranscriptError,
  readSessions,
  transcriptDir
} from "./chunks/chunk-IUFMV2UZ.mjs";
import {
  MAX_SESSIONS,
  buildCounts
} from "./chunks/chunk-WGFGYHIF.mjs";
import {
  forgetPlaced,
  noteHookRan,
  parseHookInput,
  renderDriftNotice,
  renderHook,
  renderPollAdvice
} from "./chunks/chunk-OG25WJXG.mjs";
import "./chunks/chunk-2IIFHZKL.mjs";
import {
  compiledFolders,
  discoveryRecordPath,
  followMoves,
  foreignMemoryFolderNote,
  readDiscovery,
  recordedSet,
  saveDiscovery,
  saveStart
} from "./chunks/chunk-C337O6I7.mjs";
import {
  RecallDirError,
  recallDir
} from "./chunks/chunk-CIV5L7QS.mjs";
import "./chunks/chunk-OETFQL3R.mjs";
import {
  VERSION
} from "./chunks/chunk-ZBSDS7NO.mjs";
import {
  model,
  readWorkload,
  renderBounds,
  renderModel,
  renderNoWorkload
} from "./chunks/chunk-CCGOQMFG.mjs";
import {
  DiscoveryError,
  RULES,
  applyFolderPlan,
  applyFolderUndo,
  backupBeforeForcedUndo,
  buildClaudeMap,
  buildCodexMap,
  claudeMapJson,
  clearTemps,
  codexMapJson,
  codexUserTarget,
  codexUserTargetNote,
  currentTraits,
  damagedOriginalMessage,
  detectPhase,
  discover,
  hookCapable,
  keptBackupsNote,
  keptOnlyMessage,
  leaveReason,
  manifestLost,
  memoryFolderMap,
  planFolder,
  planFolderUndo,
  planLostManifestUndo,
  planOldManifestUndo,
  processRunner,
  readFolderManifest,
  readOldManifestVersion,
  readUndoManifest,
  renderClaudeMap,
  renderCodexMap,
  renderFolderPlan,
  resolveReported,
  runInstall,
  runUninstall,
  undoNoBackupMessage,
  undoRefusal
} from "./chunks/chunk-WSFI2GPJ.mjs";
import "./chunks/chunk-USQYEEL4.mjs";
import {
  readRepoRecord,
  repoRecordPath,
  repoRecordedSet
} from "./chunks/chunk-PCS7L2LZ.mjs";
import {
  readLoadLog,
  recordLoad
} from "./chunks/chunk-IPNLJRP5.mjs";
import "./chunks/chunk-66Y7UIV3.mjs";
import {
  PolicyError,
  loadPolicy
} from "./chunks/chunk-KJFT6Q5I.mjs";
import {
  FolderError,
  planMoves
} from "./chunks/chunk-GDEX2WPM.mjs";
import {
  parseReadHookInput,
  recordRead
} from "./chunks/chunk-RDOEKF6O.mjs";
import {
  McpTargetError,
  loadManifest,
  recall
} from "./chunks/chunk-EQJ7TUU7.mjs";
import {
  BenchError,
  bounds
} from "./chunks/chunk-PJL4IUW6.mjs";
import {
  COMPILED_DIR_NAME,
  MAX_BUDGET
} from "./chunks/chunk-GUNIQAIF.mjs";
import "./chunks/chunk-FOJPBXGH.mjs";
import {
  isProfileName
} from "./chunks/chunk-5Z7OW35Z.mjs";
import "./chunks/chunk-5AJYHFWG.mjs";
import "./chunks/chunk-BE6IBHP7.mjs";
import "./chunks/chunk-YRGRV5ZX.mjs";
import "./chunks/chunk-3GZ4H2PH.mjs";
import {
  cliInvocation,
  initCommand,
  undoCommand
} from "./chunks/chunk-QJ5E5S5T.mjs";
import {
  HOST_NAMES,
  claudeConfigDir,
  currentHost,
  detectHost,
  hostConfigDir,
  hostLabel,
  isHostName,
  setHost
} from "./chunks/chunk-54YQEXEG.mjs";
import "./chunks/chunk-FBGDUD5V.mjs";

// src/surface/cli.ts
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
var MCP_STASHED = false;
var MINNICODE_PRO_PRICE = "$19.99 a month";
var USAGE = `
minnimemory ${VERSION}  the agent memory compiler

usage: the four lifecycle verbs, the CLI and the MCP basic profile share.
The only difference is who writes: the CLI writes to disk itself, the MCP tools return the
command that does (and the operations it performs) for the agent to run.
  minnimemory init <folder>     always first: takes where the host loads from (Claude Code:
                                 --loaded, --from-log, --memory-dir, or the agent over MCP;
                                 Codex: its own load rules, the agent's report over MCP),
                                 checks and saves them, then the map, the audit and the diff
                                 apply would write; writes only that record; ends with the
                                 apply command to run. --map prints only the map
  minnimemory doctor [folder]   after init, never first: the audit, drift since the last
                                 apply, the re-apply diff; no folder means the one init saved;
                                 exit 1 at --fail-on for CI. In the terminal, once sessions
                                 have run, also each MCP server's tool definitions per request
                                 and the heavy, rarely used ones (--transcripts to name others)
  minnimemory apply <folder>    write what init/doctor showed: a compile, a re-apply, or
                                 "nothing to apply"
  minnimemory undo <folder>     restore the original memory files and remove .minnimemory/

more
  minnimemory                    no subcommand: serves mcp when stdin is not a terminal (how
                                 every MCP host launches it), prints this usage otherwise
  minnimemory mcp [path]        start the MCP server. Serves init/doctor/apply/undo by
                                 default; --profile full serves the seven maintainer tools
  minnimemory install            register minnimemory with the current host
  minnimemory uninstall          remove the registration and the hooks install added (five on
                                 Claude Code, six with --trim-output, two on Codex; same as
                                 install --remove); lists
                                 folders still compiled, to undo first
  minnimemory bench <folder>    what the compiled shape costs over a session
  minnimemory report [folder]   a token audit: what your sessions used and what compiled memory
                                 kept out of them, then where each session's tokens went. From
                                 the transcripts Claude Code keeps for that folder (default: the
                                 current one): history,
                                 tool output, memory, tool definitions, system prompt, output,
                                 cache reads and writes, and one line to share. Read-only, sends
                                 nothing. --last <n> (default 10), --session <id>,
                                 --transcripts <file or folder>, --json
  minnimemory counts [folder]   one row of numbers per session, as JSON: tokens, requests,
                                 compactions and what the setup costs each request. Prints
                                 only. Names only servers, plugins and skills the repo
                                 commits, and skips a session whose repo has no GitHub origin. The first run
                                 saves a random key in Claude Code's config folder, used to
                                 scramble session ids. --last <n> (default and most 50),
                                 --session <id>, --transcripts <file or folder>
  minnimemory counts join       for a company on MinniMemoryAgent: asks for its counts key, then
                                 sends those rows for the company's own GitHub repos, now and in
                                 the background when a session starts. Without a key nothing is
                                 ever sent. counts send: send now. --pause and --resume: stop and
                                 start sending from this computer
  minnimemory recall <path> <query...>
                                 recall against a compiled workspace or a manifest-less memory
                                 directory (Layout B), whichever <path> is, change nothing
  minnimemory hook               UserPromptSubmit hook (Claude Code, Codex): reads hook JSON from stdin,
                                 prints a fenced memory block to stdout, or nothing on no hit.
                                 install turns it on
  minnimemory drift              UserPromptSubmit hook (Claude Code, Codex): prints a one-line notice when
                                 memory files changed since the last apply, once per change,
                                 nothing otherwise
  minnimemory loaded             Claude Code only, InstructionsLoaded hook: records which memory files
                                 Claude Code loaded, for the map init prints; reads hook JSON
                                 from stdin, prints nothing
  minnimemory read               Claude Code only, PostToolUse hook on Read: logs which
                                 OnDemandMemory files sessions open, for doctor's MM024; prints
                                 nothing. --precise (install --precise-reads, off by default):
                                 a whole-file Read of a large OnDemandMemory file returns only
                                 the sections the prompt needs
  minnimemory trim               Claude Code only, PostToolUse hook on Bash (install
                                 --trim-output, off by default): long test, build and log output
                                 becomes its errors, failures and tail, with the path of the full
                                 output saved in the system temp folder; anything else is untouched

install options
  --scope <name>          user, project or local, same meaning as claude mcp add   (default user)
  --write                 serve the full profile with its write tools (--profile full
                           --allow-write); the default basic profile never writes
  --dry-run               print the command without running it, exit 0
  --force                 remove an existing registration first, then re-add
  --no-hook               skip the hooks (memory, drift notice, and on Claude Code the load
                           log and the Read usage log); on by default
  --precise-reads         the Read hook also trims a whole-file Read of a large OnDemandMemory
                           file to the sections the prompt needs; off by default (unproven live)
  --trim-output           Claude Code only: a PostToolUse hook on Bash trims long test, build
                           and log output to the errors, failures and tail, and saves the full
                           output to a file in the system temp folder that it names; off by
                           default (not measured live yet). install without it removes it
  --remove                remove the MCP registration and the hooks install added (= uninstall)
  --host <name>           codex: register with Codex (codex mcp add) and write the two
                           UserPromptSubmit hooks to ~/.codex/hooks.json (--scope user) or
                           <repo>/.codex/hooks.json (--scope project; no local scope), then
                           run /hooks inside Codex once to trust them
                          cursor, windsurf or json: print the mcpServers snippet (and the
                           config file for cursor/windsurf) to paste, instead of registering
                           with Claude Code; no hook
  without the claude CLI on PATH: print the manual claude mcp add line and the JSON snippet,
  exit 2. If claude reports an error, print its stderr and exit 1. Already registered without
  --force: say so and print the command to change it, exit 0. Prints the next step in one line.

recall options
  --max-tokens <n>        cap on returned tokens (default 1500); the top hit is always returned
  --headings              print only "file > heading path (n tokens)" lines, not the content

hook options
  --max-tokens <n>        cap on returned tokens (default 600)
  --headings              print only "file > heading path (n tokens)" lines, not the content
  --dir <path>            an explicit memory directory (compiled or manifest-less), overriding
                           the hook JSON's own cwd resolution (cwd/.minnimemory, else cwd's
                           Claude Code auto-memory folder)

init and doctor options
  Neither writes; pass --write or --update to init and it prints one line and exits instead.
  Run apply to actually compile or re-apply. A host file (CLAUDE.md and friends) is compiled
  into .minnimemory/; a memory folder (an index plus topic files, such as a Claude Code
  memory folder under ~/.claude/projects/) has its always-loaded files split in place,
  routed pieces beside them and a fenced list appended to the index.
  Only the folder you name and the folders below it are read. A file outside it is read only
  when it is reported as loaded (--loaded, --from-log, or by the agent over MCP); nothing outside
  is searched for. apply on a memory folder needs that report, or --only-this-folder.
  --force                 on a compiled workspace with no drift, preview the re-apply plan
                           anyway
  --loaded <path>         a file Claude Code loads this session (repeatable); the only way a
                           file outside the named folder is read (--host-file still works)
  --memory-dir <path>     the auto memory folder Claude Code names; also the folder to use
  --from-log              take the loaded files from Claude Code's own load log for this folder
  --only-this-folder      apply to a memory folder with nothing reported, when nothing outside loads it
  --host <name>           claude or codex: whose load rules apply (default: detected; codex when
                           CODEX_HOME is set or a Codex config.toml registers minnimemory). Codex
                           loads one AGENTS.md chain under project_doc_max_bytes, so --loaded and
                           --from-log are not needed there
  --diff <mode>           summary: the plan and the operation list, no file diffs; full: every
                           diff too                                        (default full)
  --budget <n>            always-loaded token budget AlwaysOnMemory must fit    (default: 60% of the file, at least 2000)
  --profile <name>        how much token-discipline guidance to embed      (default auto)
                            auto     same as none today, for every source
                            none     structure only, embed nothing
                            routing  the rules that make routing work, about 210 tokens
                            output   the answer-length rules alone, about 230 tokens
                            full     the complete set, about 710 tokens
  --allow-secrets         preview as if a credential-shaped source were allowed through
  --episodic-json         plan episodic OnDemandMemory files (changelogs, logs) as JSON, not
                           Markdown (O3)

apply options
  Looks at the workspace: uncompiled compilable file or memory folder - compiles it; compiled
  and drifted - re-applies it; compiled with no drift - "nothing to apply". Same backups
  (.minnimemory/original/, .minnimemory/previous/) and refusals as init previews.
  --force                 accept a compile that would not shrink the always-loaded prefix
  --loaded <path>         a file Claude Code loads this session (repeatable); the only way a
                           file outside the named folder is read (--host-file still works)
  --memory-dir <path>     the auto memory folder Claude Code names; also the folder to use
  --from-log              take the loaded files from Claude Code's own load log for this folder
  --only-this-folder      apply to a memory folder with nothing reported, when nothing outside loads it
  --host <name>           claude or codex: whose load rules apply (default: detected; codex when
                           CODEX_HOME is set or a Codex config.toml registers minnimemory). Codex
                           loads one AGENTS.md chain under project_doc_max_bytes, so --loaded and
                           --from-log are not needed there
  --budget <n>            always-loaded token budget AlwaysOnMemory must fit    (default: 60% of the file, at least 2000)
  --profile <name>        how much token-discipline guidance to embed      (default auto)
                            auto     same as none today, for every source
                            none     structure only, embed nothing
                            routing  the rules that make routing work, about 210 tokens
                            output   the answer-length rules alone, about 230 tokens
                            full     the complete set, about 710 tokens
  --allow-secrets         compile even when the source holds a credential-shaped string
  --episodic-json         write episodic OnDemandMemory files (changelogs, logs) as JSON, not
                           Markdown (O3)

undo options
  Restores the host memory file from .minnimemory/original/<name>.bak and removes
  .minnimemory/. "nothing to undo" when not compiled; a clear error when the original copy is
  missing (doctor reports that as a finding before it matters).
  --force                 restore even after a re-apply; what changed since the first apply
                           is discarded (undo refuses without it and says so)

mcp options
  Every tool definition is charged to the client's prefix on every turn, called or not, so the
  server only advertises the profile you asked for.
  --profile <name>        basic (default) or full
                            basic  the one-time converter: init, doctor, apply, undo, always
                                   registered, read-only. The server never writes your disk;
                                   apply and undo return files for you to write yourself
                            full   recall, modules, outline, doctor, plan, always registered;
                                   apply with --allow-write. Six tools, for maintainers
  --allow-write           adds the full profile's write tool (apply).
                           No effect on basic, which is read-only by construction; without
                           --allow-write that tool is not registered at all on full: it
                           is absent from tools/list, not present-and-refusing
  The server reads only inside its root (the folder it was started in, or [path]), and every
  tool call names a folder inside it.

bench options
  --turns <n>             session length for the exact bounds                 (default 50)
  --workload <file>       one task description per line. Without it, only the
                           assumption-free bounds are reported
  --whole-files           model an agent that reads the whole file the OnDemandMemory list named,
                           instead of the sections recall() would return
  --json                  machine-readable output

doctor options
  --json                  machine-readable output
  --ci                    terse output, no colour
  --fail-on <sev>         exit 1 at this severity or above: low, med, high   (default high)
  --budget <n>            always-loaded token budget for MM001               (default: the compiled budget, else 60% of the file, at least 2000)
  --policy <file>         a company rule pack (policy.json): adds MM020 required lines and MM021
                           banned text, and its always-loaded budget when --budget is not given
  --loaded <path>         a file Claude Code loads this session (repeatable); the only way a
                           file outside the named folder is read (--host-file still works)
  --memory-dir <path>     the auto memory folder Claude Code names; also the folder to use
  --from-log              take the loaded files from Claude Code's own load log for this folder
  --only-this-folder      apply to a memory folder with nothing reported, when nothing outside loads it
  --host <name>           claude or codex: whose load rules apply (default: detected; codex when
                           CODEX_HOME is set or a Codex config.toml registers minnimemory). Codex
                           loads one AGENTS.md chain under project_doc_max_bytes, so --loaded and
                           --from-log are not needed there
  --only <ids>            run only these rules, comma separated
  --ignore <ids>          skip these rules, comma separated
  --rules                 list the rule set and exit
  -h, --help              this message
  -v, --version           print the version

<folder> is required: a repo, a memory directory, or a single file. With none, minnimemory asks
for it (in a terminal) or stops and says so. Type . for the current folder. An @import that
points outside the folder is not read; the report names it.
`;
function listRules() {
  const lines = ["", "  rule set", ""];
  for (const r of RULES) {
    lines.push(`  ${r.id.padEnd(8)}${r.severity.padEnd(6)}${r.title}`);
  }
  lines.push("");
  return lines.join("\n");
}
function parseSeverity(value, fallback) {
  if (value === void 0) return fallback;
  if (value === "low" || value === "med" || value === "high") return value;
  throw new Error(`--fail-on must be one of low, med, high (got "${value}")`);
}
function parseIds(value) {
  if (!value) return [];
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}
function renderRecall(result, headingsOnly) {
  if (result.matches.length === 0) {
    return `
  no match for "${result.query}"

`;
  }
  if (headingsOnly) {
    return `${result.matches.map((m) => `${m.onDemandFile} > ${m.path.join(" > ")} (${m.tokens} tokens)`).join("\n")}
`;
  }
  return `${result.matches.map(
    (m) => `## ${m.onDemandFile} > ${m.path.join(" > ")} (lines ${m.startLine}-${m.endLine}, ${m.tokens} tokens, score ${m.score})

${m.content}`
  ).join("\n\n---\n\n")}
`;
}
function defaultCommand(opts) {
  return opts.isTTY ? "usage" : "serve";
}
function parseScope(value) {
  if (value === void 0 || value === "user") return "user";
  if (value === "project" || value === "local") return value;
  throw new Error(`--scope must be one of user, project, local (got "${value}")`);
}
var INSTALL_HOSTS = /* @__PURE__ */ new Set(["codex", "cursor", "windsurf", "json"]);
function noteHookRun(cwd) {
  try {
    currentTraits().noteHookRan(cwd);
  } catch {
  }
}
function parseHost(value) {
  if (value === void 0) return void 0;
  if (INSTALL_HOSTS.has(value)) return value;
  throw new Error(`--host must be one of codex, cursor, windsurf, json (got "${value}")`);
}
function parseBudget(value) {
  if (value === void 0) return void 0;
  const n = Number(value);
  if (!Number.isInteger(n) || n <= 0 || n > MAX_BUDGET) throw new Error(`--budget must be a whole number of tokens from 1 to ${MAX_BUDGET.toLocaleString("en-US")} (got "${value}")`);
  return Math.floor(n);
}
function runMcpCommand(target, values) {
  let root;
  try {
    root = path.resolve(target);
    if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
      throw new McpTargetError(`not a directory: ${root}`);
    }
  } catch (err) {
    if (err instanceof McpTargetError) {
      process.stderr.write(`
  error: ${err.message}

`);
      return 2;
    }
    process.stderr.write(`
  unexpected error: ${err.stack ?? String(err)}

`);
    return 2;
  }
  const profileName = values.profile ?? "basic";
  if (profileName !== "basic" && profileName !== "full") {
    process.stderr.write(`
  error: --profile must be one of basic, full (got "${profileName}")

`);
    return 2;
  }
  void (async () => {
    const [{ StdioServerTransport }, { createMcpServer, serverFacts }, { speakModern }] = await Promise.all([
      import("./chunks/stdio-HICQUS4T.mjs"),
      import("./chunks/mcpServer-GVFDOSOR.mjs"),
      import("./chunks/modernTransport-Q4IK6KQP.mjs")
    ]);
    const server = createMcpServer(root, {
      profile: profileName,
      allowWrite: values["allow-write"] === true,
      host: currentHost()
    });
    await server.connect(speakModern(new StdioServerTransport(), serverFacts(profileName, values["allow-write"] === true)));
  })().catch((err) => {
    process.stderr.write(`
  mcp server failed: ${err.message ?? String(err)}
`);
    process.exitCode = 1;
  });
  return 0;
}
function uninstallNotes() {
  const folders = compiledFolders();
  const lines = [];
  if (folders.length > 0) {
    lines.push("still compiled (they keep working without minnimemory; to put the originals back, undo each one):");
    for (const d of folders) lines.push(`  ${undoCommand(d)}`);
  }
  const keptLogs = currentTraits().logsLoadsAndUsage ? "the load log, the usage log, " : "";
  lines.push(`kept: ${path.dirname(discoveryRecordPath())} (init records, ${keptLogs}undo backups); delete it yourself once you have checked undo-backups/.`);
  lines.push(`restart ${hostLabel()}.`);
  return lines.join("\n");
}
var FOLDER_COMMANDS = /* @__PURE__ */ new Set(["init", "doctor", "apply", "undo", "bench"]);
function doctorMayRun(target) {
  if (readDiscovery(process.cwd())) return true;
  const dir = folderOf(target);
  return detectPhase(dir) === "compiled" || readFolderManifest(dir) !== void 0 || readRepoRecord(dir) !== void 0;
}
function folderOf(target) {
  const abs = path.resolve(target);
  return fs.existsSync(abs) && fs.statSync(abs).isFile() ? path.dirname(abs) : abs;
}
function repoRecordInUse(target) {
  if (readDiscovery(process.cwd()) || readDiscovery(target)) return void 0;
  const dir = folderOf(target);
  return readRepoRecord(dir) ? repoRecordPath(dir) : void 0;
}
function askForFolder(command) {
  const usage = `minnimemory ${command} <folder>`;
  if (process.stdin.isTTY !== true) {
    process.stderr.write(`
  error: name the folder to read: ${usage} (type . for the current folder)

`);
    return void 0;
  }
  process.stdout.write(`
  Which folder should minnimemory ${command} read? Only that folder and the folders below it are read.
  folder: `);
  const answer = readLineSync().trim();
  if (answer === "") {
    process.stderr.write(`
  error: no folder given; run ${usage}

`);
    return void 0;
  }
  return answer;
}
function readLineSync() {
  const byte = Buffer.alloc(1);
  let line = "";
  for (; ; ) {
    let n;
    try {
      n = fs.readSync(0, byte, 0, 1, null);
    } catch {
      break;
    }
    if (n === 0) break;
    const c = byte.toString("utf8");
    if (c === "\n") break;
    if (c !== "\r") line += c;
  }
  return line;
}
function main(argv) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      strict: true,
      options: {
        json: { type: "boolean", default: false },
        write: { type: "boolean", default: false },
        force: { type: "boolean", default: false },
        update: { type: "boolean", default: false },
        "allow-secrets": { type: "boolean", default: false },
        "episodic-json": { type: "boolean", default: false },
        "allow-write": { type: "boolean", default: false },
        "follow-external-imports": { type: "boolean", default: false },
        "include-auto-memory": { type: "boolean", default: false },
        scope: { type: "string" },
        "dry-run": { type: "boolean", default: false },
        "auto-memory": { type: "boolean", default: false },
        hook: { type: "boolean", default: false },
        "no-hook": { type: "boolean", default: false },
        "precise-reads": { type: "boolean", default: false },
        "trim-output": { type: "boolean", default: false },
        precise: { type: "boolean", default: false },
        remove: { type: "boolean", default: false },
        host: { type: "string" },
        "host-file": { type: "string", multiple: true },
        loaded: { type: "string", multiple: true },
        "memory-dir": { type: "string" },
        "from-log": { type: "boolean", default: false },
        "only-this-folder": { type: "boolean", default: false },
        turns: { type: "string" },
        last: { type: "string" },
        session: { type: "string" },
        transcripts: { type: "string" },
        pause: { type: "boolean", default: false },
        resume: { type: "boolean", default: false },
        workload: { type: "string" },
        "whole-files": { type: "boolean", default: false },
        "max-tokens": { type: "string" },
        headings: { type: "boolean", default: false },
        dir: { type: "string" },
        profile: { type: "string" },
        plan: { type: "string" },
        ci: { type: "boolean", default: false },
        rules: { type: "boolean", default: false },
        map: { type: "boolean", default: false },
        diff: { type: "string" },
        "fail-on": { type: "string" },
        budget: { type: "string" },
        policy: { type: "string" },
        only: { type: "string" },
        ignore: { type: "string" },
        help: { type: "boolean", short: "h", default: false },
        version: { type: "boolean", short: "v", default: false }
      }
    });
  } catch (err) {
    const message = err.message;
    const hint = /argument is ambiguous/.test(message) ? "\n  (a value that starts with '-' must be written as --option=value; --budget must be positive anyway)" : "";
    process.stderr.write(`
  error: ${message}${hint}
${USAGE}`);
    return 2;
  }
  const { values, positionals } = parsed;
  if (values.help) {
    process.stdout.write(USAGE);
    return 0;
  }
  if (values.version) {
    process.stdout.write(`${VERSION}
`);
    return 0;
  }
  if (values.rules) {
    process.stdout.write(listRules());
    return 0;
  }
  let command;
  if (positionals[0] === void 0) {
    if (defaultCommand({ isTTY: process.stdin.isTTY === true }) === "usage") {
      process.stdout.write(USAGE);
      return 0;
    }
    command = "mcp";
  } else {
    command = positionals[0];
  }
  const retired = ["include-auto-memory", "follow-external-imports", "auto-memory"].filter((f) => values[f] === true);
  if (retired.length > 0) {
    process.stderr.write(`  note: ${retired.map((f) => `--${f}`).join(", ")} no longer does anything: minnimemory reads only the folder you name
`);
  }
  let named = positionals[1] === void 0 ? void 0 : /^~($|[\\/])/.test(positionals[1]) ? resolveReported(positionals[1]) : positionals[1];
  if (named === void 0 && typeof values["memory-dir"] === "string") named = values["memory-dir"];
  if (named === void 0 && ["doctor", "apply", "undo"].includes(command)) {
    const rec = readDiscovery(process.cwd());
    if (rec) named = rec.target ?? rec.memoryDir ?? rec.project;
  }
  if (named === void 0 && FOLDER_COMMANDS.has(command)) {
    named = askForFolder(command);
    if (named === void 0) return 2;
  }
  let target = named ?? ".";
  if (command !== "install" && command !== "uninstall") {
    if (values.host !== void 0) {
      if (!isHostName(values.host)) {
        process.stderr.write(`
  error: --host must be claude or codex for ${command} (got "${values.host}")

`);
        return 2;
      }
      setHost(values.host);
    } else if (["init", "doctor", "apply", "undo", "mcp"].includes(command)) {
      setHost(detectHost({ env: process.env, home: os.homedir(), cwd: process.cwd() }));
    } else setHost("claude");
  }
  if (values.policy !== void 0 && command !== "doctor") {
    process.stderr.write(`
  error: --policy is a doctor option: \`minnimemory doctor <folder> --policy <file>\`

`);
    return 2;
  }
  if (values.diff !== void 0 && values.diff !== "summary" && values.diff !== "full") {
    process.stderr.write(`
  error: --diff takes summary or full, not "${values.diff}"

`);
    return 2;
  }
  const diffMode = values.diff;
  const reportedFiles = [...values.loaded ?? [], ...values["host-file"] ?? []].map((f) => resolveReported(f));
  if (values["from-log"] === true) {
    const log = readLoadLog(process.cwd());
    if (!log) {
      process.stderr.write(`
  error: no load log for ${process.cwd()}: open Claude Code in this folder once (install adds the hook that writes it), then run this again

`);
      return 2;
    }
    for (const f of Object.keys(log.files)) if (/\.md$/i.test(f) && fs.existsSync(f)) reportedFiles.push(path.resolve(f));
  }
  const memoryDirFlag = typeof values["memory-dir"] === "string" ? resolveReported(values["memory-dir"]) : void 0;
  if (memoryDirFlag && currentTraits().generatedByHost(memoryDirFlag)) {
    process.stderr.write(
      `
  error: ${memoryDirFlag.split(path.sep).join("/")} is Codex's own memories folder: Codex generates and rewrites it, so minnimemory lists it in the map and never compiles it. Run init on the project; Codex's AGENTS.md files are what it works on.

`
    );
    return 2;
  }
  const anyReport = reportedFiles.length > 0 || memoryDirFlag !== void 0;
  const freshReport = anyReport || values["only-this-folder"] === true ? { files: [...new Set(reportedFiles)], ...memoryDirFlag ? { memoryDir: memoryDirFlag } : {}, source: values["from-log"] === true && (values.loaded ?? []).length === 0 ? "log" : "terminal", ...values["only-this-folder"] === true ? { onlyThisFolder: true } : {} } : void 0;
  const fromRepo = freshReport || !["doctor", "apply"].includes(command) ? void 0 : repoRecordInUse(target);
  const recorded = freshReport ? void 0 : recordedSet(process.cwd()) ?? recordedSet(target) ?? (fromRepo ? repoRecordedSet(folderOf(target)) : void 0);
  if (fromRepo) {
    process.stderr.write(`  note: this machine has no init record for this project, so ${command} uses the one in the repo: ${path.relative(process.cwd(), fromRepo).split(path.sep).join("/") || fromRepo}
`);
  }
  const discoverOptions = {
    cwd: process.cwd(),
    ...freshReport ? { reported: freshReport } : recorded ? { reported: recorded } : {}
  };
  let userTargetNote;
  let mapFolder;
  if (["init", "doctor", "apply", "undo"].includes(command)) {
    const userTarget = codexUserTarget(target, { reported: freshReport });
    if (userTarget) {
      userTargetNote = codexUserTargetNote(target, userTarget);
      mapFolder = path.resolve(target);
      target = userTarget.dir;
      named = userTarget.dir;
      if (command !== "init" && values.json !== true) process.stdout.write(`
  ${userTargetNote}
`);
    }
  }
  if (command === "install" || command === "uninstall") {
    let options;
    try {
      options = {
        write: values.write === true,
        scope: parseScope(values.scope),
        dryRun: values["dry-run"] === true,
        force: values.force === true,
        host: parseHost(values.host),
        // The hooks are on by default (DESIGN.md 6.12, decision 3); --no-hook opts out. Only
        // Claude Code (no --host) and Codex have hooks the tool knows; the JSON-only hosts
        // (cursor, windsurf, json) get no hook, so the default avoids runInstall's refusal there.
        hook: values["no-hook"] !== true && hookCapable(parseHost(values.host)),
        preciseReads: values["precise-reads"] === true,
        trimOutput: values["trim-output"] === true,
        // The hook calls this very CLI by path (driftHookCommand); under npx that is the cached
        // package, under a checkout it is dist/surface/cli.js.
        cliPath: process.argv[1] ? realOrResolved(process.argv[1]) : void 0
      };
    } catch (err) {
      process.stderr.write(`
  error: ${err.message}

`);
      return 2;
    }
    const env = { home: os.homedir(), platform: process.platform, cwd: process.cwd(), configDir: claudeConfigDir(), codexConfigDir: hostConfigDir("codex"), ...process.env.CODEX_HOME ? { codexHome: process.env.CODEX_HOME } : {} };
    const removing = command === "uninstall" || values.remove === true;
    const pinned = removing ? options.host : void 0;
    if (isHostName(pinned)) setHost(pinned);
    const result = removing ? runUninstall(options, env, processRunner()) : runInstall(options, env, processRunner());
    const stream = result.exitCode === 0 ? process.stdout : process.stderr;
    stream.write(`
${result.output}
`);
    if (removing) stream.write(`${uninstallNotes()}

`);
    return result.exitCode;
  }
  if (command === "init" || command === "apply") {
    if (command === "init" && (values.write === true || values.update === true)) {
      process.stderr.write(`
  error: init never writes; use apply

`);
      return 2;
    }
    const profileName = values.profile ?? "auto";
    if (profileName !== "auto" && !isProfileName(profileName)) {
      process.stderr.write(`
  error: --profile must be one of auto, none, routing, output, full (got "${profileName}")

`);
      return 2;
    }
    let budget;
    try {
      budget = parseBudget(values.budget);
    } catch (err) {
      process.stderr.write(`
  error: ${err.message}

`);
      return 2;
    }
    const write = command === "apply";
    const explicitProfile = profileName === "auto" ? void 0 : profileName;
    const episodicJson = values["episodic-json"] === true;
    const cliFlags = [...currentTraits().commandFlags, ...explicitProfile ? [`--profile ${explicitProfile}`] : [], ...episodicJson ? ["--episodic-json"] : [], ...values["only-this-folder"] === true ? ["--only-this-folder"] : []];
    const previewOptions2 = {
      budget,
      force: values.force === true,
      profileName: explicitProfile,
      episodicJson,
      discover: discoverOptions
    };
    try {
      if (!write) {
        const mapDir = fs.existsSync(target) && fs.statSync(target).isFile() ? path.dirname(path.resolve(target)) : path.resolve(target);
        let folderWs;
        try {
          const ws = discover(target, discoverOptions);
          if (ws.shape === "memory-dir") folderWs = ws;
        } catch {
          folderWs = void 0;
        }
        const codexMap = !folderWs && currentTraits().chainLoaded ? buildCodexMap(process.cwd(), { projectRoot: mapFolder ?? mapDir }) : void 0;
        const map = codexMap ? void 0 : folderWs ? memoryFolderMap(folderWs) : buildClaudeMap(mapDir, { machine: false, projectRoot: mapDir });
        const mapText = codexMap ? renderCodexMap(codexMap) : renderClaudeMap(map);
        const mapJson = () => codexMap ? codexMapJson(codexMap) : claudeMapJson(map);
        if (values.map === true) {
          process.stdout.write(values.json ? `${JSON.stringify(codexMap ?? map, null, 2)}
` : mapText);
          return 0;
        }
        if (!values.json) process.stdout.write(mapText);
        if (userTargetNote && !values.json) process.stdout.write(`  ${userTargetNote}

`);
        const preview = buildPreview(target, previewOptions2);
        if (values.json) {
          const json = JSON.parse(renderPreviewJson(preview, named, cliFlags));
          process.stdout.write(`${JSON.stringify({ map: mapJson(), ...json }, null, 2)}
`);
        } else process.stdout.write(renderPreviewText(preview, { color: false, ci: values.ci === true, target: named, flags: cliFlags, diff: diffMode }));
        const folder = preview.workspace.folderRoot ?? path.resolve(target);
        const asMemory = preview.workspace.claudeMemoryFolder ? folder : void 0;
        const firstInit = !HOST_NAMES.some((h) => fs.existsSync(discoveryRecordPath(h)));
        const where = saveDiscovery(process.cwd(), freshReport ? { ...freshReport, ...freshReport.memoryDir ?? asMemory ? { memoryDir: freshReport.memoryDir ?? asMemory } : {} } : void 0, folder);
        if (!freshReport && codexMap) saveStart(process.cwd(), codexMap.chain.map((c) => c.abs));
        if (freshReport && !values.json) process.stdout.write(where ? `  saved what ${hostLabel()} loads here for apply, doctor and undo: ${where}

` : "  could not save the locations; pass them again to apply\n\n");
        const foreign = foreignMemoryFolderNote(process.cwd(), folder);
        if (foreign) process.stderr.write(`  ${foreign}

`);
        if (firstInit && where && !values.json && values.ci !== true) {
          process.stdout.write(`  From Minni AI: MinniCode Pro is our coding agent with this memory layer built in. ${MINNICODE_PRO_PRICE} at https://minniai.com/minnicode

`);
        }
        return 0;
      }
      const workspace = discover(target, discoverOptions);
      if (workspace.shape === "memory-dir" && !workspace.reported) {
        process.stderr.write(
          `
  error: apply refused: nothing reported the files Claude Code loads, so an import of this folder's files from outside it could break. Run from Claude Code (the agent passes them), or add --from-log (Claude Code's own load log for this folder), or --loaded <path> for each file. If nothing outside this folder loads it, pass --only-this-folder. Nothing was changed.

`
        );
        return 2;
      }
      const plan = planFolder(workspace, { budget: budget ?? workspace.manifest?.budget, profileName: explicitProfile, episodicJson, sortAnyway: values.force === true });
      if (values.plan !== void 0 && plan.plan !== values.plan) {
        process.stderr.write(
          `
  error: the plan on disk no longer matches --plan ${values.plan} (now ${plan.plan}); run doctor again

`
        );
        return 2;
      }
      if (plan.verdict === "nothing") {
        process.stdout.write(renderFolderPlan(plan, { write: true }));
        return 0;
      }
      if (plan.verdict === "leave" && values.force !== true) {
        process.stderr.write(
          `
  error: ${leaveReason(plan)} (${plan.before} -> ${plan.after} tokens; break-even ${plan.bounds.breakEvenCarriedTokens} tokens of OnDemandMemory open all session)
  Pass --force to write it anyway.

`
        );
        return 2;
      }
      const report = renderFolderPlan(plan, { write: true, target: named });
      applyFolderPlan(plan, { allowSecrets: values["allow-secrets"] === true });
      followMoves(planMoves(plan));
      const hookOff = currentTraits().hookOffNote(plan.root);
      process.stdout.write(report + (hookOff ? `  ${hookOff}

` : ""));
      return 0;
    } catch (err) {
      if (err instanceof DiscoveryError || err instanceof FolderError) {
        process.stderr.write(`
  error: ${err.message}

`);
        return 2;
      }
      process.stderr.write(`
  unexpected error: ${err.stack ?? String(err)}

`);
      return 2;
    }
  }
  if (command === "undo") {
    try {
      let folderRoot;
      try {
        const ws = discover(target);
        folderRoot = ws.folderRoot;
      } catch (err) {
        if (!(err instanceof DiscoveryError)) throw err;
      }
      if (!folderRoot) {
        process.stdout.write("\n  nothing to undo\n\n");
        return 0;
      }
      const currentManifest = readUndoManifest(folderRoot);
      const oldVersion = currentManifest ? void 0 : readOldManifestVersion(folderRoot);
      const outcome = oldVersion ? planOldManifestUndo(folderRoot, oldVersion) : !currentManifest && manifestLost(folderRoot) ? planLostManifestUndo(folderRoot) : planFolderUndo(folderRoot, currentManifest);
      if (outcome.kind === "none") {
        if (!currentManifest && manifestLost(folderRoot)) {
          process.stderr.write(`
  error: ${undoNoBackupMessage(folderRoot)}

`);
          return 2;
        }
        clearTemps([folderRoot]);
        process.stdout.write("\n  nothing to undo\n\n");
        return 0;
      }
      if (outcome.kind === "kept-only") {
        process.stderr.write(`
  error: undo has nothing left to restore here: ${keptOnlyMessage(outcome.kept)}

`);
        return 2;
      }
      if (outcome.kind === "missing-original") {
        process.stderr.write(
          `
  error: no original copy under ${COMPILED_DIR_NAME}/original/ for: ${outcome.files.join(", ")}.
  Backups stay on the machine that ran apply (they are gitignored), and a clone that re-applied backs up the compiled file, not the original; on a clone, the way back is git history.

`
        );
        return 2;
      }
      if (outcome.kind === "damaged-original") {
        process.stderr.write(`
  error: ${damagedOriginalMessage(folderRoot, outcome.files)}

`);
        return 2;
      }
      const refusal = undoRefusal(outcome.plan);
      if (refusal && values.force !== true) {
        process.stderr.write(`
  error: ${refusal}

`);
        return 2;
      }
      const savedTo = refusal ? backupBeforeForcedUndo(outcome.plan) : void 0;
      applyFolderUndo(outcome.plan);
      followMoves([outcome.plan, ...outcome.plan.chain ?? []].flatMap((p) => p.moved ?? []));
      const undoParts = [outcome.plan, ...outcome.plan.chain ?? []];
      const restoredIn = (p) => p.operations.filter((o) => o.op === "write" || o.op === "move").length;
      const deletedIn = (p) => p.operations.filter((o) => o.op === "delete").length;
      const restoredLine = undoParts.length === 1 ? `
  restored ${restoredIn(outcome.plan)} file(s) in ${folderRoot}
` : `
  restored ${undoParts.reduce((n, p) => n + restoredIn(p), 0)} file(s) in ${undoParts.length} folders:
` + undoParts.map((p) => `    ${p === outcome.plan ? folderRoot : p.root}: ${restoredIn(p)} file(s)
`).join("");
      process.stdout.write(
        restoredLine + `  deleted: ${undoParts.reduce((n, p) => n + deletedIn(p), 0)} path(s), ${COMPILED_DIR_NAME}/ ${outcome.plan.keptBackups?.length ? "kept" : "included"}
` + (keptBackupsNote(outcome.plan) ? `  ${keptBackupsNote(outcome.plan)}
` : "") + (outcome.plan.left?.length ? `  left in place: ${outcome.plan.left.join(", ")} (without manifest.json undo cannot tell which files there it wrote)
` : "") + (savedTo ? `  the files as they were before this undo are copied to ${savedTo.split(path.sep).join("/")}
` : "") + "\n"
      );
      return 0;
    } catch (err) {
      if (err instanceof FolderError) {
        process.stderr.write(`
  error: ${err.message}

`);
        return 2;
      }
      process.stderr.write(`
  unexpected error: ${err.stack ?? String(err)}

`);
      return 2;
    }
  }
  if (command === "mcp") {
    if (!MCP_STASHED) return runMcpCommand(target, values);
    void (async () => {
      const [{ StdioServerTransport }, { createDisabledMcpServer, DISABLED_MESSAGE }] = await Promise.all([
        import("./chunks/stdio-HICQUS4T.mjs"),
        import("./chunks/mcpServer-GVFDOSOR.mjs")
      ]);
      process.stderr.write(`
  mcp: ${DISABLED_MESSAGE}

`);
      await createDisabledMcpServer().connect(new StdioServerTransport());
    })().catch((err) => {
      process.stderr.write(`
  mcp server failed: ${err.message ?? String(err)}
`);
      process.exitCode = 1;
    });
    return 0;
  }
  if (command === "recall") {
    const query = positionals.slice(2).join(" ").trim();
    if (!query) {
      process.stderr.write(`
  error: recall needs a query: minnimemory recall <path> <query...>

`);
      return 2;
    }
    let maxTokens;
    if (values["max-tokens"] !== void 0) {
      const n = Number(values["max-tokens"]);
      if (!Number.isFinite(n) || n <= 0) {
        process.stderr.write(`
  error: --max-tokens must be a positive number (got "${values["max-tokens"]}")

`);
        return 2;
      }
      maxTokens = Math.floor(n);
    }
    const root = path.resolve(target);
    try {
      const phase = detectPhase(root);
      let result;
      if (phase === "compiled") {
        result = recall(root, loadManifest(root), query, { maxTokens });
      } else if (phase === "memory-dir") {
        result = recallDir(root, query, { maxTokens });
      } else {
        process.stderr.write(
          `
  error: ${root} is neither a compiled workspace (.minnimemory/manifest.json) nor a manifest-less memory directory (an index file plus topic files) - nothing for recall to query

`
        );
        return 2;
      }
      process.stdout.write(renderRecall(result, values.headings === true));
      return 0;
    } catch (err) {
      if (err instanceof McpTargetError || err instanceof RecallDirError) {
        process.stderr.write(`
  error: ${err.message}

`);
        return 2;
      }
      process.stderr.write(`
  unexpected error: ${err.stack ?? String(err)}

`);
      return 2;
    }
  }
  if (command === "hook") {
    let raw = "";
    try {
      raw = fs.readFileSync(0, "utf8");
    } catch {
      raw = "";
    }
    let maxTokens;
    if (values["max-tokens"] !== void 0) {
      const n = Number(values["max-tokens"]);
      if (Number.isFinite(n) && n > 0) maxTokens = Math.floor(n);
    }
    try {
      const input = parseHookInput(raw);
      noteHookRun(input.cwd ?? process.cwd());
      noteHookRan(input.sessionId);
      const advice = currentTraits().pollAdvice ? renderPollAdvice(input) : "";
      const text = renderHook(input, { headings: values.headings === true, maxTokens, dir: values.dir });
      const printed = [advice, text].filter((part) => part !== "").join("\n\n");
      if (printed !== "") process.stdout.write(`${printed}
`);
    } catch (err) {
      process.stderr.write(`
  hook: ${err.message ?? String(err)}
`);
    }
    return 0;
  }
  if (command === "loaded") {
    let raw = "";
    try {
      raw = fs.readFileSync(0, "utf8");
    } catch {
      raw = "";
    }
    try {
      const event = JSON.parse(raw);
      recordLoad(event);
      if (event.load_reason === "compact" && typeof event.session_id === "string") forgetPlaced(event.session_id);
    } catch {
    }
    return 0;
  }
  if (command === "read") {
    let raw = "";
    try {
      raw = fs.readFileSync(0, "utf8");
    } catch {
      raw = "";
    }
    const input = parseReadHookInput(raw);
    recordRead(input);
    if (values.precise === true) {
      const out = preciseReadOutput(input);
      if (out) process.stdout.write(`${out}
`);
    }
    return 0;
  }
  if (command === "trim") {
    let raw = "";
    try {
      raw = fs.readFileSync(0, "utf8");
    } catch {
      raw = "";
    }
    const out = trimHookOutput(parseTrimHookInput(raw));
    if (out) process.stdout.write(`${out}
`);
    return 0;
  }
  if (command === "drift") {
    let raw = "";
    try {
      raw = fs.readFileSync(0, "utf8");
    } catch {
      raw = "";
    }
    try {
      const input = parseHookInput(raw);
      const text = renderDriftNotice(input);
      if (text) process.stdout.write(`${text}
`);
      else {
        const line = takeCountsNotice();
        if (line) process.stdout.write(`${JSON.stringify({ systemMessage: line })}
`);
      }
    } catch (err) {
      process.stderr.write(`
  drift: ${err.message ?? String(err)}
`);
    }
    return 0;
  }
  if (command === "counts" && (["join", "send"].includes(positionals[1] ?? "") || values.pause || values.resume)) {
    const verb = values.pause ? "pause" : values.resume ? "resume" : positionals[1];
    const run = async () => {
      const say = (line) => process.stdout.write(`${line}
`);
      if (verb === "pause") {
        pauseCounts();
        say(`Paused: this computer sends no session counts. Turn it on again: ${cliInvocation()} counts --resume`);
        return 0;
      }
      if (verb === "resume") {
        say(resumeCounts() ? "On again, for sessions that start from now." : "It was not paused.");
        return 0;
      }
      if (verb === "join") {
        if (positionals.length > 2) {
          process.stderr.write("\n  counts join: run it without the key, then paste the key when it asks. A key on the command line stays in your shell's history.\n");
          return 2;
        }
        const joined = await joinCounts(await askSecret("Your company's counts key: "));
        if (joined !== "joined") {
          const why = { "bad-key": "that is not a counts key (it starts with mc_)", refused: "Minni did not take that key, or counts are off for the company", "no-answer": "no answer from minniai.com; try again later" }[joined];
          process.stderr.write(`
  counts join: ${why}. Nothing was saved or sent.
`);
          return 1;
        }
      }
      const { outcome, sent } = await sendCounts(values.hook ? {} : { tell: say });
      if (values.hook) return 0;
      const result = {
        "no-key": `No counts key on this computer, so nothing is sent. To add one: ${cliInvocation()} counts join`,
        paused: `Paused, so nothing was sent. Turn it on again: ${cliInvocation()} counts --resume`,
        busy: "Another session is sending right now.",
        refused: "Minni did not take the key, or counts are off for the company. Nothing was sent. It asks again tomorrow.",
        "no-answer": "No answer from minniai.com. Nothing was sent. It tries again when the next session starts.",
        told: "",
        done: `Sent ${sent} session(s).`,
        stopped: `Sent ${sent} session(s), then stopped. The rest is tried again at a later session.`
      }[outcome];
      say(result);
      return 0;
    };
    run().then(
      (code) => process.exitCode = code,
      (err) => {
        if (values.hook) return;
        process.stderr.write(`
  counts: ${err.message}
`);
        process.exitCode = 1;
      }
    );
    return 0;
  }
  if (command === "report" || command === "counts") {
    const source = typeof values.transcripts === "string" ? path.resolve(values.transcripts) : transcriptDir(named ?? process.cwd());
    const last = values.last === void 0 ? void 0 : Number(values.last);
    if (last !== void 0 && !(Number.isInteger(last) && last > 0)) {
      process.stderr.write(`
  ${command}: --last must be a whole number above 0
`);
      return 2;
    }
    try {
      const session = typeof values.session === "string" ? values.session : void 0;
      if (command === "counts") {
        const { counts, noRepo } = buildCounts(readSessions(source).filter((s) => session === void 0 || s.id.startsWith(session)));
        if (noRepo > 0) process.stderr.write(`
  counts: ${noRepo} session(s) left out: their folder is gone or its repo has no GitHub origin
`);
        const rows = counts.sessions.slice(-Math.min(last ?? MAX_SESSIONS, MAX_SESSIONS));
        if (rows.length === 0) {
          process.stderr.write(`
  counts: no session to count in ${source}
`);
          return 2;
        }
        if (rows.length < counts.sessions.length) process.stderr.write(`
  counts: the newest ${rows.length} of ${counts.sessions.length} sessions
`);
        process.stdout.write(`${JSON.stringify({ ...counts, sessions: rows }, null, 2)}
`);
        return 0;
      }
      const sessions = readSessions(source);
      const folder = path.resolve(named ?? (typeof values.transcripts === "string" ? sessions[0]?.cwd : void 0) ?? process.cwd());
      const plan = () => {
        try {
          const reported = recordedSet(folder);
          const ws = discover(folder, { cwd: process.cwd(), ...reported ? { reported } : {} });
          if (ws.manifest) return void 0;
          const p = planFolder(ws);
          return p.verdict === "compile" || p.verdict === "fix" ? { before: p.before, after: p.after } : { before: 0, after: 0 };
        } catch (err) {
          if (err instanceof DiscoveryError) return { before: 0, after: 0 };
          if (err instanceof FolderError) return void 0;
          throw err;
        }
      };
      const report = buildReport(sessions, { last, session, plan });
      if (report.sessions.length === 0) {
        process.stderr.write(`
  ${command}: no session ${values.session} in ${source}
`);
        return 2;
      }
      process.stdout.write(values.json ? reportJson(report) : renderReport(report, source, folder));
      return 0;
    } catch (err) {
      if (err instanceof TranscriptError) {
        process.stderr.write(`
  ${command}: ${err.message}. Claude Code keeps a project's transcripts there once a session has run in it; --transcripts names another file or folder.
`);
        return 2;
      }
      throw err;
    }
  }
  if (command === "bench") {
    try {
      const root = path.resolve(target);
      const manifest = loadManifest(root);
      const turns = values.turns === void 0 ? 50 : Number(values.turns);
      if (!Number.isFinite(turns)) {
        throw new BenchError(`--turns must be a positive whole number (got "${values.turns}")`);
      }
      const b = bounds(manifest, turns);
      if (values.workload === void 0) {
        if (values.json === true) {
          process.stdout.write(`${JSON.stringify({ bounds: b, tokenizer: manifest.tokenizer }, null, 2)}
`);
          return 0;
        }
        process.stdout.write(renderBounds(b, manifest.tokenizer));
        process.stdout.write(renderNoWorkload());
        return 0;
      }
      const tasks = readWorkload(values.workload);
      const m = model(manifest, tasks, values["whole-files"] === true ? {} : { root });
      if (values.json === true) {
        process.stdout.write(
          `${JSON.stringify({ bounds: b, model: m, tokenizer: manifest.tokenizer }, null, 2)}
`
        );
        return 0;
      }
      process.stdout.write(renderBounds(b, manifest.tokenizer));
      process.stdout.write(renderModel(m, manifest.tokenizer));
      return 0;
    } catch (err) {
      if (err instanceof BenchError || err instanceof McpTargetError) {
        process.stderr.write(`
  error: ${err.message}

`);
        return 2;
      }
      process.stderr.write(`
  unexpected error: ${err.stack ?? String(err)}

`);
      return 2;
    }
  }
  if (command !== "doctor") {
    process.stderr.write(`
  error: unknown command "${command}"
${USAGE}`);
    return 2;
  }
  if (!doctorMayRun(target)) {
    process.stderr.write(
      `
  error: run init first: doctor checks memory init has already looked at, and init has no record for this project and ${target} has not been compiled. Run \`${initCommand(target)}\`.

`
    );
    return 2;
  }
  let previewOptions;
  try {
    let policy;
    if (values.policy !== void 0) {
      try {
        policy = loadPolicy(values.policy);
      } catch (err) {
        if (err instanceof PolicyError) throw new Error(`--policy: ${err.message}`);
        throw err;
      }
    }
    previewOptions = {
      discover: discoverOptions,
      budget: parseBudget(values.budget) ?? policy?.budgets.always_on_tokens,
      budgetFromPolicy: values.budget === void 0 && policy?.budgets.always_on_tokens !== void 0,
      policy,
      failOn: parseSeverity(values["fail-on"], "high"),
      only: parseIds(values.only),
      ignore: parseIds(values.ignore),
      force: values.force === true
    };
  } catch (err) {
    process.stderr.write(`
  error: ${err.message}

`);
    return 2;
  }
  try {
    const preview = buildPreview(target, previewOptions);
    const overhead = doctorMcpOverhead(typeof values.transcripts === "string" ? values.transcripts : void 0);
    if (values.json) {
      const json = renderPreviewJson(preview, named);
      process.stdout.write(`${overhead ? JSON.stringify({ ...JSON.parse(json), mcpOverhead: overhead }, null, 2) : json}
`);
    } else {
      const color = !values.ci && !process.env["NO_COLOR"] && process.stdout.isTTY === true;
      process.stdout.write(renderPreviewText(preview, { color, ci: values.ci === true, target: named, diff: diffMode }));
      if (overhead) process.stdout.write(renderMcpOverhead(overhead));
    }
    return exitCodeFor(preview.audit.findings, preview.config.failOn);
  } catch (err) {
    if (err instanceof DiscoveryError || err instanceof FolderError) {
      process.stderr.write(`
  error: ${err.message}

`);
      return 2;
    }
    process.stderr.write(`
  unexpected error: ${err.stack ?? String(err)}

`);
    return 2;
  }
}
var OVERHEAD_SESSIONS = 20;
function doctorMcpOverhead(transcripts) {
  const project = readDiscovery(process.cwd())?.project ?? process.cwd();
  try {
    const sessions = readSessions(transcripts ? path.resolve(transcripts) : transcriptDir(project)).slice(0, OVERHEAD_SESSIONS);
    const home = process.env["CLAUDE_CONFIG_DIR"] ? void 0 : os.homedir();
    return mcpOverhead(sessions, readMcpConfig(realOrResolved(project), claudeConfigDir(), process.env, home));
  } catch (err) {
    if (err instanceof TranscriptError) return void 0;
    throw err;
  }
}
function askSecret(question) {
  if (!process.stdin.isTTY) return Promise.resolve(fs.readFileSync(0, "utf8").trim());
  return new Promise((resolve) => {
    const silent = new Writable({ write: (_chunk, _encoding, done) => done() });
    const rl = createInterface({ input: process.stdin, output: silent, terminal: true });
    process.stdout.write(question);
    let answer = "";
    rl.on("line", (line) => {
      answer = line.trim();
      rl.close();
    });
    rl.on("close", () => {
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}
function realOrResolved(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    return path.resolve(p);
  }
}
function invokedDirectly() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fs.realpathSync(fileURLToPath(import.meta.url)) === fs.realpathSync(entry);
  } catch {
    return false;
  }
}
if (invokedDirectly()) {
  process.exitCode = main(process.argv.slice(2));
}
export {
  MCP_STASHED,
  defaultCommand,
  main
};
