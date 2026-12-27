# Ensemble: ask several AI models and compare

Ensemble lets you put one question to several AI services you already pay for, then compare, cross-check and summarise what they say. It is new and used from the command line (the in-window version comes later). It is a second opinion, not proof: models can all be wrong together, so check what matters before acting.

Cortya has no AI of its own and no account. Every call goes straight from your computer to the service you chose, with your own key.

## Your connections and keys

A connection is a named link to one AI service and model (Anthropic, OpenAI, xAI, or any service or local model that speaks the OpenAI style of API).

```
cortya ai add claude --provider anthropic --model claude-haiku-5-5
cortya ai list
cortya ai test claude
```

The key is read from the keyboard with echo off, from a pipe, or from an environment variable you name (`--key-env VAR`), and goes into the operating system's credential store (Windows Credential Manager, the macOS Keychain, or the Linux Secret Service: GNOME Keyring or KWallet), tied to the service's address. It is never written to a settings file, never exported by `cortya config --export`, and never sent anywhere but its own service. Settings hold connection names only. On Linux a keyring service must be running; if there is none, Cortya says so and stores nothing.

## Suggested role notes (0.59.0)

When a Conduct ends with a conclusion and at least one participant took a role, the finished page offers N: suggest role notes. That makes one small call to the Chair (metered like any other call) asking for at most one short lesson per role, based on the record. Each suggestion is shown to you in full, one at a time, and is saved to that role's notes only if you press Y or Enter; N skips it and Esc stops. A saved note is given to that role in your future runs (and is checked for secrets before any run, like your own notes). A suggestion that contains a link or looks like a secret is dropped before you see it, and the text is cleaned and limited to a short line. Notes are plain text files on your computer; `cortya persona notes ID` shows them and `cortya persona forget ID` deletes all notes for a role.

## Conduct in the window (0.58.1)

Choose Ask AI: Conduct in the command palette (Ctrl+Shift+P), type the topic, and press Enter for the review step. It shows the participants (your `ensemble.voices`, at most four) with the angle each takes (`ensemble.conduct_roles`) and any role (R opens the role picker), the Chair, the number of turns (`ensemble.conduct_turns`), and the budget the run will not pass (`ensemble.budget_cents`, with the Chair's conclusion kept in reserve). Enter starts it.

The discussion appears turn by turn and follows the newest lines; scroll with Up/Down, End goes back to following. A turn that was cut off at the length limit says so. Esc asks the run to stop after the call in progress (a call already on its way may still be billed); Esc again leaves the page.

**Questions for you.** A participant that cannot go on without a fact only you know may end its message with one question. The discussion pauses and the page shows it; type an answer and press Enter, or press Enter on an empty line to skip it. Your answer joins the discussion like any message, so the other participants and the Chair see it, and it is checked for secrets before it is sent (a secret-looking answer is not sent). At most two questions are asked in one run, and a skipped question is simply left open. At the end the page lists what was asked and what you answered.

## Roles and starting prompts in the window (0.57.0)

**Prompt Dictionary.** Open the command palette (Ctrl+Shift+P) and choose Prompt Dictionary. Type to filter the list by name or category, press Enter on one, and answer its questions one line at a time (Enter alone skips a question, and the brief then says it is left to a sensible default). Cortya opens Ask AI with the finished brief already in the box, in the mode the entry suggests, and goes straight to the review step: who receives it and the most it can cost are shown before anything is sent, and E edits the brief. An entry that suits a Conduct opens as a Conduct.

**Roles.** In a Quorum's review step press R. The picker lists each Voice, the Reviewers and the Chair with the role each has now; choose one, then choose from your installed roles (or no role). The choice is saved in your settings (`ensemble.personas`, `ensemble.reviewer_persona`, `ensemble.chair_persona`) and the review step shows it. Installing a role is still done from a terminal (`cortya persona add ID`), because it downloads files and shows you the role first; the picker tells you so when none are installed.

## First run in the window: the quick start

With no connections yet, choosing Ask AI (or Connect your AI in the command palette, Ctrl+Shift+P) opens a quick start instead of asking you to type a command. It explains the two ways to give Cortya access (one OpenRouter key, or your own key per vendor), takes the OpenRouter key hidden, and sets up three connections with it: `or-claude` (Claude Haiku), `or-gemini` (Gemini) and `or-gpt-oss` (gpt-oss), all through OpenRouter. It sends one tiny test question first; if the key is refused nothing is kept. Esc leaves the screen at any point before the test starts. You can change or remove the connections afterwards in Settings > AI.

## Amazon Bedrock (your own AWS account)

If your organisation runs its models on Amazon Bedrock, add a Bedrock connection with an Amazon Bedrock API key. The model runs in your AWS account and region; Cortya sends the key and your question only to `bedrock-runtime.REGION.amazonaws.com` (a PrivateLink name for the same service is also accepted) and refuses any other address, even if the connection file is edited.

```
cortya ai add bed-sonnet --provider bedrock --region us-east-1 --model MODEL_ID
```

`MODEL_ID` is the model or inference profile id shown in the Bedrock console (for example one that starts with `us.anthropic.`). The key is entered hidden (or `--key-env`) and kept in the operating system's credential store, never in a file. Cortya uses the Bedrock Converse API; the answer, its token counts and its cost estimate appear like any other connection's, and the same review step and spend limits apply. Prices for Anthropic models on Bedrock are estimated from the vendor's list price plus a 10% margin, and any model not in the price table is estimated at a deliberately high default, so an estimate can only overstate.

When AWS refuses a call, Cortya says in plain words what usually causes it and what to check: an expired key, a key without permission for the model, a model id or inference profile that does not exist in the region, a model not enabled for the account, throttling, or a problem on AWS's side, followed by AWS's own message. `cortya ai list` shows when each key was stored; `ai.key_warn_days` warns when a key is older than you want.

Amazon says long-term Bedrock API keys are meant for exploration and recommends short-term keys (at most 12 hours) for production; use a dedicated IAM user with a policy limited to the models you need, with an expiry, and rotate it (`cortya ai rotate`). Rotation and credentials from your AWS sign-in are not automated yet. Prompts and answers go to AWS under your account's terms, and your own CloudTrail logs the calls.

## One key for many models: OpenRouter

If you do not want a separate key and sign-up for every vendor, add connections through OpenRouter, an aggregator: one key reaches many vendors' models, and each connection picks a different model by its `vendor/model` id.

```
cortya ai add or-claude --provider openrouter --model anthropic/claude-sonnet-5.5
cortya ai add or-gpt --provider openrouter --model openai/gpt-5.5
cortya ai add or-gemini --provider openrouter --model google/gemini-helium
```

Each connection asks for the key (the same OpenRouter key every time, or `--key-env`). It is kept in the credential store and sent only to openrouter.ai, like any other key. A Chorus or Quorum over these connections works exactly as before.

**What changes, plainly:** with an aggregator your prompts pass through OpenRouter and then the model's own provider, under their terms and not ours; with a key held directly at each vendor they go to that vendor only. Cortya asks OpenRouter to use only providers that do not keep prompts (`data_collection: deny`), and a model that has no such provider fails with an error saying so. The check for secret-looking text before sending still applies. Prices are OpenRouter's listed price per token for the model; the models Cortya has read the price of are in its table, and any other model is costed at the highest known price (so the cost shown can only be too high) until it is added. Buying credits from OpenRouter may carry a fee, which Cortya does not see.

- `cortya ai keys` lists every connection: whether a key is stored, the one address it may be sent to, when it was last used and this month's spend.
- `cortya ai rotate NAME` replaces a key only if the new one works: it is tried with one small call first, and the old key is kept if the call fails. `cortya ai key NAME` replaces it without the test.

## Roles

Each connection has a role: **Voice** (answers the question), **Counterpoint** (looks for what is wrong with the Voices' answers) or **Chair** (writes the report). Change one with `cortya ai role NAME voice|counterpoint|chair`, and the model with `cortya ai model NAME MODEL`.

## Chorus: ask several at once

```
cortya ask claude,openai
cortya ask claude,openai --counterpoint grok --lens security
```

Type the question or pipe it in. Cortya shows who will receive it and the most it can cost, and asks first. From a pipe, `--yes` is required. A Counterpoint must be a different connection from the Voices; the lenses are correctness, security, privacy, performance and maintainability.

## Quorum: blind cross-review and a Chair's report

```
cortya quorum claude,openai,grok --chair grok
```

1. The Voices answer on their own.
2. Each Voice reviews the other answers without knowing who wrote them (names removed, order shuffled for each reviewer) and gives each a verdict: **APPROVE**, **REVISE** or **REJECT**. Anything a reviewer does not say clearly counts as unreadable, never as approval.
3. Cortya counts the tally itself, so it does not depend on any model, and labels the result consensus, mixed, contested or unclear.
4. The Chair writes a short report: agreement, disagreement, confidence and next step.

A Quorum takes 2 to 5 Voices. The Chair should be a different connection from the Voices, because a model should not judge its own answer; Cortya warns when it is the same.

## Conduct: a capped discussion

```
cortya conduct claude,openai --chair grok --turns 4 --role claude="the user's advocate" --role openai="the maintainer"
```

The person cannot answer during a run, so participants are told not to ask questions but to state an assumption and carry on. A turn that stops at the output limit is marked CUT OFF, and the Chair is given a record of how many turns were held, which failed and which were cut off, so its conclusion (and its confidence) reflects what it actually saw. The run's header shows each participant's persona. Participants take turns in a fixed order, at most 8 turns and 4 participants. Each turn sees only the topic, its own role, a rolling summary and the latest messages, never the whole transcript, so the cost does not grow with the square of the turns. The Chair keeps the summary and writes the conclusion.

## Deliberate: the AIs discuss, and you get the case against too

Chorus shows you several answers side by side. Quorum has them check each other. Deliberate goes one step further: the AIs talk it through, and you get a verdict that keeps the disagreement instead of hiding it, so you can decide with the whole picture.

```
cortya deliberate claude,openai --chair grok --depth standard
```

What happens, in order:

1. **Each AI answers on its own.** Nobody sees anyone else's answer yet. You see every one of these answers first on the result.
2. **The Chair lists the key claims** the answers make (up to six statements that could be true or false).
3. **Each AI votes on every claim**, AGREE, DISAGREE or UNSURE, with a one-line reason, after reading the other answers without names and in a shuffled order. One AI, chosen by the run, is also the Counterpoint: it writes the strongest case against where the group seems to be heading, whether or not it agrees.
4. **Revision rounds** (depth standard: one, thorough: up to two): they read each other's reasons and may change a vote. A vote that changed is recorded. It stops early when nobody changes a vote, and when everyone agrees at once there is nothing to revise.
5. **The Chair writes the verdict** from the answers, the claims, the votes (counted by Cortya, not by a model), the reasons and the Counterpoint's case: the accepted answer, how confident that is and why, what is for it and against it, the strongest case against it, what everyone took for granted without checking, what would change the answer, and a next step. If the Chair's reply is not in that form, Cortya shows it as it was received.

Agreement is not proof. Three models can share one blind spot, so when every AI agrees with every claim the result says so and points you at the case against and the assumptions. Cortya never claims anything is verified.

Depth is the `ensemble.deliberate_depth` setting (quick, standard or thorough; `--depth` overrides it for one run, and cannot raise a depth an administrator locked). Before anything is sent you see who receives the question and the most the run could cost, with every round taken; the run stops before passing your ensemble budget and before any step that would. In the window, choose Ask AI: Deliberate in the command palette (Ctrl+Shift+P). Everything the AIs write is cleaned, shown as text and never run. The result is saved to your memory folder like other Ensemble runs when memory is on.

## Rivalry: Deliberate with the gloves off

Rivalry changes how the AIs treat each other in a Deliberate. It is one setting, `ensemble.rivalry`, with three values, and it is always shown: a chip on the Deliberate page, a banner in the review step before you send, and a banner at the top of the verdict.

| Rivalry | What the AIs are told | What you get |
| --- | --- | --- |
| standard (default) | Be an honest panel. | The Deliberate described above. |
| competitive | Other AIs are answering too and you want to have the best answer. Find the weakest claim in each other answer; stay honest when a claim holds. | Sharper answers and sharper disagreement. |
| adversarial | Assume the other answers are flawed and find the flaw. Every disagreement must name a specific flaw, and an AI that finds none must say it looked and found none. | The most pressure on every claim. The Chair marks the verdict as set up to disagree and says which disagreements look real and which look like the role talking. |

Adversarial does not mean the AIs may disagree about nothing: a vote against has to name the flaw, and the Chair separates real disagreement from the role. It also does not lower the safety rules: everything the AIs write is cleaned, shown as text and never run.

**Banter** (`ensemble.banter`, on by default; with `ensemble.banter_exchange`, also on by default, the AIs answer each other's asides for up to two short rounds after the vote, and only the asides are shared between them) adds one short playful aside from each AI each round, in the spirit of colleagues teasing each other: AI humour about tokens, context windows, temperature and benchmarks, aimed at the answers and never at anyone. Asides are told to be safe for work and non-political, and Cortya also checks every aside in code before showing it: short, plain text, no links, and none of a list of rude, violent, political or religious words. An aside that fails is dropped and counted. Asides appear in their own "AI banter" section, are never passed to another AI and never affect a vote or the verdict. The check is a safety net, not a promise; switch banter off whenever you like.

Switching is one step each way: click the Rivalry chip on the Deliberate page, or use the command palette (Rivalry: standard, competitive or adversarial; Setting: Banter), or pass `--rivalry` and `--banter` or `--no-banter` to `cortya deliberate` for one run. A rivalry an administrator locked cannot be raised from the command line. Rivalry costs a little more than standard because the voting prompts are longer; the review step shows the worst case with it included.

## Personas: give a Voice a role

A model answers better when it is told what hat to wear. The public persona catalog has 22 roles for building things: CTO, software architect, senior software engineer, frontend, backend, full stack and mobile developer, QA engineer, security engineer, DevOps engineer, site reliability engineer, data engineer, machine learning engineer, cloud architect, database administrator, product manager, UX and UI designer, engineering manager, project manager, technical writer and copywriter.

```
cortya persona list
cortya persona add security-engineer
cortya quorum claude,openai --persona claude=cto --persona openai=security-engineer
```

- `cortya persona add ID` downloads the role, checks it, shows you all of it and installs it only when you agree. A role is a few paragraphs of plain text: what it owns, how it works, what it will not do, how it speaks, 30 personality traits and how it behaves in a group. It runs nothing and changes nothing on your computer.
- Every file is checked against the SHA-256 and size in the catalog's index and against strict format rules (no HTML, links, code fences or control characters, fixed headings, 8 KiB at most). A file that fails any check is not installed. `cortya persona update` shows you a newer version before it replaces the old one.
- Every role has 30 traits, each from 1 to 10 (humor, honesty, skepticism, risk tolerance, decisiveness, verbosity, patience and so on) with a few words on what the number means for that role. They are what makes one role different from another. `cortya persona tune ID` lists them; `cortya persona tune ID "Risk Tolerance" 3` changes one for you only. The role file is not touched, a role update keeps your changes, and `--reset` removes them.
- **Work style (0.97.0).** Two people in the same role can still work very differently, so you can give a role a work style: four plain dials from 1 to 10 (or a percentage), **pace** (slow and careful to fast and forceful), **people** (reserved to outgoing), **steadiness** (restless to calm and patient) and **precision** (loose to exact and orderly). `cortya persona style cto --pace 8 --steady 3 --precision 9` shows which of the 30 traits would change and by how much, starting from the role's own values; add `--apply` to save it for you only, and `cortya persona style cto --reset` undoes it. `cortya persona style list` shows the dials and five example styles (balanced, pacesetter, connector, anchor, analyst) to start from. The numbers are yours to type: Cortya has no questionnaire, does not read or copy any assessment or report, and uses no vendor's names or scoring. If you have results from an assessment, use them as a guide for the four numbers. The same role at two seats of one table, with different styles, gives more individual answers in Chorus, Quorum, Deliberate and Rivalry.
- Each role also has a notes file that only you write: `cortya persona note cto "we ship Rust only"`. The newest notes are added to what that role is given. They stay on your computer and are only ever sent, inside a request, to the connection you chose for that role. `cortya persona notes ID` shows them; `cortya persona forget ID` deletes them.
- In Quorum a role is given to a Voice for its own answer. In Conduct it is added to that participant's instructions. The Chair and the reviewers are neutral unless you choose otherwise: `--reviewer-persona ROLE` (or `ensemble.reviewer_persona`) makes every reviewer in a Quorum look through one role, for example a security engineer for a security-minded cross-review, and `--chair-persona ROLE` (or `ensemble.chair_persona`) gives the Chair a hat. Neutral is the default and the fairer choice. Set `ensemble.personas` (for example `["claude=cto", "openai=security-engineer"]`) to use roles every time.
- A role is guidance about perspective. It does not change any rule Cortya or the model follows, and a role never gives a model any ability or credential. Turn the whole feature off with `personas.enabled`.
- Cortya does not write notes for you or change a role or its traits by itself. The review step in the window shows which role each Voice takes, and the cost bound counts the role text, so it is not understated. The catalog is public at https://github.com/CortyaHQ/cortya-personas.

## Cost and safety

- Before anything is sent, Cortya shows who gets the text and an upper bound on the cost. Quorum and Conduct also stop before a dollar budget you set (default $0.50), keeping the Chair's step in reserve.
- A price Cortya does not know stops the run before anything is sent. If the built-in price table is old, you are told.
- Your monthly and per-connection limits in Settings still apply to every call (`cortya ai ledger` shows the spend).
- The question is scanned for things that look like secrets before it is sent, and you are asked first.
- Everything a model says is treated as untrusted text: cleaned, shown as text, quoted to the next model as data, and never run or sent to the terminal.
- `cortya ai verdicts` shows how often each reviewer has approved, asked for a revision or rejected. A reviewer that almost always says the same thing tells you little.

## Settings

`ensemble.deliberate_depth` sets how many rounds a Deliberate takes. `ensemble.rivalry` (standard, competitive, adversarial) and `ensemble.banter` set how the AIs treat each other in it.

Everything above can be set once instead of typed each time, in Settings under AI, with `cortya config --set`, in the config file, in a team base file or in an administrator's managed file (which can lock any of them). Command-line flags override the settings for one run; a locked setting cannot be overridden, and a locked number is a ceiling. The full list, with defaults, is below and in the [configuration guide](https://cortya.com/docs/configuration/).

## Starting prompts

The Prompt Dictionary is a set of ready-made starting requests for building real things (a game, a website, a Discord bot, a command-line tool, a security review, tests, a README). Each one comes with the questions Cortya asks before anything is built. See them at cortya.com/prompts/, or in a terminal:

- `cortya prompt list` shows them, `cortya prompt list review` only one category.
- `cortya prompt show ID` shows the whole entry: the starting prompt, the questions and what "done" means.
- `cortya prompt run ID` shows the entry, asks the questions one line at a time (press Enter to skip one; a skipped question is left to a sensible default), then shows the brief, saves it and copies it. It sends nothing.

Then you send the brief yourself, to one AI, to `cortya ask`, or to a Quorum or Conduct, which show who receives it and the most it can cost before they send. Each entry names the Ensemble mode that suits it and the roles that fit (add one with `cortya persona add ROLE`). The prompts are compiled into Cortya and work offline. A link on the website only names a prompt; it never carries text or a command.

## Files with a question (0.99.0)
`--attach FILE` (repeat it for more) sends files along with a question in `cortya ask`, `cortya quorum` and `cortya deliberate`, in any Rivalry setting. Pictures (PNG, JPEG, GIF, WebP), PDFs, and text or code files are recognised by their content. Text files become part of the question, marked as data. Pictures go to Anthropic, OpenAI, xAI, Gemini, Mistral, OpenRouter and Bedrock connections; PDFs to Anthropic and OpenAI. A connection that cannot read a file is named before anything is sent and does not receive it. Limits: 6 files, 5 MB a picture, 10 MB a PDF, 64 KB a text file, 20 MB together. Location, camera and comment details are removed from JPEG and PNG pictures first. Text files are checked for secrets; pictures and PDFs cannot be, and the review says so. Pictures and pages are counted in the most it can cost. A Conduct takes text files only for now.

In the window (0.99.1), drop a file on the window or press Ctrl+V with a picture on the clipboard (a screenshot, a copied image) and no text: it is kept for your next question and shown as an Attached chip on the Home and Deliberate pages (click the chip to remove it). The review step lists each file and who receives it; nothing is sent until you confirm. Pasted pictures are made small enough to send first.

| Setting | What it is | Default |
|---|---|---|
| `ai.key_warn_days` | cortya ai list shows when each key was stored and, with this above 0, warns once a key is older than this many days. Useful for long-term keys such as an Amazon Bedrock API key; it does not replace the expiry set where the key was made. 0 = no warning (whole number, 0 to 3650) | `0` |
| `ai.limit_connection_cents` | The most one AI connection may cost in a calendar month, by this computer's own count. 1000 = $10.00 (whole number, 0 to 1000000) | `1000` |
| `ai.limit_month_cents` | The most all AI connections together may cost in a calendar month, by this computer's own count (approximate). 2500 = $25.00 (whole number, 0 to 1000000) | `2500` |
| `ai.limit_run_cents` | The most one AI run may cost, counting the worst case of each call before it is sent. 100 = $1.00. Local to this computer; also set limits at each provider (whole number, 0 to 100000) | `100` |
| `ai.max_engines` | How many AI connections one Ensemble run may use at once (1 to 6). More engines cost more and take longer (whole number, 1 to 6) | `3` |
| `ensemble.auto_models` | When Cortya chooses the AIs for you (you have not named any Voices), the Depth setting also chooses which model each one uses: quick takes the fastest and cheapest, standard a balanced one, thorough the most capable, with the strongest going to the Chair. The review step shows exactly which models were picked and the most it can cost. Turn it off to keep every connection on the model you gave it. Names you set yourself in ensemble.voices are never changed (true or false) | `true` |
| `ensemble.banter` | Let the AIs add one short playful aside each round (AI humour about tokens, context windows and benchmarks). Asides are filtered for work-safe, non-political, non-insulting language before they are shown, appear in their own AI banter section, and are never passed to another AI or used in the verdict. On by default (true or false) | `true` |
| `ensemble.banter_exchange` | With banter on, let the AIs also answer each other's asides for up to two short rounds after the vote, so they can needle each other a little (about answers, tokens, context windows and benchmarks, never about people). Every line goes through the same work-safe filter, only the asides are shared between the AIs (never the votes or the verdict), and none of it is used in the verdict. It adds a few very short replies to a run and the extra worst-case cost is included in the cost shown before anything is sent. Turn it off to keep one aside each (true or false) | `true` |
| `ensemble.budget_cents` | The most one Quorum or Conduct may cost, checked before each step against the worst case. 50 = $0.50. A command-line --max-dollars can lower it; if your team or administrator locks it, it cannot be raised. The AI limits above still apply too (whole number, 1 to 5000) | `50` |
| `ensemble.chair` | The connection (its name from cortya ai list) that writes the report for Quorum and Conduct. Empty uses the one connection set to the chair role. A different connection from the Voices is better, because a model should not judge its own answer. Only the name is stored here, never a key (text) | `(empty)` |
| `ensemble.chair_persona` | A role id the Chair takes when it writes the report, for example product-manager. Empty means a neutral Chair, which is the default (text) | `(empty)` |
| `ensemble.conduct_roles` | The angle each participant takes in a Conduct, one entry per connection, written name=text. Example: ["grok=the skeptic", "claude=the user's advocate"]. Each is limited to 200 characters (list of text) | `(empty)` |
| `ensemble.conduct_turns` | How many turns a Conduct discussion takes (1 to 8) (whole number, 1 to 8) | `4` |
| `ensemble.deliberate_depth` | How hard the AIs work, and when Cortya chooses the AIs for you, which models they use (see Depth picks the models). In a Deliberate: quick: they answer, vote on the key claims once, and the Chair writes the verdict. standard adds one round in which they read each other's reasons and may change a vote. thorough adds up to two such rounds. More rounds cost more; it stops early when nobody changes a vote, and the budget limit above always applies (one of: quick, standard, thorough) | `standard` |
| `ensemble.max_tokens` | The longest answer each Voice may give in a Quorum. Longer answers cost more; models that think before answering need room, so very small values may give empty answers (whole number, 16 to 4096) | `2048` |
| `ensemble.personas` | The role each Voice takes in Quorum and Conduct, one entry per connection, written connection=role. Example: ["claude=cto", "openai=security-engineer"]. The role must be installed (cortya persona add ID). The Chair and the reviewers stay neutral unless you set a role for them below. A --persona flag overrides this for one run (list of text) | `(empty)` |
| `ensemble.reviewer_persona` | A role id (from cortya persona list, installed with cortya persona add) that every reviewer in a Quorum looks through, for example security-engineer for a security-minded cross-review. Empty means neutral reviewers, which is the default and the fairer choice (text) | `(empty)` |
| `ensemble.rivalry` | How the AIs treat each other in a Deliberate. standard: an honest panel. competitive: each AI wants to have the best answer and looks for the weakest claim in the others. adversarial: each AI assumes the others are flawed and must name the specific flaw behind every disagreement; the verdict then says which disagreements look real and which look like the role talking. the verdict page carries a Rivalry banner so you always know what you asked for (one of: standard, competitive, adversarial) | `standard` |
| `ensemble.verdict_log` | Keep a local list of which verdicts each reviewer gave (names and verdict words only, no question or answer text) so cortya ai verdicts can show whether a reviewer ever disagrees (true or false) | `true` |
| `ensemble.voices` | Connections (names from cortya ai list) used for Quorum and Conduct when you do not name any on the command line; 2 to 5 for Quorum, 2 to 4 for Conduct. Example: ["claude", "openai"] (list of text) | `(empty)` |
