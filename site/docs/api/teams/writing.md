# The Writing and Editing team

Makes a text land with its reader: what it is for, how it reads, and which claims it cannot support.

Private testing: a key works only for an approved account. Id: `writing`. Mode `deliberate`, rivalry `standard`, depth `standard`.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Copywriter (`copywriter`) | Writes clear, persuasive copy for ads, pages, and email, drafting variants and never inventing claims. |
| 2 | Technical Writer (`technical-writer`) | Writes clear, accurate documentation and release notes for the people who will read them. |
| 3 | Target Reader (`target-reader`) | Reads as the person the text is meant for, and reports where they stop, doubt, or misread. |
| 4 | Fact Checker (`fact-checker`) | Marks every claim a text cannot support from what was given, and says what would support it. |
| Chair | Editor (`editor`) | Decides what a piece of writing is for, what stays in it, and what is cut. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** This is our price-change email to 900 small customers. Where will they stop reading or get angry? Rewrite those lines.

**A poor question:** Can you make this sound better?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.21 to $0.31 and took 46 to 57 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__writing_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"This is our price-change email to 900 small customers. Where will they stop reading or get angry? Rewrite those lines.","team":"writing","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-writing-question-1" \
  -d '{"question":"This is our price-change email to 900 small customers. Where will they stop reading or get angry? Rewrite those lines.","team":"writing"}'
```
