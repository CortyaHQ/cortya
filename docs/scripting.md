# Scripting Cortya

Cortya can be driven from a script with `cortya-ctl`, a small command line program that ships next to `cortya.exe` (in the installer, the zip and, with the installer's PATH option, on your PATH). It talks to a running Cortya over a private named pipe.

**Scripting is on by default, and you can turn it off.** Out of the box a script can list your sessions and switch between them, open one and split a pane. Reading what is on a screen, closing sessions and typing into them are separate switches that are off until you turn them on. Turn scripting off completely in Settings under Scripting, or with `cortya config --set scripting.enabled false` (restart Cortya); then Cortya opens no pipe at all. A team file or an administrator can lock it either way.

## Choosing what scripts may do

In your `config.toml` (open it from the command palette, Ctrl+Shift+P, "Open config file"):

```toml
[scripting]
enabled = true            # on by default; set false to turn scripting off (restart Cortya after changing this)
allow_navigate = true     # focus a session, open a new one (on by default)
allow_read_text = false   # read what is on a session's screen
allow_close = false       # close sessions
allow_input = false       # type into sessions (this runs commands as you)
```

Each capability is its own switch because they are not equally risky: a screen can hold passwords and tokens, and typing into a shell runs commands as you. `cortya-ctl` tells you which setting to change when it refuses something. The switches (except `enabled`) apply immediately; change them from the palette or the file.

## Commands

| Command | What it does | Needs |
|---|---|---|
| `cortya-ctl version` | Cortya and protocol version | always |
| `cortya-ctl sessions` | id, title, active, exited, shown (on screen), running agent of each session | always |
| `cortya-ctl focus <id>` | switch to a session (or pane) | `allow_navigate` |
| `cortya-ctl split [right\|down]` | split the current pane; a new session opens beside or below it | `allow_navigate` |
| `cortya-ctl prompt <prev\|next>` | scroll the active session to the previous or next command prompt (needs the PowerShell shell integration) | `allow_navigate` |
| `cortya-ctl history <id>` | the commands that session has run, oldest first: `text`, `exit` (null until the shell reports it) and `at` (seconds since 1970); needs the shell integration | `allow_read_text` |
| `cortya-ctl last-output <id>` | the output of that session's last finished command (`lines` is null when there is none) | `allow_read_text` |
| `cortya-ctl new [--profile NAME]` | open a session with the default shell, or from a configured profile | `allow_navigate` |
| `cortya-ctl text <id> [--scrollback N]` | the screen text (and N more rows above it) | `allow_read_text` |
| `cortya-ctl close <id> [--force]` | close a session; one with a running program refuses unless `--force` and `allow_input` | `allow_close` |
| `cortya-ctl send <id> <text...>` | type text into a session (add a carriage return to press Enter) | `allow_input` |
| `cortya-ctl raw '<json>'` | send a request object yourself | per command |

Output is one line of JSON. Exit codes: 0 ok, 1 Cortya refused, 2 usage error, 3 no trustworthy Cortya could be reached.

```powershell
cortya-ctl sessions
cortya-ctl text 1 --scrollback 50 | ConvertFrom-Json | Select-Object -ExpandProperty result
```

## The protocol (version 1)

Other tools can speak it directly. `%LOCALAPPDATA%\cortya\ctl.json` holds `{"v":1,"pipe":"cortya-...","token":"...","pid":1234}` while Cortya runs with scripting on. Open the named pipe `\\.\pipe\<pipe>`, then exchange newline-delimited JSON:

1. First send `{"v":1,"token":"<token>"}`; the reply is `{"ok":true,...}` or an `unauthorized` error.
2. Then send requests like `{"v":1,"id":7,"cmd":"sessions"}` or `{"v":1,"id":8,"cmd":"text","args":{"id":1,"scrollback":20}}`; each gets one reply line `{"v":1,"id":7,"ok":true,"result":{...}}` or `{"v":1,"id":7,"ok":false,"error":{"code":"forbidden","message":"..."}}`.

Error codes: `bad_request`, `bad_version`, `unauthorized`, `unknown_command`, `forbidden`, `not_found`, `busy`, `too_large`, `rate_limited`. Within version 1 changes are additive only (new commands, new result fields).

Limits: requests up to 64 KB, replies up to 256 KB, 4 connections at once, 50 requests per second per connection, 60 seconds idle.

## What protects it

- Only you can open the pipe (it is restricted to your account and SYSTEM, remote connections are refused, and Cortya creates it before anything else can claim the name).
- A client must present the secret token, which lives in a file only you can read. `cortya-ctl` also checks that the pipe is served by the Cortya process named in that file before sending anything, and never lets the server act as you.
- Nothing a program prints in a terminal can trigger a command; scripting only responds to requests on the pipe.
- A Cortya running as administrator opens no pipe unless you set `scripting.allow_elevated = true`.
- Anything on your account that can read your files can also read the token, so treat scripting like any other tool that lets your programs run commands as you, and leave the risky switches off unless you need them.
