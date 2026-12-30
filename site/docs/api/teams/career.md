# The Career team

Helps with an offer, a job search, a review, or a hard conversation at work, from both sides of the table.

Private testing: a key works only for an approved account. Id: `career`. Mode `deliberate`, rivalry `standard`, depth `standard`.

**Every result says:** This is AI opinion, not legal or HR advice. It promises no result in hiring, pay or promotion. For a contract, a complaint or a dismissal, ask a lawyer or your HR contact.

## Who is in it

| Seat | Role | What it does |
|---|---|---|
| 1 | Hiring Manager (`hiring-manager`) | Says how the person on the other side of the table reads a case, and what evidence is thin. |
| 2 | Recruiter (`recruiter`) | Shows how the search itself works: where openings come from, who to approach, and what to do next. |
| 3 | Negotiation Coach (`negotiation-coach`) | Prepares the ask: what to request, in what words, what to trade, and when to stop. |
| 4 | Candid Peer (`candid-peer`) | Says what a friend in the same line of work would say in private, and names the story that does not hold. |
| Chair | Career Mentor (`career-mentor`) | Helps a person see which choice fits the working life they want, and which doors it opens or shuts. |

A role is a way for a model to look at a question, not a person, and its answers can be wrong.

## What to ask

**A good question:** I have been offered the team lead role with a 6 percent raise. I like building things and dislike meetings. Do I take it, and what do I ask for?

**A poor question:** Will I get the job?

The good one gives the choice, the limits and the facts. The team sees only what you send it.

## What it cost and how long it took

2 runs each cost $0.32 to $0.33 and took 77 to 127 seconds. Live runs on 2026-12-30 (UTC), each on a different question, at the team's own depth and rivalry, at the prices of that day. That is what we saw, not a price or a promise. A run sets aside more than this while it works: see [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## Ask it

In Claude Code, with your question after the command:

```text
/mcp__cortya__career_team
```

Over REST, first what it would set aside, which is free:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"I have been offered the team lead role with a 6 percent raise. I like building things and dislike meetings. Do I take it, and what do I ask for?","team":"career","dry_run":true}'
```

Then the run, which **spends money**. Read its result with [`GET /v1/runs/{id}`](https://cortya.com/docs/api/rest/#get-a-run).

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: my-career-question-1" \
  -d '{"question":"I have been offered the team lead role with a 6 percent raise. I like building things and dislike meetings. Do I take it, and what do I ask for?","team":"career"}'
```
