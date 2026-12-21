# Cortya roadmap

Cortya is in early alpha (Windows, unsigned) and is available at https://cortya.com/download/. This page tracks direction, not dates. What has to be true to move from early alpha to beta and to 1.0.0 is on the [release criteria](release-criteria.md) page. Priorities are set by Cortya's focus: running several AI agents at once.

## Built
- Terminal core on a proven VT engine, with real keyboard, mouse, selection across scrollback and clipboard handling.
- Layered, portable configuration with export and import.
- Several sessions per window, each with its own shell, and a sidebar showing live agent status, cost and limits.
- Built-in Claude Code integration: status line and production safety guard with no settings files to edit.
- Font fallback (symbols, CJK, emoji) and input method (IME) support.
- AI connections: your own API keys in the Windows credential store, bound to their address, with spend limits (command line), and Ctrl+Shift+A asks all of them from inside the window with a review of recipients and cost first (answers side by side, one column per engine, or stacked on a narrow window).
- Profiles: a named program, colors and folder per session, remembered by name across restarts.
- Output triggers (watch for phrases in output), broadcast input to all panes on screen, and a quick-window global hotkey.
- Shell integration for PowerShell: jump between prompts, copy the last command's output, and a taskbar flash plus note when a long command finishes in the background.
- Pane polish: drag dividers, drag the sidebar's edge to resize it, zoom a pane, and split layouts restored with sessions.
- Theme import from the Ghostty and iTerm2 theme file formats (compatibility only), all themes in the command palette, and clickable links that programs mark themselves (OSC 8).
- Splits: panes with their own sessions, keyboard split, focus and resize.
- Session restore: reopen your sessions in their folders after a restart (new shells, folders only, opt-out).
- A configuration guide for people and AI assistants on cortya.com, generated from the app, with `cortya config --schema/--get/--set/--unset` and live reload of config-file edits ([#54](https://github.com/CortyaHQ/cortya/issues/54)).
- A theme picker with live preview in the palette and Settings ([#56](https://github.com/CortyaHQ/cortya/issues/56); a picker with color swatches is still to come).
- A guides hub on cortya.com with the configuration and scripting guides, also as plain text for AI assistants ([#58](https://github.com/CortyaHQ/cortya/issues/58)).
- `cortya doctor`, a read-only report of what is set up and what is wrong ([#57](https://github.com/CortyaHQ/cortya/issues/57)).
- Built-in help: `cortya --help`, `cortya --version`, and Help entries in the palette and Settings ([#55](https://github.com/CortyaHQ/cortya/issues/55)).
- Scripting: `cortya-ctl` and a documented pipe protocol, off by default, with a separate switch for each capability.
- Other agent CLIs (Codex, Gemini, Aider, opencode, Goose) shown as running in the sidebar, status only.
- Command palette with live, safely saved setting changes, About and Updates pages.
- Themes: dark, light and high-contrast, automatic light and dark, user theme files with a readability check.
- Find in scrollback, Ctrl+click on links, confirmation before closing a running program and before pasting several lines into a shell that would run them.
- Keyboard handling that follows the modern kitty keyboard protocol (so tools like Claude Code can tell Shift+Enter and other keys apart) and safe bracketed paste.
- Installer and zip downloads (the zip is the portable option) with signed checksums, SBOM and in-app updates for installer installs.
- Feedback: https://cortya.com/feedback/ explains how to request a feature, vote on ideas (GitHub Discussions), report a bug (issue forms that ask for the steps and your version) and report a vulnerability privately. Accepted ideas carry a public status label (considering, planned, building, shipped), which is how to read this roadmap. In the app, the palette entry "Help: request a feature or report a bug" and a Settings > General row open that page with your version and operating system filled into the form link; nothing is sent by Cortya itself.

## Now
- Settings page ([#20](https://github.com/CortyaHQ/cortya/issues/20)): (built in 0.23.0: category tabs, search across every setting, in-place switches, choices, numbers, text, keys and lists with where each value comes from, locked settings explained, and live Updates and Account tabs; the command palette, safe setting changes, About and Updates pages came earlier) a key recorder and a font picker with live font changes shipped in 0.28.0) still to come: a theme preview, and screen-reader support checked with real screen readers. Everything it changes is the same config file you can edit by hand.
- More terminal essentials: key remapping from the settings pane.

## Next
- **AI Connections and Ensemble.** (Connections and spend limits shipped in 0.18.0 on the command line; asking from inside the window, with a review step and an answers page, shipped in 0.19.0; side-by-side columns shipped in 0.24.0; adding, testing, changing and removing connections in the Settings AI tab shipped in 0.26.0.) Add your own AI services (for example Anthropic, OpenAI or xAI services, or local models; you bring your own key) with an API key, then send one request to several of them from inside Cortya. Answers appear side by side, color coded, with cost shown live. Three modes: **Chorus** (everyone answers at once), **Quorum** (independent answers, cross-review, one summary with the disagreements shown) and **Conduct** (an orchestrated discussion that you watch, pause and steer). Keys go in the operating system's credential vault, never in the config file. Engines get no tools or file access in this mode, and every reply is treated as untrusted text. Using an account you already have instead of a key is tracked in [#49](https://github.com/CortyaHQ/cortya/issues/49): a vendor's own signed-in command line tool run as one engine (it keeps its own sign-in; Cortya never sees its tokens; Claude Code shipped this way in 0.27.0, other tools follow as their non-interactive modes can be checked), a provider's sign-in in the browser only where the provider offers it to third-party apps, and company cloud identities for teams. Each is added only once it can be done safely and within that provider's terms, so what is available will differ by provider.
- Font size per session. (Window position in saved layouts and selecting a command's output shipped in 0.29.0, [#50](https://github.com/CortyaHQ/cortya/issues/50).)
- Shell integration beyond PowerShell (cmd, and bash and zsh in the macOS and Linux builds). (Windows notifications shipped in 0.30.0, [#51](https://github.com/CortyaHQ/cortya/issues/51).)
- Richer status (model, cost, context) for more agents beyond Claude Code, adapter by adapter from each tool's documented hooks or output. (Other agents already show as running in the sidebar.)
- GPU rendering, with an automatic fallback. Measured first (see [#24](https://github.com/CortyaHQ/cortya/issues/24)): at normal window sizes the current renderer is fast enough, so this waits until a very large window feels slow or an effect needs it; row-level redraw is the cheaper step to try first.
- Sessions that survive closing the window (restore of folders is in 0.11.0).
- tmux integration (control mode, after splits).
- macOS and Linux builds with the same features as Windows ([#44](https://github.com/CortyaHQ/cortya/issues/44)). Shipped in 0.39.0 as downloads: macOS (Apple silicon, signed and notarized) and Linux (x86-64: .deb, .rpm, .tar.gz), tested in automated builds on clean machine images and now open to real-world testing. Next: automatic updates on both, Intel Mac and Arm Linux builds, AppImage, a package repository so apt and dnf can update Cortya, and Homebrew and AUR.
- Signed releases (code signing); the in-app updater will also check the signature before installing.
- Settings updates and contexts ([#47](https://github.com/CortyaHQ/cortya/issues/47)): a second kind of update next to product updates. Cortya compares its version with the current release and its local settings with the central ones. Individuals choose whether to enroll in settings sync and how product updates happen; team and enterprise admins set the managed settings. Personal and team or enterprise contexts are switchable and kept separate, so if team access ends the personal account and its data stay with the person.
- Output trigger actions beyond a flash (highlight, per-trigger commands), a drop-down quick terminal, and background-only opacity and blur. (Whole-window opacity shipped in 0.31.0, [#52](https://github.com/CortyaHQ/cortya/issues/52).)
- Inline images (the kitty graphics and iTerm2 image protocols, and sixel; compatibility only).
- Ensemble roles ([#43](https://github.com/CortyaHQ/cortya/issues/43)): (roles, a model setting and one Counterpoint pass with five lenses shipped in 0.22.0 on the command line; Quorum and Conduct, with the Chair, shipped in 0.40.0 on the command line; the window version and judging whether they help wait on real use) mark each AI connection as a Voice (consensus), a Counterpoint (an adversarial model that challenges the answer on security, correctness and cost, with evidence) or the Chair (writes the summary), and choose the model per service. Teams can set and lock the lineup. Later: checking claims by running tests, a Counterpoint review before a command or an agent's plan runs, local models as a private Counterpoint.
- Editor integration ([#42](https://github.com/CortyaHQ/cortya/issues/42)): (`cortya open [folder]` and the `cortya://open` link form shipped in 0.22.0; `cortya ask` already exists; registering the link with the system is an optional installer setting since 0.32.0) a `cortya://` link and `cortya open` / `cortya ask` commands for any editor; a VS Code extension (also Cursor and Windsurf) to open a folder in Cortya and ask the models about a selection, file or problem; Cortya sessions offered to editor-based agents through MCP (off by default); then JetBrains.
- Account panel ([#41](https://github.com/CortyaHQ/cortya/issues/41)): (a read-only version, `cortya account` and a palette command showing the install ID, update mode and what is managed, shipped in 0.22.0; sign-in and sync are not built) Settings shows your terminal's ID, user, email, account type and sync state (read-only), with a Sync now button. Optional sync of your settings across your own machines, off until you turn it on, with per-category switches, history and per-machine pins; API keys do not sync by default.
- Managed settings ([#40](https://github.com/CortyaHQ/cortya/issues/40)): (the machine-wide managed file, enforced and shown as managed, shipped in 0.22.0; the rest below is next) admins deploy settings to a team and decide which are enforced and which users may change; a managed file at a standard location for Intune, GPO and Jamf, signed settings bundles, and console push with rollback and staged rollout.
- Teams ([#39](https://github.com/CortyaHQ/cortya/issues/39), planned after the beta features, for teams of up to about 50): each install has its own ID; an admin console to invite people, see every terminal with its last sync and versions, and see AI usage and spend by person, project and session; a central AI gateway so provider keys stay with the admin and are rotated centrally; budgets, model rules and an audit log; and simple offboarding, so when someone leaves the team or a laptop is lost an admin can remove that person or terminal in one step, access to the organization's AI services and settings ends right away, and a record of the change is kept. The admin experience follows familiar team products: invite by email (members can request invites for an admin to approve) or a link limited to your company's email domains; roles (owner, admin, billing, member) and groups; seats; single sign-on and automatic provisioning with a preview of who would be removed before it is applied; spend limits per organization, group and person with pooled group budgets and alerts; usage by person, group, project and session; an admin API to script onboarding and offboarding; and an audit-log and usage export. Nothing is reported unless you or your team admin turn it on, and you can always see exactly what is reported.

## Later
- Ligatures and OpenType font features controls.
- Shared role presets for Ensemble.
- Accessibility (screen readers) review.

## Principles
- No telemetry unless you opt in.
- Safe by default around production environments and around your API keys.
- The same experience on every operating system.

*Product and service names on this page are used only to describe compatibility or the kind of experience we are aiming for. Cortya is independent and is not affiliated with, endorsed by or sponsored by any of them.*
