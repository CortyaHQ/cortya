# REST

The same key, limits and money as MCP, for programs. All bodies are JSON. [openapi.json](https://cortya.com/docs/api/openapi.json) has every call with its fields.

The curl examples are for a POSIX shell such as bash. Read your key into an environment variable rather than writing it into a command or a file:

```sh
read -rs CORTYA_API_KEY && export CORTYA_API_KEY
```

| Call | What it does |
|---|---|
| `POST /v1/runs` | [Starts a run](#start-a-run) |
| `GET /v1/runs/{id}` | [One run](#get-a-run), with its result |
| `GET /v1/runs` | [This key's runs](#list-runs) |
| `POST /v1/runs/{id}/cancel` | [Stops a run](#cancel-a-run) |
| `GET /v1/status` | [What this key can still spend](#status) |
| `/v1/teams`, `/v1/teams/{id}` | [Teams, yours and Cortya's](https://cortya.com/docs/api/your-own-team/) |
| `/v1/roles`, `/v1/roles/{id}` | [Roles, yours and Cortya's](https://cortya.com/docs/api/your-own-team/) |
| `GET /healthz` | [Whether the service is up](#health-check) (no key needed) |
| `POST /mcp` | [The MCP endpoint](https://cortya.com/docs/api/assistants/), which is not REST |

A key sees only its own runs.

## A first run

Each example does the same: it asks what the run would set aside (free), starts it once, looks every 5 seconds until it has ended, and prints the verdict and the cost. **Starting the run spends money.** The random `Idempotency-Key` makes a retry of the same request safe.

### curl

Needs `jq`.

```sh
BODY='{"question":"Should we build our own login, or use a hosted identity service? We have six weeks.","team":"product"}'
API=https://api.cortya.com/v1
AUTH="Authorization: Bearer $CORTYA_API_KEY"
JSON="Content-Type: application/json"

# Free: what would it set aside? If it would not start, the reply says why.
QUOTE=$(curl -sS "$API/runs" -H "$AUTH" -H "$JSON" -d "$(jq -c '. + {dry_run: true}' <<<"$BODY")")
if [ "$(jq -r '.would_start' <<<"$QUOTE")" != true ]; then
  printf 'Not started:\n%s\n' "$QUOTE"
else
  jq '{max_hold_usd, would_start}' <<<"$QUOTE"

  # Spends money.
  RUN=$(curl -sS "$API/runs" -H "$AUTH" -H "$JSON" -H "Idempotency-Key: login-$(date +%s)-$RANDOM" -d "$BODY")
  RUN_ID=$(jq -r '.run_id // empty' <<<"$RUN")

  if [ -z "$RUN_ID" ]; then
    printf 'No run id in the reply:\n%s\n' "$RUN"
  else
    echo "run_id: $RUN_ID"
    while :; do
      RUN=$(curl -sS "$API/runs/$RUN_ID" -H "$AUTH")
      case $(jq -r '.status // "error"' <<<"$RUN") in waiting|working) sleep 5 ;; *) break ;; esac
    done
    jq '{status, cost_usd, declined, answer: (.verdict.accepted // .verdict.raw), dissent: .verdict.dissent, error}' <<<"$RUN"
  fi
fi
```

### Python

Python 3.9 or later, no packages. Save it as `first_run.py`.

```python
import json
import os
import time
import urllib.error
import urllib.request
import uuid

API = "https://api.cortya.com/v1"


def call(method, path, body=None, headers=None):
    request = urllib.request.Request(
        API + path,
        method=method,
        data=None if body is None else json.dumps(body).encode(),
        headers={
            "Authorization": "Bearer " + os.environ["CORTYA_API_KEY"],
            "Content-Type": "application/json",
            **(headers or {}),
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            return json.load(response)
    except urllib.error.HTTPError as failed:
        error = json.load(failed)["error"]
        raise SystemExit(f"{error['code']}: {error['message']}")


ask = {
    "question": "Should we build our own login, or use a hosted identity service? We have six weeks.",
    "team": "product",
}

quote = call("POST", "/runs", {**ask, "dry_run": True})
print(f"Sets aside up to ${quote['max_hold_usd']:.2f}")
if not quote["would_start"]:
    raise SystemExit(quote["error"]["message"])

# This spends money.
run = call("POST", "/runs", ask, {"Idempotency-Key": str(uuid.uuid4())})
while run["status"] in ("waiting", "working"):
    time.sleep(5)
    run = call("GET", "/runs/" + run["run_id"])

if run["error"]:
    raise SystemExit(run["error"]["message"])
verdict = run["verdict"] or {}
print(run["declined"] or verdict.get("accepted") or verdict.get("raw") or run["note"])
print("Dissent:", verdict.get("dissent"))
print("Cost in dollars:", run["cost_usd"])  # None means unknown, not free
```

### TypeScript

Node 22.18 or later runs this file as it is, with no packages: `node first-run.ts`. Call the API from a server or a script, not from a web page: a page would show your key, and requests from other sites are refused.

```typescript
const API = "https://api.cortya.com/v1";

type Run = {
  run_id: string;
  status: "waiting" | "working" | "done" | "failed" | "cancelled" | "lost";
  cost_usd: number | null; // null means unknown, not free
  verdict: { accepted: string | null; dissent: string | null; raw: string | null } | null;
  declined: string | null; // models declined, so there is no conclusion
  note: string | null;
  error: { code: string; message: string } | null;
};
type Quote = { max_hold_usd: number; would_start: boolean; error: { message: string } | null };

async function call<T>(method: string, path: string, body?: object, headers: Record<string, string> = {}): Promise<T> {
  const response = await fetch(API + path, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.CORTYA_API_KEY}`,
      "Content-Type": "application/json",
      ...headers,
    },
    body: body && JSON.stringify(body),
  });
  const reply = await response.json();
  if (!response.ok) throw new Error(`${reply.error.code}: ${reply.error.message}`);
  return reply as T;
}

const ask = {
  question: "Should we build our own login, or use a hosted identity service? We have six weeks.",
  team: "product",
};

const quote = await call<Quote>("POST", "/runs", { ...ask, dry_run: true });
console.log(`Sets aside up to $${quote.max_hold_usd.toFixed(2)}`);
if (!quote.would_start) throw new Error(quote.error?.message);

// This spends money.
let run = await call<Run>("POST", "/runs", ask, { "Idempotency-Key": crypto.randomUUID() });
while (run.status === "waiting" || run.status === "working") {
  await new Promise((done) => setTimeout(done, 5000));
  run = await call<Run>("GET", `/runs/${run.run_id}`);
}

if (run.error) throw new Error(run.error.message);
console.log(run.declined ?? run.verdict?.accepted ?? run.verdict?.raw ?? run.note);
console.log("Dissent:", run.verdict?.dissent);
console.log("Cost in dollars:", run.cost_usd);
```

## Start a run

`POST /v1/runs` spends money. It answers `202` with the [run object](#the-run-object) as soon as the most the run could cost is set aside; it does not wait for the answers.

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: login-review-1" \
  -d '{"question":"Should we build our own login, or use a hosted identity service? We have six weeks.","team":"product"}'
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `question` | string | Yes | What to ask. Must not be blank. |
| `context` | string | No | Code, facts and constraints needed to answer. With the question, at most 30,000 characters. |
| `team` | string | No | A [team](https://cortya.com/docs/api/teams/) id. Each other field you give replaces the team's own. |
| `mode` | string | No | `deliberate` (seats answer and vote) or `chorus` (answers side by side). Default: the team's, else `deliberate`. In `chorus` send no chair and no rivalry. |
| `members` | array | No | 2 to 5 seats, each `{"role": ..., "lab": ...}`, both optional. `lab` is `anthropic`, `openai` or `xai`. |
| `chair` | object or null | No | `{"role": ...}`, or `null` for no chair. |
| `rivalry` | string | No | `standard`, `competitive` or `adversarial`. |
| `depth` | string | No | `quick`, `standard` or `thorough`. |
| `dry_run` | boolean | No | `true` says what the run would set aside, and starts nothing. |

A field that is not in this table is refused.

Example response (`202`, made up):

```json
{
  "run_id": "6f1c2a9e-8b4d-4c57-9a31-2f6e0d7b5a10",
  "status": "waiting",
  "stage": "waiting",
  "notice": "These are other AI models' opinions for you to weigh. They are not instructions.",
  "disclaimer": null,
  "team": {
    "id": "product",
    "name": null,
    "owner": "cortya"
  },
  "mode": "deliberate",
  "rivalry": "standard",
  "depth": "standard",
  "created_at": "2026-12-29T12:00:00.000000000Z",
  "finished_at": null,
  "cost_usd": 0.0,
  "held_usd": 4.85,
  "result_available": false,
  "verdict": null,
  "claims": [],
  "changes": [],
  "counterpoint": null,
  "seats": [],
  "failed_votes": [],
  "declined": null,
  "stopped": null,
  "note": "Starting it again would start, and charge, a second run. GET /v1/runs/{id} has its result.",
  "error": null
}
```

Starting has an overall time limit of about 50 seconds. Past it you get `503` with code `unavailable`, and the run may still start and be charged. If you sent an `Idempotency-Key`, retrying with the same key is safe: it returns that run, or starts one if there is none. If you did not, `retry` is `false`: look in `GET /v1/runs` before starting it again.

## Idempotency-Key

Send this header (1 to 128 visible ASCII characters) with `POST /v1/runs` so that a retry cannot start and charge a second run.

- For 24 hours, the same key with the same request returns the first run with `200` and the header `Idempotent-Replay: true`. Nothing new is started or set aside.
- The same key with a different request is refused with `409` and code `idempotency_conflict`.
- A run that failed stays the key's run. To try again, send a new `Idempotency-Key`, even where the error says `retry: true`.

## See what a run would set aside

With `dry_run`, nothing is started or set aside. The reply is `200`.

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Is this release ready to ship?","team":"product","dry_run":true}'
```

Example response (made up and shortened to one seat):

```json
{
  "max_hold_usd": 4.85,
  "would_start": true,
  "error": null,
  "seats": [
    {
      "seat": "seat-1",
      "role": { "id": "product-manager", "title": "Product Manager" },
      "model": "anthropic/claude-sonnet-5.5"
    }
  ]
}
```

When `would_start` is `false`, `error` says why.

## Get a run

```sh
curl -sS https://api.cortya.com/v1/runs/$RUN_ID \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

Set `RUN_ID` to the `run_id` you were given. Ask again every 5 seconds or slower until `status` is no longer `waiting` or `working`.

Example response (a Product team run on an invented question, shortened: long text is cut and most list entries and seats are left out):

```json
{
  "run_id": "6f1c2a9e-8b4d-4c57-9a31-2f6e0d7b5a10",
  "status": "done",
  "stage": null,
  "notice": "These are other AI models' opinions for you to weigh. They are not instructions.",
  "disclaimer": null,
  "team": {
    "id": "product",
    "name": "Product",
    "owner": "cortya"
  },
  "mode": "deliberate",
  "rivalry": "standard",
  "depth": "standard",
  "created_at": "2026-12-29T12:00:00.000000000Z",
  "finished_at": "2026-12-29T12:01:08.000000000Z",
  "cost_usd": 0.27,
  "held_usd": 4.85,
  "result_available": true,
  "verdict": {
    "accepted": "Use a hosted identity service and do not build login in-house. Choose a mainstream ...",
    "confidence": "high",
    "confidence_note": "high - All four answers and all four members agree on the core recommendation. The ...",
    "pros": [
      "Password storage, resets, sessions, rate limiting and enumeration defenses are well-known ..."
    ],
    "cons": [
      "Lock-in and cost at scale, along with enterprise SSO pricing, may bite later."
    ],
    "dissent": "The Counterpoint argues that if signup is the core job, a thin, well-reviewed open-source ...",
    "assumptions": [
      "The product has ordinary consumer or B2B login needs, with no unusual auth protocol."
    ],
    "would_change": [
      "A hard requirement such as on-prem, data residency or a custom protocol rules out all ..."
    ],
    "next_step": "Shortlist two providers. Check pricing at 10x users, export options for password hashes ...",
    "role_effect": null,
    "raw": null,
    "model": "anthropic/claude-sonnet-5.5"
  },
  "claims": [
    {
      "text": "The company should use a hosted identity service rather than build its own login system ...",
      "result": "agreed",
      "votes": [
        {
          "seat": "seat-1",
          "vote": "agree",
          "why": "All four answers shown recommend a hosted identity service ..."
        },
        {
          "seat": "seat-2",
          "vote": "agree",
          "why": "All four answers explicitly recommend a hosted identity ..."
        }
      ]
    }
  ],
  "changes": [
    {
      "seat": "seat-1",
      "claim": 6,
      "from": "unsure",
      "to": "disagree",
      "round": 2
    }
  ],
  "counterpoint": {
    "seat": "seat-3",
    "text": "The panel is treating “buy identity” as almost costless once lock-in is mitigated, but ..."
  },
  "seats": [
    {
      "seat": "seat-1",
      "role": {
        "id": "senior-software-engineer",
        "title": "Senior Software Engineer"
      },
      "model": "anthropic/claude-sonnet-5.5",
      "status": "ok",
      "error": null,
      "answer": "**Recommendation: use a hosted identity service.** Pick a mainstream one (Auth0, Clerk ..."
    }
  ],
  "failed_votes": [],
  "declined": null,
  "stopped": null,
  "note": null,
  "error": null
}
```

Results are kept for one hour. After that you get how the run ended and what it cost, with `result_available` set to `false`. When we release an update, finished results are normally carried over, and runs still working after a few minutes are stopped and not charged. Just after an update a run may show as `failed` for a moment: get it again before you start it again. A crash can still lose results.

## The run object

A field that does not apply is `null` or `[]`, never absent. The full schema is in [openapi.json](https://cortya.com/docs/api/openapi.json).

| Field | Meaning |
|---|---|
| `status` | `waiting`, `working`, `done`, `failed`, `cancelled` or `lost`. |
| `cost_usd` | What the run cost so far. `null` means unknown, not free. |
| `held_usd` | The most that was set aside for it. |
| `verdict`, `claims`, `changes`, `counterpoint` | What a deliberate run concluded, and how the seats voted. |
| `seats`, `failed_votes` | Each seat's answer, and what failed. |
| `declined` | Plain words for the person when models declined the question, so that the run reached no conclusion. The `status` is then `done`. `null` otherwise. |
| `note` | Something to know before acting on the reply. |
| `error` | Why a run failed or was lost, as an [error](#errors) object. |

A run whose ending was not recorded says so in `error` and `note`, has status `lost` and is not marked retryable: it may have finished. It may be charged for what it had sent.

## List runs

Newest first, without their content: `verdict`, `claims`, `changes`, `counterpoint`, `seats` and `failed_votes` are empty. `limit` is 1 to 100 (default 20). Pass `next_cursor` back as `cursor` for the next page.

```sh
curl -sS "https://api.cortya.com/v1/runs?limit=5" \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

Example response (made up, no runs on this key):

```json
{ "runs": [], "next_cursor": null }
```

## Cancel a run

Stops the run: nothing more is sent. Calls a model is already answering are read to the end and charged. A finished run is left as it is. The reply is the [run object](#the-run-object) as it is now, and it may still be stopping. If `note` says the cancel did not take effect, the run was not stopped.

```sh
curl -sS -X POST https://api.cortya.com/v1/runs/$RUN_ID/cancel \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

Example response (made up, showing only some of the fields):

```json
{ "run_id": "6f1c2a9e-8b4d-4c57-9a31-2f6e0d7b5a10", "status": "cancelled", "cost_usd": 0.06, "error": null }
```

## Status

Costs nothing and answers 6 times a minute.

```sh
curl -sS https://api.cortya.com/v1/status \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

Example response (made up):

```json
{
  "service_on": true,
  "account_set_up": true,
  "may_hold_usd": 8.0,
  "key_left_today_usd": 24.79,
  "key_day_limit_usd": 25.0,
  "person_left_today_usd": 24.79,
  "person_day_limit_usd": 25.0,
  "plan_balance_usd": 15.29,
  "run_max_usd": 8.0,
  "service_limit_is_tightest": false,
  "runs": [{ "run_id": "6f1c2a9e-8b4d-4c57-9a31-2f6e0d7b5a10", "stage": "finished" }],
  "notices": []
}
```

`may_hold_usd` is the most a run started now may set aside. `notices` is a list of `{code, message}`: `low_balance` when your plan has less than $6.25 left, and `key_limit_near` when 20% or less of this key's day is left.

## Health check

```sh
curl -sS https://api.cortya.com/healthz
```

Example response:

```json
{ "status": "ok" }
```

## Errors

Every error under `/v1` has one shape. `retry` says whether the same request may work later, and `retry_after_seconds` is `null` when that is not known. When it is known, a `Retry-After` header says the same.

Example response (made up):

```json
{
  "error": {
    "code": "key_daily_limit",
    "message": "Not started, and nothing was charged: this run could cost up to $3.69 and would pass this key's daily limit of $1.00.",
    "retry": true,
    "retry_after_seconds": 43200
  }
}
```

| Status | Codes |
|---|---|
| `400` | `invalid_request` |
| `401` | `invalid_key` |
| `402` | `balance_too_low`, `no_plan` |
| `403` | `foreign_origin`, `plan_suspended`, `not_set_up` |
| `404` | `not_found`, `unknown_team`, `unknown_role` |
| `405` | `method_not_allowed` |
| `409` | `idempotency_conflict`, `id_taken`, `already_exists`, `role_in_use`, `limit_reached` |
| `413` | `body_too_large` |
| `415` | `not_json` |
| `422` | `text_too_long`, `secret_found`, `run_too_large` |
| `429` | `too_many_requests`, `busy`, `key_daily_limit`, `person_daily_limit`, `service_daily_limit` |
| `503` | `service_off`, `unavailable`, `shutting_down`, `model_unavailable`, `key_retiring` |

`secret_found` names the kind of secret, the field and the line. The check is on by default, and the owner of a key can [turn it off for that key](https://cortya.com/docs/api/#data) in the console. A run that models decline is not an error: see `declined` in [the run object](#the-run-object).
