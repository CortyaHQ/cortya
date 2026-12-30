# The Marketing and Launch team

Decides who a launch is for, what it promises, where it runs, and why a buyer would not believe it.

Private testing: a key works only for an approved account. Id: `marketing`. Mode `deliberate`, rivalry `standard`, depth `standard`.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Copywriter (`copywriter`) | Writes clear, persuasive copy for ads, pages, and email, drafting variants and never inventing claims. |
| 2 | Product Manager (`product-manager`) | Turns needs into clear specs, priorities, and measurable outcomes the team can deliver. |
| 3 | Growth Analyst (`growth-analyst`) | Works out where buyers would come from, what each one costs, and how to tell if it worked. |
| 4 | Skeptical Buyer (`skeptical-buyer`) | Plays the buyer who has been burned before, and says which promise they do not believe and why. |
| Chair | Marketing Lead (`marketing-lead`) | Chooses who a launch is for, the one promise it makes, and what it deliberately leaves unsaid. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** Here are three promises for our landing page, with what the product does today. Which one would a buyer believe, and why not the others?

**A poor question:** How do we go viral?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.22 to $0.32 and took 62 to 87 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__marketing_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Here are three promises for our landing page, with what the product does today. Which one would a buyer believe, and why not the others?","team":"marketing","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-marketing-question-1" \
  -d '{"question":"Here are three promises for our landing page, with what the product does today. Which one would a buyer believe, and why not the others?","team":"marketing"}'
```
