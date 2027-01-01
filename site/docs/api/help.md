# Questions and problems

## Questions

### Can I use it now?

Yes. Sign up at [console.cortya.com](https://console.cortya.com) with your email address or Google. Then add balance under [Billing](https://console.cortya.com/account/billing): no run starts without it. [Accounts you sign up yourself](https://cortya.com/docs/api/#new-accounts) have lower limits on what they buy and spend.

### Is a team right more often than one model?

We do not claim that. What a team gives you is several answers, a vote on each claim and the disagreement in the open, so that you can see where an answer is weak. Whether it is right is still for you to check.

### Do I need the desktop app?

No. The API and the app are separate, and the app is no longer developed or maintained. There is nothing to install for the API.

### Which tools does it work with?

We have tested Claude Code, and curl for programs. For anything else see [other tools](https://cortya.com/docs/api/first-run/#other-tools).

### Can the team change my files or run commands?

No. It returns text. Your own assistant may act on that text, under its own permissions, so read the result before you say yes.

### Can it read my files, pictures or a web page?

No. It gets text only. Your assistant can paste the part that matters into the context.

### Does it remember my last question?

No. Each run starts from nothing. Put what matters from an earlier run into the context.

### Can I choose the models?

Not the model. Over REST you can choose which company's model fills a seat. See `members` under [start a run](https://cortya.com/docs/api/rest/#start-a-run).

### How long does it take?

What we saw: in 23 deliberate runs with built-in teams on 2026-12-30, each cost $0.21 to $0.42 and took 46 to 174 seconds. When many people ask at once, a run may wait its turn first.

### Can I ask in another language?

You can. Text with accents or in another script counts as larger, so it sets more money aside, and a long run can end without a verdict. See [text that is not plain ASCII](https://cortya.com/docs/api/modes-and-depth/#text-that-is-not-plain-ascii).

### Is my text used to train AI models?

[The privacy notice](https://cortya.com/privacy/) says what the companies that run the models state about this.

## Problems

Find what your assistant or program says. Nothing in this table was charged, unless it says so.

| What you see | What it means | What to do |
|---|---|---|
| Your assistant does not know Cortya | It was added for another folder, or the session is older than the setup | Start a new session in the folder where you ran the command. `claude mcp list` there shows whether it is connected |
| A valid API key is required (`invalid_key`, 401) | The key was not copied whole, or it has expired or been revoked | Run `claude mcp remove cortya`, then add it again with a working key |
| Not set up (`not_set_up`) | Your account cannot use the API | Write to hello@cortya.com |
| No plan (`no_plan`) | There is nothing to spend from | Add balance under [Billing](https://console.cortya.com/account/billing) |
| The balance has too little left (`balance_too_low`) | The run must [set aside](https://cortya.com/docs/api/cost/#why-a-run-needs-more-than-it-costs) more than you have | Add balance, or use a lower depth |
| A daily limit has no room (`key_daily_limit`, `person_daily_limit`) | The most this run could cost does not fit in what is left today | Wait for other runs to end, choose a cheaper run, or raise the limit in the console. An [account you signed up for yourself](https://cortya.com/docs/api/#new-accounts) cannot go above $25 a day until we raise it (hello@cortya.com) |
| More than the limit for one run (`run_too_large`) | High depth, many seats or a long text | Lower the depth, or shorten the text |
| Text over the limit (`text_too_long`) | Question and context are over 30,000 characters | Send only the parts that matter |
| Looks like a secret (`secret_found`) | A password or key seems to be in the text | Replace it with `<redacted>` and send again |
| Too busy (`busy`) | Two of your teams are already at work, or the service is full | Wait as long as the message says, or use `ask` |
| Still working, with a run id | Nothing is wrong. Teams take a minute or more | Have your assistant fetch it with `get_run`. Do not ask again |
| The models declined | They would not answer the question as it was put. **Charged for what was used** | Read what the result suggests, and ask in another way |
| No verdict | A step failed or did not fit. **Charged for what was used** | The answers are still in the result. Try a shorter question |
| No such run | The service has no record of it for this key, for example because it was started with another key. Just after an update, try `get_run` again before starting the run again. A run lost in an unexpected failure may have been charged | See how it ended under [Runs](https://console.cortya.com/account/runs) |

Programs get the same as codes: [every error](https://cortya.com/docs/api/rest/#errors).

### I think my key leaked

Open [API keys](https://console.cortya.com/account/keys) and press **Revoke** next to it. New requests with it are refused at once. Then make a new key, and look at [Runs](https://console.cortya.com/account/runs) for any that are not yours. [Activity](https://console.cortya.com/account/activity) shows which programs and networks used each key.

### I am afraid I paid twice

Look at [Runs](https://console.cortya.com/account/runs): each run is listed once, with its cost. Two runs with the same team, minutes apart, usually mean that the question was asked again. A program can prevent that with an [Idempotency-Key](https://cortya.com/docs/api/rest/#idempotency-key).

### It is something else

Write to hello@cortya.com if it is about your account, a payment or anything private. You can also [report it on GitHub](https://cortya.com/feedback/), but those reports are public. Leave out your key in both. A security problem goes through [private reporting](https://cortya.com/security/).
