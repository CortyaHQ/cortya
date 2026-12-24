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

## Keep something out
- Put `private: true` in a note's front matter, or a file named `.private` in a folder: Cortya never reads it. Any value other than an explicit `false` or `no` counts as private, and a note whose front matter is broken is skipped.
- Hidden folders (starting with a dot, such as Obsidian's settings folder) and links are never read. Files over 256 KB are skipped.

## Commands
`cortya memory init | status | add | search | show | inbox | accept | reject | propose | forget`. `cortya memory` prints the details. `forget NOTE --yes` deletes one note. Everything Cortya reads back is cleaned of control characters before it is shown or sent.

## Not in this release
Searching with an index, merging and tidying notes, resuming a long piece of work from a summary, and using memory from a terminal session's own agent come later. Until then the journal and your notes do the remembering.
