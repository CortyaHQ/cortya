# Cortya

The orchestrator terminal: a cross-platform terminal built around agent sessions, for people who build platforms.

**Status: early alpha, released publicly for Windows x64, macOS (Apple silicon) and Linux (x86-64)** at [cortya.com/download](https://cortya.com/download/). The Windows build is unsigned (SmartScreen will warn); the macOS app is signed with a Developer ID and notarized by Apple; Linux packages are checked with the signed checksum list. macOS and Linux are new and have had the least real-world testing.

This repository is the public home of Cortya: releases, documentation, the roadmap and feedback. Development happens in a private repository.

- Website: https://cortya.com
- Roadmap: [docs/roadmap.md](docs/roadmap.md)
- Feedback and bug reports: [Issues](../../issues)

Binaries published here are built by Cortya's release pipeline and are the only supported way to get Cortya. Nothing in this repository is hand-edited source code.

## What Cortya does today

- A terminal built on the Ghostty engine (libghostty-vt) with real keyboard, mouse, selection across scrollback and clipboard handling.
- Several sessions per window, with a sidebar showing live agent status, cost and limits.
- Built-in Claude Code integration: status line and a production safety guard, with no settings files to edit.
- Themes from other terminals: `cortya theme import` takes a Ghostty theme file or an iTerm2 `.itermcolors` file (readability-checked), and every theme is selectable from the command palette. Ctrl+click opens links programs mark with OSC 8, asking first when the text differs from the target.
- AI connections: `cortya ai add` stores your own Anthropic, OpenAI, xAI or OpenAI-compatible (including local) API key in the Windows credential store, tied to its address, with per-run, per-connection and monthly spend limits and `cortya ai test` / `ledger`. `cortya ask a,b` sends one prompt to several of them at once (Chorus). In the window, Ctrl+Shift+A shows the answers side by side, one column per engine with its time and cost, when the window is wide enough (Left and Right switch between side by side and stacked).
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
- AI roles: mark an AI connection as a Voice, Counterpoint or Chair and ask a Counterpoint to look for what is wrong with the Voices' answers (command line; a second opinion, not proof). `cortya open <folder>` starts Cortya in a folder (it can only choose a folder, never a command); the installer has an unticked option to register `cortya://` links for your user so other programs can open a folder in Cortya this way. Quorum and Conduct (0.40.0, command line): `cortya quorum NAMES --chair NAME` has the Voices answer, then each Voice reviews the others' answers without knowing who wrote them and gives each a verdict (APPROVE, REVISE or REJECT; anything unreadable counts as unknown, never as approval), Cortya counts the tally itself, and the Chair writes a report of agreement, disagreement and confidence; `cortya conduct NAMES --chair NAME --turns N` runs a capped discussion (at most 8 turns and 4 participants, each turn seeing only the topic, a rolling summary and the latest messages) with roles you set and a Chair's conclusion. Both stop before a dollar budget you set (default $0.50) is passed, and `cortya ai verdicts` shows how each reviewer has voted so you can see whether it ever disagrees. Names, the Chair, the budget, answer length, turns, roles and the verdict list are ordinary settings (Settings > AI, `cortya config`, the config file, a team base file or an administrator's managed file, which can lock them); only connection names are stored there, never keys. The guide is at https://cortya.com/docs/ensemble/. They are new and need your own real use to judge whether they give better answers; the in-window version comes later.
- Signed checksums, an SBOM, and in-app updates: with the installer install, Cortya downloads each new version, checks its size and SHA-256 against the values published on cortya.com and installs it quietly when you close the last window with nothing running in it (a running program is never interrupted: if something is running the update waits, unless you choose to update anyway in the close question; you can defer with `updates.apply`, skip a version with `updates.skip_version`, and go back one release with `cortya update --rollback`); after a restart Cortya offers, never automatically, to continue Claude Code conversations that were running; the window title always shows the version, and the first start after an update says so (you can choose notice-only, or turn the check off entirely).

- Settings: in the Keys tab, Enter on a binding records the key combination you press (it needs Ctrl, Alt or Win and must not already be used; Backspace restores the default). Font family is a picker over your installed fonts and font changes apply at once.

Not built yet: Windows code signing, automatic updates on macOS and Linux (the app tells you when a newer version exists; you download it), Intel Mac and Arm Linux builds, a theme preview in the settings page. See the [roadmap](docs/roadmap.md).

## Install and verify

- Download from [cortya.com/download](https://cortya.com/download/): installer or zip (the zip is portable: extract it anywhere and run it).
- Or with [Scoop](https://scoop.sh): `scoop bucket add cortya https://github.com/CortyaHQ/cortya` then `scoop install cortya`.
- Every file's SHA-256 is on the download page. Each release also has a signed checksum list and an SBOM; the signing key and the verify command are on [cortya.com/security](https://cortya.com/security/).
- Report a vulnerability privately: see [SECURITY.md](SECURITY.md).
