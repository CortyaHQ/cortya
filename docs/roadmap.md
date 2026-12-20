# Cortya roadmap

Cortya is in early alpha (Windows, unsigned) and is available at https://cortya.com/download/. This page tracks direction, not dates. What has to be true to move from early alpha to beta and to 1.0.0 is on the [release criteria](release-criteria.md) page. Priorities were set from the published feature sets of Ghostty and iTerm2 and a three-model review (Claude, OpenAI and Grok answered independently and largely agreed), then adjusted for Cortya's focus: running several AI agents at once.

## Built
- Terminal core on a proven VT engine, with real keyboard, mouse, selection across scrollback and clipboard handling.
- Layered, portable configuration with export and import.
- Several sessions per window, each with its own shell, and a sidebar showing live agent status, cost and limits.
- Built-in Claude Code integration: status line and production safety guard with no settings files to edit.
- Font fallback (symbols, CJK, emoji) and input method (IME) support.
- AI connections: your own API keys in the Windows credential store, bound to their address, with spend limits (command line), and Ctrl+Shift+A asks all of them from inside the window with a review of recipients and cost first (answers on one page; side-by-side columns are next).
- Profiles: a named program, colors and folder per session, remembered by name across restarts.
- Output triggers (watch for phrases in output), broadcast input to all panes on screen, and a quick-window global hotkey.
- Shell integration for PowerShell: jump between prompts, copy the last command's output, and a taskbar flash plus note when a long command finishes in the background.
- Pane polish: drag dividers, zoom a pane, and split layouts restored with sessions.
- Theme import from Ghostty and iTerm2 files, all themes in the command palette, and clickable links that programs mark themselves (OSC 8).
- Splits: panes with their own sessions, keyboard split, focus and resize.
- Session restore: reopen your sessions in their folders after a restart (new shells, folders only, opt-out).
- Scripting: `cortya-ctl` and a documented pipe protocol, off by default, with a separate switch for each capability.
- Other agent CLIs (Codex, Gemini, Aider, opencode, Goose) shown as running in the sidebar, status only.
- Command palette with live, safely saved setting changes, About and Updates pages.
- Themes: dark, light and high-contrast, automatic light and dark, user theme files with a readability check.
- Find in scrollback, Ctrl+click on links, confirmation before closing a running program and before pasting several lines into a shell that would run them.
- Keyboard handling that follows the modern kitty keyboard protocol (so tools like Claude Code can tell Shift+Enter and other keys apart) and safe bracketed paste.
- Installer, portable and zip downloads with signed checksums, SBOM and an update notice.

## Now
- Settings pane: search, text fields, a key recorder and a font picker with live preview, built with screen-reader support. (The command palette, safe setting changes, About and Updates pages are already built.) Everything it changes is the same config file you can edit by hand.
- More terminal essentials: key remapping from the settings pane.

## Next
- **AI Connections and Ensemble.** (Connections and spend limits shipped in 0.18.0 on the command line; asking from inside the window, with a review step and an answers page, shipped in 0.19.0; the side-by-side columns are next.) Add your own AI services (Anthropic, OpenAI, xAI, local models) with an API key, then send one request to several of them from inside Cortya. Answers appear side by side, color coded, with cost shown live. Three modes: **Chorus** (everyone answers at once), **Quorum** (independent answers, cross-review, one summary with the disagreements shown) and **Conduct** (an orchestrated discussion that you watch, pause and steer). Keys go in the operating system's credential vault, never in the config file. Engines get no tools or file access in this mode, and every reply is treated as untrusted text. Using a vendor's signed-in command line tool instead of a key is planned later, once it can be done safely and within each vendor's terms.
- Font per session and window position in saved layouts.
- Shell integration beyond PowerShell (cmd, bash and zsh), selecting a command's output with the mouse, and true Windows toast notifications.
- Richer status (model, cost, context) for more agents beyond Claude Code, adapter by adapter from each tool's documented hooks or output. (Other agents already show as running in the sidebar.)
- GPU rendering, with an automatic fallback.
- Sessions that survive closing the window (restore of folders is in 0.11.0).
- tmux integration (control mode, after splits).
- A visual theme picker with live preview in the settings pane.
- macOS and Linux builds, tested on real machines.
- Signed releases (code signing) and automatic updates.
- Teams (planned, after the beta features): shared, signed configuration so a team gets the same terminal; an admin console to invite people, manage connections centrally, set budgets and model rules, and see usage and spend by person, project and session; each install has its own identity and reports nothing unless you or your team admin turn it on, and you can always see exactly what is reported. Provider keys are meant to stay with the admin, not on every laptop.
- Editor integration: open a folder in Cortya and ask the models about a selection, file or problem from VS Code (and its forks such as Cursor), then JetBrains; Cortya is also planned to offer its sessions to editor-based agents through MCP, off by default.
- Output trigger actions beyond a flash (highlight, per-trigger commands), a drop-down quick terminal with background opacity and blur.
- Inline images (kitty graphics, iTerm2 protocol, sixel).

## Later
- Ligatures and OpenType font features controls.
- Shared role presets for Ensemble.
- Accessibility (screen readers) review.

## Principles
- No telemetry unless you opt in.
- Safe by default around production environments and around your API keys.
- The same experience on every operating system.
