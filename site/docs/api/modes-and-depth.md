# Modes, rivalry and depth

Three choices shape a run. Without a team they are `deliberate`, `standard` and `standard`. With a team, the team's own apply unless you give others.

## Mode

| Mode | What happens | Over MCP |
|---|---|---|
| `deliberate` | The seats answer, vote on each other's claims, and a chair writes a verdict that keeps the disagreement | `deliberate` |
| `chorus` | The seats answer on their own, side by side. No votes, no chair and no rivalry | `ask` |

## Rivalry

How hard the seats push against each other in a `deliberate` run: `standard`, `competitive` (they compete for the best answer) or `adversarial` (they argue against each other).

## Depth

How many rounds of revision there are: `quick`, `standard` or `thorough`. Without a team, at `standard` and `thorough` the three seats are three different models; at `quick` two models fill them, so one answers twice.

## What a run sets aside

A run sets aside the most it could cost, and gives back what it does not use. This is not what it costs: the [Teams](https://cortya.com/docs/api/teams/) page has costs we measured, which are far lower. But a run is refused when your balance, or what is left of a daily limit, is below it, and no run may set aside more than your limit for one run. That is $8 unless you [raise it](https://console.cortya.com/account/limits), and at most $25.

Based on what `dry_run` answered for `deliberate` on 2026-12-29, converted to the prices of 2026-12-30, for a question of 30 characters and for one of 30,000 (plain ASCII). Without a team and without a chair role, at the $8 limit:

| Seats | `quick` | `standard` | `thorough` |
|---|---|---|---|
| 2 | $0.60 to $0.97 | $2.20 to $2.98 | $4.95 to $7.26 |
| 3 | $0.77 to $1.20 | $3.37 to $4.43 | $6.95; refused when long |
| 4 | $0.97 to $1.48 | $4.68 to $6.00 | Refused |
| 5 | $1.20 to $1.72 | $6.12 to $7.40 | Refused |
| `product` (4) | $1.03 to $1.52 | $4.85 to $6.09 | Refused |
| `exec` (4) | $1.03 to $1.54 | $4.88 to $6.11 | Refused |

So `thorough` does not fit teams of four or five at that limit. Refused means `run_too_large`, before anything is sent or charged. Prices can change: use [`dry_run`](https://cortya.com/docs/api/rest/#see-what-a-run-would-set-aside) for your own question.

## Text that is not plain ASCII

Accents, other scripts and emoji take more bytes than characters. Your own text is priced by its bytes, so a long question in a script other than Latin sets aside more. The answers, which are not written yet, are priced at one byte a character. If the models answer at length in such text, a later step can be larger than what was set aside for it. It is then not sent, and the run can end without some votes or **without a verdict, after its seats and votes were charged**. It is never charged more than was set aside. A lower depth, fewer seats or a shorter question makes this less likely.
