# MinniMemoryMCP for Claude Code

[![M8ven Score](https://m8ven.ai/badge/mcp/minniai-com-minnimemory-plugin-qb88nf?v=6162f7730cc6cbdbbeac81fcb8d5cd94)](https://m8ven.ai/mcp/minniai-com-minnimemory-plugin-qb88nf?s=readme)

> MinniCode is our own low-cost, open-model coding agent, with this memory layer built in. [MinniCode Pro](https://minniai.com/minnicode) is $19.99 a month.

Want the whole agent? [MinniCode](https://github.com/MinniAI-com/minnicode-cli) is our open source coding agent for the terminal, with this memory layer built in.

MinniMemoryMCP 1.10.0 as a Claude Code plugin. It audits the memory files Claude Code loads
(`CLAUDE.md`, `AGENTS.md`, your memory folder). It compiles them into a small AlwaysOnMemory
body that loads every turn, plus OnDemandMemory files that load only when a task needs them.
An estimated 25 to 35% lower session cost than Claude Code on its own, based on our testing.
Every change is lossless and can be undone. The originals are backed up first, and `undo` puts
them back. Lines added to `MEMORY.md` since are kept. After any other edit to a compiled file,
`undo` refuses and names it, and `--force` keeps a copy first. It all runs on your machine, on
your own files, only when you ask.
Built by [Minni AI Corp.](https://minniai.com). Docs: https://minniai.com/minnimemorymcp/docs. AI agents: start at https://minniai.com/agents.md. Demo video: https://www.youtube.com/watch?v=8T3DyjLUfKk.

## Requirements

- Node.js 18.3 or later on your PATH. The server and the hooks run with `node`. Claude Code's
  own installer does not need Node, so check with `node --version` first.
- Claude Code 2.1.275 or later for the one-line install below. On older versions, add the
  marketplace first (the shell form under it).

## Install

```
/plugin install minnimemory --marketplace MinniAI-com/minnimemory-plugin
```

Or from your shell, run `claude plugin marketplace add MinniAI-com/minnimemory-plugin`, then
`claude plugin install minnimemory@minniai`.

The plugin loads in Claude Code, and in Cowork when the session runs on your computer. claude.ai
chat ignores it, because a local MCP server and hooks do not run there.

Pick one route per machine. If you ran `npx minnimemory install` before, run
`npx -y minnimemory uninstall` first. Otherwise the server is registered twice, and every prompt
starts two copies of each hook. The second copy stays silent, but you still pay for its start.

## Use

Three prompts cover the whole loop. Use them in your project in Claude Code.

1. "Clean up my memory with minnimemory." Claude calls `init`. It shows the map of what Claude
   Code loads here, the audit and the change `apply` would make. It writes nothing except a small
   record of where your memory loads from.
2. "Apply it." Claude calls `apply`, which hands back one command and the list of file
   operations. The command runs only through your approval prompt.
3. A week later, "check my memory." Claude calls `doctor`, which shows what drifted and the
   re-apply plan. "Undo the memory compile" restores the originals.

The same four steps are slash commands: `/mcp__minnimemory__init`, `doctor`, `apply`, `undo`.

## What it runs, reads, writes and sends

- **An MCP server** (`node server/cli.mjs mcp`) with four tools: `init`, `doctor`, `apply`,
  `undo`. It reads only the folder a tool call names, and the files you or Claude say Claude Code
  loads. It searches for nothing. `apply` and `undo` return a command and the list of file
  operations, and Claude runs that command only with your approval. The command is
  `node "<plugin folder>/server/cli.mjs" apply --plan <hash> <folder>`. It is the plugin's own
  file, never a download.
- **Five hooks.** Before each prompt, `drift` checks whether your memory changed since the last
  apply, and prints one line when it did. `hook` adds the one short section of memory that
  matches the prompt, inside a block marked as data, once per session. It never adds a section
  that holds a credential-shaped line. It says so instead. The prompt hook's saving was measured
  in live Claude Code sessions on our own memory folder (the number is on the docs page). On other
  folders it is not measured yet. When Claude Code loads its instructions, `loaded` records
  which file it loaded in a local log that `init` can read later. After Claude reads a file,
  `read` notes locally whether it was an OnDemandMemory file. When a session starts, `counts send`
  runs in the background and exits at once unless your company gave this computer a counts key.
- **Also in the bundle, never run by the plugin.** `server/cli.mjs` is the npm package's command
  line without its installer. Here `install` and `uninstall` only say that Claude Code manages
  the plugin. Nothing in the plugin starts another program. The only credential it reads is a company's
  counts key, described below. The file also
  has a `mcp --profile full` maintainer mode with six more tools (recall, outline, list, audit,
  plan, compile). The plugin starts the server with `mcp` alone, the four-tool profile above, and
  nothing in the plugin calls the rest. They are there for someone who runs the file by hand. The
  code is not minified, so you can read every file as it runs.
- **What "memory" means here.** Your own files on disk. That is `CLAUDE.md`, the files it
  imports, and the memory folder Claude Code keeps for a project. They are read only when you
  point a tool at them. The plugin reads session transcripts only to count tokens, for `report`, `counts` and `doctor` in
  a terminal and for a company's session counts. It never reads uploaded files.

## Try it on a sample first

`examples/CLAUDE.md` in this folder is a fictional project's memory file. Copy it into an empty
folder and open Claude Code there. Say "Clean up my memory with minnimemory", then "Apply it",
then "undo the memory compile". That is the whole loop, on a file you cannot break.

## Security reports

Report a vulnerability to admin@minniai.com, or privately on GitHub (this repository's Security
tab, then "Report a vulnerability"). The maintainer reads both. Please do not open a public issue
for a vulnerability. Without a company's counts key the plugin makes no network calls, so most reports will be
about what it reads or writes on disk.
- **What it writes, and where.** Under your Claude config folder (`~/.claude` unless
  `CLAUDE_CONFIG_DIR` says otherwise), it writes the files below.
  `minnimemory/discovery.json` is where your memory loads from, written by `init`.
  `minnimemory/loads/<project>.jsonl` is the load log.
  `minnimemory/hook-sessions/<session>.json` lists which sections the prompt hook already
  placed. `minnimemory/undo-backups/` holds a copy of what a forced undo discards.
  `minnimemory/usage/` is the local note of which files were opened, and `minnimemory/counts-*` are
  the counts key, what was sent and whether you paused. In a compiled
  project or memory folder, `.minnimemory/` holds the backups the apply command makes and a
  small drift stamp. The server itself never writes a memory file.
- **What it sends.** Nothing, unless your company uses MinniMemoryAgent and gave this computer a
  counts key (`MINNIMEMORY_COUNTS_KEY` in its Claude Code settings, or `counts join`). Then it sends
  session counts to minniai.com for that company's own GitHub repos: token counts, requests, the
  repo, the day, the model, and the names of servers, plugins and skills the repo commits. Never a
  prompt, a reply, a path, a branch or your name. You see one line about it before anything is sent,
  and `counts --pause` stops it. It calls no model. The prompt text the hook matches against your
  memory is not stored.

## Troubleshooting

- **"hook failed to start" on every prompt, or the server does not connect.** Node is missing,
  or it is not on the PATH Claude Code sees. Install Node 18.3 or later. If you start Claude Code
  from a desktop launcher, you may need to restart it after the install so it picks up the new
  PATH.
- **The prompt hook never adds anything.** It places a section only when it clearly matches the
  prompt, is small enough to be cheaper placed than read, and is not already in the always-loaded
  body. A tiny or uncompiled memory gives it nothing to place. Run `init` and `apply` first.
- **Two servers named minnimemory.** You have both the npx install and the plugin. Run
  `npx -y minnimemory uninstall` and restart Claude Code.
- **`apply` says the plan hash does not match.** A memory file changed since the preview. Run
  `doctor` for a fresh plan, then `apply` again.

Issues: https://github.com/MinniAI-com/minnimemory-plugin/issues. Documentation: https://minniai.com/minnimemorymcp/docs.

## Updates

Turn on auto-update for the `minniai` marketplace in `/plugin`, or run
`claude plugin update minnimemory@minniai`. A new version loads on the next launch
or after `/reload-plugins`.

**Company admins:** keep auto-update off and pin the version in managed settings when every
machine must run the same release.

## Remove

Run `claude plugin uninstall minnimemory@minniai`. Compiled memory stays compiled,
so run `undo` first if you want the originals back. The small records under
`<config>/minnimemory/` stay too. Delete that folder if you want nothing left.

## Guides

- [CLAUDE.md too long or over the limit: how long it should be, and how to split it](https://minniai.com/learn/claude-md-too-long)
- [Where is Claude Code memory stored? Every file and folder](https://minniai.com/learn/claude-code-memory-directory)
- [Best Claude Code plugins to reduce token usage, compared](https://minniai.com/learn/tools-to-reduce-claude-code-token-usage)

## Licence

Source-available under the MinniMemoryMCP License in `LICENSE`. It is free for personal use.
Use at work or for a business is allowed only with a MinniMemoryAgent agreement with Minni AI
Corp., which includes MinniMemoryMCP. There is no separate MinniMemoryMCP license to buy. Write
to admin@minniai.com. You may
read the source, but you may not change it, share copies of it or reverse engineer it. Versions
1.6.4 and earlier were released under the Apache License, Version 2.0, and those copies keep it
(`NOTICE` and `LICENSE-APACHE-2.0`). Third-party code bundled in `server/` is listed with
its licences in `THIRD_PARTY_NOTICES.md`.

Copyright 2026 Minni AI Corp. Source-available under the MinniMemoryMCP License.
