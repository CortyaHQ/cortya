# tmux in Cortya

tmux keeps your terminal sessions running on a machine, even when you close the window. Cortya can attach to a tmux session and show it as a normal tab, with Cortya's scrolling, search, copy and themes. **Every tmux pane is a tab.** A tmux window shows as a tab named after it; extra panes of a window are numbered tabs; windows you create inside tmux appear as new tabs by themselves, and renaming a window renames its tab. Splits shown as real splits come in a later release. tmux can run on this computer, inside WSL, or on another computer over SSH.

## Attach a session

1. Open the command palette (Ctrl+Shift+P) and choose **Attach tmux session**.
2. Cortya joins the tmux session named in Settings (`tmux.session_name`, `cortya` by default), or creates it if it does not exist.
3. Tabs open for the session's panes, each with its history (`tmux.history_lines` lines, 2000 by default), and what you type goes to the pane in front. The tab titles start with `tmux:`.

When tmux's own active window changes (for example you press your tmux prefix and `n`, or create a window) and you are in one of its tabs, the matching tab comes to the front.

Closing a tab lets go of its pane: the pane keeps running in tmux, and comes back as a tab if you attach again. Closing the last tab, or the window, detaches. tmux and everything running in it keeps going. A pane that ends inside tmux closes its tab.

## Where tmux runs (`tmux.target`)

- `local` (default): tmux on this computer. macOS and Linux: install tmux with your package manager. Windows has no tmux of its own: use WSL, SSH, or set `tmux.binary` to the full path of a tmux that runs on Windows (for example one from MSYS2).
- `wsl` or `wsl:DISTRO` (Windows only): tmux inside WSL, in the default or the named distribution. tmux must be installed there.
- `ssh://host` or `ssh://user@host`: tmux on another computer, through your own `ssh`. Cortya never stores a password and does not implement SSH. It runs ssh with `BatchMode=yes`, so it cannot ask for a password or a host-key question: use key-based login (an agent or an unencrypted key file), and connect once in a normal terminal first so the host is known. A port or other options go in your own ssh config file, not here.

Whatever the target, tmux 2.9 or newer is needed. `tmux.binary` is a program name or a path, never a command line, and applies to the local target. Cortya runs programs with fixed arguments and never through a shell.

## Settings

- `tmux.target` (default `local`): where tmux runs.
- `tmux.binary` (default `tmux`): the tmux program for a local target.
- `tmux.history_lines` (default 2000, 0 to 50000): history fetched when you attach.
- `tmux.reconnect` (default on): when the connection drops, attach again by itself (see below).
- `tmux.session_name` (default `cortya`): the session to join or create. Letters, digits, underscore, hyphen and dot, up to 64, not starting with a hyphen or dot.

## When the connection drops

If the connection ends without tmux saying so (the network goes away, the ssh process ends), Cortya says so in a notice and tries to attach again by itself: up to 5 attempts, waiting 2, 5, 10, 20 and 30 seconds before them. When one works, the session's panes open as fresh tabs with their history and the old, dead tabs close. What ran in tmux kept running the whole time. After the fifth failure it stops and tells you; run Attach tmux session when the connection is back. Turn it off with `tmux.reconnect = false`.

It does not reconnect when tmux itself ended the connection (someone detached the client, the session was closed, tmux was stopped) or when you closed the tabs: those are on purpose.

## What protects you

Everything tmux sends is treated as untrusted text. Cortya reads tmux's control stream with a strict parser that never hands it to the terminal engine; only the output of a pane reaches that pane's tab, and only after its history has arrived and been confirmed with a secret value that no pane can print. What you type is sent to tmux as hexadecimal bytes, never as text that tmux could interpret, and typing is ignored while history is still being replayed so a replay can never be answered. Counts of windows, panes and waiting commands are capped, and anything unexpected ends the attach with a plain message instead of guessing.

## Not yet

- Splits shown as splits, and tmux's own layout (each pane is its own tab for now).
- tmux's prefix keys are sent as typed to the pane, so your tmux configuration still applies inside the pane, but Cortya does not draw tmux's status line.
