# The Exec team

Weighs a business decision by its purpose, systems, daily work, technology, and money.

Private testing: a key works only for an approved account. Id: `exec`. Mode `deliberate`, rivalry `standard`, depth `standard`.

**Every result says:** This is AI opinion, not financial, investment or legal advice. It rests only on what you wrote. Check the figures and ask a qualified adviser before you act.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | CIO (`cio`) | Judges whether the systems, data, and security already in place can carry a decision safely. |
| 2 | COO (`coo`) | Turns a decision into named owners, dates, and handoffs, and says what breaks in daily work. |
| 3 | CTO (`cto`) | Sets technical direction and weighs build, buy, and bet decisions against what the team can ship. |
| 4 | CFO (`cfo`) | Works out what a decision costs, when it pays back, and how bad it gets if the hopes are wrong. |
| Chair | CEO (`ceo`) | Decides whether a thing is the right one to do at all, and says plainly what is given up for it. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** Do we build our own billing or buy it? We have nine months of money left, two engineers who could build it, and 300 customers billed by hand.

**A poor question:** How do we grow the business?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

3 runs each cost $0.34 to $0.42 and took 69 to 117 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__exec_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Do we build our own billing or buy it? We have nine months of money left, two engineers who could build it, and 300 customers billed by hand.","team":"exec","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-exec-question-1" \
  -d '{"question":"Do we build our own billing or buy it? We have nine months of money left, two engineers who could build it, and 300 customers billed by hand.","team":"exec"}'
```
