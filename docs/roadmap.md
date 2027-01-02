# Cortya roadmap

Cortya's focus is its API: a team of AI models you ask from Claude Code or another MCP client. This page tracks direction, not dates, and the order can change.

Jump to: [Now](#now) · [Next](#next) · [Later](#later) · [Already built](#already-built)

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

## Next
- Delete your account yourself, from the console.
- See your usage through the API.
- Search the docs from your AI tool.

## Later
- Spending exports and budgets for organisations.
- Single sign-on.
- Join your organisation automatically by email domain.
- Email notices, such as invitations and receipts.

## Already built

### API
- Ask 2 to 5 AI models the same question and see the answers side by side (`ask`).
- Team runs: seats answer, vote on each other's claims, and a chair writes a verdict that keeps the disagreement (`deliberate`).
- 10 built-in teams, plus your own teams and roles.
- The same runs over MCP and over REST.
- Per-key daily spending limits.

### Console
- Sign up and sign in.
- API keys, daily limits, and your runs and API activity.
- Pay by card or Link, with optional auto reload.
- Organisations: invite people, set roles, and share a balance.
- A Connect page that takes you from a new key to a working setup.
- A simpler start: one clear next step on the overview, and a shorter Connect page.

## Principles
- No telemetry unless you opt in.
- Safe by default around your API keys.

*Product and service names on this page are used only to describe compatibility. Cortya is independent and is not affiliated with, endorsed by or sponsored by any of them.*
