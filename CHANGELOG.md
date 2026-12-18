# Changelog

Every Swarm release, newest first. Each one starts with a short summary, then the main changes, then the smaller ones. Versions follow [Semantic Versioning](https://semver.org/). Installers for every release are on [GitHub Releases](https://github.com/ra3orblade/swarm/releases).

| Version | Date | Summary |
| --- | --- | --- |
| [0.18.4](#0184--2026-12-18) | Dec 18 | Every table on fancy-grid · desktop updates download again · three zip advisories closed |
| [0.18.3](#0183--2026-11-26) | Nov 26 | A quarter of the CPU with many agents · hooks answer in 3 ms · News heading menus and AI news |
| [0.18.2](#0182--2026-10-26) | Oct 26 | The desktop updater's manifest · the Stats strip and News heading · two dependency advisories |
| [0.18.1](#0181--2026-10-24) | Oct 24 | The news as a paper · a switch for advisories |
| [0.18.0](#0180--2026-10-24) | Oct 24 | What each project runs, what of it is known-bad, what is happening around it · two new rules · `swarm security` |
| [0.17.0](#0170--2026-10-16) | Oct 16 | Codex gets the whole hook pipeline · cost by MCP, skill and subagent · CI resumes the run · signals |
| [0.16.0](#0160--2026-10-01) | Oct 1 | The guards ask by default · sandboxed runs · a reviewer on prompts · scheduled workflows |
| [0.15.1](#0151--2026-09-25) | Sep 25 | Grok's hooks · idle CPU in the desktop app · a "Waiting on you" panel · tooltips back |
| [0.15.0](#0150--2026-09-19) | Sep 19 | Rules for Codex, Gemini CLI and Cursor · OpenTelemetry export · team daemon without a clone |
| [0.14.0](#0140--2026-09-12) | Sep 12 | Swarm starts steering agents: repair loop, permission cards, rewrites, wake-ups, status line |
| [0.13.2](#0132--2026-09-04) | Sep 4 | Newest-first session log · the last React port gaps closed |
| [0.13.1](#0131--2026-09-01) | Sep 1 | A faster dashboard · a gap in the git rules closed |
| [0.13.0](#0130--2026-08-27) | Aug 27 | The dashboard is rebuilt in React and stops flickering |
| [0.12.1](#0121--2026-08-26) | Aug 26 | Clear build output from worktrees · Board fix |
| [0.12.0](#0120--2026-08-26) | Aug 26 | The Observatory is finished · security audit · rule effectiveness |
| [0.11.3](#0113--2026-08-26) | Aug 26 | The robot, redrawn |
| [0.11.2](#0112--2026-08-26) | Aug 26 | New app icon · real matrix rain |
| [0.11.1](#0111--2026-08-26) | Aug 26 | Robot logo · Provenance opens in under a second |
| [0.11.0](#0110--2026-08-26) | Aug 26 | What your agents cost you: waiting, context, provenance, A/B trials |
| [0.10.0](#0100--2026-08-24) | Aug 24 | Teams · Aider and opencode · Outcomes |
| [0.9.0](#090--2026-08-24) | Aug 24 | Agents message each other · workflows · Gemini CLI |
| [0.8.0](#080--2026-08-23) | Aug 23 | Org policy · audit log · a reviewer gate |
| [0.7.0](#070--2026-08-23) | Aug 23 | Dispatch · budgets · gates that run themselves |
| [0.6.0](#060--2026-08-23) | Aug 23 | Replay · cost per task · tasks from GitHub and Linear |
| [0.5.0](#050--2026-08-22) | Aug 22 | `swarm run` · a permission broker |
| [0.4.1](#041--2026-08-22) | Aug 22 | PRs view fix for the desktop app |
| [0.4.0](#040--2026-08-22) | Aug 22 | Rules on file edits · Incidents · managed dev servers |
| [0.3.0](#030--2026-08-22) | Aug 22 | Config · runtime resources · PRs view |
| [0.2.2](#022--2026-08-21) | Aug 21 | The npm package |
| [0.0.6](#006--2026-08-21) | Aug 21 | The first signed macOS build |

## [0.18.4] — 2026-12-18

Every table in the dashboard now runs on [fancy-grid](https://github.com/ra3orblade/fancy-grid), a data-grid package I wrote for Swarm and other projects. The 25 large grids keep their columns, widths, sorting, filters and saved layouts, but rows are now virtualised against the page scroll instead of paged, and the header stays at the top as you scroll. The nine small tables (Rules, Files, Context, Graphs, Security, News sources) use its static-table preset. The patch also fixes the desktop updater's download links, the three `zip` advisories, and the site's names in search results.

### Changes

- **The data grids are fancy-grid** (M11.16). Sorting cycles ascending → descending → off from the header; the column menu (on the caret, or right-click) hides, reorders and resizes columns and turns on a filter row. Each grid's layout is saved per grid, and a layout saved by the old grid is carried over the first time. The pager is gone: a grid is as tall as its rows and draws only the ones on screen. Numeric headers are right-aligned over their numbers. "Reset layout" is gone for now; fancy-grid's column list has no equivalent yet.
- **The small tables are fancy-grid too** (M11.17), on its static preset: no menus or sorting, selectable text, the same row heights and column shares as before. Header labels now line up with the values under them; they used to sit 12 px to the right.
- **The dashboard stylesheet is smaller.** It imports fancy-grid's grid-only stylesheet, so `dashboard.css` is 92 KB, against 106 KB with the full one.

### Fixes

- **Desktop updates download again.** The update manifest pointed at the draft release's `untagged-…` asset URLs, which 404 once the release is published, so 0.18.2 and 0.18.3 failed with *Download request failed with status: 404 Not Found*. It now uses the tag's URLs. The app reads the manifest of the latest release, so 0.18.2 and 0.18.3 can update to 0.18.4 normally.
- **Three `zip` advisories closed** (one critical, one high, one medium) by moving the desktop app to `tauri-plugin-updater` 2.14.1, which uses `zip` 9.8.2. The crate is only built for Windows. Tauri moves from 2.11 to 2.12 with it.
- **News › Sources scrolls.** The window clipped its 51 sources at the bottom, and the "add a source" field below them was out of reach.
- **The task source no longer hands out finished tasks** when a row's text contains a stray triple backtick: it used to swallow the rest of the row, status included, so `swarm_next_task` offered a ✅ task.
- **Search engines name the site Swarm**, not Vercel: the site declares its name, every page has a canonical URL and its own description, and guide titles carry the product name.

## [0.18.3] — 2026-11-26

A patch for the CPU. With several agents working, the daemon spent more than a core keeping state nobody had changed fresh, and every agent's hooks waited behind it: about a second per tool call while a dashboard was open. The same replayed load (real hook payloads at 10 per second, a dashboard attached, a 94k-turn ledger) now costs a quarter of the CPU, and hooks answer in 3 ms on average instead of 1 s. The News view also gets its heading menus and AI news.

### Fixes

- **The worktree sweep stopped re-asking git about every worktree.** Every 15 s the daemon ran up to five `git` commands for each worktree of each project, all at once: on a machine with 80 worktrees that was ~350 processes and ~16 CPU-seconds per sweep, charged to the `git` children, so it never showed as Swarm in Activity Monitor. A background listing now reuses a worktree's last answer until one of these happens:
  - its HEAD or branch moves (the listing reports them for free)
  - the main branch moves
  - an agent's hook touches a path inside it
  - five minutes pass

  Removing a worktree, gc and an explicit refresh still ask git about every worktree. Background `git` runs six at a time.
- **Spend no longer re-sums the whole history on every poll.** It was cached "until the next write", and while agents work every hook is a write, so each dashboard poll re-ran nine aggregates over every turn ever recorded and blocked the daemon. Days before today are now summed once, and only today's turns are summed per call: 116 ms → 3 ms.
- **Session totals are recomputed only for sessions that changed.** The snapshot lists 200 sessions, and each poll summed all of their turns again. Now only sessions with new turns are re-summed: 15.6 ms → 3 ms per poll.
- **The branch of a hook's working directory is read from `.git/HEAD`** instead of running `git` while the hook waits.
- **Price lookups are memoised.** Each one scanned the pricing table's thousands of keys, once per ingested turn. The reprice on every daemon start now writes only the turns whose cost changed, instead of all of them.

### Changes

- **News heading as menus.** Sources (with each site's icon, and a per-source on/off switch saved in `~/.swarm/settings.toml`), Manage sources…, Calendar, Filter, and Paper / Table, one row in the heading instead of chips, a side panel and a calendar column.
- **AI news is on by default**, with six more sources (51 built-ins). `kinds = ["vendor", "authority", "press"]` brings back security news only.
- **News reads every project's keywords** instead of following the sidebar project, which hid items without saying why. The sidebar is hidden on News, and the footnote names the filter.
- A menu held shorter than 60% of the window can scroll to its last row again. The paper's pictures are taller now that the page is full width.

## [0.18.2] — 2026-10-26

A patch for what the two security releases left behind on their own day: the desktop app could not find its next update, the Stats view's activity strip came up as an empty box, and two Dependabot alerts had fixes waiting.

### Fixes

- **The desktop app finds its updates again.** 0.18.1's `latest.json` named only the Linux platforms, so the macOS app answered *none of the fallback platforms were found* when it checked. The release workflow's three desktop legs each merged their platforms into the manifest by download → delete → upload, and the Linux and Windows legs finished a second apart, so one overwrote the other. A step after all three now rebuilds the manifest from the `.sig` assets on the release (`tools/updater-json.ts`, checked key for key against the 0.18.0 manifest) and uploads it once. The 0.18.1 manifest was repaired in place the same way, and `docs/11-desktop-signing.md` explains the race.
- **The Stats activity strip rendered as an empty bordered box.** The News month calendar used `.cal` / `.cal-grid`, the class names the strip already owned, so the strip inherited the calendar's border, padding and table layout. The calendar has its own names now; the strip is back to 53 columns.
- **The News dateline rule was too bright** on a dark ground: 2px in the full foreground colour. It is a 1px line at 35% now, in both themes.
- **The News heading's two controls** — Mark all read and Paper / Table — touched each other and differed in height. They sit in a flex row with a gap, and the button takes the segment's height.

### Dependencies

- **zod 4.6.7** in the MCP server (GHSA-mrhx-c7xc-m3w5): its tool input schemas held uncapped string arrays, the shape the advisory names; 3.x has no patched release, so the package moves to 4 and the SDK shares that one copy. Exposure was local, over stdio from the Claude Code process on the same machine.
- **rustls 0.23.46** in the desktop crate (GHSA-2mjx-qc3c-rqvc), reached through the updater's HTTP client. The third alert, glib under 0.20 on Linux, waits on Tauri's GTK bindings; the unsound path is one nothing in the app calls.

## [0.18.1] — 2026-10-24

The News view reads like a paper now, and advisories have a switch. The table News shipped with a few hours ago was a list of headlines, and nobody reads news as a list; and nobody wants to paste two TOML lines to flip one setting.

### Changes

- **News as a paper.** A dateline for each day, stuck to the top of the pane while the day scrolls, and under it the day's articles set in tiers as a front page is: the first two as heroes across the width (one alone sets with its picture beside the text), the next three as features in a row, the rest as briefs in as many columns as fit. Each card is the link to the article and a click marks it read. **Paper / Table** in the heading switches back to the table.
- **Pictures.** An article's picture comes from its feed, or — since 13 of the 27 built-in sources give a picture to no article at all — from the article's own page: the daemon reads the head of the page once for its Open Graph picture, with the same user agent as a feed read, and never asks that page again. `[security] pictures = false` keeps the daemon to the feeds; the privacy guide says what the default fetches.
- **A calendar.** A month calendar beside the items shades the days by how many articles they hold; a day narrows the paper and the table to itself, and the chip over them lets it go.
- **A newspaper icon** for News in the Guard menu, which shared the RSS glyph with Team.
- **Turn on advisories.** A button on the Advisories tab, and `swarm security advisories on|off`. It writes `~/.swarm/settings.toml`, a file the daemon owns, layered *under* `config.toml` — so a value you wrote by hand still wins, and when it does the tab names the file instead of the button. The daemon never edits `config.toml`. The TOML to paste is still there for anyone who prefers it.

## [0.18.0] — 2026-10-24

The security release. There are a lot of security incidents in the package ecosystems right now, and Swarm could watch every agent on the machine without knowing what any project actually ran. Now it reads the lockfiles, can ask OSV about the exact versions (off until you turn it on — the query is your dependency list), follows the security news that concerns that stack, tells the agent, and can dispatch the upgrade. Nothing new leaves the machine by default except the public feed reads, and `SWARM_OFFLINE=1` silences all of it.

### Changes

- **Stack: what each project runs.** The daemon reads `bun.lock`, `pnpm-lock.yaml`, `package-lock.json`, `yarn.lock`, `uv.lock`, `poetry.lock`, pinned `requirements.txt` and the `uses:` lines of the workflows under `.github` — in the project root and one level down — and re-reads a file only when it moves. Every package with its version, its scope and the manifest it came from, on the new **Stack** tab of the Security view. Local, read-only, never written back; an empty folder is an empty stack.
- **Advisories, off until you enable it.** With `[security] advisories = true` the daemon asks OSV about the exact versions every six hours and after a lockfile changes. The query carries the ecosystem, name and version of each dependency — the project's dependency list — and nothing else; the **Advisories** tab says so while it is off and gives the two lines to paste. Each hit shows the severity (the database's word, or the CVSS 3.x base score computed from the vector), the advisory, the version you run and the fixed one; a version that leaves the lockfile resolves its row. At or above `advisory_min_severity` an advisory opens a `security.advisory` incident, once per advisory and project.
- **The agent is told, and can be sent to fix it.** A session that starts in the project (or asks `swarm_context`) gets one line naming the open advisories with their fixed versions. **Upgrade** on an advisory row dispatches an agent into its own worktree on the task `sec/<package>-<fixed>`, with a prompt that names the advisory, the manifest and the package manager, asks for the gates, a commit and a pull request, and forbids unrelated changes.
- **News that concerns your stack.** A new **News** view in Guard reads a built-in list of public RSS / Atom sources every half hour — the projects' own security channels, CISA and CERT-Bund, the security press — and matches every item against the packages your projects run. The sidebar's project filter is the relevance filter: a vendor's own channel is shown whole, authorities and the press only when they name something the project runs. The keywords come from the lockfiles (products behind the packages, ecosystems, declared runtime names), not from a list you maintain. `[security] keywords` adds words; `kinds` and `feeds_off` switch built-ins off.
- **Your own sources, checked before you add them.** `[[security.feeds]]` appends to the built-ins. The **Sources** panel fetches a URL once with the same reader the daemon runs and says whether it parsed as RSS or Atom and how many items it holds — or the status and content type it got, so a 403 is told from a page that is not a feed — and gives the TOML to paste. `swarm security feeds check` does the same from the terminal and exits 1 when a configured source stops parsing.
- **Two new rules, both `ask`.** `vulnerable_install` asks before `npm i hono@4.6.3`, `pip install requests==2.19.0` and the pnpm / yarn / bun / uv / poetry forms when that exact version has a known advisory — answered from the advisory table on the machine, one local read, never the network. `secret_commit` asks before `git add .env`, a commit that names a credential file, or a `git commit` whose staged diff adds a token (AWS, GitHub, Anthropic, OpenAI, Slack, GitLab, Google, Stripe, npm, a private key block): the daemon reads `git diff --cached` at that moment and names the shape, never the value.
- **`swarm security`.** `stack`, `advisories`, `news`, `feeds ls | check`, `report` (markdown per project: stack, advisories with links, the 14-day activity scan, the news that matched) and `refresh`, each with `-p`, `--project` and `--json`. `swarm doctor` prints one `security:` line.

### Fixes

- **`swarm_context` always said "nothing to report".** `/v1/context` was registered twice and the daemon answered from the first registration — the Observatory's context-waste report, which has no text to show. One handler serves both now. Found by the test for the advisory line.
- The first real run of the news matcher turned transitive package names like `which` into keywords and matched every headline with them; keywords now come from declared runtime packages only.

## [0.17.0] — 2026-10-16

Codex, done properly, and the end of the Reach milestone. A colleague told me Swarm worked badly with Codex sessions and some of it didn't work at all, and both were true: Codex had grown the same kind of hooks Claude Code has while Swarm still installed one of them. This release gives Codex the whole pipeline, says where your spend goes by MCP server, skill and subagent, lets a workflow go back to work when CI or a reviewer says no, and lets you name patterns to watch for.

### Changes

- **Codex gets the whole hook pipeline.** `swarm install` now puts `SessionStart`, `UserPromptSubmit`, `PreToolUse`, `PermissionRequest`, `PostToolUse`, `SubagentStart`, `SubagentStop`, `Stop`, `Interrupt` and `SessionEnd` in `~/.codex/hooks.json`, and the daemon answers them the way it answers Claude Code. Codex sessions now get what they hold and the handoff at startup, permission cards on the dashboard, a heads-up when another session edited the same file (for every file an `apply_patch` touches), the repair loop on Stop, and messages from `swarm_send`. Rewrite rules hand Codex the fixed command instead of refusing the call. The status line and wake have no Codex equivalent. Run `swarm install` again, then trust the hooks once in Codex's `/hooks`.
- **Claims from Codex know which session made them.** Codex doesn't tell its MCP servers the session id, so every Codex claim was made by an anonymous "agent". The MCP server now finds its session through the Codex process it shares with the hooks, and Codex is told its session id when the session starts.
- **Cost by MCP server, skill and subagent.** The MCP view has a cost column, and a session's sidebar says where its spend went: `mcp · linear`, `skill · review`, `agent · Explore`. An MCP server gets the spend of the turns that called it, each turn split across its tool calls. A skill gets every turn that ran under it, from the `Skill` call or the `/skill` you typed until your next real prompt. A subagent gets its own turns, by type. They are views of the same spend, not slices of it. `GET /v1/cost/by` has the numbers.
- **CI and review go back into the run.** A workflow with `on_fail = "resume"` keeps watching the PR its `pr` step opened. A failed check, or a review asking for changes, resumes the task in the worktree it already holds, with the failure as the prompt, up to `max_attempts` times (default 2). Each attempt is a `dispatch` event on the Board. Running out of attempts, or an attempt that pushed nothing while CI is still red, fails the workflow with an incident. The PR is never touched.
- **Signals and an efficiency score.** `[[signals]]` in config names a pattern to watch for on every live session: a full-text query over what the session said and did, or a sequence of tool calls (`["Edit", "Bash: git push.*--force"]`). A hit opens a `signal` incident, once per session per window, and the new **Signals** view under Guard groups hits by signal and task. The same view scores recent sessions out of 100, losing points for re-reads, failed tool calls, time waiting on a person and a failed gate, and Stats shows this week's mean against last week's. It is a heuristic meant to show a trend, not to rank anyone. A session whose recent turns process more than 3× the project's median turn opens a `budget` incident.

### Fixes

- **Codex spend was 3–10% too high.** Codex writes the same token count twice when only its rate limits change, and Swarm counted the repeat as another turn. Turns are keyed on Codex's running total now, and past sessions are re-read once on upgrade so their history is corrected too (a rollout that has since been deleted keeps what was recorded).
- **Codex sessions showed as ended while you were still thinking.** Ninety seconds without a log write marked a session ended, and it stayed ended after it carried on. Codex's own turn boundaries say working or waiting now, and an interrupt shows as waiting at once.
- **A resumed Codex session stopped updating.** Codex keeps writing a resumed session into the file it started in, under that day's folder, which fell outside the window Swarm looked at after three days.
- Codex sessions have titles (the thread name Codex shows, or the first prompt), the right model on every turn, and tools under the same names as Claude Code's, so the views that count shell calls and edits count Codex's too.
- The MCP view's busiest-tools list ran its entries together (`list_issues 3save_issue 3`).

## [0.16.0] — 2026-10-01

The five rules that 0.15 shipped switched off now ask by default, after a pass that removed nearly all their false positives. Runs Swarm starts can be fenced in by the operating system, a second model can look at each permission prompt before you do, and workflows can run on a schedule: nightly gates, a review of every open PR.

> **After updating, run `swarm install` once.** It adds two Claude Code hooks (model switches and settings changes) that the rules below rely on. `swarm doctor` lists anything still missing.

### Highlights

#### The guards ask by default

`destructive_fs`, `destructive_infra`, `pipe_to_shell`, `secrets` and `config_tamper` shipped `off` in 0.15 so their hits could be watched first. Replaying two weeks of real commands (13.4k) showed most of what they would have asked about was noise: `curl … | python3 -c "…"` isn't piping a download into a shell, `rm -rf "$S"` is fine when `S` was set two words earlier, and `2>/dev/null` isn't a write to your config. Those cases are fixed: about 160 would-be prompts drop to 62, and nearly all that remain are real `.env` reads. All five now default to `ask`. Set one to `"off"` or `"deny"` under `[rules]` as before.

#### Sandboxed runs

`swarm run --sandbox`, a sandbox option in the Run drawer, or `[dispatch] sandbox = true` for every spawned run, wraps the agent in Anthropic's [sandbox-runtime](https://github.com/anthropics/sandbox-runtime) (`srt`), the same engine Claude Code's own sandbox uses. The agent can write only to its worktree, the repo's git directory, Claude Code's own state and `/tmp`, and can connect only to the model API, the hosts in `[sandbox] allowed_domains`, and the hosts this project's agents already reached (the Security view's list). Credential folders like `~/.ssh` and `~/.aws` can't be read. When the sandbox blocks something, the agent gets the error and Swarm opens a `sandbox` incident naming the path or host. `srt` is optional: install it with `npm install -g @anthropic-ai/sandbox-runtime`. A run that asks for the sandbox without it is refused, never started unfenced.

#### A reviewer on permission prompts

Set `[broker] reviewer = "advise"` and a read-only model looks at each prompt a rule raises and writes its verdict and reason on the card, so you can answer at a glance. In a repo's own `.swarm.toml` you can set `"decide"`, and the reviewer answers the prompt itself, unless you get there first. It never decides a rule your org policy locks, never answers a question meant for you, and every review is recorded.

#### Scheduled workflows

`[[schedules]]` starts a workflow on a cron. Two new steps exist for that: `gates` runs your required gates on the default branch's newest commit in a scratch worktree (never your checkout), and `review-prs` runs the review gate over each open pull request from the repo, once per push. With `post = true` it leaves its findings as a comment on the PR; it never approves or requests changes. A schedule does nothing until you run `swarm schedule arm`, and editing it disarms it, because Swarm picks up every repository a session has touched and a cloned repo shouldn't be able to start agents or comment on PRs by itself.

#### Findings become issues

The Gates view now lists **Recurring failures**: tool calls that failed three or more times across two or more sessions, which usually means something in the repo is broken. Each one, and each flaky gate, has an **Open issue** button that files it on the project's GitHub or Linear task source, labelled `swarm`, so it lands on the Board as a task. Each finding is filed once, even from two machines.

### Also new

- **Model switches outside `[models] allow` are refused** at the moment of the switch, instead of being noticed after the session was already on that model.
- **Settings changes an agent makes are caught.** When Claude Code's settings change right after the agent ran a command or edited a file, `config_tamper` opens an incident and tells the agent; set to `"deny"`, it blocks the change. Changes you make, including "don't ask again", aren't counted.
- **Waiting on you is honest.** A wait that ended because a background task finished or a subagent reported back no longer counts as you answering. Stats has a new **Waiting on you** strip with your median and longest answer time, and how many waits ended without you.
- **One row per subagent.** A delegated agent's start, finish, report and notification are a single session-log row with its runtime, tokens and tool count, and the full report a click away.

### Fixes

- Sessions that hit a rate limit showed no cost at all on Fleet, and `<synthetic>` as their model. Those notices cost nothing and no longer hide the session's real cost.

## [0.15.1] — 2026-09-25

Fixes from the week after 0.15.0. Grok CLI started running Claude Code's hooks and Swarm mistook it for Claude Code, the desktop app was burning CPU while doing nothing, and the questions your agents ask now have one place to be answered.

### Changes

- **A "Waiting on you" panel.** The dock badge counted open questions and parked permission prompts, but the only place to answer them was the asking session's own page, and most prompts expired before you got there. A **N waiting** pill now sits in the header on every view. It opens a panel with every question and permission card, answerable in place, each linked to its session. The panel opens by itself when the window comes to the front with a prompt you haven't seen. Watching now means the window has focus, not merely that it's visible, so a desktop app sitting behind your terminal no longer holds the terminal's own dialog back.

### Fixes

- **Grok CLI runs Claude Code's hooks now, and Swarm treated it as Claude Code.** Ending a Grok session hung on the Stop hook, because the wake hook long-polled in the foreground where only Claude Code runs it in the background. Active Grok sessions showed as Claude Code, and the Stop that Grok sends after SessionEnd reopened the ended session. Swarm recognises Grok's payload now, maps its tools onto the rules, and `ask` becomes `deny` there as on the other agents whose hooks can't ask.
- **The desktop app used 30–45% CPU while idle.** The active status dots pulsed by animating `box-shadow`, which repaints every frame, forever, in every view that shows one. The pulse runs on the compositor now, and `prefers-reduced-motion` turns it off. In a 5 s sample with 40 active dots, style recalculations went from 300 to 2.
- **Chart tooltips are back.** Hovering a bar, heat cell or point on Spend, Stats, Timeline, Graphs and the session turn strip showed nothing since the React rewrite. Tooltip text can include names an agent wrote, so it is rendered inert rather than as HTML.
- **Remove in Hygiene no longer blanks the list.** Removing a worktree used to drop every row in the project for several seconds and, when they came back, a different row sat where the removed one had been. The removal also blocked the daemon, so every poll and hook waited on it. The list now updates in place, the removal runs in the background, and the action buttons look like buttons.
- A release whose workflow broke after publishing to npm can be re-run to green, and deploying the website no longer tries to upload every worktree under `.claude`.

## [0.15.0] — 2026-09-19

Swarm's rules used to protect Claude Code sessions only. Now they also cover Codex, Gemini CLI and Cursor, and five new rules catch commands you can't undo. Swarm can send everything it sees to your own OpenTelemetry backend, and hosting a team no longer needs a copy of the source.

> **After updating, run `swarm install` once.** It adds the hooks for Codex and Gemini CLI, plus a new Claude Code hook that the failure hints below rely on. `swarm doctor` lists anything still missing.

### Highlights

#### Rules for Codex, Gemini CLI and Cursor

Swarm could watch six agents but only enforced its rules on one of them. `swarm install` now adds a hook to Codex and Gemini CLI, next to any hooks you already have. In Codex, approve it once with `/hooks`. Cursor was already running Swarm's Claude Code hooks, but it reports tool calls in a slightly different shape, so every call got through unchecked. Swarm reads Cursor's format now. Codex patches are checked one file at a time.

These agents can't stop and ask you from inside a hook. So a rule set to `ask` refuses the command there and tells the agent to hand it over to you. The Rules view and `swarm doctor` show which agents are covered.

#### Five rules for commands you can't undo

| Rule | What it catches |
| --- | --- |
| `destructive_fs` | `rm -rf` on `/`, `~`, `..` or anything outside the repo; `mkfs`; `dd` onto a disk |
| `destructive_infra` | `terraform destroy`, `kubectl delete ns`, `helm uninstall`, cloud deletes, SQL `DROP` and `TRUNCATE` |
| `pipe_to_shell` | a download piped straight into a shell, like `curl` into `sh` |
| `secrets` | reading, printing or copying `.env` files, keys and cloud credentials; writing key files |
| `config_tamper` | editing Claude Code's settings, `~/.swarm` or `.swarm.toml`; running `swarm uninstall` |

All five are off by default. The Security view shows what each one would have caught on your machine, so you can see whether it's worth turning on first. To enable one, set it to `"ask"` or `"deny"` under `[rules]`. If an org policy locks them, they're enforced even while the daemon is down.

#### OpenTelemetry export

Set `[otel] endpoint` and Swarm sends every session, from every agent, to your own OpenTelemetry backend. You get one trace per session, a span for each tool call and each time an agent waited on you, events for claims, incidents and gates, and metrics for tokens and cost. It uses the standard OpenTelemetry GenAI names by default, or Claude Code's own metric names with `compat = "claude-code"`. Commands and file paths are left out unless you set `include_content = true`. Nothing is lost while your collector is down, and `swarm doctor` shows whether the last export got through.

#### Host a team without cloning the repo

The team daemon now comes three ways, always the same version as the app: an npm package (`npm i -g @ra3orblade/swarm-team`), a container image (`ghcr.io/ra3orblade/swarm-teamd`), and a binary attached to every GitHub release. The app's Team panel can also download the binary for you. It shows you the license first: the team daemon is source-available under FSL-1.1-ALv2, not Apache-2.0 like the app, so it is never bundled in.

#### Answer an agent's questions from the dashboard

When Claude Code asked you a question, the dashboard used to show it as a cut-off line of JSON with Allow and Deny buttons, neither of which answers a question. Now the card shows each question with its options. You can pick one or several, or type your own answer, and the agent carries on without you going to the terminal. The session log and desktop notifications show the question in plain text too.

### Also new

- **Claude Code's own worktrees are tracked.** Sessions started with `claude --worktree`, and subagents working in an isolated worktree, now count as holding that worktree. Other sessions get asked before writing into it, and the status line shows it. Swarm never deletes these worktrees; that's up to Claude Code.
- **Help after repeated failures.** When a session runs the same failing command for the third time, Swarm tells it how the task is meant to be verified and any lesson from past incidents with that command. It only speaks once per command, and only when it has something useful to say.
- **Reminders after compaction.** Compaction wipes what Swarm told a session at startup. Swarm now sends it again afterwards (the task, lease, handoff and rules) and says it's a reminder, not new information.
- **Team settings.** Admins can change roles, remove members, revoke machines and edit the org policy from the team dashboard. *Sign and publish* signs the policy with the team's key.
- **Find teams on your network.** The Join screen lists team daemons it finds on your local network, so you don't have to type an address. The shared secret still only comes in the invite link.
- **A badge when agents are waiting.** The desktop app's dock icon shows how many agents are waiting on you. Browser tabs show the count in the title, like `(2) Swarm`. The dock badge needs this release's desktop app.
- **Formatted agent messages.** Messages in the session log now render as formatted text (lists, code blocks, tables, links) instead of raw markdown. What's New uses the same renderer.
- **The README is up to date.** It shows the current robot logo and covers the features from the last few releases.
- **A calmer Team panel.** It no longer uses the amber warning style meant for permission prompts, and its inputs match the dark theme.

### Fixes

- Sessions that ended without a clean shutdown (a closed terminal, a crash, a sleeping laptop) no longer stay listed as live forever. They're closed after six hours of silence. On one machine this cleared 11 stale sessions, the oldest from 25 days earlier.
- Messages sent to a project could be delivered to one of those dead sessions. They go to a live one now.
- Cancelled tasks (`❌`, "wontfix", Linear's *canceled* and similar) were offered to agents as ready work. They now show as **Dropped** and don't block the tasks that depend on them.
- Background task notices and messages from other sessions showed up in the session log as if you had typed them. They're labelled for what they are now.
- The team daemon's database now lives under `SWARM_HOME`, next to its settings.
- Lineage shows your newest sessions instead of older, busier ones, is drawn as a proper tree, and collapsed groups open when you click them.
- Graph tabs no longer shift sideways when you click one.

## [0.14.0] — 2026-09-12

This is the release where Swarm starts steering agents instead of only watching them. Everything below works in the Claude Code session in your own terminal, not only in runs Swarm started itself.

> **After updating, run `swarm install` once** to register the new hooks.

### Highlights

#### An agent can't finish while a required check fails

With `[gates] on_stop = "block"`, when a session in a claimed worktree tries to stop, Swarm runs the required gates first. If one fails, the session is told which gate failed and shown its output, and it keeps working. After three refusals (`max_blocks`) Swarm lets it stop and opens an incident. This is off by default, and subagents are never held back.

#### Approve permissions from the dashboard

Permission prompts from terminal sessions now also show up as cards on the dashboard, with a desktop notification. Allow or deny there and the terminal never asks. Click *Answer in terminal*, or wait 30 seconds (`[broker] interactive_wait`), and the usual prompt appears in the terminal. Swarm only holds a prompt while a dashboard is open and visible.

#### Rules that fix a command instead of blocking it

A rule can now rewrite a command rather than refuse it. `no_verify = "rewrite"` strips `--no-verify` from git commands and lets them run. `dry_run_first = "rewrite"` turns a session's first `terraform apply`, `kubectl delete` or `helm uninstall` into a dry run and allows the second. The agent is told what changed, and the Incidents view shows both versions side by side. Both are off by default.

You can also write your own rules with `[[rules.custom]]`: a regex to match, an action (`ask`, `deny`, `rewrite` or `off`), a replacement and a reason. Rewrites only apply to single, simple commands, and the result is checked against every rule again before it runs.

#### A warning when two sessions edit the same file

If another live session edited the same file in the last 15 minutes, the session is told who it was, which task and branch they're on, and to look at their changes before going further. Turn it off with `[rules] collision_context = false`, or change the window with `collision_window`.

#### Messages wake idle sessions

Messages and answers used to wait for the session's next tool call, which never came if the session was sitting idle. Now they wake it up straight away. Turn this off with `[messages] wake = false`.

#### A status line inside Claude Code

`swarm install --statusline` adds a status line to every session:

```
Opus · ctx 42% · $1.23 · 5h 24% · 7d 41% │ M12.2 41m · 2 incidents · waiting on you
```

On the left: model, context used, cost, and plan usage. On the right: the task you're working on, time left on its lease, open incidents and unread messages. It's opt-in because it replaces Claude Code's default footer, and it never overwrites a status line you set yourself.

#### Plan usage on the Spend view

If you're on a Pro or Max plan, Spend now shows your 5-hour and 7-day usage windows: how much you've used, when each resets, and whether you'll hit the limit first at your current pace. `[budget] window_warn_at = 0.8` opens an incident at 80%. The numbers come from Claude Code's own status line; Swarm never contacts Anthropic.

#### Host or join a team from the app

The new **Team** panel can start a team daemon on this machine and give you an invite link. A teammate pastes the link into **Join a team** and they're in. It also shows sync status, this machine's identity and a Leave button.

#### Codify, then apply

Codify is back on the Incidents view, with a new **Apply → PR** button. It writes the lesson into your `CLAUDE.md` and the rule into `.swarm.toml` on a new branch and opens a pull request. Your main checkout is never touched.

### Changes

- The desktop app now always runs its own daemon instead of borrowing one that's already running. Borrowing meant it could end up showing an old dashboard from a development copy. It still uses port 7777 when it's free, and the daemon stops when the app quits or crashes.

### Fixes

- Codex and Gemini sessions stopped updating after Swarm first read them. They update for the whole session now, and Codex turns are no longer counted twice. Thanks to @roy-tong for finding and fixing this (#145).
- Linux has an AppImage again, and it updates itself from inside the app. `.deb` and `.rpm` installs now tell you to update through your package manager.
- Joining a team with the wrong shared secret looked like it worked and then silently failed. It shows an error now.

## [0.13.2] — 2026-09-04

A small release that closes the last gaps left by the move to React.

### Changes

- **The session log shows the newest entries first.** New rows appear at the top. If you scroll down to read older ones, the row you're reading stays in place as new ones arrive.

### Fixes

- I compared every view against the old dashboard pixel by pixel and restored the ten things lost in the rewrite. Among them: the session sidebar's cost chart, messages and pending questions; rounded chips; branch columns wide enough for long names; the robot in empty views; and the Board's layout toggles.
- The range buttons on Spend, Stats and Timeline show which range is selected again.
- **Settings…** is back in the project menu, so you can change a project's name, icon, colour and pinned state.
- Dragging pinned projects to reorder them works in the desktop app, and the rows slide out of the way as you drag.
- The session page has even spacing on every side.

## [0.13.1] — 2026-09-01

Mostly speed, plus one real hole in the git rules.

### Security

- **`git -C <path>` got past every git rule.** Adding any of git's global options before the command (`-C`, `--git-dir`, `--work-tree`, `-c`) meant the rules didn't recognise it, so `git -C /another/worktree reset --hard` went through. The rules understand these options now. `pkill --full` and `killall` also count as pattern kills.

### Faster

- The dashboard no longer downloads about 195 KB of state every five seconds. It asks whether anything changed and only downloads when something has.
- The dashboard loads one copy of React instead of two: 549 KB of JavaScript instead of 737 KB.
- The session list builds ten times faster on a large history (111 ms down to 11 ms).
- The Outcomes view could hang for minutes on first load. It now checks projects in parallel and gives up on a stuck request after 20 seconds.
- The website's Downloads section no longer goes blank when GitHub rate-limits a visitor. It reads from a cached endpoint instead.

### Fixes

- The **+** in the sidebar is a menu again, with the folder browser behind it. Typing a folder that doesn't exist now tells you so.
- Pinned projects can be dragged to reorder again.
- The sidebar can be resized by dragging its edge. Double-click to reset.
- **Open on GitHub** works in the desktop app.
- Clicking a project in the sidebar while a session is open now takes you to that project.
- Badges in tables sit on the same line as the text around them.

## [0.13.0] — 2026-08-27

The dashboard is rebuilt in React. It looks the same, but it no longer flickers. The old version rebuilt the whole page every five seconds, even when nothing had changed. Now only the parts that changed are updated, so your sort order, column widths and open menus stay put.

Nothing moved: every view, column and action is where it was.

### Changes

- Long tables show 25 rows per page, and remember the page size you pick.
- The ⌘K palette, theme switching, zoom, desktop notifications, What's New, update prompts and the feedback link are all back after the rewrite.

### Fixes

- A stray horizontal scrollbar appeared under every wide table.
- In the desktop app, the logo sat under the macOS window buttons and the window couldn't be dragged.
- The sidebar lost its padding, border and background.
- The Trials view crashed every time you opened it.
- A task list from GitHub or Linear could look empty while it was still loading, and errors like `gh not installed` were hidden. The Board now always says whether the list is loading, empty, missing or failing, and why.
- Branch names are shown in monospace again.
- Copy works in the desktop app again.

## [0.12.1] — 2026-08-26

> **If you're on 0.12.0, update.** Its Board view was blank.

This release also makes the Hygiene view actually free up disk space. It had been reporting 50 GB held by 32 worktrees on my machine while offering nothing to reclaim.

### Highlights

#### Clear build output

31 of those 50 GB were `node_modules`, Rust's `target` and `dist` folders, all things a rebuild creates again. Hygiene now measures build output per worktree and offers to clear it. This isn't the same as removing a worktree: the checkout, the branch and any uncommitted work all stay. Swarm won't clear the main checkout, a worktree someone has claimed, or one with a live session in it, because a build may be running there.

### Changes

- Branches merged with a squash now show as merged. Before, they stayed "Clean" forever.
- The worktree table shows which project each worktree belongs to.
- A worktree counts as stale after two days instead of seven. It still never offers anything with uncommitted or unpushed work. On my machine this went from offering nothing to 8 worktrees and 1.7 GB.
- Small visual fixes: task cards are outlined instead of striped, badges match everywhere, and inline icons are centred on their text.

### Fixes

- The Board was blank in 0.12.0.
- Copy didn't work in the desktop app. It works now, and if it ever can't copy, it shows you the text selected instead of pretending it worked.
- Error reports in the desktop app were missing the error message.

## [0.12.0] — 2026-08-26

The Observatory is finished. This release adds its last five views, and the dashboard now tells you when something breaks instead of quietly showing an old screen.

Two things turned out differently from the plan. The plan was to treat repeated tool patterns as a sign an agent is stuck. But `Read → Edit → Read → Edit` is what healthy agents do all day, so a repeat only counts when the calls are failing. The plan also called for deadlock detection on resources. Deadlocks can't happen here, because a second agent asking for a claimed resource is refused rather than made to wait. What can happen is two agents each wanting what the other holds, so Swarm now records that.

### Highlights

#### Tool transitions

Which tool an agent reaches for after which, shown as a grid rather than a tangle of arrows. On my machine: 10,198 transitions across 62 sessions, 6,881 of them `Bash → Bash`.

#### File heat

Where the fleet's attention goes: the most-touched files and folders, and how much of that was re-reading. Mine is 55% re-reads. It also looks for files that several sessions keep re-reading but rarely edit, since whatever they keep working out belongs in `CLAUDE.md`.

#### Resource holding

Claims, ports, leases and processes in one picture, with who holds each. A resource counts as orphaned when the session that took it has ended. Refused requests are now recorded, so you can see where agents compete.

#### Security audit

The hosts your agents contacted, the packages they installed and the credential files they opened. It only observes and blocks nothing. It's a lint, not a sandbox: a disguised command won't match, and a comment that mentions `.env` will.

#### Rule effectiveness

Whether a rule is working or just getting in the way. A rule that fires once is doing its job. One that fires forty times on the same kind of command means either the habit or the rule should change. Swarm also records when your rules change, so from now on you can compare before and after.

#### Error screen

When a view crashes, the dashboard shows the error with a copyable report and a pre-filled GitHub issue link. The report contains the version, view, error and recent failed requests, and no session contents, paths or titles. Nothing is sent unless you send it.

### Fixes

- If the dashboard updated but the daemon didn't restart, the page now says so and offers to restart it, instead of spinning forever.
- Light mode's green had turned olive. It's green again.
- Badges no longer look squashed, and the project icon lines up with its row.
- Tables that spread three or four numbers across the whole screen are lists now.

## [0.11.3] — 2026-08-26

A proper robot.

- **The robot is redrawn**, larger and with more detail: a bevelled head, ear pods, a chest screen, segmented arms and claws. The pixels come straight from the reference art, and every shade is derived from the brand green, so the whole drawing recolours from one value.
- **Icons use just the head.** A whole robot is too busy at icon size. Below 128 px an even simpler head takes over.
- **Small icons are crisp.** Pixels now always land on whole screen pixels, so the eyes come out the same size.
- **The macOS icon follows Apple's grid**, so it's no longer larger than its neighbours in the Dock.
- **The robot has no holes.** Gaps between the head and neck and at the shoulders are filled.

## [0.11.2] — 2026-08-26

Two things 0.11.1 promised and didn't deliver.

- **The desktop app icon is the robot.** 0.11.1 changed the logo everywhere except the app itself. All seventeen app icons are now generated from the same drawing.
- **The website's hero animation is real matrix rain:** streams of characters falling at different speeds and depths, with a bright leading character. It pauses when it's off screen and doesn't run at all if you've asked your system for reduced motion.

## [0.11.1] — 2026-08-26

Mostly the look of the thing, plus one page that was really slow.

- **The robot is the logo** in the dashboard, on the website and in browser tabs. The dashboard logo now follows your light or dark theme.
- **Matrix rain on the website.**
- **Provenance opens in 0.7 seconds instead of 8.9.** It used to ask GitHub about every project before showing anything. Now it shows what it knows straight away and fills in pull request status a moment later.
- **The landing page says what Swarm does for you**, with the config syntax moved to the docs.

## [0.11.0] — 2026-08-26

Swarm could already tell you what your agents did. This release is about what they cost you: in money, in time spent waiting on you, in context burned re-reading the same file, and in work that shipped with nothing tying it to a ticket.

I pointed the new Provenance view at my own machine and found 22 branches that had shipped with no task behind them. One was a merged pull request that took $255 and 16 agent sessions. I had no idea it existed.

### Highlights

#### Waiting on you

Agents spend real time waiting for a person: a permission prompt, a question, a notification. Now that's measured. Fleet shows a *Waiting 12m* badge with the reason, and Stats breaks it down by kind.

#### Where your context goes

What fills each agent's context window, broken down by tool. The waste is re-reading: reading a file once is work, reading it ten times means nine copies spent on forgetting. One of my sessions spent 11% of its window re-reading the same diff.

#### MCP server health

Which MCP servers are slow, which fail, and how long agents waited on each.

#### Flaky gates

A gate is flaky when it gives both answers for the same task. Gates also record how long they take now.

#### Machine hygiene

What your agents left behind: processes still holding ports, dead entries, and merged worktrees still taking up disk. It only offers to remove things with no uncommitted or unpushed work.

#### Session lineage

Who started whom, who messaged whom and who picked up whose task, as a graph. Large groups of subagents fold into a single pill you can click open.

#### Provenance

Follow any piece of work back from merge to pull request, branch, session, claim and ticket. It works from both ends, which is how it finds work that shipped without a ticket.

#### A/B trials

Give one task to several models at once and compare cost, time, gate results and how much each changed. A model only wins if it finished and passed every gate. Each model works in its own worktree.

### Fixes

- Long branch names no longer run over the badge next to them.
- The Board showed 20 incidents when there were 57.
- The header now shows which view you're on.
- Opening a menu no longer highlights a second row as if it were selected.
- Large numbers are no longer cut short when there's room to show them.
- The ⋯ button stays put when you click it.
- Pixel art is visible in light mode.
- Replay's Prev and Next buttons no longer move while you click them.
- The transcript no longer wastes a third of every row on a timestamp and a repeated label.
- After an upgrade, your browser could keep running the old dashboard, which is why What's New sometimes showed the previous release's notes. Dashboard files are now served so that can't happen.

### Notes

- The database upgrades itself on first start. `swarm doctor` shows the schema version.
- Two things are left out on purpose: how many tokens your MCP tool definitions cost, and how much of the window the system prompt takes. Swarm can't see either, so it doesn't guess.

## [0.10.0] — 2026-08-24

Swarm grows past one laptop. A self-hosted team daemon gives a group one shared view of machines, claims and spend, while every laptop stays local-first and keeps working offline. Two more agents are supported, for six in total.

### Highlights

#### The team daemon

`swarm-teamd` is a separate service you host yourself. Each machine sends it activity, spend totals and claims. Transcript text is only sent if a machine opts in, and always after your redaction rules. Updates queue up locally and send when the team daemon is reachable, so being offline never slows an agent down. See the [teams guide](https://getswarm.vercel.app/docs/11-teams).

This one package is source-available under the [FSL-1.1-ALv2](https://github.com/ra3orblade/swarm/blob/main/packages/team/LICENSE.md) license and becomes Apache-2.0 after two years. Everything else is, and stays, Apache-2.0.

#### Sign in

`swarm login` signs you in to the team daemon through your identity provider, or with a shared token for smaller setups. The first person to sign in becomes admin; roles are viewer, developer and admin. `swarm install --config-url <url>` sets up a new machine in one step.

#### Team-wide claims

A task claimed on one machine is claimed for the whole team. Anyone else who tries is told who has it, for example `alice@her-laptop`. When offline, claims fall back to local only.

#### The team dashboard

Machines, active claims, and spend by project, person, machine and day, updated live.

#### Signed org policy

An admin publishes the org's rules once, and every machine checks the signature before installing them. A policy that's been tampered with is reported and never applied.

#### Team budgets

Daily and monthly limits per org, person or project, handled the same way as local budgets: a warning, a prompt before spending, or stopping runs. Spend can be exported monthly by person, machine, model or ticket.

### Also new

- **Model allow-list.** `[models] allow = ["claude-*"]` stops runs from using other models. An interactive session on a different model gets flagged but isn't interrupted.
- **Aider and opencode support.** Sessions, turns, tokens and cost now show up for six agents: Claude Code, Codex, Grok, Gemini CLI, Aider and opencode.
- **Outcomes.** Did the agent's work survive? Branches are traced to pull requests and marked merged or reverted, with scorecards per model and agent: merge rate, time to merge and cost per merge.
- **Stuck badge.** Sessions caught repeating a failing command are marked **Stuck** on Fleet, with a notification. Nothing is interrupted.
- **Collision graph.** Running sessions and the files they touch. A file two sessions are both working on, with at least one writing to it, shows in red.
- **Sidebar navigation and ⌘K.** Views are grouped in a sidebar, and ⌘K searches every view, project and session.
- **Backup and restore.** `swarm backup` and `swarm restore`, Prometheus metrics on the team daemon, and a webhook that posts every incident to Slack or similar.

### Fixes

- Replay, *Resume where it died* and *Re-run* on the session page did nothing when clicked.
- The user guide covers teams, the new commands and all six agents.

### Notes

- With no team daemon and no webhook set up, nothing about your sessions leaves your machine. The [privacy page](https://getswarm.vercel.app/docs/10-privacy-and-faq) lists every optional way data can leave.
- The team daemon isn't on npm yet. Run it from a clone with `bun packages/team/src/bin.ts`.

## [0.9.0] — 2026-08-24

The agents on your machine can talk to each other and to you, and follow a workflow you define instead of hoping a prompt gets it right. Claude, Codex, Gemini and Grok are all supported now.

### Highlights

#### Agents can message each other

`swarm_send` sends a message to another session, to whoever holds a task, or to `"lead"`, your own session in the project. It's delivered on the recipient's next step, or pulled with `swarm_inbox`, exactly once. Every session page has a message thread, and there's `swarm msg send` on the command line.

#### Workflows

Define a sequence in `.swarm.toml`, such as `steps = ["implement", "gate:tests", "gate:review", "pr"]`, and start it with `swarm workflow ship <task>`. Swarm runs an agent for each step, runs the gates (only a pass moves it forward) and opens the pull request at the end. A failed step stops the workflow and opens an incident.

#### Gemini CLI support

Gemini CLI sessions show up with turns, tokens and cost like every other agent.

### Also new

- **A more useful Timeline.** Each turn is a tick, so you can see bursts of work and idle stretches. Claims have their own lane, gates show their pass/fail history, and each pinned project gets a 14-day spend chart in the sidebar.
- **`swarm demo`.** A dashboard filled with sample data that never touches your real sessions.
- **Updates that apply.** After an upgrade the dashboard offers a one-click restart.
- **A first-run guide.** An empty Fleet explains the three steps to get started instead of showing a blank table.

### Fixes

- Links in the desktop app open in your browser instead of doing nothing.
- Section buttons are small and tidy instead of shouting in capitals.

### Notes

- Windows builds come from CI as usual, but nobody tested this one by hand on Windows. Reports welcome.

## [0.8.0] — 2026-08-23

Swarm becomes something a team and a security reviewer can rely on, without giving up local-first. An org can lock the rules that matter, and they hold even when the daemon is down. Every record says who did it. Stored data can be exported and redacted. A second agent can review the first one's work. And the dashboard stopped looking like a stack of tables.

### Highlights

#### Org policy

A policy file, `~/.swarm/policy.toml`, sits under your other config files and can lock settings so they can't be changed. Attempts to change a locked setting are recorded as incidents, and `swarm doctor` shows which file set each value.

#### Tamper detection

On every session start Swarm checks that its hooks are still installed and that nothing is trying to override a locked rule or switch the guard off. Anything wrong opens an incident.

#### Locked rules hold without the daemon

If the daemon can't be reached, the hook still enforces locked rules from a local copy. Everything else lets the command through, as before.

#### An audit trail

Every record says who did it: a person, an agent, a run or the daemon. `swarm audit export` exports the audit log as JSON Lines, CSV or JSON. Audit records are kept forever by default; other events are kept for 30 days.

#### Privacy controls

Choose not to store prompts (`store_prompts = false`) or assistant replies (`store_reasoning = false`), and add your own redaction patterns. API keys and bearer tokens are always redacted.

#### A reviewer as a gate

A gate can be a code review by another Claude instance, which reads the diff and reports findings. Any serious finding fails the gate.

### Also new

- **Project settings.** Give a project a name, an emoji or image icon, a colour, and pin it.
- **A real Board.** Summary numbers at the top, tasks on a kanban board, and worktrees as tiles coloured by state.
- **Row menus.** Every row on the Board, PRs and Incidents has one menu with all its actions, with destructive ones last and asking for confirmation.
- `swarm doctor` reports the daemon version, schema version, hook coverage and policy.

### Fixes

- Temporary test repositories no longer appear as projects in the sidebar.
- Fleet's *now* column has room, and ended sessions show their last message.
- Incidents show a readable version of the command.
- Emoji no longer get cut off in the desktop app.

## [0.7.0] — 2026-08-23

Swarm can now run a task from start to finish on its own while you stay in control. New worktrees come ready to use, gates run themselves, `swarm dispatch` hands ready tasks to agents, an agent can ask you when it needs a decision, and a budget keeps the bill in check.

### Highlights

#### Dispatch

`swarm dispatch --ready` hands ready tasks to agents. Each one gets its own claim and worktree and is told to do the work, run the gates, write a handoff and open a pull request. By default two run at a time per repo; the rest wait. When a run ends, Swarm checks the gates and the pull request itself and reports the result: **done**, **gates failed**, **no PR**, **crashed** or **stopped**. Anything short of done opens an incident and keeps the claim so you can pick it up.

#### Budgets

Set a daily or weekly limit in `.swarm.toml`. At 80% you get a warning. Past 100%, Swarm can warn, ask before every edit or command, or stop all runs, depending on `on_exceed`.

#### Ask the human

An agent that needs a decision only you can make calls `swarm_ask`, optionally with suggested answers. The question appears on the session page with the options as buttons, the session shows **Asking** on Fleet, and you get a notification. Your answer reaches the agent automatically.

#### Gates that run themselves

Give a gate a command, like `[gates.tests] cmd = "bun test"`, and Swarm runs it instead of trusting the agent's word. Exit code 0 passes. Gates can also run automatically when a session ends.

#### Diff and open a pull request

Every worktree has a **Diff** button showing its changes, and a **PR** button that pushes the branch and opens a pull request filled in from the task, the handoff and the gates. You can edit it before it goes.

#### Worktrees ready to use

List files to copy into every new worktree, like `.env.local`, and a setup command like `bun install` to run in it.

### Also new

- **Run profiles.** `--profile no-edits` or `read-only` limits what a spawned agent can do.
- **`swarm_context`.** An agent can re-read what Swarm told it at startup, as of now. Codex and Gemini CLI get the Swarm tools too.
- **Worktrees without a task.** `swarm wt create` makes a worktree for a spike or a review. `swarm wt` lists them all with how far behind they are, and `swarm wt gc` cleans up merged ones.

### Fixes

- A stray "…" after the agent badge on Fleet is gone.

## [0.6.0] — 2026-08-23

The data Swarm has been collecting starts paying off. Replay what an agent did, see what each task cost, turn an incident into a rule, resume a session that died, test a rule against past activity, read your backlog from GitHub or Linear, and search everything.

### Highlights

#### Session replay

Step through a session's tool calls one by one, with the full input and output of each.

#### Cost per task

Spend now shows what each task cost, and which sessions re-read the most material.

#### Codify an incident

Turn an incident into a rule for `.swarm.toml` and a lesson for `CLAUDE.md`, both ready to copy.

#### Resume where it died

When a session in a claimed worktree pauses or ends, Swarm writes a handoff from what it did: files edited, the last test run, the last request and its last message. An ended session gets a **Resume where it died** button that starts a new run from there.

#### Try rules on past activity

**Dry-run rules** replays a project's history through the rules with the settings you choose, so you can see what would have been blocked before you turn anything on.

#### Tasks from GitHub and Linear

Read your backlog from GitHub Issues or Linear, not only from a markdown file.

### Also new

- **Desktop notifications** when a run is waiting for permission or a claim is left with unfinished work.
- **What's New** shows the release notes for the version you're running, and opens by itself after an update.
- **Check for Updates…** is in the app menu.

## [0.5.0] — 2026-08-22

Swarm doesn't just watch agents now, it starts them: in a claimed worktree, with rules on what they're allowed to do. Plus what makes an agent safe to leave alone: leases that renew themselves, gates, and a handoff the next session reads automatically.

> **After updating, run `swarm install` again.** Swarm's MCP tools were registered in the wrong place before this release.

### Highlights

#### `swarm run`

`swarm run --task login-form --prompt "…"` claims the task and starts Claude in its worktree. Send it more instructions with `swarm run send`, stop it with `swarm run stop`, and see what's running with `swarm run ls`. You can also start a run from the Board, and steer or stop it from the session page.

#### A permission broker

A run's permission requests go through the same rules as your own sessions. Blocked commands are refused with a reason, safe ones are allowed so the agent keeps moving, and anything that needs a decision shows up as an **Allow / Deny** card on the dashboard.

#### Leases that renew themselves

A session working in a claimed worktree keeps its lease alive just by working. When a lease runs out with uncommitted or unpushed work, it's marked **Orphaned** and an incident opens. Nothing is deleted.

#### Handoffs

`swarm handoff` records what's done and what's left. The next session in that worktree reads it automatically at startup, along with the lease, gates and rules.

#### Gates

Record a check against a task, such as a review or a test run, with a pass or fail and what was checked. `.swarm.toml` can require gates for every task, and the Board shows each task's status.

### Fixes

- **Swarm's MCP tools never connected.** `swarm install` wrote them to a file Claude Code ignores. Fixed; `claude mcp list` now shows Swarm as connected.
- Global rules in `~/.swarm/config.toml` now apply to runs too.

## [0.4.1] — 2026-08-22

### Fixes

- **The PRs view was empty in the desktop app.** Apps launched from the Dock can't see Homebrew's `gh` and `glab`. Swarm looks in the usual places now, and `swarm doctor` checks that they're signed in.
- Icons are centred on their text again.
- npm releases are published without a stored token.

## [0.4.0] — 2026-08-22

Rules now cover file edits, not only shell commands. Swarm can read your backlog, start and stop dev servers safely, and keep a list of incidents you can clear.

### Highlights

#### Rules on file edits

Two new rules check file edits as well as commands. `no_foreign_worktree` (on by default, set to ask) stops a session from editing inside a worktree someone else has claimed. `claim_required_to_write` (off by default) makes a repo read-only until you claim a task, which gives you your own worktree to write in.

#### Incidents

Every blocked or questioned action is listed in its own view, where you can review and acknowledge them.

#### Your backlog as a task list

Point `[tasks] source` at a markdown file with a task table, and the Board lists your tasks, `swarm tasks` prints them, and agents can ask for the next one that's ready.

#### Dev servers without collisions

`swarm serve start --name web -- npm run dev` picks a free port, starts the server and tracks it. A second server with the same name is refused, and its port is protected from other sessions. `swarm serve stop` stops only the process Swarm started, never anything matching by name.

### Also new

- Pinned projects can be reordered by dragging.
- The desktop app has a proper menu bar, with copy, paste and zoom.
- Once a month at most, the dashboard asks if you'd like to star the project on GitHub.

### Faster

- Dashboard state loads in about 15 ms instead of 600 ms.
- Hooks do far less work per call.
- Stored events are a fifth of the size. On my machine the database went from 96 MB to 27 MB.
- The session page loads new events as they arrive instead of reloading everything.

### Fixes

- Rules could lose track of a session in the middle of a long turn and leave its uncommitted work unprotected.
- `git stash drop`, `git stash clear` and `git branch -D` are treated as destructive.
- Text across the dashboard is one size larger.
- The connection light no longer stays red for 15 seconds after loading.

### Docs

- The docs say plainly that rules protect against accidents and aren't a sandbox. A determined agent can get around a blocked command. Claims and worktrees are what keep work apart.

## [0.3.0] — 2026-08-22

Rules you can configure, resources agents can hold, and one merge queue across your repos.

### Highlights

#### Config files

`~/.swarm/config.toml` for your machine, plus an optional `.swarm.toml` in any repo. A bad config file can never crash the daemon.

#### Configurable rules

Every rule can be set to `ask`, `deny` or `off` per repo. A new rule protects ports you list from being freed or killed.

#### Runtime resources

Agents can claim shared things like a dev server, database or port. Only one agent holds each at a time, and claims from processes that have died are cleaned up. A held port is protected automatically.

#### PRs view

One merge queue across GitHub and GitLab, using the `gh` and `glab` you're already signed in to. Swarm stores no tokens.

### Also new

- **Board view** for claims, worktrees, resources and incidents. Fleet shows sessions only.
- **Stats view** with activity, a calendar heatmap and streaks.
- **Sortable tables everywhere**, with resizable columns, filters and saved layouts.
- **Check for Updates…** in the desktop app.
- **The website**, [getswarm.vercel.app](https://getswarm.vercel.app), with downloads, docs and these release notes.

### Fixes

- A crashed daemon could silently switch off the rules. The hook now finds a daemon on the default port instead.
- Resource claims held by dead processes are cleaned up.
- The desktop app quits properly, and closing the window hides it the way macOS apps do.

## [0.2.2] — 2026-08-21

- Swarm is on npm: `bunx @ra3orblade/swarm setup` gets you started.
- A proper table for Fleet, a collapsible sidebar, pixel-art icons and a folder picker.
- The desktop app gets native macOS window chrome and a splash screen.
- Release builds cover every platform. Linux ships `.deb` and `.rpm`.

## [0.0.6] — 2026-08-21

The first signed and notarized macOS build. Releases are now built for macOS, Windows and Linux.

[0.15.0]: https://github.com/ra3orblade/swarm/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/ra3orblade/swarm/compare/v0.13.2...v0.14.0
[0.13.2]: https://github.com/ra3orblade/swarm/compare/v0.13.1...v0.13.2
[0.13.1]: https://github.com/ra3orblade/swarm/compare/v0.13.0...v0.13.1
[0.13.0]: https://github.com/ra3orblade/swarm/compare/v0.12.1...v0.13.0
[0.12.1]: https://github.com/ra3orblade/swarm/compare/v0.12.0...v0.12.1
[0.12.0]: https://github.com/ra3orblade/swarm/compare/v0.11.3...v0.12.0
[0.11.3]: https://github.com/ra3orblade/swarm/compare/v0.11.2...v0.11.3
[0.11.2]: https://github.com/ra3orblade/swarm/compare/v0.11.1...v0.11.2
[0.11.1]: https://github.com/ra3orblade/swarm/compare/v0.11.0...v0.11.1
[0.11.0]: https://github.com/ra3orblade/swarm/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/ra3orblade/swarm/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/ra3orblade/swarm/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/ra3orblade/swarm/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/ra3orblade/swarm/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/ra3orblade/swarm/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/ra3orblade/swarm/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/ra3orblade/swarm/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/ra3orblade/swarm/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/ra3orblade/swarm/compare/v0.2.2...v0.3.0
[0.2.2]: https://github.com/ra3orblade/swarm/compare/v0.0.6...v0.2.2
[0.0.6]: https://github.com/ra3orblade/swarm/releases/tag/v0.0.6
