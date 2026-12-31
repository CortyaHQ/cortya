# Your first run

From a key to a team's answer. The setup and the test are free; the first question is not. You need an account with balance.

We have tested two ways in: **Claude Code**, and **curl** for programs. If you would rather be guided, [give your assistant one link](https://cortya.com/setup/) and it takes you through the same steps. If the console shows you a **Setup guide**, that does too.

## Before you start

1. **Sign up or sign in** at [console.cortya.com](https://console.cortya.com), with your email address or Google.
2. **Add balance** under [Billing](https://console.cortya.com/account/billing). A new account can buy at most $50 in any 24 hours. A run sets aside more than it usually costs while it works: about $5 to $6 for the Product or Exec team. With less than that, it does not start.
3. **Make a key** under [API keys](https://console.cortya.com/account/keys/new). Give it a name and a daily limit. $10 leaves room for one team run at a time.
4. **Copy the key.** It is shown once. Treat it like a bank card: do not paste it into a chat, a shared file or a commit.

## Claude Code

Open a terminal in the folder you work in and run this once, with your key in place of `<key>`:

```sh
claude mcp add --transport http cortya https://api.cortya.com/mcp --header "Authorization: Bearer <key>"
```

It connects Cortya for that folder. Claude Code saves the key in its own settings file, and your terminal may keep the command in its history. To avoid both, use [an environment variable](https://cortya.com/setup/#instead-an-environment-variable).

**Test it, free.** Start a new Claude Code session in the same folder and type:

```text
Use the cortya status tool and tell me what it says.
```

You should see your balance and what is left today. If not, look under [problems](https://cortya.com/docs/api/help/#problems).

**Ask your first question.** This one costs money. Put your own question and facts in it:

```text
Use the cortya deliberate tool with team "product".
Question: Should we rebuild the checkout page or fix its ten worst bugs before our busiest season?
Context: We have six weeks and two developers. Four in ten people leave at the address step.
```

A team often takes a minute or more. Your assistant may first say that the run is still working and then fetch the result. That is normal, and is not a second charge.

Next: [read the result](https://cortya.com/docs/api/read-a-result/), and [choose the right team](https://cortya.com/docs/api/choose-a-team/).

## curl, for programs

The examples are for a POSIX shell such as bash. This reads your key without showing it or keeping it in the history:

```sh
read -rs CORTYA_API_KEY && export CORTYA_API_KEY
```

**Test it, free:**

```sh
curl -sS https://api.cortya.com/v1/status \
  -H "Authorization: Bearer $CORTYA_API_KEY"
```

**See what a question would set aside, free.** `dry_run` starts nothing:

```sh
curl -sS https://api.cortya.com/v1/runs \
  -H "Authorization: Bearer $CORTYA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"question":"Is this release ready to ship?","team":"product","dry_run":true}'
```

To start a run and wait for its result, use the full example under [a first run over REST](https://cortya.com/docs/api/rest/#a-first-run). It is there for curl, Python and TypeScript.

## Other tools

We have not tested any other assistant or editor, so we do not say that one works. A tool should be able to connect if it can do all of this:

- speak MCP over Streamable HTTP, in revision `2026-07-28`, `2025-11-25` or `2025-06-18`;
- send a header of your own, `Authorization: Bearer <key>`;
- connect to `https://api.cortya.com/mcp`.

If you try one, [tell us how it went](https://cortya.com/feedback/). Do not put your key in the report.
