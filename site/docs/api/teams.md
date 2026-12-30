# Teams

A team gives each seat a role and has a chair that writes the verdict. Pass its id as `team` to `deliberate` or to `POST /v1/runs`. Private testing: a key works only for an approved account.

These are the built-in teams available now. All of them are `deliberate` at `standard` depth and rivalry.

| Team | For | Seats (role ids) | Chair | Measured |
|---|---|---|---|---|
| [`product`](https://cortya.com/docs/api/teams/product/) | Decides what to build, how far to take it, and whether it is ready to ship. | `senior-software-engineer`, `product-manager`, `ux-designer`, `qa-engineer` | `cto` | 3 runs each cost $0.28 to $0.35 and took 62 to 149 seconds |
| [`exec`](https://cortya.com/docs/api/teams/exec/) | Weighs a business decision by its purpose, systems, daily work, technology, and money. | `cio`, `coo`, `cto`, `cfo` | `ceo` | 3 runs each cost $0.34 to $0.42 and took 69 to 117 seconds |
| [`debug`](https://cortya.com/docs/api/teams/debug/) | Finds the likeliest cause of a fault, the cheapest check that would prove it, and the safest way back. | `senior-software-engineer`, `backend-developer`, `devops-engineer`, `qa-engineer` | `site-reliability-engineer` | 2 runs each cost $0.33 to $0.34 and took 76 to 90 seconds |
| [`review`](https://cortya.com/docs/api/teams/review/) | Reviews a change or a design before it is merged: what breaks, what is exposed, and what could be simpler. | `security-engineer`, `qa-engineer`, `database-administrator`, `senior-software-engineer` | `software-architect` | 2 runs each cost $0.23 to $0.33 and took 62 to 77 seconds |
| [`writing`](https://cortya.com/docs/api/teams/writing/) | Makes a text land with its reader: what it is for, how it reads, and which claims it cannot support. | `copywriter`, `technical-writer`, `target-reader`, `fact-checker` | `editor` | 2 runs each cost $0.21 to $0.31 and took 46 to 57 seconds |
| [`marketing`](https://cortya.com/docs/api/teams/marketing/) | Decides who a launch is for, what it promises, where it runs, and why a buyer would not believe it. | `copywriter`, `product-manager`, `growth-analyst`, `skeptical-buyer` | `marketing-lead` | 2 runs each cost $0.22 to $0.32 and took 62 to 87 seconds |
| [`career`](https://cortya.com/docs/api/teams/career/) | Helps with an offer, a job search, a review, or a hard conversation at work, from both sides of the table. | `hiring-manager`, `recruiter`, `negotiation-coach`, `candid-peer` | `career-mentor` | 2 runs each cost $0.32 to $0.33 and took 77 to 127 seconds |
| [`security`](https://cortya.com/docs/api/teams/security/) | Tests your own design for how it could be misused, what data it should not hold, and what to fix first. | `privacy-analyst`, `cloud-architect`, `backend-developer`, `attackers-view` | `security-engineer` | 2 runs each cost $0.25 to $0.36 and took 82 to 174 seconds |
| [`research`](https://cortya.com/docs/api/teams/research/) | Says what is established, what is disputed, and what would have to be true for each option to be right. | `domain-researcher`, `synthesizer`, `methodologist` | `research-lead` | 2 runs each cost $0.29 to $0.30 and took 96 to 127 seconds |
| [`sales`](https://cortya.com/docs/api/teams/sales/) | Works through a deal, a renewal or a complaint: what to offer, what to say, and which line would lose the customer. | `account-executive`, `support-lead`, `product-manager`, `unhappy-customer` | `revenue-lead` | 3 runs each cost $0.30 to $0.38 and took 95 to 158 seconds |

The other 4 built-in teams are coming and cannot be run yet: [the list](https://cortya.com/teams/). You can also save [your own teams and roles](https://cortya.com/docs/api/your-own-team/).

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

Some teams carry a disclaimer: `exec`, `debug`, `career`, `security` and `review`. It is part of every result, in `disclaimer` and in the text. Some of a team's roles bring its disclaimer to any other run they are used in.
