#!/usr/bin/env node
/* MinniMemoryMCP (c) 2026 MinniAI. Licensed under the Apache License, Version 2.0, see LICENSE. */
import { createRequire as __minniCreateRequire } from "node:module"; const require = __minniCreateRequire(import.meta.url);
import{$ as tt,$a as Ot,Aa as kt,B as Ie,C as Ae,D as U,E as de,F as Be,Ga as bt,H as Ue,I,Ia as pe,J as le,Ja as Y,K as q,Ka as fe,L as He,La as K,M as Je,Ma as V,N as ue,Na as vt,O as Ge,Qa as $t,R as ze,Ra as me,S as We,Sa as he,T as Xe,Ta as xt,U as qe,Ua as St,V as Ye,Va as Ct,W as Ke,Wa as ye,X as Ve,Xa as Mt,Y as Qe,Ya as Tt,Z as Ze,Za as H,_ as et,_a as ge,aa as ot,ab as Et,b as F,ba as nt,c as Re,d as p,da as N,db as Rt,e as De,eb as Dt,fa as rt,fb as Pt,g as A,ga as st,h as z,ha as it,i as W,ia as at,ib as jt,j as X,ja as dt,jb as Nt,k as Pe,ka as lt,kb as Lt,l as je,la as ut,lb as we,m as ne,n as re,o as se,ob as _t,p as B,q as Ne,qb as ke,r as Le,ra as ct,rb as be,s as ie,sa as pt,sb as ve,t as _e,ta as ft,tb as $e,u as Fe,ua as mt,v as ae,va as ht,wa as yt,xa as ce,ya as gt,za as wt}from"./chunks/chunk-YS44XAV2.mjs";import"./chunks/chunk-TRQ6UTDG.mjs";import{spawnSync as io}from"node:child_process";import b from"node:fs";import Jt from"node:os";import k from"node:path";import{fileURLToPath as ao}from"node:url";import{parseArgs as lo}from"node:util";import Yt from"node:fs";function Kt(t){return t.split(/\r?\n/).map(r=>r.trim()).filter(r=>r!==""&&!r.startsWith("#"))}function Ft(t){let r;try{r=Yt.readFileSync(t,"utf8")}catch{throw new I(`cannot read workload file: ${t}`)}let e=Kt(r);if(e.length===0)throw new I(`workload file has no tasks: ${t}
  one task description per line, # for comments`);return e}function Q(t){return`${t.onDemandFile}:${t.startLine}`}function Vt(t){return`${t.onDemandFile} > ${t.heading}`}function Qt(t,r){let e=F(t).flatMap(d=>z({name:d.name,file:d.file},Be(r,d.file)));return W(e,new Map(F(t).map(d=>[d.name,d.triggers])))}function It(t,r,e={}){let d=e.root?Qt(t,e.root):void 0,s=d?"section":"file",w=new Set,u=new Map,l=new Map,E=new Map;for(let o of F(t))u.set(o.name,o.tokens),l.set(o.name,o.name),E.set(o.name,o.name);if(d)for(let o of d.units)u.set(Q(o),o.tokens),l.set(Q(o),Vt(o)),E.set(Q(o),o.onDemandFile);let x=[],S=0;r.forEach((o,i)=>{let a=d?Pe(X(d,o)).map(c=>Q(c.unit)):je(t,o).filter(c=>c.score>0).map(c=>c.name);a.length===0&&S++;let f=a.filter(c=>!w.has(c));for(let c of f)w.add(c);let y=[...w].reduce((c,g)=>c+(u.get(g)??0),0);x.push({turn:i+1,task:o,opened:f.map(c=>l.get(c)??c),carried:[...w].map(c=>l.get(c)??c),compiledTokens:t.prefix.after+y,baselineTokens:t.prefix.before})});let C=x.reduce((o,i)=>o+i.compiledTokens,0),h=x.reduce((o,i)=>o+i.baselineTokens,0),M=new Set([...w].map(o=>E.get(o)??o)),L=F(t).map(o=>o.name).filter(o=>M.has(o)),R=[...w].reduce((o,i)=>o+(u.get(i)??0),0),T=t.prefix.after+R,j=t.prefix.before-T,O=h-C,n;return O>=0?(n=x.findIndex((o,i)=>x.slice(0,i+1).reduce((f,y)=>f+y.baselineTokens-y.compiledTokens,0)>=0),n=n>=0?n+1:void 0):j>0&&(n=x.length+Math.ceil(-O/j)),{unit:s,turns:x,baselineTotal:h,compiledTotal:C,saving:O,savingPct:h===0?0:O/h*100,onDemandOpened:L,onDemandNeverOpened:F(t).map(o=>o.name).filter(o=>!M.has(o)),unroutedTurns:S,steadyStatePerTurn:T,steadyStateGainPerTurn:j,breakEvenTurn:n}}function Zt(t,r){return r===0?"0.0%":`${(t/r*100).toFixed(1)}%`}function xe(t){return t>=0?`saves ${p(t)}`:`costs ${p(-t)} more`}function Se(t,r){let e=[""];return e.push(`  exact, over ${p(t.turns)} turns. No workload, no assumptions.`),e.push(""),e.push(`    original memory file      ${p(t.baselinePerTurn).padStart(8)} tokens per turn`),e.push(`    compiled always-loaded    ${p(t.compiledPerTurn).padStart(8)} tokens per turn`),e.push(`    OnDemandMemory, all of it   ${p(t.totalOnDemandTokens).padStart(8)} tokens, on demand`),e.push(""),e.push("    best case, no OnDemandMemory file ever opened"),e.push(`      ${p(t.baselineTotal)} -> ${p(t.bestCaseTotal)} tokens, ${xe(t.bestCaseSaving)} (${Zt(t.bestCaseSaving,t.baselineTotal)})`),e.push(""),e.push("    worst case, every OnDemandMemory file opened on turn 1 and carried"),e.push(`      ${p(t.baselineTotal)} -> ${p(t.worstCaseTotal)} tokens, ${xe(t.worstCaseSaving)}`),e.push(""),e.push(`    break-even: ${p(t.breakEvenCarriedTokens)} tokens of OnDemandMemory can sit in`),e.push("    context from turn 1 to the end and come out even. Past that the compiled"),e.push("    shape costs more than the file it replaced."),e.push(""),e.push(`  tokenizer: ${r}, an offline estimate`),e.push(""),e.join(`
`)}function At(t,r){let e=[""],d=t.turns.length;if(e.push(`  MODEL, not a measurement. ${p(d)} turns from the workload you supplied.`),e.push(t.unit==="section"?"  routed at section level, as recall() does: a hit carries the section, not the file.":"  routed at file level, as an agent reading a whole file the OnDemandMemory list named would."),e.push(""),e.push(`    memory tokens over the session   ${p(t.baselineTotal)} -> ${p(t.compiledTotal)}`),e.push(`    ${xe(t.saving)}${t.saving>=0?` (${t.savingPct.toFixed(1)}%)`:""}`),e.push(""),t.onDemandOpened.length>0){e.push(`    opened and carried (${t.onDemandOpened.length}):`);for(let s of t.onDemandOpened)e.push(`      ${s}`);e.push("")}if(t.onDemandNeverOpened.length>0){e.push(`    never opened (${t.onDemandNeverOpened.length}) - this is where the saving comes from:`);for(let s of t.onDemandNeverOpened)e.push(`      ${s}`);e.push("")}return e.push("    one more turn, once everything this workload opens is in context:"),e.push(`      ${p(t.steadyStatePerTurn)} vs ${p(t.turns[0]?.baselineTokens??0)} baseline, ${t.steadyStateGainPerTurn>=0?`saves ${p(t.steadyStateGainPerTurn)}`:`costs ${p(-t.steadyStateGainPerTurn)} more`} per turn`),e.push(""),t.saving<0&&t.steadyStateGainPerTurn<=0?(e.push("    this workload never breaks even. The OnDemandMemory files it opens are large enough that"),e.push("    carrying them costs more every turn than the original file did, so a longer"),e.push("    session loses more, not less. Splitting differently, or not compiling this"),e.push("    file at all, is the honest answer here."),e.push("")):t.saving<0&&t.breakEvenTurn!==void 0?(e.push(`    behind by ${p(-t.saving)} at turn ${p(t.turns.length)}, recovering ${p(t.steadyStateGainPerTurn)} per turn:`),e.push(`    breaks even around turn ${p(t.breakEvenTurn)} if nothing further opens.`),e.push("")):t.saving>=0&&t.breakEvenTurn!==void 0&&(e.push(`    ahead from turn ${p(t.breakEvenTurn)} onward.`),e.push("")),t.unroutedTurns>0&&(e.push(`    ${p(t.unroutedTurns)} of ${p(d)} turns matched no OnDemandMemory file at all.`),e.push("    Those turns are cheap here, but a real agent may have needed something and"),e.push("    not been routed to it. Check them before trusting the total."),e.push("")),e.push("  what this number is conditional on:"),e.push("    - your workload being what a real session looks like. It is your file;"),e.push("      the tool cannot tell whether it is representative."),t.unit==="section"?(e.push("    - every section recall() returns being carried for the rest of the session,"),e.push("      up to its token cap per turn. A real agent may widen with outline() or"),e.push("      read the whole file anyway.")):(e.push("    - every OnDemandMemory file whose triggers match being opened in full. A real"),e.push("      agent may read one and stop, or ignore one the list offered.")),e.push("    - memory tokens only. Reasoning, tool results and conversation are excluded"),e.push("      from both sides, so this ratio is not a session bill."),e.push(""),e.push("  For observed usage against a live agent, measure a real multi-turn session with"),e.push("  and without the compile. That is the only path allowed to call a number measured."),e.push(""),e.push(`  tokenizer: ${r}, an offline estimate`),e.push(""),e.join(`
`)}function Bt(){return["","  No workload given, so only the exact bounds above are available.","","  A session number needs a workload: a file with one task description per line,","  describing what you actually do in this repo.","","    minnimemory bench --workload tasks.txt","","  minnimemory ships no default task list on purpose. A number produced from tasks","  the tool invented for itself would say more about the tool than about your repo.",""].join(`
`)}import J from"node:fs";import P from"node:path";var eo=800,to=1200,Ut=1024*1024;function oo(t){try{let r=JSON.parse(t);if(r.type!=="user"||r.isMeta===!0||r.message?.role!=="user")return;let e=r.message.content;return typeof e=="string"?e.trim()||void 0:!Array.isArray(e)||e.some(s=>s?.type==="tool_result")?void 0:e.filter(s=>s?.type==="text"&&typeof s.text=="string").map(s=>s.text).join(`
`).trim()||void 0}catch{return}}function no(t){if(t)try{let r=J.statSync(t).size;for(let e of r>Ut?[r-Ut,0]:[0]){let d=J.openSync(t,"r"),s;try{let u=Buffer.alloc(r-e);J.readSync(d,u,0,u.length,e),s=u.toString("utf8")}finally{J.closeSync(d)}let w=s.split(`
`);for(let u=w.length-1;u>=(e>0?1:0);u--){let l=oo(w[u]);if(l)return l}}}catch{}}function ro(t,r){if(!r)return;let e=Et(P.resolve(r));if(!e)return;let d=P.resolve(t);if(ae(P.dirname(d))!==ae(P.resolve(e)))return;let s=P.basename(d);if(!(!/\.md$/i.test(s)||/^MEMORY\.md$/i.test(s)))return{root:P.resolve(e),rel:s}}function so(t){if(!t||typeof t!="object")return;let r=t,e=r.file;if(!(r.type!=="text"||!e||typeof e.content!="string"||typeof e.filePath!="string"))return t}function Ht(t){try{if(t.toolName!=="Read"||!t.filePath||!t.sessionId||t.offset!==void 0||t.limit!==void 0)return"";let r=so(t.response);if(!r||r.file.startLine>1)return"";let e=it(t.filePath)??ro(t.filePath,t.cwd);if(!e)return"";let d=J.readFileSync(P.join(e.root,e.rel),"utf8");if(Re(d)<eo)return"";let s=no(t.transcriptPath);if(!s)return"";let w=new Set(A(s)).size,u=Math.min(w,Math.max(2,Math.ceil(w/2))),l=z({name:P.basename(e.rel).replace(/\.md$/i,""),file:e.rel},d),E=X(W(l),s,l.length).map(o=>({...o.unit,score:o.score,matched:o.matched})),x=l.map(o=>new Set(A(o.content))),S=[...new Set(A(s))].filter(o=>{let i=x.filter(a=>a.has(o)).length;return i>0&&i<=Math.floor(l.length/2)});if(S.length===0)return"";let C=[],h=0;for(let o of E){let i=new Set(A(o.content));if(!(o.matched<u||!S.some(a=>i.has(a)))&&!C.some(a=>o.startLine<=a.endLine&&o.endLine>=a.startLine)){if(h+o.tokens>to&&C.length>0)break;C.push(o),h+=o.tokens}}if(C.length===0)return"";C.sort((o,i)=>o.startLine-i.startLine);let M=d.split(/\r?\n/),L=C.map(o=>`--- lines ${o.startLine}-${o.endLine} of ${M.length} ---
${M.slice(o.startLine-1,o.endLine).join(`
`)}`),R=l.filter(o=>o.kind==="section"&&o.path.length<=2&&!C.some(i=>o.startLine<=i.endLine&&o.endLine>=i.startLine)),T=[...new Map(R.map(o=>[`${o.startLine}-${o.endLine}`,`${o.path.join(" > ")} (lines ${o.startLine}-${o.endLine})`])).values()],O=`${`minnimemory: this Read shows the ${C.length} section(s) of ${e.rel} that match the current prompt.`+(T.length?` Not shown: ${T.join("; ")}. Read with offset and limit to see one.`:" Read with offset and limit to see the rest.")}

${L.join(`

`)}
`,n={...r,file:{...r.file,content:O,numLines:O.split(`
`).length,startLine:1}};return JSON.stringify({hookSpecificOutput:{hookEventName:"PostToolUse",updatedToolOutput:n}})}catch{return""}}var uo=!1,Z=`
minnimemory ${$e}  the agent memory compiler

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
                                 exit 1 at --fail-on for CI
  minnimemory apply <folder>    write what init/doctor showed: a compile, a re-apply, or
                                 "nothing to apply"
  minnimemory undo <folder>     restore the original memory files and remove .minnimemory/

more
  minnimemory                    no subcommand: serves mcp when stdin is not a terminal (how
                                 every MCP host launches it), prints this usage otherwise
  minnimemory mcp [path]        start the MCP server. Serves init/doctor/apply/undo by
                                 default; --profile full serves the seven maintainer tools
  minnimemory install            register minnimemory with the current host
  minnimemory uninstall          remove the registration and the hooks install added (four on
                                 Claude Code, two on Codex; same as install --remove); lists
                                 folders still compiled, to undo first
  minnimemory bench <folder>    what the compiled shape costs over a session
  minnimemory recall <path> <query...>
                                 recall against a compiled workspace or a manifest-less memory
                                 directory (Layout B), whichever <path> is, change nothing
  minnimemory hook               UserPromptSubmit hook (Claude Code, Codex): reads hook JSON from stdin,
                                 prints a fenced memory block to stdout, or nothing on no hit.
                                 Experimental: measured offline only, not yet in a
                                 live session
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
`;function co(){let t=["","  rule set",""];for(let r of lt)t.push(`  ${r.id.padEnd(8)}${r.severity.padEnd(6)}${r.title}`);return t.push(""),t.join(`
`)}function po(t,r){if(t===void 0)return r;if(t==="low"||t==="med"||t==="high")return t;throw new Error(`--fail-on must be one of low, med, high (got "${t}")`)}function Gt(t){return t?t.split(",").map(r=>r.trim()).filter(Boolean):[]}function fo(t,r){return t.matches.length===0?`
  no match for "${t.query}"

`:r?`${t.matches.map(e=>`${e.onDemandFile} > ${e.path.join(" > ")} (${e.tokens} tokens)`).join(`
`)}
`:`${t.matches.map(e=>`## ${e.onDemandFile} > ${e.path.join(" > ")} (lines ${e.startLine}-${e.endLine}, ${e.tokens} tokens, score ${e.score})

${e.content}`).join(`

---

`)}
`}function mo(t){return t.isTTY?"usage":"serve"}function zt(){return(t,r)=>{let e=process.platform==="win32",d=io(t,e?Qe(r):r,{encoding:"utf8",shell:e});return{code:d.status,stdout:d.stdout??"",stderr:d.stderr??"",error:d.error}}}function ho(t){if(t===void 0||t==="user")return"user";if(t==="project"||t==="local")return t;throw new Error(`--scope must be one of user, project, local (got "${t}")`)}var yo=new Set(["codex","cursor","windsurf","json"]);function go(t){try{N().noteHookRan(t)}catch{}}function Wt(t){if(t!==void 0){if(yo.has(t))return t;throw new Error(`--host must be one of codex, cursor, windsurf, json (got "${t}")`)}}function Xt(t){if(t===void 0)return;let r=Number(t);if(!Number.isInteger(r)||r<=0||r>ne)throw new Error(`--budget must be a whole number of tokens from 1 to ${ne.toLocaleString("en-US")} (got "${t}")`);return Math.floor(r)}function wo(t,r){let e;try{if(e=k.resolve(t),!b.existsSync(e)||!b.statSync(e).isDirectory())throw new U(`not a directory: ${e}`)}catch(s){return s instanceof U?(process.stderr.write(`
  error: ${s.message}

`),2):(process.stderr.write(`
  unexpected error: ${s.stack??String(s)}

`),2)}let d=r.profile??"basic";return d!=="basic"&&d!=="full"?(process.stderr.write(`
  error: --profile must be one of basic, full (got "${d}")

`),2):((async()=>{let[{StdioServerTransport:s},{createMcpServer:w}]=await Promise.all([import("./chunks/stdio-JTVU26MK.mjs"),import("./chunks/mcpServer-QUTDNWBA.mjs")]);await w(e,{profile:d,allowWrite:r["allow-write"]===!0,host:Ne()}).connect(new s)})().catch(s=>{process.stderr.write(`
  mcp server failed: ${s.message??String(s)}
`),process.exitCode=1}),0)}function ko(){let t=Tt(),r=[];if(t.length>0){r.push("still compiled (they keep working without minnimemory; to put the originals back, undo each one):");for(let d of t)r.push(`  ${Ie(d)}`)}let e=N().logsLoadsAndUsage?"the load log, the usage log, ":"";return r.push(`kept: ${k.dirname(St())} (init records, ${e}undo backups); delete it yourself once you have checked undo-backups/.`),r.push(`restart ${ie()}.`),r.join(`
`)}var bo=new Set(["init","doctor","apply","undo","bench"]);function vo(t){if(H(process.cwd()))return!0;let r=Ce(t);return fe(r)==="compiled"||he(r)!==void 0||ue(r)!==void 0}function Ce(t){let r=k.resolve(t);return b.existsSync(r)&&b.statSync(r).isFile()?k.dirname(r):r}function $o(t){if(H(process.cwd())||H(t))return;let r=Ce(t);return ue(r)?Je(r):void 0}function xo(t){let r=`minnimemory ${t} <folder>`;if(process.stdin.isTTY!==!0){process.stderr.write(`
  error: name the folder to read: ${r} (type . for the current folder)

`);return}process.stdout.write(`
  Which folder should minnimemory ${t} read? Only that folder and the folders below it are read.
  folder: `);let e=So().trim();if(e===""){process.stderr.write(`
  error: no folder given; run ${r}

`);return}return e}function So(){let t=Buffer.alloc(1),r="";for(;;){let e;try{e=b.readSync(0,t,0,1,null)}catch{break}if(e===0)break;let d=t.toString("utf8");if(d===`
`)break;d!=="\r"&&(r+=d)}return r}function Co(t){let r;try{r=lo({args:t,allowPositionals:!0,strict:!0,options:{json:{type:"boolean",default:!1},write:{type:"boolean",default:!1},force:{type:"boolean",default:!1},update:{type:"boolean",default:!1},"allow-secrets":{type:"boolean",default:!1},"episodic-json":{type:"boolean",default:!1},"allow-write":{type:"boolean",default:!1},"follow-external-imports":{type:"boolean",default:!1},"include-auto-memory":{type:"boolean",default:!1},scope:{type:"string"},"dry-run":{type:"boolean",default:!1},"auto-memory":{type:"boolean",default:!1},hook:{type:"boolean",default:!1},"no-hook":{type:"boolean",default:!1},"precise-reads":{type:"boolean",default:!1},precise:{type:"boolean",default:!1},remove:{type:"boolean",default:!1},host:{type:"string"},"host-file":{type:"string",multiple:!0},loaded:{type:"string",multiple:!0},"memory-dir":{type:"string"},"from-log":{type:"boolean",default:!1},"only-this-folder":{type:"boolean",default:!1},turns:{type:"string"},workload:{type:"string"},"whole-files":{type:"boolean",default:!1},"max-tokens":{type:"string"},headings:{type:"boolean",default:!1},dir:{type:"string"},profile:{type:"string"},plan:{type:"string"},ci:{type:"boolean",default:!1},rules:{type:"boolean",default:!1},map:{type:"boolean",default:!1},diff:{type:"string"},"fail-on":{type:"string"},budget:{type:"string"},policy:{type:"string"},only:{type:"string"},ignore:{type:"string"},help:{type:"boolean",short:"h",default:!1},version:{type:"boolean",short:"v",default:!1}}})}catch(n){let o=n.message,i=/argument is ambiguous/.test(o)?`
  (a value that starts with '-' must be written as --option=value; --budget must be positive anyway)`:"";return process.stderr.write(`
  error: ${o}${i}
${Z}`),2}let{values:e,positionals:d}=r;if(e.help)return process.stdout.write(Z),0;if(e.version)return process.stdout.write(`${$e}
`),0;if(e.rules)return process.stdout.write(co()),0;let s;if(d[0]===void 0){if(mo({isTTY:process.stdin.isTTY===!0})==="usage")return process.stdout.write(Z),0;s="mcp"}else s=d[0];let w=["include-auto-memory","follow-external-imports","auto-memory"].filter(n=>e[n]===!0);w.length>0&&process.stderr.write(`  note: ${w.map(n=>`--${n}`).join(", ")} no longer does anything: minnimemory reads only the folder you name
`);let u=d[1]===void 0?void 0:/^~($|[\\/])/.test(d[1])?K(d[1]):d[1];if(u===void 0&&typeof e["memory-dir"]=="string"&&(u=e["memory-dir"]),u===void 0&&["doctor","apply","undo"].includes(s)){let n=H(process.cwd());n&&(u=n.target??n.memoryDir??n.project)}if(u===void 0&&bo.has(s)&&(u=xo(s),u===void 0))return 2;let l=u??".";if(s!=="install"&&s!=="uninstall")if(e.host!==void 0){if(!se(e.host))return process.stderr.write(`
  error: --host must be claude or codex for ${s} (got "${e.host}")

`),2;B(e.host)}else["init","doctor","apply","undo","mcp"].includes(s)?B(_e({env:process.env,home:Jt.homedir(),cwd:process.cwd()})):B("claude");if(e.policy!==void 0&&s!=="doctor")return process.stderr.write(`
  error: --policy is a doctor option: \`minnimemory doctor <folder> --policy <file>\`

`),2;if(e.diff!==void 0&&e.diff!=="summary"&&e.diff!=="full")return process.stderr.write(`
  error: --diff takes summary or full, not "${e.diff}"

`),2;let E=e.diff,x=[...e.loaded??[],...e["host-file"]??[]].map(n=>K(n));if(e["from-log"]===!0){let n=ze(process.cwd());if(!n)return process.stderr.write(`
  error: no load log for ${process.cwd()}: open Claude Code in this folder once (install adds the hook that writes it), then run this again

`),2;for(let o of Object.keys(n.files))/\.md$/i.test(o)&&b.existsSync(o)&&x.push(k.resolve(o))}let S=typeof e["memory-dir"]=="string"?K(e["memory-dir"]):void 0;if(S&&N().generatedByHost(S))return process.stderr.write(`
  error: ${S.split(k.sep).join("/")} is Codex's own memories folder: Codex generates and rewrites it, so minnimemory lists it in the map and never compiles it. Run init on the project; Codex's AGENTS.md files are what it works on.

`),2;let h=x.length>0||S!==void 0||e["only-this-folder"]===!0?{files:[...new Set(x)],...S?{memoryDir:S}:{},source:e["from-log"]===!0&&(e.loaded??[]).length===0?"log":"terminal",...e["only-this-folder"]===!0?{onlyThisFolder:!0}:{}}:void 0,M=h||!["doctor","apply"].includes(s)?void 0:$o(l),L=h?void 0:ge(process.cwd())??ge(l)??(M?Ge(Ce(l)):void 0);M&&process.stderr.write(`  note: this machine has no init record for this project, so ${s} uses the one in the repo: ${k.relative(process.cwd(),M).split(k.sep).join("/")||M}
`);let R={cwd:process.cwd(),...h?{reported:h}:L?{reported:L}:{}},T,j;if(["init","doctor","apply","undo"].includes(s)){let n=vt(l,{reported:h});n&&(T=$t(l,n),j=k.resolve(l),l=n.dir,u=n.dir,s!=="init"&&e.json!==!0&&process.stdout.write(`
  ${T}
`))}if(s==="install"||s==="uninstall"){let n;try{n={write:e.write===!0,scope:ho(e.scope),dryRun:e["dry-run"]===!0,force:e.force===!0,host:Wt(e.host),hook:e["no-hook"]!==!0&&Ve(Wt(e.host)),preciseReads:e["precise-reads"]===!0,cliPath:process.argv[1]?Mo(process.argv[1]):void 0}}catch(c){return process.stderr.write(`
  error: ${c.message}

`),2}let o={home:Jt.homedir(),platform:process.platform,cwd:process.cwd(),configDir:Fe(),codexConfigDir:Le("codex"),...process.env.CODEX_HOME?{codexHome:process.env.CODEX_HOME}:{}},i=s==="uninstall"||e.remove===!0,a=i?n.host:void 0;se(a)&&B(a);let f=i?Ze(n,o,zt()):et(n,o,zt()),y=f.exitCode===0?process.stdout:process.stderr;return y.write(`
${f.output}
`),i&&y.write(`${ko()}

`),f.exitCode}if(s==="init"||s==="apply"){if(s==="init"&&(e.write===!0||e.update===!0))return process.stderr.write(`
  error: init never writes; use apply

`),2;let n=e.profile??"auto";if(n!=="auto"&&!De(n))return process.stderr.write(`
  error: --profile must be one of auto, none, routing, output, full (got "${n}")

`),2;let o;try{o=Xt(e.budget)}catch(g){return process.stderr.write(`
  error: ${g.message}

`),2}let i=s==="apply",a=n==="auto"?void 0:n,f=e["episodic-json"]===!0,y=[...N().commandFlags,...a?[`--profile ${a}`]:[],...f?["--episodic-json"]:[],...e["only-this-folder"]===!0?["--only-this-folder"]:[]],c={budget:o,force:e.force===!0,profileName:a,episodicJson:f,discover:R};try{if(!i){let m=b.existsSync(l)&&b.statSync(l).isFile()?k.dirname(k.resolve(l)):k.resolve(l),$;try{let _=V(l,R);_.shape==="memory-dir"&&($=_)}catch{$=void 0}let D=!$&&N().chainLoaded?tt(process.cwd(),{projectRoot:j??m}):void 0,te=D?void 0:$?Ye($):Xe(m,{machine:!1,projectRoot:m}),Me=D?ot(D):Ke(te),qt=()=>D?nt(D):qe(te);if(e.map===!0)return process.stdout.write(e.json?`${JSON.stringify(D??te,null,2)}
`:Me),0;e.json||process.stdout.write(Me),T&&!e.json&&process.stdout.write(`  ${T}

`);let G=ke(l,c);if(e.json){let _=JSON.parse(ve(G,u,y));process.stdout.write(`${JSON.stringify({map:qt(),..._},null,2)}
`)}else process.stdout.write(be(G,{color:!1,ci:e.ci===!0,target:u,flags:y,diff:E}));let oe=G.workspace.folderRoot??k.resolve(l),Te=G.workspace.claudeMemoryFolder?oe:void 0,Oe=Ct(process.cwd(),h?{...h,...h.memoryDir??Te?{memoryDir:h.memoryDir??Te}:{}}:void 0,oe);!h&&D&&Ot(process.cwd(),D.chain.map(_=>_.abs)),h&&!e.json&&process.stdout.write(Oe?`  saved what ${ie()} loads here for apply, doctor and undo: ${Oe}

`:`  could not save the locations; pass them again to apply

`);let Ee=Mt(process.cwd(),oe);return Ee&&process.stderr.write(`  ${Ee}

`),0}let g=V(l,R);if(g.shape==="memory-dir"&&!g.reported)return process.stderr.write(`
  error: apply refused: nothing reported the files Claude Code loads, so an import of this folder's files from outside it could break. Run from Claude Code (the agent passes them), or add --from-log (Claude Code's own load log for this folder), or --loaded <path> for each file. If nothing outside this folder loads it, pass --only-this-folder. Nothing was changed.

`),2;let v=kt(g,{budget:o??g.manifest?.budget,profileName:a,episodicJson:f,sortAnyway:e.force===!0});if(e.plan!==void 0&&v.plan!==e.plan)return process.stderr.write(`
  error: the plan on disk no longer matches --plan ${e.plan} (now ${v.plan}); run doctor again

`),2;if(v.verdict==="nothing")return process.stdout.write(pe(v,{write:!0})),0;if(v.verdict==="leave"&&e.force!==!0)return process.stderr.write(`
  error: ${bt(v)} (${v.before} -> ${v.after} tokens; break-even ${v.bounds.breakEvenCarriedTokens} tokens of OnDemandMemory open all session)
  Pass --force to write it anyway.

`),2;let ee=pe(v,{write:!0,target:u});return ut(v,{allowSecrets:e["allow-secrets"]===!0}),ye(He(v)),process.stdout.write(ee),0}catch(g){return g instanceof Y||g instanceof q?(process.stderr.write(`
  error: ${g.message}

`),2):(process.stderr.write(`
  unexpected error: ${g.stack??String(g)}

`),2)}}if(s==="undo")try{let n;try{n=V(l).folderRoot}catch(m){if(!(m instanceof Y))throw m}if(!n)return process.stdout.write(`
  nothing to undo

`),0;let o=he(n),i=o?void 0:xt(n),a=i?wt(n,i):!o&&me(n)?ht(n):mt(n,o);if(a.kind==="none")return!o&&me(n)?(process.stderr.write(`
  error: ${ct(n)}

`),2):(process.stdout.write(`
  nothing to undo

`),0);if(a.kind==="kept-only")return process.stderr.write(`
  error: undo has nothing left to restore here: ${yt(a.kept)}

`),2;if(a.kind==="missing-original")return process.stderr.write(`
  error: no original copy under ${re}/original/ for: ${a.files.join(", ")}.
  Backups stay on the machine that ran apply (they are gitignored), and a clone that re-applied backs up the compiled file, not the original; on a clone, the way back is git history.

`),2;let f=pt(a.plan);if(f&&e.force!==!0)return process.stderr.write(`
  error: ${f}

`),2;let y=f?ft(a.plan):void 0;gt(a.plan),ye([a.plan,...a.plan.chain??[]].flatMap(m=>m.moved??[]));let c=[a.plan,...a.plan.chain??[]],g=m=>m.operations.filter($=>$.op==="write"||$.op==="move").length,v=m=>m.operations.filter($=>$.op==="delete").length,ee=c.length===1?`
  restored ${g(a.plan)} file(s) in ${n}
`:`
  restored ${c.reduce((m,$)=>m+g($),0)} file(s) in ${c.length} folders:
`+c.map(m=>`    ${m===a.plan?n:m.root}: ${g(m)} file(s)
`).join("");return process.stdout.write(ee+`  deleted: ${c.reduce((m,$)=>m+v($),0)} path(s), ${re}/ ${a.plan.keptBackups?.length?"kept":"included"}
`+(ce(a.plan)?`  ${ce(a.plan)}
`:"")+(a.plan.left?.length?`  left in place: ${a.plan.left.join(", ")} (without manifest.json undo cannot tell which files there it wrote)
`:"")+(y?`  the files as they were before this undo are copied to ${y.split(k.sep).join("/")}
`:"")+`
`),0}catch(n){return n instanceof q?(process.stderr.write(`
  error: ${n.message}

`),2):(process.stderr.write(`
  unexpected error: ${n.stack??String(n)}

`),2)}if(s==="mcp")return uo?((async()=>{let[{StdioServerTransport:n},{createDisabledMcpServer:o,DISABLED_MESSAGE:i}]=await Promise.all([import("./chunks/stdio-JTVU26MK.mjs"),import("./chunks/mcpServer-QUTDNWBA.mjs")]);process.stderr.write(`
  mcp: ${i}

`),await o().connect(new n)})().catch(n=>{process.stderr.write(`
  mcp server failed: ${n.message??String(n)}
`),process.exitCode=1}),0):wo(l,e);if(s==="recall"){let n=d.slice(2).join(" ").trim();if(!n)return process.stderr.write(`
  error: recall needs a query: minnimemory recall <path> <query...>

`),2;let o;if(e["max-tokens"]!==void 0){let a=Number(e["max-tokens"]);if(!Number.isFinite(a)||a<=0)return process.stderr.write(`
  error: --max-tokens must be a positive number (got "${e["max-tokens"]}")

`),2;o=Math.floor(a)}let i=k.resolve(l);try{let a=fe(i),f;if(a==="compiled")f=Ue(i,de(i),n,{maxTokens:o});else if(a==="memory-dir")f=Dt(i,n,{maxTokens:o});else return process.stderr.write(`
  error: ${i} is neither a compiled workspace (.minnimemory/manifest.json) nor a manifest-less memory directory (an index file plus topic files) - nothing for recall to query

`),2;return process.stdout.write(fo(f,e.headings===!0)),0}catch(a){return a instanceof U||a instanceof Rt?(process.stderr.write(`
  error: ${a.message}

`),2):(process.stderr.write(`
  unexpected error: ${a.stack??String(a)}

`),2)}}if(s==="hook"){let n="";try{n=b.readFileSync(0,"utf8")}catch{n=""}let o;if(e["max-tokens"]!==void 0){let i=Number(e["max-tokens"]);Number.isFinite(i)&&i>0&&(o=Math.floor(i))}try{let i=we(n);go(i.cwd??process.cwd());let a=N().pollAdvice?jt(i):"",f=Nt(i,{headings:e.headings===!0,maxTokens:o,dir:e.dir}),y=[a,f].filter(c=>c!=="").join(`

`);y!==""&&process.stdout.write(`${y}
`)}catch(i){process.stderr.write(`
  hook: ${i.message??String(i)}
`)}return 0}if(s==="loaded"){let n="";try{n=b.readFileSync(0,"utf8")}catch{n=""}try{let o=JSON.parse(n);We(o),o.load_reason==="compact"&&typeof o.session_id=="string"&&Pt(o.session_id)}catch{}return 0}if(s==="read"){let n="";try{n=b.readFileSync(0,"utf8")}catch{n=""}let o=at(n);if(dt(o),e.precise===!0){let i=Ht(o);i&&process.stdout.write(`${i}
`)}return 0}if(s==="drift"){let n="";try{n=b.readFileSync(0,"utf8")}catch{n=""}try{let o=we(n),i=Lt(o);i&&process.stdout.write(`${i}
`)}catch(o){process.stderr.write(`
  drift: ${o.message??String(o)}
`)}return 0}if(s==="bench")try{let n=k.resolve(l),o=de(n),i=e.turns===void 0?50:Number(e.turns);if(!Number.isFinite(i))throw new I(`--turns must be a positive whole number (got "${e.turns}")`);let a=le(o,i);if(e.workload===void 0)return e.json===!0?(process.stdout.write(`${JSON.stringify({bounds:a,tokenizer:o.tokenizer},null,2)}
`),0):(process.stdout.write(Se(a,o.tokenizer)),process.stdout.write(Bt()),0);let f=Ft(e.workload),y=It(o,f,e["whole-files"]===!0?{}:{root:n});return e.json===!0?(process.stdout.write(`${JSON.stringify({bounds:a,model:y,tokenizer:o.tokenizer},null,2)}
`),0):(process.stdout.write(Se(a,o.tokenizer)),process.stdout.write(At(y,o.tokenizer)),0)}catch(n){return n instanceof I||n instanceof U?(process.stderr.write(`
  error: ${n.message}

`),2):(process.stderr.write(`
  unexpected error: ${n.stack??String(n)}

`),2)}if(s!=="doctor")return process.stderr.write(`
  error: unknown command "${s}"
${Z}`),2;if(!vo(l))return process.stderr.write(`
  error: run init first: doctor checks memory init has already looked at, and init has no record for this project and ${l} has not been compiled. Run \`${Ae(l)}\`.

`),2;let O;try{let n;if(e.policy!==void 0)try{n=st(e.policy)}catch(o){throw o instanceof rt?new Error(`--policy: ${o.message}`):o}O={discover:R,budget:Xt(e.budget)??n?.budgets.always_on_tokens,budgetFromPolicy:e.budget===void 0&&n?.budgets.always_on_tokens!==void 0,policy:n,failOn:po(e["fail-on"],"high"),only:Gt(e.only),ignore:Gt(e.ignore),force:e.force===!0}}catch(n){return process.stderr.write(`
  error: ${n.message}

`),2}try{let n=ke(l,O);if(e.json)process.stdout.write(`${ve(n,u)}
`);else{let o=!e.ci&&!process.env.NO_COLOR&&process.stdout.isTTY===!0;process.stdout.write(be(n,{color:o,ci:e.ci===!0,target:u,diff:E}))}return _t(n.audit.findings,n.config.failOn)}catch(n){return n instanceof Y||n instanceof q?(process.stderr.write(`
  error: ${n.message}

`),2):(process.stderr.write(`
  unexpected error: ${n.stack??String(n)}

`),2)}}function Mo(t){try{return b.realpathSync(t)}catch{return k.resolve(t)}}function To(){let t=process.argv[1];if(!t)return!1;try{return b.realpathSync(ao(import.meta.url))===b.realpathSync(t)}catch{return!1}}To()&&(process.exitCode=Co(process.argv.slice(2)));export{uo as MCP_STASHED,mo as defaultCommand,Co as main};
