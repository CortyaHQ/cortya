# The Sales and Customer team

Works through a deal, a renewal or a complaint: what to offer, what to say, and which line would lose the customer.

Private testing: a key works only for an approved account. Id: `sales`. Mode `deliberate`, rivalry `standard`, depth `standard`.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Account Executive (`account-executive`) | Works out who decides, what they need to hear, and how the next conversation should go. |
| 2 | Support Lead (`support-lead`) | Looks at what happened to the customer, puts it right, and makes sure that it does not happen to the next one. |
| 3 | Product Manager (`product-manager`) | Turns needs into clear specs, priorities, and measurable outcomes the team can deliver. |
| 4 | Unhappy Customer (`unhappy-customer`) | Reads your answer as the customer who is already angry, and says which line makes them leave. |
| Chair | Revenue Lead (`revenue-lead`) | Weighs one customer against all of them, and decides what can honestly be offered. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** Our largest customer will renew only if we build a feature nobody else has asked for. Here are the figures and their email. What do we say?

**A poor question:** How do we sell more?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

3 runs each cost $0.30 to $0.38 and took 95 to 158 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__sales_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Our largest customer will renew only if we build a feature nobody else has asked for. Here are the figures and their email. What do we say?","team":"sales","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-sales-question-1" \
  -d '{"question":"Our largest customer will renew only if we build a feature nobody else has asked for. Here are the figures and their email. What do we say?","team":"sales"}'
```
