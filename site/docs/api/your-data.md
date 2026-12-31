# What happens to your text

The short version: Cortya sends your question and context to AI models, does not store or log them or the answers, and keeps the numbers it needs to bill you. [The privacy notice](https://cortya.com/privacy/) is the full text, and it applies if this page is ever less exact.

## What leaves your computer

**Only the question and the context.** The models cannot open your files, see your conversation or browse the web. Along with your text they get the instructions for their roles.

**Your assistant decides what goes in those two fields.** It can see your project and may include more than you expect. If the material is sensitive, say: "Show me what you will send before you send it."

## Where it goes

1. From your assistant or program to Cortya's server.
2. From there to the companies that run the models. The privacy notice names them, and says what they may keep and for how long.
3. Back to you. Your assistant then has the answers in its conversation, and keeps them as it keeps everything else.

It may be processed outside your country.

## What is kept

| What | Kept? |
|---|---|
| Your question and context | Not stored and not logged. In memory while the run works |
| The answers and the verdict | Not stored and not logged. In memory for one hour after the run, so that you can fetch them |
| Facts about each run: when, which team, which model, how much text, what it cost | Yes, for 13 months |
| What used your keys: the day, the program and a shortened network address | Yes, for 30 days. You see it under [Activity](https://console.cortya.com/account/activity) |
| Teams and roles you save | Yes, until you delete them. Backups can hold them for up to 14 days more |
| Your key | Not the key itself: a hash of it, its first characters after `ctya_`, its name, limit and dates |

The complete list is under [data](https://cortya.com/docs/api/#data) in the reference.

## Keep secrets out

Do not send passwords, keys or tokens. Cortya refuses text that looks as if it holds one before anything is sent to a model, and says on which line. **That check misses some**, so do not rely on it. If it stops harmless text, replace the value with `<redacted>` and try again.

## Before you send something sensitive

- **Is it yours to share?** Check your employer's or client's rules on outside AI services first.
- **Does the team need the names?** "Customer A" often works as well as a real one.
- **Would a summary do?** The figures may matter while the document does not.

## Delete things

You can revoke keys and delete your own teams and roles in [the console](https://console.cortya.com) at any time. To close your account, or to ask for a copy of your data or a correction, see [your choices](https://cortya.com/privacy/#your-choices) in the privacy notice.
