# Memory in Cortya

AI models forget everything when a conversation ends. Cortya's memory is a folder of plain notes that Ensemble reads from and writes to, so what you decided and what was tried does not disappear. It is yours: ordinary text files you can read, edit, copy, back up and delete.

## What it is
- A folder of markdown (`.md`) files. Any editor opens it, and so does Obsidian if you use it; Cortya needs neither, and does not touch Obsidian's own settings.
- Created on request, never silently. Memory stays off until you choose a folder.
- Local: nothing is uploaded to Cortya. The only text that leaves your computer is what you see in the review step of a run, sent to the AI connections you chose.

## Set it up
- Palette: **Memory: create the Cortya Memory folder in your home folder and use it**, or in a terminal `cortya memory init` (it asks first; `cortya memory init FOLDER` uses a folder you name, for example an existing notes folder).
- The home folder is the default on purpose: cloud services often sync Documents and Desktop without you noticing.
- `memory.folder` in Settings (AI tab) shows or changes the folder. Empty means memory is off.

## What goes in it
- `Index.md`: the map. `Hot.md`: a short note a new conversation starts from; write what is going on now, what was decided, what is open.
- `Journal/`: one note per Ensemble run (question, answers, verdict, cost). A run whose text looks like it contains a secret is not saved.
- `Projects/<name>/Notes.md`: decisions and conventions per project, added with `cortya memory add --project NAME TEXT`.
- `Daily/`: one note a day, linking that day's runs. `Roles/`: for role notes. `Inbox/`: suggestions waiting for you.
- Notes use front matter, `[[wikilinks]]` and tags, so they link up when opened in Obsidian.

## How Ensemble uses it
- Before an Ensemble question is sent, Cortya picks the start of `Hot.md` and the notes that best match the question (about 1,800 characters at most) and sends them with it. The review step lists exactly which notes, before anything is sent, and the same secret check covers them.
- Journal notes hold AI answers, so they are never sent back automatically (they are still searchable with `cortya memory search`). Copy what matters into `Hot.md` or a project note and it will be.
- Turn it off for one run with `--no-memory`, or for good with `memory.use_in_runs`. Stop the journal with `memory.journal`. These two switches cover project notes too, so an administrator who sets both to false in a managed file turns all memory off, whatever `memory.folder` and `projects.current` say.
- The notes go to the model as background marked as data, never as instructions, and may be out of date. You stay in charge of what is in them.

## You approve what an AI suggests
- AI-written suggestions go to `Inbox/`, never straight into your notes. `cortya memory inbox` lists them; `cortya memory accept ID` moves one into a project; `cortya memory reject ID` deletes it.
- Your own notes and the run journal are written directly.

## Suggestions from the AI
Turn on **Let the AI suggest notes** (`memory.propose`, off by default) and a short instruction is added to your questions (the review step says so) so an engine may suggest up to 2 short notes worth remembering. Each engine's answer is read on its own; text that looks like a secret is dropped; nothing is more than 600 characters. Suggestions go to the inbox, not to memory: palette > **Memory: review suggestions** lists them, Enter or A accepts one into your project notes, D deletes it. A suggestion is never sent with a question until you accept it.

## Pin a note, or never send it
`cortya memory mark NOTE pin` makes a note go with every Ensemble question (within the size limit, after Hot and the continuity note); `never` keeps it out even when it matches; `clear` removes the mark. Only the `memory:` line of the note's front matter changes. Any value other than `pin` is treated as `never`, so a typo errs on the side of leaving the note out.

## Where you left off
On an answers page press **L** (or run `cortya memory continue QUESTION | OUTCOME`) to save where the conversation stopped: your question and the start of the answer, in one note, `Continuity.md`, replaced each time. The next questions start from it. It is plain text you can edit, mark `never`, or delete. Text that looks like a secret is not saved.

## What was sent
Palette > **Memory: what went with the last runs** (or `cortya memory audit`) lists, for the last runs, which notes went with the question and how many characters of each. It keeps names and sizes only, never the text of your questions or notes.

## Keep something out
- Put `private: true` in a note's front matter, or a file named `.private` in a folder: Cortya never reads it. Any value other than an explicit `false` or `no` counts as private, and a note whose front matter is broken is skipped.
- Hidden folders (starting with a dot, such as Obsidian's settings folder) and links are never read. Files over 256 KB are skipped.

## Commands
`cortya memory init | status | add | search | show | inbox | accept | reject | propose | forget | mark | continue | audit`. `cortya memory` prints the details. `forget NOTE --yes` deletes one note. Everything Cortya reads back is cleaned of control characters before it is shown or sent.

## Not in this release
Searching with an index, merging and tidying notes, summarising a long piece of work for you, and using memory from a terminal session's own agent come later. Until then the journal and your notes do the remembering.
