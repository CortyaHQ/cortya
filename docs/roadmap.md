# Cortya roadmap

Cortya's focus is its API: a team of AI models you ask from Claude Code or another MCP client. This page tracks direction, not dates, and the order can change.

Jump to: [Now](#now) · [Already built](#already-built-newest-first)

## Now
- **The API is live: sign up at https://console.cortya.com.** It works over MCP at `https://api.cortya.com/mcp`:
  - `ask` gets 2 to 5 answers to the same question, side by side.
  - `deliberate` has several seats (three without a team, three or four in a built-in team, up to five in your own) answer and vote on each other's claims, then a chair writes a verdict that keeps the disagreement.
  - `list_teams`, `get_run` and `status` list the teams, fetch a slow run and show what you can still spend. They are free.
- The [API reference](https://cortya.com/docs/api/) covers connecting, keys, limits, errors and data handling.
- **Teams**: groups of expert roles for one kind of question. The [Teams page](https://cortya.com/teams/) shows the 10 built-in ones. You can also save your own teams and roles over REST.
- **REST**: the same runs from any program, without an MCP client.
- **Payments**: you buy a balance by card or Link, and can have auto reload top it up.
- **Organisations**: anyone signed in can create one in the console and invite people. An organisation can have its own balance, which its members spend with organisation keys under daily limits the owner sets.

## Already built (newest first)
- Cortya API, first version (2026-12-29): `ask`, `deliberate`, `get_run` and `status` over MCP, with API keys and daily spending limits in the console.
- Cortya console, the web service for accounts and keys: sign-in and accounts (console 0.1.0), organisations and roles (0.2.0), managed AI connections with a spending limit (0.3.0) and usage reports (0.4.0).
- Feedback: https://cortya.com/feedback/ explains how to request a feature, vote on ideas and report a bug.

## Principles
- No telemetry unless you opt in.
- Safe by default around your API keys.

*Product and service names on this page are used only to describe compatibility or the kind of experience we are aiming for. Cortya is independent and is not affiliated with, endorsed by or sponsored by any of them.*
