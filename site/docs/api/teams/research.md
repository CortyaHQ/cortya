# The Research team

Says what is established, what is disputed, and what would have to be true for each option to be right.

Private testing: a key works only for an approved account. Id: `research`. Mode `deliberate`, rivalry `standard`, depth `standard`.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Domain Researcher (`domain-researcher`) | Lays out what is known in a field, how its terms are used, and where informed people disagree. |
| 2 | Synthesizer (`synthesizer`) | Finds the pattern that makes scattered findings fit together, and puts it so it can be used. |
| 3 | Methodologist (`methodologist`) | Tests how a conclusion was reached, and names the step in the reasoning that would not hold. |
| Chair | Research Lead (`research-lead`) | Turns a broad question into one that can be answered, and says how far the answer can be trusted. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** What would have to be true for a local-first sync engine to be the right choice for a five-person team building a notes app?

**A poor question:** What is the best database?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.29 to $0.30 and took 96 to 127 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__research_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"What would have to be true for a local-first sync engine to be the right choice for a five-person team building a notes app?","team":"research","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-research-question-1" \
  -d '{"question":"What would have to be true for a local-first sync engine to be the right choice for a five-person team building a notes app?","team":"research"}'
```
