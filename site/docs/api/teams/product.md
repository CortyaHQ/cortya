# The Product team

Decides what to build, how far to take it, and whether it is ready to ship.

Private testing: a key works only for an approved account. Id: `product`. Mode `deliberate`, rivalry `standard`, depth `standard`.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Senior Software Engineer (`senior-software-engineer`) | Designs and delivers complex features end to end and raises code quality through review. |
| 2 | Product Manager (`product-manager`) | Turns needs into clear specs, priorities, and measurable outcomes the team can deliver. |
| 3 | UX Designer (`ux-designer`) | Shapes user flows, wireframes, and interaction patterns so software is clear and usable. |
| 4 | QA Engineer (`qa-engineer`) | Plans risk-based testing, writes clear bug reports, and gives an honest go or no-go before release. |
| Chair | CTO (`cto`) | Sets technical direction and weighs build, buy, and bet decisions against what the team can ship. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** We have six weeks before our busiest season. Do we rebuild the checkout page or fix its ten worst bugs? Four in ten people leave at the address step.

**A poor question:** What is a good checkout page?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

3 runs each cost $0.28 to $0.35 and took 62 to 149 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__product_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"We have six weeks before our busiest season. Do we rebuild the checkout page or fix its ten worst bugs? Four in ten people leave at the address step.","team":"product","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-product-question-1" \
  -d '{"question":"We have six weeks before our busiest season. Do we rebuild the checkout page or fix its ten worst bugs? Four in ten people leave at the address step.","team":"product"}'
```
