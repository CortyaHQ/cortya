# Cortya

Bring a team of AI models into the tool you already use. The Cortya API lets Claude Code, another MCP client, or your own program put a question to several AI models and get their answers side by side, or one verdict after they have voted on each other's claims.

**Sign up at https://console.cortya.com with your email address or Google.** Runs are paid from a balance you buy, your own or an organisation's, and [accounts you sign up yourself have lower limits](https://cortya.com/docs/api/#new-accounts). There are ten built-in teams with expert roles (`product`, `exec`, `debug`, `review`, `writing`, `research`, `sales`, `marketing`, `security`, `career`), and you can save your own teams and roles over REST.

This repository is the public home of Cortya: documentation, the roadmap and feedback. Development happens in a private repository.

- Website: https://cortya.com
- New here? What it is and when a team is worth it: https://cortya.com/docs/api/start/
- Set it up with your assistant: tell Claude Code "Set up Cortya for me using https://cortya.com/setup.md"
- API reference: https://cortya.com/docs/api/
- OpenAPI description: https://cortya.com/docs/api/openapi.json
- Teams, and when to use each: https://cortya.com/teams/
- Roadmap: [docs/roadmap.md](docs/roadmap.md)
- Feedback and bug reports: https://cortya.com/feedback/ (issues here are public; for anything private, write to hello@cortya.com)
- Privacy notice: https://cortya.com/privacy/ and terms: https://cortya.com/terms/

Nothing in this repository is hand-edited source code.

## The API

With an account and a key from the console:

```sh
claude mcp add --transport http cortya https://api.cortya.com/mcp --header "Authorization: Bearer <key>"
```

- `ask`: 2 to 5 answers to the same question, side by side.
- `deliberate`: several seats (three without a team, three or four in a built-in team, up to five in your own) answer and vote on each other's claims, then a chair writes a verdict that keeps the disagreement. With `team`, a team's roles fill the seats; `list_teams` lists the teams.
- `get_run` fetches a run that is still working; `status` shows what you can still spend.

Programs can use REST at `https://api.cortya.com/v1` with the same key: start, read, list and cancel runs, check status, and save your own teams and roles. Your runs and spend, with a CSV file, are at https://console.cortya.com/account/runs. See the [REST reference](https://cortya.com/docs/api/rest/), with examples in curl, Python and TypeScript.

Each `ask`, `deliberate` and REST run spends money from your Cortya balance. Cortya does not store or log your questions or the answers; [data handling](https://cortya.com/docs/api/#data) says what is kept and where the content goes.

## Security

Report a vulnerability privately: see [SECURITY.md](SECURITY.md).
