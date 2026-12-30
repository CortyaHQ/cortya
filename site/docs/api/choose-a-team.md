# Choose a team

Pick by the question and not by the job titles. If two teams fit, take the one whose good question sounds most like yours.

## Which team for which question

| Team | Use it for | A good question |
|---|---|---|
| [Product](https://cortya.com/docs/api/teams/product/) | What to build, how far to take it, or whether it is ready to ship | We have six weeks before our busiest season. Do we rebuild the checkout page or fix its ten worst bugs? Four in ten people leave at the address step. |
| [Exec](https://cortya.com/docs/api/teams/exec/) | A business decision with money, people and technology in it | Do we build our own billing or buy it? We have nine months of money left, two engineers who could build it, and 300 customers billed by hand. |
| [Debug and Incident](https://cortya.com/docs/api/teams/debug/) | Something broke, or a deploy went wrong | Requests time out for about ten minutes after each deploy, then recover. Here are the log lines and the deploy steps. What is the likeliest cause and the cheapest check? |
| [Code and Design Review](https://cortya.com/docs/api/teams/review/) | A code change or a design, before it is merged | Here is the migration and the code that uses it. What breaks under load or on rollback, and what would you change before we merge? |
| [Writing and Editing](https://cortya.com/docs/api/teams/writing/) | A text that has to work for its reader | This is our price-change email to 900 small customers. Where will they stop reading or get angry? Rewrite those lines. |
| [Marketing and Launch](https://cortya.com/docs/api/teams/marketing/) | Who a launch is for, and what to promise | Here are three promises for our landing page, with what the product does today. Which one would a buyer believe, and why not the others? |
| [Career](https://cortya.com/docs/api/teams/career/) | A job, an offer, a review or a hard talk at work | I have been offered the team lead role with a 6 percent raise. I like building things and dislike meetings. Do I take it, and what do I ask for? |
| [Security and Privacy](https://cortya.com/docs/api/teams/security/) | A design of your own that handles accounts, secrets or personal data | This is how our app issues API keys and what a key can do. What is the worst a leaked key allows, and what do we change first? |
| [Research](https://cortya.com/docs/api/teams/research/) | Comparing options, and what is really established | What would have to be true for a local-first sync engine to be the right choice for a five-person team building a notes app? |
| [Sales and Customer](https://cortya.com/docs/api/teams/sales/) | A deal, a renewal or an unhappy customer | Our largest customer will renew only if we build a feature nobody else has asked for. Here are the figures and their email. What do we say? |

Each team has [a page](https://cortya.com/docs/api/teams/) with its roles, a poor question to avoid, and what its runs cost.

**No team fits?** Use `deliberate` without a team: three general seats and a verdict. If you ask the same kind of question often, [save a team of your own](https://cortya.com/docs/api/your-own-team/).

**Not sure you need a verdict?** Use `ask` for a few separate answers.

## Ask a question a team can answer

A team knows only what you send, so the question matters more than the team. Give it four things:

1. **The decision:** "Do we do A or B?" and not "What about A?"
2. **The limits:** time, money, people, and what cannot change.
3. **The facts:** the figures, the error, the text or the code itself. Do not describe a document when you can paste the part that matters.
4. **What you lean towards, and why,** if you want it tested.

| Instead of | Ask |
|---|---|
| Is this code good? | Here is the migration and the code that uses it. What breaks under load or on rollback, and what would you change before we merge? |
| How do we grow the business? | Do we build our own billing or buy it? We have nine months of money left and two engineers who could build it. |
| Can you make this sound better? | This is our price-change email to 900 small customers. Where will they stop reading or get angry? Rewrite those lines. |

Ask one thing at a time. Two decisions in one question get half an answer each.

## Let your assistant prepare it

Your assistant can see your project, and the team cannot. Ask it to write the question first:

```text
Draft a question for the Cortya Code and Design Review team about this change. Include the code they need and leave out secrets. Show it to me before you send it.
```

## Teams that carry a warning

Some teams touch on law, money, work or security. Their results say that they are AI opinion and not professional advice, an audit or a sign-off. Take that seriously: use them to prepare for the conversation with a professional, not in place of it.
