# The Code and Design Review team

Reviews a change or a design before it is merged: what breaks, what is exposed, and what could be simpler.

Private testing: a key works only for an approved account. Id: `review`. Mode `deliberate`, rivalry `standard`, depth `standard`.

**Every result says:** This is AI opinion on the text you gave. It is not an audit, a penetration test, a certification or a sign-off, and nothing was run. A person must still review the change before it is merged.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Security Engineer (`security-engineer`) | Finds and reduces security risk through threat thinking, secure design, and proportionate controls. |
| 2 | QA Engineer (`qa-engineer`) | Plans risk-based testing, writes clear bug reports, and gives an honest go or no-go before release. |
| 3 | Database Administrator (`database-administrator`) | Keeps databases healthy, fast, recoverable, and locked down, with rehearsed migrations and verified backups. |
| 4 | Senior Software Engineer (`senior-software-engineer`) | Designs and delivers complex features end to end and raises code quality through review. |
| Chair | Software Architect (`software-architect`) | Designs system structure, weighs trade-offs, and records decisions so the build stays coherent. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** Here is the migration and the code that uses it. What breaks under load or on rollback, and what would you change before we merge?

**A poor question:** Is this code good?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.23 to $0.33 and took 62 to 77 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__review_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Here is the migration and the code that uses it. What breaks under load or on rollback, and what would you change before we merge?","team":"review","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-review-question-1" \
  -d '{"question":"Here is the migration and the code that uses it. What breaks under load or on rollback, and what would you change before we merge?","team":"review"}'
```
