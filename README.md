# Cortya

Bring a team of AI models into the tool you already use. The Cortya API lets Claude Code, another MCP client, or your own program put a question to several AI models and get their answers side by side, or one verdict after they have voted on each other's claims.

**Access is by invitation. To ask for one, write to hello@cortya.com.** There are ten built-in teams with expert roles (`product`, `exec`, `debug`, `review`, `writing`, `research`, `sales`, `marketing`, `security`, `career`), and you can save your own teams and roles over REST.

This repository is the public home of Cortya: releases, documentation, the roadmap and feedback. Development happens in a private repository.

- Website: https://cortya.com
- New here? What it is and when a team is worth it: https://cortya.com/docs/api/start/
- Set it up with your assistant: tell Claude Code "Set up Cortya for me using https://cortya.com/setup.md"
- API reference: https://cortya.com/docs/api/
- OpenAPI description: https://cortya.com/docs/api/openapi.json
- Teams, and when to use each: https://cortya.com/teams/
- Roadmap: [docs/roadmap.md](docs/roadmap.md)
- Feedback and bug reports: https://cortya.com/feedback/ (issues here are public; for anything private, write to hello@cortya.com)
- Privacy notice: https://cortya.com/privacy/ and terms: https://cortya.com/terms/

Binaries published here are built by Cortya's release pipeline and are the only supported way to get the app. Nothing in this repository is hand-edited source code.

## The API

With an account and a key from the console:

```sh
claude mcp add --transport http cortya https://api.cortya.com/mcp --header "Authorization: Bearer <key>"
```

- `ask`: 2 to 5 answers to the same question, side by side.
- `deliberate`: three seats answer and vote on each other's claims, then a chair writes a verdict that keeps the disagreement. With `team`, a team's roles fill the seats; `list_teams` lists the teams.
- `get_run` fetches a run that is still working; `status` shows what you can still spend.

Programs can use REST at `https://api.cortya.com/v1` with the same key: start, read, list and cancel runs, check status, and save your own teams and roles. Your runs and spend, with a CSV file, are at https://console.cortya.com/account/runs. See the [REST reference](https://cortya.com/docs/api/rest/), with examples in curl, Python and TypeScript.

Each `ask`, `deliberate` and REST run spends money from your Cortya balance. Cortya does not store or log your questions or the answers; [data handling](https://cortya.com/docs/api/#data) says what is kept and where the content goes.

## The desktop app

A terminal with an Ensemble of AI models built in. **It is no longer developed or maintained.** The last releases are for Windows x64, macOS (Apple silicon) and Linux (x86-64). The Windows build is not code-signed, so SmartScreen warns; the macOS app is signed with a Developer ID and notarized by Apple; Linux packages are checked with the signed checksum list.

<details>
<summary>What the app does</summary>

- A terminal built on the Ghostty engine (libghostty-vt) with real keyboard, mouse, selection across scrollback and clipboard handling.
- Several sessions per window, with a sidebar showing live agent status, cost and limits.
- Built-in Claude Code integration: status line and a production safety guard, with no settings files to edit.
- Themes from other terminals: `cortya theme import` takes a Ghostty theme file or an iTerm2 `.itermcolors` file (readability-checked), and every theme is selectable from the command palette. Ctrl+click opens links programs mark with OSC 8, asking first when the text differs from the target.
- AI connections: `cortya ai add` stores your own Anthropic, OpenAI, xAI, Perplexity, Gemini, Mistral, DeepSeek, Groq, OpenRouter or OpenAI-compatible (including local) API key in the Windows credential store, tied to its address, with per-run, per-connection and monthly spend limits and `cortya ai test` / `ledger`. `cortya ask a,b` sends one prompt to several of them at once (Chorus). In the window, Ctrl+Shift+A shows the answers side by side, one column per engine with its time and cost, when the window is wide enough (Left and Right switch between side by side and stacked).
- Profiles: named shells with their own program, colors and folder, started from the palette or `cortya-ctl new --profile`, and remembered by name across restarts.
- Output triggers (watch for phrases, flash the taskbar), broadcast input to all panes on screen, and a quick-window global hotkey.
- Configuration guide and commands: https://cortya.com/docs/configuration/ explains, for people and for AI assistants, how to open Settings, where the config file is, every keyboard shortcut and every setting with its values and default (generated from the app itself; also as plain text, `config-schema.json` and `llms.txt`). `cortya config --schema | --paths | --get KEY | --set KEY VALUE | --unset KEY` read and change settings with the same checks as the Settings page (a bad value, an unknown key or a locked setting is refused and nothing changes), and a running Cortya applies edits to its config files within a couple of seconds.
- Built-in help: `cortya --help` (where Settings and the palette are, every command, the guide link) and `cortya --version`; the palette has "Help: keyboard shortcuts" and "Help: configuration guide", and Settings has a Configuration guide row on the General and Keys tabs.
- Theme picker with live preview: the palette command "Themes: preview and choose" (or Settings > Appearance > Choose a theme) shows each theme on the window as you move the highlight; Enter keeps it, Esc puts back the one you had.
- `cortya update --rollback [VERSION] [--dry-run]`: go back to an older release; the installer is downloaded from the release page, checked against the SHA-256 published on cortya.com, and refused while another Cortya window is open (Windows installer installs).
- `cortya doctor [--json]`: a read-only report of the setup (config problems, font, the shell new sessions start, which scripting switches are on, update settings) that changes nothing, never reads AI keys and exits with 1 when it finds a problem.
- Guides on cortya.com at /docs/: how to configure Cortya and how to script it (the scripting guide is generated from the project's own document), each also as plain text for AI assistants, listed in /llms.txt.
- Feedback: https://cortya.com/feedback/ explains how to request a feature, vote on ideas (GitHub Discussions), report a bug (issue forms that ask for the steps and your version) and report a vulnerability privately. Accepted ideas carry a public status (considering, planned, building, shipped). In the app, the palette entry "Help: request a feature or report a bug" and a Settings > General row open that page with your version and operating system filled into the form link; nothing is sent by Cortya itself.
- Window opacity: the setting `window.opacity` (0.3 to 1.0) makes the whole window, text included, see-through; it applies at once and is in the Settings Appearance tab.
- Windows notifications: when a long command finishes or a watched phrase appears while Cortya is not the window in front, a Windows notification appears as well as the taskbar flash (setting `notifications.toast`, on by default).
- Select a command's output: Alt+click on any finished command's output selects all of it, and Ctrl+Alt+O selects the last one (then copy as usual).
- The window reopens where you left it (position, size, maximized) if that place is still on a connected monitor.
- Shell integration (PowerShell): jump between prompts (Ctrl+Shift+Up/Down), copy the last command's output (Ctrl+Shift+O), and a taskbar flash plus note when a long command finishes in the background.
- Text size per session (Ctrl+Shift+Plus and Minus change the session you are in), prompt marks in cmd.exe as in the other shells, and a Settings page that works from the keyboard alone (Home, End, Page Up, Page Down move through a long tab).
- Pane polish: drag dividers with the mouse, drag the sidebar's edge to resize it (saved as `sidebar.width`; a locked width stays put), Alt+Shift+Z zooms a pane, and split arrangements come back with session restore.
- Splits: several panes in one window, each with its own session (Alt+Shift+Plus / Minus to split, Alt+Arrows to move, Alt+Shift+Arrows to resize); the sidebar still lists every session.
- Session restore: Cortya remembers which sessions were open and their folders (and nothing else) and offers to reopen them as new shells at the next start (`sessions.restore`: ask, auto or off).
- Scripting (on by default, limited to listing and switching sessions; can be turned off): `cortya-ctl` lists and drives sessions over a private, token-protected pipe; each capability (switch, read screen text, close, send input) is its own setting. See [docs/scripting.md](docs/scripting.md).
- Other agent CLIs (Codex CLI, Gemini CLI, Aider, opencode, Goose) appear in the sidebar while they run (status only; Claude Code keeps its full status).
- Settings page (Ctrl+comma, or "Settings" in the palette): tabs for General, Appearance, Keys, Sessions, AI, Agents, Scripting, Updates and Account, and one search across every setting. Each shows its value and whether it is the default, yours, your team's or your administrator's. Switches, choices, numbers, text, keys and lists change in place, apply live and are saved safely to the same config file you can edit by hand. The Updates and Account tabs show the live state.
- Command palette (Ctrl+Shift+P): every command with its key, and settings you can flip or choose without editing a file (applied live, saved safely), plus About and Updates pages.
- Themes: dark, light and high-contrast, following the Windows light/dark setting, plus your own theme files (refused if too hard to read).
- Find in scrollback (Ctrl+Shift+F), Ctrl+click on links, and confirmation before closing a running program or pasting several lines into a shell that would run them.
- Symbols, CJK and emoji from fallback fonts; input method (IME) support.
- Portable, layered configuration with export and import, an optional administrator-managed settings file whose settings are enforced, and a read-only Account panel (`cortya account`).
- AI connections in the window: the Settings AI tab (Ctrl+comma) lists your connections and adds, tests, changes the model or role of, replaces the key of, and removes them, with the key typed hidden and kept only in the credential store.
- Your own signed-in Claude Code as an engine, with no key: `cortya ai add NAME --provider claude-code` (or the Settings AI tab). It runs on your computer with its tools off and answers in text only, counts against your own plan, and Cortya never sees its sign-in.
- AI roles: mark an AI connection as a Voice, Counterpoint or Chair and ask a Counterpoint to look for what is wrong with the Voices' answers (command line; a second opinion, not proof). `cortya open <folder>` starts Cortya in a folder (it can only choose a folder, never a command); the installer has an unticked option to register `cortya://` links for your user so other programs can open a folder in Cortya this way. Quorum and Conduct (0.40.0, command line): `cortya quorum NAMES --chair NAME` has the Voices answer, then each Voice reviews the others' answers without knowing who wrote them and gives each a verdict (APPROVE, REVISE or REJECT; anything unreadable counts as unknown, never as approval), Cortya counts the tally itself, and the Chair writes a report of agreement, disagreement and confidence; `cortya conduct NAMES --chair NAME --turns N` runs a capped discussion (at most 8 turns and 4 participants, each turn seeing only the topic, a rolling summary and the latest messages) with roles you set and a Chair's conclusion. Both stop before a dollar budget you set (default $0.50) is passed, and `cortya ai verdicts` shows how each reviewer has voted so you can see whether it ever disagrees. Names, the Chair, the budget, answer length, turns, roles and the verdict list are ordinary settings (Settings > AI, `cortya config`, the config file, a team base file or an administrator's managed file, which can lock them); only connection names are stored there, never keys. The guide is at https://cortya.com/docs/ensemble/. They are new and need your own real use to judge whether they give better answers.
- Quorum from the window (0.45.0): the command palette's "Ask AI: Quorum" asks the Voices in `ensemble.voices`, has each review the others' answers without names, counts the verdicts itself and shows a Chair's report (`ensemble.chair`, or the one connection with the chair role), after a review step that shows every recipient, the worst-case cost and any secret-looking text. It stops before passing `ensemble.budget_cents`. Conduct is still command line only.
- Work styles for personas (0.97.0): `cortya persona style ID --pace N --people N --steady N --precision N` (1 to 10, or a percentage) nudges a role's 30 traits by four plain dials, shows exactly which traits change first, saves only with `--apply`, and `--reset` undoes it; `cortya persona style list` shows the dials and five example styles. Your own numbers only: no questionnaire, no assessment content, no vendor names.
- Point-and-click Settings (0.96.0): in the guided view the Settings page is cards with sections down the left, a switch, drop-down, Change button or Open button on each, a dot and a Reset on anything you changed, a note on what your team or administrator locked, one search across every section and the mouse wheel to scroll. Everything still works from the keyboard, and the terminal-style view keeps the same page as a list.
- No-setup first run (0.95.0): a new install makes the Projects and Items folders and turns memory on in a default folder in your home folder (unless your team locked it), the welcome tour says where they are, the palette has Folders: where Cortya keeps things, and Settings: save a copy of my settings to a file / use the saved copy (shows what would change before applying; a team's locked settings always win).
- Saved workspaces (0.94.0): the command palette has Workspace: save the open sessions as... (their folders, names and split layout), Workspace: open NAME (adds its sessions, closes nothing) and Workspace: delete NAME. Nothing a program printed is saved.
- Attention and timeline (0.93.0): the command palette has Sessions: what needs you (what asked for you while you were elsewhere, and where every session stands) and Session timeline (the commands a session ran, newest first, ok or failed).
- Ask AI about output (0.92.0): the hover chip also has an Ask AI button, and the palette has Ask AI: about the last command's output. The output is attached as labelled data, the question is pre-filled, and the review step shows who receives it, how much, any secrets found and the most it can cost before anything is sent.
- Command output (0.91.0): hover the output of a command (needs the shell marks Cortya adds) and a Copy output chip appears at its top right; one click copies just that output.
- Live Deliberate (0.100.0): in the window a Deliberate shows the AIs answering, the claims and every vote as it arrives (a symbol and a word in each cell), marks a changed vote, and shows Rivalry and banter; `ui.reduce_motion` turns movement off.
- Files with a question (0.99.0, in the window 0.99.1): drop a file on the window or paste a picture with Ctrl+V, or `--attach FILE` on `cortya ask`, `quorum` and `deliberate` sends pictures, PDFs and text or code files; the review lists each file and who receives it, pictures lose location and camera details, and the cost includes pictures and pages.
- Rivalry (0.90.0): `ensemble.rivalry` (standard, competitive, adversarial; `--rivalry` for one run) makes the AIs in a Deliberate compete or look for flaws in each other's answers. Every disagreement must name a specific flaw, and the verdict says which look real and which look like the role talking. It is always shown: a chip on the Deliberate page, a banner in the review step and at the top of the verdict. `ensemble.banter` (off by default) adds short, work-safe, non-political AI-humour asides in their own Corridor chatter section, filtered in code and never part of the verdict.
- Terminal selection and links (0.89.0): selecting text with the mouse copies it (on by default, with a short Copied note; `terminal.copy_on_select` turns it off), and Ctrl+click opens folders and file paths that exist as well as web addresses. Documents, pictures and source files open in their usual program; programs and scripts are only shown in their folder, never started.
- Deliberate tab and Verdict page (0.88.0): in the guided experience the left rail has a Deliberate tab next to Home (Home still shows separate answers side by side). The Verdict page shows each AI's own answer first, then the verdict with a confidence bar, for and against, the strongest case against it, a grid of who agreed with what, who changed their mind, and what nobody checked.
- A run on a managed plan shows what is left of it next to the cost ceiling, and a reached limit is reported as such (0.133.0).
- Depth is an easy mode (0.132.0): when Cortya picks the AIs, quick, standard and thorough also pick each one's model; the review step shows them.
- New terminals open straight into Cortya chat; set "New terminals start in" to shell for your computer's own shell (0.131.0).
- Pictures and PDFs can be attached to a Conduct as well (0.130.0): each participant sees them on its first turn, the Chair for the conclusion.
- Work styles from the window (0.129.0): in the role picker, press S on a row with a role to choose an example style; it nudges the role's traits for you only.
- Project setup guide (0.128.0): cortya kit list, show and check say what a game, website, data or marketing project needs and what this computer has; nothing is installed.
- Settings > Account shows your managed connection's spend as a bar, warns at 80% and at the limit, and refreshes from the console (0.127.0).
- Settings > Appearance shows a live preview of the theme, font, size and opacity as you change them (0.126.0).
- Nothing is shortened without saying so: an AI answer that stopped at its length limit is marked, and so is a long selection sent to an AI (0.125.0).
- Share saves every part of a report, in full, as pictures (one or more pages), a complete PDF, a Word document or a web page; long AI answers are no longer cut off (0.124.0).
- cortya console: connect this computer to the Cortya console with a code, for managed AI connections with a spending limit (0.123.0).
- Attach a file chip on the guided home and a folder chooser for the Projects and Memory folder settings, using the system's own windows (0.122.0).
- cortya integration: the Integration Library, 38 outside services with their steps to get a key, also at cortya.com/integrations/ (0.121.0).
- cortya mcp add: tool servers (MCP) for the terminal agent, each asked about before it starts (0.120.0).
- cortya ai export / import: move connections and keys to a new computer in one passphrase-locked file (0.119.0).
- Too-long questions are refused with a plain explanation instead of being cut silently (0.118.1).
- cortya chat /attach FILE; the ready-made roles now differ from each other (catalog version 3) (0.118.0).
- Long Ensemble claims and vote reasons end cleanly instead of mid-word (0.117.1).
- cortya setup: a first-run walk-through to connect your first AI (pick a provider, key page, add, test, spending limits) (0.117.0).
- Share saves a full written report as a web page (the question, how it was run, each AI, the votes with reasons, the case against, the banter and the verdict) as well as the picture (0.116.0).
- The terminal agent can use other programs on Windows through the accessibility interface, asking per program, never driving terminals or password managers (0.115.0).
- Banter colours are one per AI in every report view (0.114.1).
- Prompt Dictionary: 48 starting prompts in 13 categories (video, music, media, learning, business, creative writing and more), with categories and search on the website (0.114.0).
- The terminal agent can use a web browser (Chrome, Edge, Chromium or Brave, own profile, nothing to install in your browser) (0.113.0).
- cortya exec for scripts and CI (no questions, JSON lines), sessions and build --continue (0.112.0).
- Team Build flow: cortya build --team, the team plans, one Builder builds, the team reviews, a failing test beats any approval (0.111.0).
- Terminal agent, first release: cortya build, one AI builds in your folder with tools, a safety policy, undo and a log (0.110.0).
- cortya chat drops text pasted after the first line, so it can never answer a send-it question (0.109.1).
- cortya chat: Cortya inside your terminal, with the Ensemble drawn live in colour (0.109.0).
- Conversation view and banter exchange: the whole run as a thread, and the AIs can reply to each other's asides (0.108.0).
- Sharing keeps the question out of the file name and PDF title when it is left off the card (0.107.1).
- Share a report (0.107.0): choose what goes on a card (question, verdict, votes, case against, banter lines), preview it, and save it as a PNG or PDF; nothing is uploaded.
- The writing box (0.106.1) works with the mouse: click, drag to select, double and triple click, right-click copy or paste, selection keys; typing redraws faster.
- Report views (0.106.0): the Ensemble report has Summary (default), Detail and Full tabs; the banter shows as speech bubbles in Detail and is kept in saved runs.
- Live view with more life (0.105.0): AIs glow, lines between them show real agreement (green) or disagreement (dashed amber) with counts, messages travel while they read each other, votes land with a ripple, a header counts settled claims, and banter shows in speech bubbles.
- One front page (0.104.0): Home and the Ensemble page are one; the Mode chip under the prompt box switches between Chorus and Deliberate, and the Depth and Rivalry chips show when Deliberate is chosen.
- Recent (0.103.0): an earlier Deliberate opens as its real report page, and runs can be archived or sent to the Trash for 30 days (A, D, R, U, Space); archived and trashed runs stay out of what the AIs see as memory.
- The Ensemble (0.102.0): the multi-AI experience is called the Ensemble; Chorus, Quorum, Conduct and Deliberate are its modes, a finished run is an Ensemble report, and `cortya ensemble [quorum|deliberate|conduct]` is the general command.
- Deliberate (0.87.0): `cortya deliberate`, or Ask AI: Deliberate in the palette. The AIs answer on their own, then read each other's answers and vote on the key claims, one argues the other side, and the Chair writes a verdict with the case against it. `ensemble.deliberate_depth` sets how many rounds. Agreement is not proof, and the page says so.
- Items page (0.86.1): in the guided experience Items in the left rail opens its own page listing everything saved in the project (documents, tables, scripts, data, other files), newest first, with size and kept versions; items the last answers proposed are at the top until you save them. The technical experience keeps the side panel.
- Recent, inbox and Conduct (0.86.0): in the guided experience Recent lists your latest questions (ask one again, or open the answers) instead of terminal sessions, and the memory inbox and the Conduct discussion are drawn with buttons.
- Screen readers (0.85.0): the guided screens, the rail and the terminal are described to Narrator, NVDA, VoiceOver and Orca as named buttons, a text box and text in reading order; checked through Windows UI Automation, not yet heard by a person. The home page's rollout guide link works.
- No session list in guided (0.84.3): the guided sidebar is the rail only; the terminal session list stays in the technical experience, and Open terminal leads to your sessions.
- Open terminal (0.84.2): in the guided experience the left rail ends with an Open terminal item instead of a two-way switch; the technical experience keeps the Guided / Terminal switch in its sidebar.
- One switch (0.84.1): the guided home no longer repeats the Guided / Terminal switch; the one at the bottom of the sidebar stays on every screen.
- Input methods (0.84.0): text composed with an input method (Chinese, Japanese, Korean and others) goes to the page that is open, including the guided home box, where the composition shows underlined at the caret.
- Friendlier first run (0.83.0): the welcome tour, What's new and the one-time start choice (Ask the AIs, or A terminal) are clickable screens, and the older starting prompts ask 4 questions instead of up to 8.
- Items and projects, point and click (0.82.0): in the guided experience the created-items page (a card per item with Save, Preview, Save all, Open folder) and the project picker (a card per project and a New project card) are screens you can click.
- Review and answers, point and click (0.81.0): in the guided experience the review step (who receives your question, the most it can cost, warnings first and in full) and the answers page (a card per AI, side by side or stacked) are screens with buttons and mouse-wheel scrolling; the keys work as before.
- A left rail (0.80.0): in the guided experience the sidebar starts with Home, Projects, Items, Recent and Settings, one click each, with the current project named above them; your sessions stay below it.
- Mouse and a visible switch (0.79.0): the guided home works with the mouse (click a starting prompt, the box, the send arrow, a chip or a recent item), and a Guided / Terminal switch at the top right of the home and at the bottom of the sidebar changes the experience in one click.
- A new look for the guided home (0.78.0): a proportional font, a large rounded input with a send button, soft shadows, icons and cards that highlight under the pointer, in the website colors. Still keyboard-driven.
- Logo and icon colors (0.77.1): the logo, app icon and favicon use the same warm ember palette as the app and cortya.com (amber on warm near-black); the shape of the mark is unchanged.
- App colors match the website (0.77.0): the automatic theme uses the same warm ember palette as cortya.com (amber accent, teal second color), with a matching, readability-checked 16-color terminal palette.
- Guided home fixes (0.76.1): switching to the guided experience opens the home at once, Ctrl+Shift+A brings it back, a starting prompt's questions show on the home, and its starting prompts are everyday work.
- A new cortya.com (0.76.0): the home page leads with asking several AIs and keeping what they make, with a picture of the guided home and sections for teams and safety.
- Memory v2 (0.75.0): pin a note or never send it (`cortya memory mark`), save where you left off (press L on answers), let the AI suggest notes that wait in an inbox until you accept them (Memory: review suggestions), and see which notes went with each run (Memory: what went with the last runs).
- Easier team rollout (0.74.0): a rollout guide in the managed-settings page, plain-language Amazon Bedrock error messages, and `cortya ai list` shows when each key was stored (`ai.key_warn_days` warns when one is old).
- A side panel for created items (0.73.0): palette > Items: show or hide the side panel lists the items the last answers proposed and the ones you saved, beside the terminal; answers can be longer while items are on.
- A drawn guided home (0.72.0): a greeting, a large rounded input, chips, and cards for starting prompts and recent created items, in your theme's colours. Keyboard first; the terminal is unchanged.
- Created items from a Quorum (0.71.0): the Chair's and each Voice's documents, tables and scripts are listed on the answers page (press I), each read on its own.
- A friendlier guided home (0.70.0): "What should we work on?", your project, starting prompts with their category, and your recent created items. The terminal is unchanged.
- Created items and follow-ups (0.69.0): ask the AI to make a document, table or script and review it on the answers page (press I): preview, save into your project's `items/` folder (or `Cortya/Items`), earlier versions are kept, nothing is run. Press F to follow up on an answer. Setting: Created items (`items.mode`; on automatically with the guided experience). Listed from the side-by-side (Chorus) page; a Quorum too since 0.71.0.
- Amazon Bedrock (0.68.0): add a connection with an Amazon Bedrock API key and a region (`cortya ai add NAME --provider bedrock --region us-east-1 --model ID`, or Settings > AI). The key is sent only to AWS: the address is built from the region and anything else is refused. Text answers only; not yet tried by us with a live account key.
- Guided start and projects (0.67.0): set `ui.experience` to `guided` (Settings, General; a new install is asked once, an administrator can set it for a team) and Cortya opens on a box to ask the Ensemble with starting prompts under it, the terminal one Esc away. Projects: `cortya project new NAME | list | open | path | close` or the palette; a project is a folder with `memory/`, `items/` and `sessions/`, its notes go with Ensemble questions and its runs are journaled there. Guide at https://cortya.com/docs/experience/.
- Durable memory (0.66.0): `cortya memory init` (or Memory in the command palette) makes a folder of plain markdown notes, readable in any editor including Obsidian, that Ensemble journals each run to and reads from. The start of your Hot note and the best-matching notes go with a question, listed in the review step first (`--no-memory` or `memory.use_in_runs` turns it off); AI suggestions wait in an inbox until you accept them; `private: true` keeps a note out. Settings `memory.folder`, `memory.journal`, `memory.use_in_runs`; guide at https://cortya.com/docs/memory/.
- Command history (0.65.0, Ctrl+Shift+H): the shell integration (PowerShell, bash, zsh, fish) records each command with its exit code; search them across all open sessions (or only the failed ones), and Enter puts the one you pick on the prompt without running it. Copy last command is Ctrl+Alt+C; `cortya-ctl history <id>` lists a session's commands. The history lives in memory only, per session, and is gone when the session closes.
- Quick switcher (0.64.0, Ctrl+Shift+K): jump to a session, open a recent folder in a new session, or start a profile from one box.
- Welcome tour on first run and a What's new page after an update (0.63.0, `welcome.show`; both in the palette).
- tmux reconnects by itself (0.62.0, `tmux.reconnect`): a dropped connection is retried up to 5 times and the session's panes come back as fresh tabs.
- Font picker (0.61.0): Settings > Appearance lists every monospace font installed on your computer, on Windows too.
- tmux windows as tabs (0.60.0): every tmux pane is a tab, new windows appear by themselves, renames follow, and closing a tab lets go without killing the pane.
- Suggested role notes (0.59.0): after a Conduct, N asks the Chair for one short lesson per role; each is shown in full and saved only if you approve it.
- Conduct in the window (0.58.1): a live discussion page with the review step first, turns shown as they happen, a pause when a participant has a real question for you (answers are checked for secrets), cut-off turns marked, and Esc to stop.
- Roles and starting prompts in the window (0.57.0): a Prompt Dictionary picker (command palette) that asks an entry's questions and opens Ask AI with the brief at the review step, and an R key in a Quorum's review step to choose each Voice's, the reviewers' and the Chair's role.
- First run in the window (0.56.0): with no connections, Ask AI opens a quick start that takes one OpenRouter key (hidden), tests it and sets up three models, so a new user can run a Chorus without typing a command.
- Conduct, more honest (0.55.1): longer turn and Chair limits so replies are not cut off, cut-off turns are marked, the Chair is told what failed so its confidence is honest, participants no longer ask questions nobody can answer, and the run header shows each persona.
- One key for many models (0.55.0): `cortya ai add NAME --provider openrouter --model vendor/model` uses OpenRouter, so one key reaches many vendors' models. Your prompts then pass through OpenRouter and the model's provider, under their terms; Cortya asks for providers that do not keep prompts. Keys held directly at each vendor still work as before.
- tmux targets (0.54.0, `tmux.target`): tmux on this computer, in WSL (`wsl`, `wsl:DISTRO`) or on another computer over your own ssh (`ssh://user@host`, key login), and a tmux line in `cortya doctor`.
- tmux (0.53.0): command palette, Attach tmux session joins a tmux session (`tmux.session_name`) as a tab with its history; closing the tab detaches and tmux keeps running. https://cortya.com/docs/tmux/
- Prompt Dictionary (0.52.0): 14 ready-made starting prompts (a Roblox game, a website, a Discord bot, a security review...) at https://cortya.com/prompts/ and in `cortya prompt list | show | run`. Cortya asks a few plain questions first, then shows, saves and copies a brief. It sends nothing itself.
- More personas (0.51.0): 22 roles in the public catalog, a reviewer role and a Chair role for Quorum (`--reviewer-persona`, `--chair-persona`), each Voice's role shown in the window's review step, and the cost bound now counts the role text. The text of roles, including your own notes, is checked for secret-looking text before anything is sent.
- Keys on every platform (0.50.0): `cortya ai keys` shows which connections have a key, where each is bound, when it was last used and this month's spend; `cortya ai rotate NAME` replaces a key (tested first, the old one is kept if the test fails); keys are typed hidden on Windows, macOS and Linux, or taken from an environment variable with `--key-env VAR`.
- Personas for Ensemble (0.49.0, `personas.enabled`, `ensemble.personas`): `cortya persona add ID` downloads a role (CTO, software architect, security engineer, QA engineer and eight more) from the public catalog at https://github.com/CortyaHQ/cortya-personas, checks it (size, SHA-256, strict format) and installs it only after showing you the whole text. `--persona NAME=ROLE` on `cortya quorum` and `cortya conduct` gives a Voice that role. Each role has 30 traits (1 to 10) you can tune for yourself with `cortya persona tune`, and notes you write; both stay on your computer. Roles do not learn on their own.
- Sessions that keep running (0.48.0, `sessions.background`, off by default): new sessions run in a small background host, so closing the window leaves them running and the next window reconnects with their screen and scrollback. Closing a session tab ends it; `cortya host --status` shows the host and `cortya host --stop` ends it and its sessions. Only your default shell is kept. The channel is private to your user with a secret token, and updates wait while it has sessions.
- Rename sessions (0.47.0): Ctrl+Shift+R (`keybindings.rename_session`) or "Rename session" in the command palette names the current session in the left panel; an empty name goes back to the automatic one. Unnamed sessions show the folder they are in (`~` for home) instead of every one saying "pwsh". Your name wins over an agent's own name for that session, is limited to 40 characters, cleaned of control characters, and comes back with session restore.
- Signed checksums, an SBOM, and in-app updates: with the installer install, Cortya downloads each new version, checks its size and SHA-256 against the values published on cortya.com and installs it quietly when you close the last window with nothing running in it (a running program is never interrupted: if something is running the update waits, unless you choose to update anyway in the close question; you can defer with `updates.apply`, skip a version with `updates.skip_version`, and go back one release with `cortya update --rollback`, Windows installer); on macOS an app in Applications and on Linux an extracted tar.gz folder update themselves the same way, after the same checks (the Apple signature on macOS, a version check of the new program on Linux), and .deb and .rpm installs are left to the package manager; after a restart Cortya offers, never automatically, to continue Claude Code conversations that were running; the window title always shows the version, and the first start after an update says so (you can choose notice-only, or turn the check off entirely).

- Settings: in the Keys tab, Enter on a binding records the key combination you press (it needs Ctrl, Alt or Win and must not already be used; Backspace restores the default). Font family is a picker over your installed fonts and font changes apply at once.

</details>

## Install and verify the app

- Download from [cortya.com/download](https://cortya.com/download/): installer or zip (the zip is portable: extract it anywhere and run it).
- Or with [Scoop](https://scoop.sh): `scoop bucket add cortya https://github.com/CortyaHQ/cortya` then `scoop install cortya`.
- Every file's SHA-256 is on the download page. Each release also has a signed checksum list and an SBOM; the signing key and the verify command are on [cortya.com/security](https://cortya.com/security/).
- Report a vulnerability privately: see [SECURITY.md](SECURITY.md).
