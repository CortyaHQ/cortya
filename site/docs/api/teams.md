# Teams

A team gives each seat a role and has a chair that writes the verdict. Pass its id as `team` to `deliberate` or to `POST /v1/runs`. Private testing: a key works only for an approved account.

These are the built-in teams available now. Both are `deliberate` at `standard` depth and rivalry.

| Team | For | Seats (role ids) | Chair | Measured |
|---|---|---|---|---|
| [`product`](https://cortya.com/docs/api/teams/product/) | Decides what to build, how far to take it, and whether it is ready to ship. | `senior-software-engineer`, `product-manager`, `ux-designer`, `qa-engineer` | `cto` | 3 runs each cost $0.28 to $0.35 and took 62 to 149 seconds |
| [`exec`](https://cortya.com/docs/api/teams/exec/) | Weighs a business decision by its purpose, systems, daily work, technology, and money. | `cio`, `coo`, `cto`, `cfo` | `ceo` | 3 runs each cost $0.34 to $0.42 and took 69 to 117 seconds |

The other 12 built-in teams are coming and cannot be run yet: [the list](https://cortya.com/teams/). You can also save [your own teams and roles](https://cortya.com/docs/api/your-own-team/).

A role is a way for a model to look at a question, not a person, and its answers can be wrong. The API shows a built-in role's title and summary, not its instructions.

## Over MCP

In Claude Code, type the team's slash command and your question, or ask in your own words: "Ask the Cortya Product team whether this is ready to ship, and give it the test results as context."

## Over REST

`GET /v1/teams` lists the teams you can run and `GET /v1/teams/{id}` gives one card. Any field you add to a run replaces the team's own, so this asks the Product team at a lower depth, and only says what that would set aside:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Is this release ready to ship?","team":"product","depth":"quick","dry_run":true}'
```

## Disclaimers

Some teams, `exec` among them, carry a disclaimer. It is part of every result, in `disclaimer` and in the text. Some of a team's roles bring its disclaimer to any other run they are used in.
