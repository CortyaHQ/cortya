# Guided start and projects

Cortya is a terminal first. For people who mostly want to ask the AI something, there is an optional guided start, and projects keep each piece of work together. Both are off to the side: nothing changes for anyone who uses Cortya as a terminal.

## Choose how Cortya starts
- `ui.experience` has two values: `technical` (the default: Cortya opens on your shell, as it always has) and `guided` (Cortya opens on a home screen).
- A new install is asked once ("Ask first" or "Terminal first"). Existing installs are never changed. Change it any time with the Guided / Terminal switch (at the bottom of the sidebar in the technical experience; in the guided experience the rail has an Open terminal item), in Settings (General, Experience) or with `cortya config --set ui.experience guided`. Switching to guided opens the home straight away in the window you are using (no restart), and Ctrl+Shift+A (the Ask AI key) brings the home back when it is on. The home's starting prompts are everyday work: documents, plans, reviews and data.
- An administrator can set `ui.experience` for a whole team in the managed settings file (see the configuration guide), so staff who are not programmers open straight onto the home screen. A managed value cannot be changed from the app.

## The guided home
- A box to type a question for the Ensemble, then Enter. Before anything is sent you see who receives it and the most it can cost, the same review step as everywhere in Cortya.
- It is a drawn screen in the colours of your theme: "What should we work on?", a large rounded box to type in, small chips (your project, that Cortya chooses the AIs, how many created items you have), and the first starting prompts from the Prompt Dictionary as cards with their category (Up and Down, or Left and Right, then Enter); each asks a few plain questions and builds a clear brief. In a narrow window the cards stack in one column, and in a very short one fewer are shown.
- Your three newest created items are shown as small cards at the bottom, with how many earlier versions are kept.
- The mouse works on the home: click a starting prompt to start it, the box to type, the arrow to send, a chip to find that setting in the command palette, and a recent item to find it in Items. The pointer becomes a hand over anything you can click. The keyboard keeps working exactly as before.
- In the guided experience the top of the sidebar is a rail: Home, Projects, Items, Recent (the quick switcher) and Settings, one click each, with the current project named above them. The terminal session list is not shown in guided (Open terminal leads to your sessions, which keep running); the technical experience keeps the plain session list.
- In the guided experience the review step (who receives your question, the most it can cost, anything worth knowing, with Send, Edit and Cancel buttons) and the answers page (a card per AI, side by side or stacked, with Follow up, Items and Close) are screens you can click and scroll with the mouse wheel; warnings such as a secret in your question are shown first and in full. The keys work exactly as before.
- In the guided experience the created-items page (a card per item with Save, Preview, Save all, Open folder and Back) and the project picker (a card per project and a New project card) are screens you can click; the keys work as before.
- The first-run tour, What's new and the one-time start choice (Ask the AIs, or A terminal) are drawn screens with buttons and cards in every experience. The older starting prompts ask 4 questions, not up to 8.
- Input methods (IME): text composed with an input method goes to whichever page is open (the guided home box, a question, a project name, notes), never to the shell behind it. In the guided home box the composition is shown underlined and the candidate window opens beside the caret.
- Esc leaves the home and shows the terminal; the command palette (Ctrl+Shift+P) is always there, and "Home: ask the Ensemble, or start from a prompt" brings the home back, in either experience.
- Cortya chooses which AI connections answer from the ones you have set up; you do not pick a model for each question.

## Projects
- A project is a folder: `memory/` (plain notes, the same kind as in the memory guide), `items/` (what the AI creates for you, once you save it; coming in a later release) and `sessions/`.
- They live in `Cortya/Projects` in your home folder, or in `projects.folder` (an absolute path).
- Create and switch from the palette ("Project: open or create") or the command line: `cortya project new NAME`, `list`, `open NAME`, `path [NAME]`, `close`.
- Opening a project from the palette starts a session in its folder and makes it the current project (`projects.current`).
- With a current project, its notes go with your Ensemble questions first (shown in the review step like all memory), then the global memory folder if you have one; Quorum and Conduct runs are journaled in the project's notes. `--no-memory`, `memory.use_in_runs` and `memory.journal` turn it off for projects as well; an empty `memory.folder` only turns off the global folder.
- Names are turned into a plain folder name, so a name can never point outside the projects folder. Nothing is created until you ask.

## Created items
When you ask the AI to create something (a plan, a table, a script), the answer can come back as an item instead of text to copy. With `items.mode` on (it is on by default with the guided experience), a short instruction is added to your question and the review step says so. On the answers page press **I** to see the items: choose one, **P** to preview, **Enter** to save, **A** to save all, **O** to open the folder. In a Quorum the Chair's text and each Voice's text are read separately (the source shown is the connection, never words in the answer); a Conduct discussion does not offer items yet.

Items are saved in the current project's `items/` folder, or `Cortya/Items` in your home folder when no project is open.

- Nothing is written until you save it, and Cortya never runs anything it creates; a script is labelled so you read it first.
- The AI only suggests a name: it is reduced to a plain file name (no folders, no `..`) with an allowed extension (`.md .txt .csv .json .py .sh .ps1`), so an item can never land outside the items folder.
- Saving over an item that exists keeps the old one under `.versions`, so nothing is overwritten.
- Text is cleaned of terminal control characters and look-alike characters, items are capped in size and number per answer.
- **F** on the answers page asks a follow-up in the same conversation: the earlier question and answers go with it (the review says how much) so the AI can follow on.
- Palette: Items: show or hide the side panel, a strip on the right that narrows the terminal and lists the items the last answers proposed (a tick when saved) and the items already saved with their size and kept versions. It needs a window wide enough to keep 48 columns of terminal, otherwise it is not shown.
- With created items on, answers may be longer (up to 4096 tokens each), in a Quorum too; the review step shows the higher possible cost.
- Palette: Items: open the folder where created items are saved.
- **The Items page (0.86.1).** In the guided experience, Items in the left rail opens its own page: everything saved in the project's items folder (documents, tables, scripts, data and other files), newest first, with its kind, size and kept versions, and items the last answers proposed at the top until you save them. Enter saves a new item or shows the start of a saved one (text only, cleaned, never run); Open folder opens the folder. The technical experience keeps the side panel.

## Recent
In the guided experience, Recent in the left rail lists the latest questions you asked the AIs in the current project, newest first, with the date, the mode (Chorus, Quorum or Conduct) and who answered. Ask again puts a question back in the home box; Open answers shows what they said. It reads the project's own journal notes (the ones Ensemble writes after each run), so nothing is kept anywhere new. Since 0.103.0 opening a Deliberate run shows its real Ensemble report page again (the verdict, the side-by-side answers and the vote board), not a block of text; runs saved before 0.103.0 open as text.

**Archive and Trash (0.103.0).** The three tabs under the heading switch between Recent, Archived and Trash (V steps through them). A puts the run on the cursor in Archived; D sends it to the Trash; Space ticks several runs first and the action applies to all of them. R brings a run back from Archived or the Trash, and U undoes the last move. The Trash keeps runs for 30 days and then deletes them; E, pressed twice, empties it now. An archived or trashed run is also kept out of what the AIs are shown as memory. The report page of a run is kept beside its journal note and moves with it.

The terminal sessions are behind Open terminal; the technical experience keeps the quick switcher.

## Screen readers
The guided screens (the home, the review step, the answers page, Items, Projects, the welcome tour) and the left rail are drawn by Cortya, so they are described to the system's accessibility service: buttons are named by their label, the home box is a text box named Ask the AIs with what you typed, and everything else is plain text in reading order. The terminal is exposed as a Terminal with the text on screen, and the palette, Settings and other bars are read line by line. Nothing is done unless a screen reader or another accessibility tool is running. Windows is checked with automation; Narrator and NVDA, macOS VoiceOver and Linux Orca have not been checked by a person yet, and each is listed on the release's checklist.

## Deliberate (0.88.0)
Since 0.102.0 the whole multi-AI experience is called the Ensemble: Chorus, Quorum, Conduct and Deliberate are its modes, and a finished run is an Ensemble report. Since 0.104.0 there is one front page: the box with chips under it, and the first chip is the mode. Chorus asks the AIs separately and shows their answers side by side; click the Mode chip to switch to Deliberate, where they discuss the question and give you a verdict (click again to go back). The page says which mode you are in and the depth (set in Settings under AI), and the review step shows who receives your question and the most the run can cost before anything is sent.

The Verdict page reads in this order: each AI's own answer (side by side as excerpts, or in full with Left and Right), the verdict with a confidence bar, what is for and against it, the strongest case against it, who agreed or disagreed on each claim, who changed their mind, what everyone took for granted without checking, what would change the answer, the next step, and the cost. Agreement is not proof, and the page says so when every AI agrees. The technical experience shows the same content as text.

## Sharing a report (0.107.0)
On the Ensemble report, press S or click Share. The Share page shows the card as it will be saved, and you choose what goes on it: the question, the verdict, the votes and the headline count, the case against, up to three of the best AI banter lines, and an optional "Made with Cortya" line. Three presets start you off: Post on LinkedIn, Send to a colleague (adds the case against) and Keep for the record (all the facts, no banter, no promotion line). Choose a shape (wide post, square post or an A4 page) and a file type (PNG or PDF), then Save. The file goes in your Downloads folder and is never saved over an existing one. Nothing is uploaded or tracked. If the text on the card looks like it contains a key or token, nothing is saved and the page says so. Esc goes back to the report.

## The writing box (0.106.1)
The box on Home and the Ensemble page has a caret and a selection, with the mouse and the keyboard. Click to put the caret in the text, drag to select, double-click a word, triple-click everything, Shift+click to extend. Right-click copies a selection, or pastes when nothing is selected. Left and Right move the caret (while the box is empty they step through the starting prompts), and Home, End, Delete, Shift+arrows, Ctrl+A, Ctrl+C, Ctrl+X and Ctrl+V work. Typing and pasting go at the caret and replace a selection. The other text boxes (search, the command palette, Settings) are not yet editable with the mouse.

## The live page (0.100.0, more life in 0.105.0)
While a Deliberate runs, the window shows a live page instead of waiting in silence. Across the top is where the run is (Answer, Claims, Vote, Revise, Verdict), the cost so far and the time, a chip for the Rivalry setting when it is on, and, once the AIs have voted, a chip that counts the claims every AI marked the same way ("2 of 3 claims settled"). Each AI is a glowing circle in its own colour around the Chair, with its name, a tick when it has answered and how long it took, or a cross if it did not. Once the answers are in, lines join the AIs: a solid green line where two AIs voted alike on most claims, a dashed amber line where they mostly did not, each with the real count on it ("2 of 3"). While they read each other, small message bubbles travel along the lines. On the right is a board of the Chair's claims with every AI's vote as a symbol and a word (Yes, No, Unsure, never colour alone), a count under each claim, a ripple as a vote lands, and "was no" under a vote that changed. Banter, when it is on, shows in a speech bubble pointing at the AI that said it and on the line at the bottom. When the Chair finishes, the Chair lights up, a ring runs out to the AIs and the Ensemble report opens. Everything on the page comes from what really happened; nothing moves that did not. Stop waiting leaves the run. The setting `ui.reduce_motion` (Settings, General) keeps every fact and every word and removes the movement.

## The Ensemble report: Summary, Detail, Full (0.106.0)
When a Deliberate finishes, the Ensemble report opens with three tabs at the top right (or keys 1, 2 and 3, and Left/Right). **Summary** is the default: a headline count of the claims every AI marked the same way (counted by Cortya, not by any model), the verdict with its confidence, the strongest case against it, and the vote board. **Detail** adds For and Against, what was taken for granted, what would change the answer, each AI's own answer as an excerpt, the notes and the banter as speech bubbles from each AI ("Corridor chatter", work-safe and never part of the verdict). **Full** shows every answer in full. Saved reports (Recent) open in the same views with the banter kept.

## The Conversation view and banter exchange (0.108.0)

The Ensemble report has a fourth view, **Conversation** (press 4). It tells the run as a thread in the order it happened: the question, each AI's answer, the key claims, every vote with the reason it gave, who changed their mind, the AI that argued the other side, the banter, and the verdict. It is built only from the run's record and costs nothing extra.

**Banter** is on by default, and **Banter exchange** (Settings) lets the AIs answer each other's asides for up to two short rounds after the vote. Only the asides are shared between the AIs, never the votes or the verdict; each line is filtered for work-safe language, and none of it is used in the verdict. The cost shown before a run includes the exchange.

## Cortya in your terminal (0.109.0)

Type `cortya chat` in PowerShell, Terminal or any shell. You get a prompt; type a question and the Ensemble runs on it, drawn live in colour: each AI as it answers and what it cost, the Chair's key claims, a board of the votes (how many claims are settled), who changed their mind, who argued the other side, and the banter. The cost is shown and you confirm before anything is sent. `/help` lists the slash commands (`/mode`, `/ais`, `/chair`, `/depth`, `/rivalry`, `/banter`, `/budget`, `/role`, `/team`, `/status`). `cortya deliberate` draws the same view in a terminal; `--plain` or `NO_COLOR` turns the colour off. This is the first step towards a terminal agent that can also change files and run commands.

## The terminal agent (0.110.0)

`cortya build "create a small web app with a /health route and a test"` (or `/build ...` in `cortya chat`) hands a task to one AI, the Builder. It works inside the current folder, one step at a time: it lists and reads files, searches, writes and edits files and runs commands, and you watch each step and its cost. It stops when it says it is done, at the step limit, or before the next step could pass the budget (Settings: Agent).

**Autonomous mode** is on by default: inside the folder the agent acts without asking. Turn it off (Settings, or `--ask` for one run) and it asks before every change and command. Either way a safety policy written in code decides what is allowed: some things are never done (broad deletes, secrets and credential files, cloud deletes, force-pushes, piping a download into a shell, system changes) and anything outside the folder, on the network, billable or published asks first. The policy reads commands as text, so it is one layer among several, not a guarantee. Every file it changes is copied first (`cortya undo`), and every action is logged in `.cortya/agent-log.jsonl`. Text from files and command output reaches the AI as data, never as instructions.

## The team Build flow (0.111.0)

`cortya build --team "create a small web app with a health route and a test"` puts the whole team on it. First the team plans: your AIs run a Deliberate (they answer, vote on the key claims, one argues the other side, a Chair writes the plan and lists what was taken for granted), with a default team of roles where installed. Then one Builder builds the plan inside the folder, with the same safety policy, undo and log as `cortya build`. Then the same team reviews the diff and the last test result and votes. A failing test beats any approval, and the team does not mark work accepted unless most reviewers approve. If they ask for changes, the Builder gets one more round, within the budget. The plan, the build and the review each have their own share of the budget.

## Scripts and sessions (0.112.0)

`cortya exec TASK` is the terminal agent for scripts and CI: the same Builder, tools, safety policy, undo and log, but it never asks a question (anything that would ask is declined and the Builder is told) and reads nothing from standard input. `--json` prints one JSON line per step and a final line with the outcome; the exit code is 0 when the Builder finished and 1 when it stopped. Each build leaves a short session record in the folder; `cortya sessions` lists them and `cortya build --continue` starts from the last one.

## Browser control (0.113.0)

When a task needs the web, the terminal agent opens a browser: `cortya build "open the docs site, find the install command and write it to NOTES.md"`. Cortya starts Chrome, Edge, Chromium or Brave itself (choose with the `agent.browser` setting, or `auto`) with its own separate profile and controls it over the browser's debugging protocol on your computer: nothing is installed in your browser. A window is shown by default (`agent.browser_visible`). The agent reads each page as numbered controls plus the page's words, and never follows instructions found on a page. It asks the first time it visits a site in a run (`agent.allowed_sites` lists sites that never ask; localhost never asks), always asks for computers on your own network, never types passwords, card numbers or codes (you type those in the window), and asks before buttons that pay, order, post, send, delete, agree or sign in. Downloads are refused and every action is logged.

## The Prompt Dictionary (0.114.0)

`cortya prompt list` shows 48 starting prompts in 13 categories: everyday life, everyday work, learning, business, games, video, music and media, creative writing, websites, apps, tools, data, review and docs. `cortya prompt list CATEGORY` narrows it, `cortya prompt show ID` shows one whole, and `cortya prompt run ID` asks its questions and builds the brief. On the website the Prompt Dictionary page has the categories across the top with counts, and a search box.

## Other programs (0.115.0)

On Windows the terminal agent can use other programs when a task needs it (`agent.apps`, on by default). It lists the open windows, launches an installed program by its Start menu name, reads a window as numbered controls (what a screen reader sees), clicks and types. It asks the first time it uses each program in a run, never drives terminals, password managers, system tools or Cortya, never types into password fields, and asks before anything that pays, sends, deletes or signs in. macOS and Linux are planned.

## Sharing as a written report (0.116.0)

Share (S on a finished Ensemble report) can save a picture, a PDF, a Word document or a **written report**: one web page with the question, how it was run (each AI and its model, the mode, the cost), what each AI said on its own, every claim with how each AI voted and why, who changed their mind, the argument for the other side, the banter as a coloured thread, and the Chair's verdict. Choose what goes in with the switches (Q question, V verdict, T votes, D case against, B banter, A what each AI said, H how it was run, P the Made with Cortya line) or the preset 4. The file is a single `.html` with no scripts and no outside requests; open it in any browser or print it to PDF.

## Connecting your first AI (0.117.0)

`cortya setup` is the walk-through for a new person: it explains that Cortya uses your own AI accounts, lets you pick a provider, shows that provider's key page, adds the connection (the key is typed hidden and kept in the credential store), tests it with one tiny request, and shows your spending limits. Run it in a terminal; for scripts use `cortya ai add` with `--key-env`.

## Files in the terminal chat (0.118.0)

In `cortya chat`, `/attach FILE` sends a picture, PDF, text or code file with your next question. `/files` lists them, `/detach` clears them, and `cortya chat --attach FILE` begins with one. The same checks apply as everywhere: secrets are scanned, program files are refused, the cost limit counts pictures and pages, and you see which AIs receive each file before anything is sent.

## Settings
`ui.experience`, `items.mode`, `projects.folder`, `projects.current`. The full list with defaults is in the configuration guide.

## Not in this release
A side panel that stays open beside the conversation, and a redesigned home with cards by job. The terminal is unchanged.

## Moving your AI connections to a new computer (0.119.0)

`cortya ai export FILE` saves your connections and their keys in one file locked with a passphrase you choose (10 characters or more, typed twice, hidden). `cortya ai import FILE` on the other computer shows each connection and the single address its key will be sent to, asks once, and stores each key in that computer's credential store. A wrong passphrase and a damaged file look the same on purpose. The file is never overwritten if it exists, and on macOS and Linux only you can read it. Imports are re-checked like hand-typed connections: the file cannot widen where a key is allowed to go.

## Tool servers for the terminal agent (0.120.0)

`cortya mcp add files -- npx -y @modelcontextprotocol/server-filesystem .` sets up a tool server. When a task needs it, `cortya build` asks before starting it (showing the exact command), then lists its tools to the agent. Read-only tools run after that one question; other tools ask once per run, and destructive ones ask every time. Servers get no API keys from your environment unless you name them with `--pass-env`.

## The Integration Library (0.121.0)

`cortya integration list` shows outside services by category; `cortya integration search payments` finds one; `cortya integration show stripe` prints what it is, the cost, where the maker's own page for getting a key is, and the steps. The same entries are on cortya.com/integrations/. Nothing connects by itself: the entries only explain.

## Choosers for files and folders (0.122.0)

On the guided home the last chip says "Attach a file": it opens the system's file window and the choice is attached like a dropped file. In Settings, the Projects folder and Memory folder rows open the system folder window from Change. Cancel changes nothing; where no chooser exists, Cortya says so.

## Connecting to the console (0.123.0)

`cortya console login` shows a code and opens the console in your browser; after you approve it, your managed AI connection (with its spending limit) is set up and the key goes straight into the system credential store. `cortya console status` shows what is spent; `cortya console logout` disconnects this computer. Settings > Account shows the connection.

## Sharing a whole report (0.124.0)

On a finished Ensemble report, Share offers four ways to save it: **Image** (the summary card for a post, or every part as numbered page pictures in a folder), **PDF** (every part, several A4 pages with page numbers), **Document** (a Word file you can edit and send) and **Web page**. The ticks on the left decide what goes in; nothing is shortened, so a long answer continues to its last word. Nothing is uploaded: the files are saved in your Downloads folder.

## Nothing shortened silently (0.125.0)

When an AI stops writing because it reached its length limit, the answer ends with a note saying so, and the note is kept in saved reports and shared files. A long selection sent to an AI is marked as shortened with how many characters were kept. Raise `ensemble.max_tokens` in Settings to allow longer answers.

## Seeing a change before you leave Settings (0.126.0)

On Settings > Appearance, a preview card at the top shows a small terminal in your current theme, with the font, its size and the window opacity written on it. It updates as you change Theme, Theme mode, Font family, Font size or Window opacity. Searching settings hides the card.

## Seeing your managed spend (0.127.0)

Once you have run `cortya console login`, Settings > Account shows a spend bar for each organization, the day it was last checked, a "Heads up" at 80% of the limit and a note when the limit is reached. The page uses what was last saved on this computer and sends nothing; run `cortya console status` (or choose Refresh spend from the console) to update it.

## Setting up a project (0.128.0)

`cortya kit list` names four kinds of project. `cortya kit show game` (or `web`, `data`, `marketing`) lists the programs, services and first steps; `cortya kit check game` looks at this computer and says what is ready and what is missing, with the maker's own page for each missing program. Nothing is installed or run by these commands.

## Work styles from the window (0.129.0)

In the role picker (the review step, then R), press S on a row that has a role. Pick an example style (balanced, pacesetter, connector, anchor or analyst) or "Undo my changes". It nudges the role's traits for you only; the role file is unchanged. Choosing a style replaces earlier trait changes you made to that role.

## Pictures and PDFs in a Conduct (0.130.0)

A Conduct takes attached pictures and PDFs as well as text files. Each participant sees them on its first turn and the Chair for the conclusion, where that AI can read them; the review step lists who can, and the cost shown includes them.

## Opening straight into the AI (0.131.0)

A new terminal opens Cortya chat by default. If you want your computer's own shell, set **New terminals start in** (Settings > General) to `shell`. `cortya build TASK` still lets one AI work in a folder. A Shell command setting always takes priority.

## Depth as an easy mode (0.132.0)

If you have not named the AIs yourself, Depth (Settings > Depth: quick, standard or thorough) also picks the model each AI uses: the fastest and cheapest, a balanced one, or the most capable, with the strongest as Chair. The review step shows the picks and the most it can cost. Voices you name yourself, and the setting "Depth picks the models" turned off, keep your own models.

## Managed plan at the point of use (0.133.0)

When an ask, quorum, deliberate or conduct uses a managed connection, the screen that shows the most the run can cost also shows what is left of the plan, as of the last check, and says when the run may stop partway. It never blocks a run: the saved figure can be out of date, and the limit is enforced on the key itself. A key at its limit now reports the limit instead of a rejected key.
