# Cortya API

Sign up at [console.cortya.com](https://console.cortya.com) with your email address or Google. Runs are paid from a balance you buy, and [accounts you sign up yourself have lower limits](#new-accounts).

The Cortya API lets Claude Code, another MCP client, or your own program put a question to several AI models. You get their answers side by side, or a verdict after they have voted on each other's claims. Runs spend money from your Cortya balance.

| Item | Value |
|---|---|
| Base URL | `https://api.cortya.com` (HTTPS only) |
| REST | Under `/v1`, JSON. See [REST](https://cortya.com/docs/api/rest/) and [openapi.json](https://cortya.com/docs/api/openapi.json) |
| MCP | `https://api.cortya.com/mcp`, Streamable HTTP. See [Cortya from your assistant](https://cortya.com/docs/api/assistants/) |
| MCP revisions | `2026-07-28`, `2025-11-25` and `2025-06-18` |
| Sign-in | An API key as a bearer token in the `Authorization` header, for both |
| Teams | Built in: [10 teams](https://cortya.com/docs/api/teams/), from `product` and `exec` to `debug` and `writing`. You can also save your own |

## New here?

- [Start here](https://cortya.com/docs/api/start/): what Cortya is, and when a team is worth it.
- [Set up with your assistant](https://cortya.com/setup/): give Claude Code one link and it takes you through the steps.
- [Your first run](https://cortya.com/docs/api/first-run/), [the ideas in plain words](https://cortya.com/docs/api/concepts/), [how to read a result](https://cortya.com/docs/api/read-a-result/) and [which team to choose](https://cortya.com/docs/api/choose-a-team/).
- [Cost and limits](https://cortya.com/docs/api/cost/), [what happens to your text](https://cortya.com/docs/api/your-data/), and [questions and problems](https://cortya.com/docs/api/help/).

## The pages

- [Cortya from your assistant](https://cortya.com/docs/api/assistants/): the MCP tools, slash commands, and how not to pay twice.
- [REST](https://cortya.com/docs/api/rest/): every call, with examples in curl, Python and TypeScript, and the errors.
- [Teams](https://cortya.com/docs/api/teams/): the built-in teams, with what their runs cost and how long they took.
- [Your own teams and roles](https://cortya.com/docs/api/your-own-team/): the file format and the calls.
- [Modes, rivalry and depth](https://cortya.com/docs/api/modes-and-depth/): what each choice does, and what a run sets aside.

For an AI assistant: [llms-full.txt](https://cortya.com/llms-full.txt) holds all of these pages in one file.

## Quickstart

You need an account with balance. Sign up at [console.cortya.com](https://console.cortya.com), then add balance under [Billing](https://console.cortya.com/account/billing).

The console's [Connect](https://console.cortya.com/account/connect) page walks through these steps and shows when your first request has arrived. If the console shows you a **Setup guide**, it takes you through the same steps up to your first question.

1. Make a key at [console.cortya.com/account/keys](https://console.cortya.com/account/keys).
2. Add the server to Claude Code, with your key in place of `<key>`.
3. Ask Claude Code to check your Cortya status (this costs nothing), then ask it to put a question to the Cortya team.

```sh
claude mcp add --transport http cortya https://api.cortya.com/mcp --header "Authorization: Bearer <key>"
```

Claude Code saves the key in its own settings file, and your shell may keep the command in its history. To remove the server, run `claude mcp remove cortya`.

From a program, start with [the first run over REST](https://cortya.com/docs/api/rest/#a-first-run).

## Keys

A key spends one balance: your own, or, for an organisation key, [the balance of an organisation](https://cortya.com/docs/api/cost/#balance-of-an-organisation).

Every request carries one header: `Authorization: Bearer <key>`. A key starts with `ctya_`.

1. Sign in at the console and open `/account/keys`. If you signed in more than 15 minutes ago, the console first emails you a code to confirm it is you.
2. Give the key a name, a daily spending limit from $0.10 to $25 (more if you raise that on the [Limits](https://console.cortya.com/account/limits) page), and, if you want one, an expiry of 7, 30, 90 or 365 days. Without an expiry it works until you revoke it.
3. Copy the key. It is shown once. You may have 10 keys that work, neither revoked nor expired. Only a hash of it and its first six characters after `ctya_` are kept, so if you lose it, revoke it and make another.

On the same page, **Edit** changes a key's name, daily limit and expiry (more than 15 minutes after signing in, it first asks for a code sent by email); the new limit counts from the next run, and a new expiry from when you save. A revoked key can be taken off the list with **Remove from list**: it is only hidden, and what it spent stays in your history.

An expired key is refused like a revoked one and cannot be brought back. No reminder is sent; the keys page warns you when an expiry is near.

**Replace** gives you a new key with the same name, daily limit, lifetime and secret check. The old key goes on working for 24 hours at most, so you can move your programs over, or you can revoke it sooner. Both share one daily limit. An expired key can be replaced, and stays expired.

Do not put a key in a file you commit or share. To revoke one, press **Revoke** next to it on the same page. New requests with it are refused at once. Runs it started send nothing further; a model that is already answering is read to the end and charged. **Sign out everywhere** on your account page revokes all your keys.

## Limits

| Limit | Amount |
|---|---|
| Question and context together | 30,000 characters |
| Request body | 512 KiB, sent within 15 seconds |
| Answer from one model call | At most 2,048 output tokens (some models may use more for reasoning) |
| One run | $8, or what you set on the [Limits](https://console.cortya.com/account/limits) page, at most $25 |
| One person, one day, app and API together | $25, or what you set on the same page: past this no new run starts |
| One key, one day | The limit you gave it, $0.10 to $25, or to what you set on the same page |
| Keys | 10 that are neither revoked nor expired |
| Your own teams and roles | 50 of each |
| Requests | 60 a minute and 6 calls under way, per person, all keys and MCP and REST together |
| `status` | 6 times a minute, per person |
| Failed sign-ins | Limited; after too many, wait and try again |
| Your deliberates | Two at once, working or waiting, all keys together |
| Waiting for a turn | A deliberate that has waited 30 minutes is given up, with nothing sent |
| Length of a run | Stopped after 30 minutes of work |

On the Limits page you can set your own daily limits up to $100, or turn them off, unless you [signed up yourself](#new-accounts). With one off, a leaked key or a script that runs away can spend your whole balance in a day, and keep auto reload charging. The limit for one run is never off.

### New accounts

An account you signed up for yourself has these limits, against stolen cards. Only the $100 limit ends: it is for the first 30 days. The $50 limit on buying in 24 hours and the $25 limit on spending in a day stay until we raise them when you ask: write to hello@cortya.com.

| Your account | At most |
|---|---|
| Buys, in any 24 hours | $50 |
| Buys, in its first 30 days | $100 |
| Spends in a day, app and API together | $25. You can set less on the Limits page, but not more, and you cannot turn it off |

Auto reload counts as buying, and so does a payment page that is still open. Such an account is suspended if a payment is disputed or its bank reports fraud.

All amounts are dollars of your balance: you get as much balance as you pay for, and each run has a price. Each run is rounded up to the next cent.

Days end at 00:00 UTC. Deliberates are long runs, and more than one can be at work at once. The service has limits of its own: when it is busy or at capacity, a run is refused or waits, and the error says when to try again. Your plan balance also applies. When a run starts it sets aside the most it could cost and gives back what it does not use, so money held by a run that is still working counts as spent. If only held money is in the way of a new run, the error says so and `retry_after_seconds` is 60; if the day is really spent, it counts to 00:00 UTC. [What a run sets aside](https://cortya.com/docs/api/modes-and-depth/#what-a-run-sets-aside) has figures.

## Runs, spend and notices

[console.cortya.com/account/runs](https://console.cortya.com/account/runs) lists your runs, newest first: when, which key, team, mode, rivalry, depth, how it ended and what it cost. It also shows what each key was charged today and this month (UTC), and what is held for work still going. A CSV file of the same list is offered there, covering up to 13 months and at most 5,000 runs. Neither the page nor the file has any question or answer. The cost of each model call is exact, before the run is rounded up.

The runs page, the keys page, the `status` tool and `GET /v1/status` warn when your plan has less than $6.25 left, or 20% or less of a key's day is left. No email is sent.

## API activity

[console.cortya.com/account/activity](https://console.cortya.com/account/activity) shows what used your keys in the last 30 days (UTC): one line for each day, key, program and network, with the first and last request. You can revoke a key from there. It has no question or answer.

- **Program** is what the client calls itself, such as Claude Code or curl, or "Other". A client can call itself anything, so take it as a hint.
- **Network** is a shortened address, such as `198.51.100.0/24`. The full address is not kept there.
- **New network** means that the key was not used from there in the 30 days before. Another office, a phone or a VPN does that too. No email is sent.

## Models

The models come from Anthropic, OpenAI and xAI, and the service chooses which; over REST you can choose each seat's `lab`, not the model. Each result says which model answered. If a model cannot be used for a call, another may stand in, even one that already has a seat. A model that answers by declining is not replaced. Answers can be wrong, and agreement between models is not proof.

## Data

Of what you send, only the `question` and `context` go to the models, along with the instructions for the roles you pick. Your client decides what goes in them, so look at what it sends if the material is sensitive.

They pass through Cortya's server to models that other companies host, and may be processed outside your country. For Claude models, Anthropic processes the content under its own terms. The [privacy notice](https://cortya.com/privacy/) names each company and says what it may keep.

**Cortya does not store or log your questions or the answers.** They are held in the server's memory while a run works, and results for one hour after. What is stored:

- for each model call, when it was made, which model, how many tokens, what it cost (exact, before rounding), what it was for (such as an answer or a vote), and which run and key, kept for 13 months;
- for each run, when it started and ended, the team's id and whether it is your own, mode, rivalry, depth, number of seats, how it ended and the money set aside, kept for 13 months;
- for each key, its name, daily limit, the date it was made, revoked or removed from your list, when it expires or was replaced, when it was last used, a hash of it, and its first six characters after `ctya_`;
- for each day, key, program and network that used the API, the first and last request, whether by MCP or REST, the shortened network address and whether it was new, kept for 30 days;
- your own teams and roles, with all their text, until you delete them. No other account can see them. Database backups can hold deleted text for up to 14 days;
- for a run started with an `Idempotency-Key`, keyed hashes of that key and of the request, which cannot be tested against guesses without the service's own key;
- audit entries, which are not deleted, when a key is made, changed, replaced, revoked or removed, or making or changing one is refused, and when a team or role of yours is saved or deleted. An entry about a key has a keyed hash of the network address the request came from.

There is no page that deletes an account: write to hello@cortya.com. The teams and roles you stored go with it.

The answers also land in your own client's conversation, which your client keeps and uses as it does any other tool result.

Do not send secrets. By default, text that looks as if it holds one is refused before anything is sent (`secret_found`, with the kind of secret, the field and the line). That check knows common shapes only and will miss some, and it sometimes refuses harmless text: replace the value with `<redacted>` and call again.

The owner of a key can turn the check off for that key in the console: on [API keys](https://console.cortya.com/account/keys), **Edit**, then **Secret check**. More than 15 minutes after signing in it first asks for a code sent by email, and no field of a request does it. With the check off, whatever is in the text goes to the models. Teams and roles you save are always checked.

## When models decline

If models decline a question, so that a run reaches no conclusion, the run is `done` and its `declined` field says so in plain words, with what to ask instead. Otherwise `declined` is `null`. The calls made are charged for what they used, and the rest of the money set aside is given back. Asking again in the same words will probably end the same way.

## Changelog

| Date | Change |
|---|---|
| 2027-01-01 | An organisation can have a balance of its own, which its members spend with organisation keys. Finished results are normally carried over when we release an update. |
| 2026-12-30 | You can sign up yourself. [New accounts](#new-accounts) have lower limits. |
| 2026-12-30 | The console shows your [API activity](#api-activity), and has a [Limits](https://console.cortya.com/account/limits) page for your own daily limits and the most one run may cost. When a model's usual host is busy or unavailable, the same model may be asked at the company that makes it, at the same price ([privacy notice](https://cortya.com/privacy/)). |
| 2026-12-30 | Eight more built-in teams: `debug`, `review`, `writing`, `marketing`, `career`, `security`, `research` and `sales`. Each has a slash command. |
| 2026-12-30 | The secret check says where it found something, and can be turned off for one API key in the console; it is on by default. A run that models decline says so, in the new `declined` field. More than one deliberate can be at work at once. |
| 2026-12-30 | Balance is what you pay: $10 adds $10, and each run has a price. Each run is rounded up to the next cent. Earlier balances were raised to match. New limits: $8 a run, $25 a day for a person, up to $25 a day for a key (limits you already set stay). The low balance notice starts under $6.25. |
| 2026-12-29 | Keys can expire and be replaced. A Connect page in the console. The secret check catches more. |
| 2026-12-29 | MCP revision `2026-07-28`, where hanging up cancels the run. At most two deliberates at once for one person. A limit filled only by held money says to retry in 60 seconds. |
| 2026-12-29 | Your own teams and roles over REST; the runs and spend page with CSV; key editing; low balance notice. |
| 2026-12-29 | REST under `/v1` with [openapi.json](https://cortya.com/docs/api/openapi.json), the `product` and `exec` teams, and `list_teams`. |
| 2026-12-29 | First version: MCP at `https://api.cortya.com/mcp` with `ask`, `deliberate`, `get_run`, `status`, and API keys in the console. |
