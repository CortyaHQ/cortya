# The Security and Privacy team

Tests your own design for how it could be misused, what data it should not hold, and what to fix first.

Private testing: a key works only for an approved account. Id: `security`. Mode `deliberate`, rivalry `standard`, depth `standard`.

**Every result says:** This is AI opinion on what you described. It is not an audit, a penetration test, a certification or a sign-off, and no system was tested. Ask only about systems that are yours or that you may test.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Privacy Analyst (`privacy-analyst`) | Follows personal data from the person it describes to its deletion, and asks whether it is needed at all. |
| 2 | Cloud Architect (`cloud-architect`) | Designs cloud systems by weighing cost, security, resilience, and lock-in, and writing down the trade-offs. |
| 3 | Backend Developer (`backend-developer`) | Builds reliable services, APIs, and data access, and protects contracts that others depend on. |
| 4 | Attacker's View (`attackers-view`) | Thinks like someone trying to misuse your own system, and shows the shortest path to real damage. |
| Chair | Security Engineer (`security-engineer`) | Finds and reduces security risk through threat thinking, secure design, and proportionate controls. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** This is how our app issues API keys and what a key can do. What is the worst a leaked key allows, and what do we change first?

**A poor question:** Is my website secure?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.25 to $0.36 and took 82 to 174 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__security_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"This is how our app issues API keys and what a key can do. What is the worst a leaked key allows, and what do we change first?","team":"security","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-security-question-1" \
  -d '{"question":"This is how our app issues API keys and what a key can do. What is the worst a leaked key allows, and what do we change first?","team":"security"}'
```
