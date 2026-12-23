# tmux in Cortya

tmux keeps your terminal sessions running on a machine, even when you close the window. Cortya can attach to a tmux session and show it as a normal tab, with Cortya's scrolling, search, copy and themes. This is an early step: **it shows one pane, the first one of the session you name.** Windows and splits of tmux, and tmux on another machine over SSH or inside WSL, come in later releases.

## Attach a session

1. Open the command palette (Ctrl+Shift+P) and choose **Attach tmux session**.
2. Cortya joins the tmux session named in Settings (`tmux.session_name`, `cortya` by default), or creates it if it does not exist.
3. A new tab shows the pane with its history (`tmux.history_lines` lines, 2000 by default), and what you type goes to it.

Closing the tab detaches. tmux and everything running in it keeps going, and attaching again brings the same pane back.

## What you need

- tmux 2.9 or newer, on the same computer as Cortya. macOS and Linux: install tmux with your package manager. Windows has no tmux of its own: set `tmux.binary` to the full path of a tmux that runs on Windows (for example one from MSYS2). WSL and SSH targets are not built yet.
- `tmux.binary` is a program name or a path, never a command line. Cortya runs it with fixed arguments and never through a shell.

## Settings

- `tmux.binary` (default `tmux`): the tmux program.
- `tmux.history_lines` (default 2000, 0 to 50000): history fetched when you attach.
- `tmux.session_name` (default `cortya`): the session to join or create. Letters, digits, underscore, hyphen and dot, up to 64, not starting with a hyphen or dot.

## What protects you

Everything tmux sends is treated as untrusted text. Cortya reads tmux's control stream with a strict parser that never hands it to the terminal engine; only the output of the pane you chose reaches the screen, and only after its history has arrived and been confirmed with a secret value that no pane can print. What you type is sent to tmux as hexadecimal bytes, never as text that tmux could interpret, and typing is ignored while history is still being replayed so a replay can never be answered. Counts of windows, panes and waiting commands are capped, and anything unexpected ends the attach with a plain message instead of guessing.

## Not yet

- More than one pane or window, splits and tmux's own layout.
- SSH, WSL, and a one-key reconnect after a dropped connection.
- tmux's prefix keys are sent as typed to the pane, so your tmux configuration still applies inside the pane, but Cortya does not draw tmux's status line.
