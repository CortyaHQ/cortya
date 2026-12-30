# The ideas in plain words

Think of a meeting. You bring a question. A few people with different jobs each give their view, they say which of each other's points they accept, and the person in the chair sums up, objections included. Cortya does that with AI models.

## The words

| Word | What it means |
|---|---|
| **Run** | One question, from start to result. Each run has an id and a price. |
| **Seat** | One place at the table. Each seat gives one full answer, from one AI model. |
| **Role** | The point of view a seat takes, such as QA Engineer or Fact Checker. A role is not a person. |
| **Team** | A ready-made set of roles for one kind of question, with a chair. |
| **Chair** | Writes the verdict from the answers and the votes. It is an AI model too. |
| **Claim** | One statement drawn from the answers that the seats can accept or reject. |
| **Vote** | A seat's position on a claim: agree, disagree or unsure. |
| **Verdict** | The chair's conclusion: what to do, how sure it is, and what speaks for and against. |
| **Dissent** | The disagreement that was left. It is kept in the verdict and not smoothed over. |
| **Mode** | Whether the seats vote and reach a verdict, or only answer side by side. |
| **Rivalry** | How hard the seats push against each other. |
| **Depth** | How many times the seats may reconsider their votes. |

## What happens in a run

1. **Your assistant sends** the question and the context you agreed on. Nothing else goes with it.
2. **Each seat answers** on its own.
3. **The main claims** in those answers are listed.
4. **Each seat votes** on every claim, with a reason. One seat also argues the other side.
5. **They may reconsider,** depending on the depth, after seeing each other's reasons.
6. **The chair writes the verdict,** with the dissent.
7. **You get all of it:** the verdict, the votes, every full answer and the cost.

## Mode: do you want a verdict?

- **`deliberate`** is the whole of the above. Use it for a decision.
- **`ask`** stops after step 2: you get 2 to 5 answers side by side and compare them yourself. It costs less. Use it for ideas or a quick range of views. Over REST this mode is called `chorus`.

## Rivalry: how hard should they push?

- **`standard`**: each seat weighs the others' claims fairly. Start here.
- **`competitive`**: each seat tries to give the best answer.
- **`adversarial`**: each seat looks for the flaw in the others. Use it to attack a plan you already like. Expect more objections, and weigh each one.

## Depth: how long should they think it over?

- **`quick`**: one round of votes. Without a team, two models fill the three seats.
- **`standard`**: the seats may change their votes once. All built-in teams use this.
- **`thorough`**: up to two more rounds. It sets aside the most money, and with four seats or more it does not fit under the usual limit for one run.

More depth costs more. It does not make the answer certain. The exact figures are under [modes, rivalry and depth](https://cortya.com/docs/api/modes-and-depth/).

## Which models answer?

They come from Anthropic, OpenAI and xAI. Cortya picks them, and each result says which model gave which answer. One model may fill two seats.

## How does this reach my assistant?

Through **MCP**, a common way for AI tools to use outside services. You add Cortya once, and your assistant can then call it when you ask. A program can use **REST** instead, with the same key.
