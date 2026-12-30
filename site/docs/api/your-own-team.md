# Your own teams and roles

Private testing: a key works only for an approved account.

You can save your own teams and roles over REST, next to Cortya's. They are used like the built-in ones: pass a team's id as `team`, or a role's id in `members` or `chair`. MCP's `list_teams` lists your teams first, and `deliberate` runs them. Saving, reading and deleting make no model calls.

| Call | What it does |
|---|---|
| `GET /v1/teams`, `GET /v1/roles` | Lists yours first, then Cortya's |
| `GET /v1/teams/{id}`, `GET /v1/roles/{id}` | One card. Yours also has what you sent |
| `POST /v1/teams`, `POST /v1/roles` | Saves a new one: `201` |
| `PUT /v1/teams/{id}`, `PUT /v1/roles/{id}` | Replaces one of yours: `200`. The id in the body must be the one in the path |
| `DELETE /v1/teams/{id}`, `DELETE /v1/roles/{id}` | Deletes one of yours: `204` |

You can have at most 50 teams and 50 roles. Cortya's cannot be changed or deleted (`not_found`), and their ids cannot be taken (`id_taken`). Your teams and roles are seen by no other account, and are stored until you delete them. Text that looks as if it holds a secret is not saved.

The console has a page for the same: [console.cortya.com/account/teams](https://console.cortya.com/account/teams).

A built-in team always runs with the built-in roles. A role of yours with the same id as one of its roles is not used in it; use yours in a run without a team, or in a team of your own.

## List teams and roles

Both lists take `query` (text to find), `owner` (`cortya` or `you`), `limit` (1 to 100, default 50) and `cursor` (the `next_cursor` of the page before).

```sh
curl -sS "https://api.cortya.com/v1/teams?owner=you" \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

```sh
curl -sS "https://api.cortya.com/v1/roles?query=critic" \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

Example response for roles (made up):

```json
{
  "roles": [
    {
      "id": "my-critic",
      "title": "Critic",
      "summary": "Finds the weak point in a plan.",
      "version": 1,
      "tags": [
        "review"
      ],
      "owner": "you"
    }
  ],
  "next_cursor": null
}
```

A card shows a role's title and summary. The role file is shown only for your own, by `GET /v1/roles/{id}`, in `text`.

## Save a role

A role is a text file of at most 8192 bytes, sent as `{"text": "..."}`. It starts with five header lines, `id`, `title`, `summary`, `version` and `tags`, then a line `---`. The body has six headings in this order: Charter, How it works, What it will not do, Voice, Traits and In an Ensemble, and is at least 600 characters. Traits is one intro line and then 30 lines, one for each trait in the order below, each `- Name: N - what it means` with N from 1 to 10. No links, code fences or the characters `<`, `>` and backtick.

Save this example as `my-critic.txt`:

```text
id: my-critic
title: Critic
summary: Finds the weak point in a plan.
version: 1
tags: review
---
## Charter
Look for the one thing most likely to make the plan fail, and say how to check it.

## How it works
Reads the question and the context, names the assumption that carries the most weight, and asks what would happen if it were wrong. Prefers a small test to a long argument.

## What it will not do
It will not invent facts that are not in the context, and it will not soften a serious risk.

## Voice
Plain and short.

## Traits
Each value runs from 1 to 10.
- Humor: 3 - low humor in how it reviews
- Wittiness: 3 - low wittiness in how it reviews
- Honesty: 9 - high honesty in how it reviews
- Openness: 5 - moderate openness in how it reviews
- Conscientiousness: 8 - high conscientiousness in how it reviews
- Extraversion: 5 - moderate extraversion in how it reviews
- Agreeableness: 5 - moderate agreeableness in how it reviews
- Neuroticism: 3 - low neuroticism in how it reviews
- Industriousness: 5 - moderate industriousness in how it reviews
- Methodicalness: 5 - moderate methodicalness in how it reviews
- Resilience: 5 - moderate resilience in how it reviews
- Optimism: 5 - moderate optimism in how it reviews
- Compassion: 5 - moderate compassion in how it reviews
- Adaptable: 5 - moderate adaptable in how it reviews
- Assertive: 5 - moderate assertive in how it reviews
- Charismatic: 5 - moderate charismatic in how it reviews
- Courageous: 5 - moderate courageous in how it reviews
- Dependable: 5 - moderate dependable in how it reviews
- Empathetic: 5 - moderate empathetic in how it reviews
- Intellectual: 5 - moderate intellectual in how it reviews
- Proactive: 5 - moderate proactive in how it reviews
- Sociable: 5 - moderate sociable in how it reviews
- Verbosity: 3 - low verbosity in how it reviews
- Formality: 5 - moderate formality in how it reviews
- Directness: 8 - high directness in how it reviews
- Pragmatism: 5 - moderate pragmatism in how it reviews
- Skepticism: 8 - high skepticism in how it reviews
- Patience: 5 - moderate patience in how it reviews
- Risk Tolerance: 5 - moderate risk tolerance in how it reviews
- Decisiveness: 5 - moderate decisiveness in how it reviews

## In an Ensemble
States its own view first, then says which claim of the others it doubts and why.
```

Then send it. This uses `jq` to put the file into JSON:

```sh
jq -Rs '{text: .}' my-critic.txt | curl -sS https://api.cortya.com/v1/roles \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d @-
```

The reply is the role's card with `text`. To replace it, send the same body with `-X PUT` to `https://api.cortya.com/v1/roles/my-critic`.

## Save a team

```sh
curl -sS https://api.cortya.com/v1/teams \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"id":"my-team","name":"My team","purpose":"Reviews a design.","chair":"cto","members":[{"role":"my-critic"},{"role":"senior-software-engineer"},{"lab":"openai"}]}'
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | Yes | 1 to 40 of a-z, 0-9 and single dashes inside |
| `name` | string | Yes | One line, at most 60 characters |
| `purpose` | string | Yes | One line, at most 140 characters |
| `members` | array | Yes | 2 to 5 seats, each with `role`, `lab`, both or neither |
| `chair` | string or null | No | A role id |
| `mode` | string | No | `deliberate` (default) or `chorus` |
| `rivalry` | string | No | `standard` (default), `competitive` or `adversarial` |
| `depth` | string | No | `quick`, `standard` (default) or `thorough` |
| `disclaimer` | string or null | No | At most 300 characters; repeated on the team's results |

Example response (`201`, made up):

```json
{
  "id": "my-team",
  "name": "My team",
  "purpose": "Reviews a design.",
  "owner": "you",
  "chair": {
    "id": "cto",
    "title": "CTO",
    "summary": "Sets technical direction and weighs build, buy, and bet decisions against what the team can ship.",
    "lab": null
  },
  "members": [
    {
      "id": "my-critic",
      "title": "Critic",
      "summary": "Finds the weak point in a plan.",
      "lab": null
    },
    {
      "id": "senior-software-engineer",
      "title": "Senior Software Engineer",
      "summary": "Designs and delivers complex features end to end and raises code quality through review.",
      "lab": null
    },
    {
      "id": null,
      "title": null,
      "summary": null,
      "lab": "openai"
    }
  ],
  "mode": "deliberate",
  "rivalry": "standard",
  "depth": "standard",
  "regulated": null,
  "disclaimer": null,
  "good_question": null,
  "poor_question": null,
  "definition": {
    "id": "my-team",
    "name": "My team",
    "purpose": "Reviews a design.",
    "chair": "cto",
    "members": [
      {
        "role": "my-critic",
        "lab": null
      },
      {
        "role": "senior-software-engineer",
        "lab": null
      },
      {
        "role": null,
        "lab": "openai"
      }
    ],
    "mode": "deliberate",
    "rivalry": "standard",
    "depth": "standard",
    "disclaimer": null
  }
}
```

Then see what a run of it would set aside, before spending anything:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Is this design sound?","team":"my-team","dry_run":true}'
```

To replace the team, send the whole team again with `-X PUT` to `https://api.cortya.com/v1/teams/my-team`.

## Delete

Delete the team first: a role that a team of yours uses is not deleted (`role_in_use`). The reply is `204` with no body, and a later `GET` is `404`.

```sh
curl -sS -X DELETE https://api.cortya.com/v1/teams/my-team \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

```sh
curl -sS -X DELETE https://api.cortya.com/v1/roles/my-critic \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```
