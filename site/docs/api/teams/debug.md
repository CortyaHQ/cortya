# The Debug and Incident team

Finds the likeliest cause of a fault, the cheapest check that would prove it, and the safest way back.

Private testing: a key works only for an approved account. Id: `debug`. Mode `deliberate`, rivalry `standard`, depth `standard`.

**Every result says:** This team sees only the text you paste. It has not looked at your system, logs or code, and has run nothing. Treat a cause it names as a theory to test, and check each step before you run it.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Senior Software Engineer (`senior-software-engineer`) | Designs and delivers complex features end to end and raises code quality through review. |
| 2 | Backend Developer (`backend-developer`) | Builds reliable services, APIs, and data access, and protects contracts that others depend on. |
| 3 | DevOps Engineer (`devops-engineer`) | Builds delivery pipelines, environments, and infrastructure so changes ship safely and repeatably. |
| 4 | QA Engineer (`qa-engineer`) | Plans risk-based testing, writes clear bug reports, and gives an honest go or no-go before release. |
| Chair | Site Reliability Engineer (`site-reliability-engineer`) | Keeps services dependable through SLOs, calm incident response, and blameless learning. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** Requests time out for about ten minutes after each deploy, then recover. Here are the log lines and the deploy steps. What is the likeliest cause and the cheapest check?

**A poor question:** Why is my app slow?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.33 to $0.34 and took 76 to 90 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__debug_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Requests time out for about ten minutes after each deploy, then recover. Here are the log lines and the deploy steps. What is the likeliest cause and the cheapest check?","team":"debug","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-debug-question-1" \
  -d '{"question":"Requests time out for about ten minutes after each deploy, then recover. Here are the log lines and the deploy steps. What is the likeliest cause and the cheapest check?","team":"debug"}'
```
