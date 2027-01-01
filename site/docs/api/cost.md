# Cost and limits

You pay for each run from a balance in dollars. This page has the parts most people need; [the reference](https://cortya.com/docs/api/#limits) has every limit.

## What a run costs

What we saw: in 23 deliberate runs with built-in teams on 2026-12-30, each cost $0.21 to $0.42 and took 46 to 174 seconds. That is not a price or a promise. A long question, a long context or a higher depth costs more.

- **`ask`** costs less than `deliberate`: there are fewer calls, and no votes or verdict.
- **Free:** `status`, `list_teams`, `get_run`, `dry_run`, and saving teams and roles.
- Each run is rounded up to the next cent, once.

## Why a run needs more than it costs

This surprises people, so here it is with numbers. Nobody knows beforehand how long the answers will be, so a run first **sets aside** the most it could cost. When it ends, it gives back what it did not use.

An example, with made-up figures:

| Moment | Balance you can use |
|---|---|
| Before | $10.00 |
| While the run works, $5.00 is set aside | $5.00 |
| After it ended and cost $0.31 | $9.69 |

So a run can be refused although you have far more than it would cost. The Product and Exec teams set aside about $5 to $6. A key with a daily limit of $2 cannot start them.

If that happens: wait for runs still working, choose a lower depth, shorten the context, or raise the key's limit. `dry_run` over REST tells you the figure for your own question, free. There are figures for other sizes under [what a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside).

## The limits that protect you

| Limit | Unless you change it | Where |
|---|---|---|
| One key, one day | What you choose when you make it | [API keys](https://console.cortya.com/account/keys) |
| You, one day, all keys and the app | $25 | [Limits](https://console.cortya.com/account/limits) |
| One run | $8, and never more than $25 | [Limits](https://console.cortya.com/account/limits) |
| Teams at work | Two `deliberate` runs at once | Fixed |
| Question and context | 30,000 characters together | Fixed |

Days end at 00:00 UTC. A daily limit on each key is your best protection if a key leaks or a script runs away. You can turn your own daily limits off, but then nothing but your balance stops either.

**An account you signed up for yourself** can spend at most $25 a day. You can set less, but not more, and cannot turn it off. This limit stays until we raise it when you ask: write to hello@cortya.com. There are limits on buying too: see [add balance](#add-balance).

## What you pay for when something goes wrong

| What happened | Charged? |
|---|---|
| The run was refused before it started | No |
| You stopped waiting, or closed your assistant | Usually yes: the run may go on. See [hanging up](https://cortya.com/docs/api/assistants/#long-runs-and-hanging-up) |
| You cancelled the run or revoked its key, or it ran out of time | For what had already been sent |
| A release of ours stopped it, or you could not collect its result because of one | No |
| It was lost in an unexpected failure | It may be charged for what it had already sent |
| The models declined, or there was no verdict | For the calls that were made |
| The question was asked again | Yes, as a new run |

## Spend less

- Use one model for easy questions. See [when one model is enough](https://cortya.com/docs/api/start/#when-one-model-is-enough).
- Use `ask` when you do not need a verdict.
- Send the part of the document that matters, not all of it.
- Fetch a slow run by its id. Do not ask again.
- Tell your assistant: "Always tell me the likely cost and ask before you use Cortya."

## See what you spent

[Runs](https://console.cortya.com/account/runs) in the console lists every run with its cost, and offers the list as a CSV file. It shows no questions or answers, because none are stored.

To see which program and network used each key, open [Activity](https://console.cortya.com/account/activity).

## Add balance

Signing up is free. You add balance under [Billing](https://console.cortya.com/account/billing): $10 to $500 at a time, in whole US dollars, paid by card or Link on Stripe's page. $10 adds $10. Your first purchase adds 10% on top, up to $10, once per person, as [the terms](https://cortya.com/terms/) describe.

Before your first payment you are asked about auto reload, and it is already selected: it adds $20 each time your balance falls below $8, at most $200 a month. You can choose not to have it, or turn it off later under Billing.

Balance you buy can be spent for 12 months from the day you pay. If you ask for a refund, we can return what you paid for the part you have not used: write to hello@cortya.com. [The terms](https://cortya.com/terms/) have the details.

An account you signed up for yourself can buy at most $50 in any 24 hours, and $100 in its first 30 days, auto reload included. Only the $100 limit ends after those 30 days. The $50 limit on buying, and the $25 a day limit on spending, stay until we raise them when you ask: write to hello@cortya.com. [All limits of these accounts](https://cortya.com/docs/api/#new-accounts)

## Balance of an organisation

An organisation in the console can have a balance of its own, separate from anybody's personal balance. Money cannot be moved between them.

- **Owners and admins add to it** on the organisation's **Billing** tab, on Stripe's page, and see its purchases, receipts and what each person spent. Auto reload is offered there too. It charges the card of whoever agreed to it, and stops if that person is no longer an owner or admin, leaves, or is paused.
- **The owner turns on Members can spend**, on the same tab, and sets what each person (at first $10) and all members together (at first $50) may spend in a day.
- **Each member, the owner and admins too, makes their own key** under **Your organisation key** on the organisation's first page. It works over MCP and REST like any key. Runs with it are paid from the organisation's balance; runs with a personal key are paid from your own. Each person has one such key for each organisation.
- **The key stops** when its holder leaves or is removed, spending is turned off, the organisation is deleted, or the organisation, its owner or the holder is paused. Owners and admins can revoke a member's key.
- **What others see:** owners and admins see how much each person spent today and this month, their address and that they have a key. Nobody sees another person's questions or answers.

The first-purchase bonus does not apply, and unused balance is not refunded automatically. What is added can be spent for 12 months. If the owner signed up by themselves, the limits of new accounts apply, counted together with what that person buys and spends for themselves. [The terms](https://cortya.com/terms/) have the details.
