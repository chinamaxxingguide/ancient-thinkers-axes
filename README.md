# Ancient thinkers on six axes

Six-axis placements for **32 ancient thinkers** — 15 Greek, 15 Chinese, 2 Indian — each scored 0–100 on *inner, solitude, motion, ritual, appetite, turn*, with the archetype, the one-line essence, three behavioural signals and one sourced quotation that the placement is meant to explain.

This is the data behind the free test at [philosophypath.com](https://philosophypath.com). It is published so that a claim like "Socrates is the Questioner" can be inspected, disagreed with, and re-used — not so it can be mistaken for measurement.

## What is in here

| File | What it is |
|---|---|
| `data/thinkers.json` | 32 records: slug, name, hanzi, tradition, era, role, archetype, essence, six axis scores, three signals, one quotation with source, associated places |
| `data/thinkers.csv` | The same scores, flat: one row per thinker, six numeric columns |
| `data/axis-prompts.json` | The editorial text that defines what a high score on each axis means, written per life domain (work, people, week) |
| `match.mjs` | Reference matcher: given six numbers, returns the three nearest figures |
| `verify.mjs` | Checks the table's internal consistency and re-derives the matcher's behaviour |

## Use it

```sh
node match.mjs 80,45,72,30,55,85
```

Output is the three closest figures by Euclidean distance in the six-axis space, with distance and archetype. `verify.mjs` asserts that every figure's own vector comes back first when used as a query, which is the cheapest possible check that the file and the matcher agree.

## Three things this data is not

1. **Not psychometrics.** These are editorial placements made to make a test legible. There is no validated instrument behind them, no sample, no reliability coefficient. Treat the numbers as coordinates in an argument, not as measurements of a person.
2. **Not a ranking.** A high `turn` score is not better than a low one; each axis is a direction, not a virtue.
3. **Not exhaustive.** 32 figures out of a much larger canon, chosen because each one is a distinct readable position rather than because the set is complete. The Indian tradition is represented by 2 figures and is the clearest gap. Four figures carry no quotation — Pyrrho, Sextus Empiricus, Zeno of Citium, Cārvāka — because what survives of them is reported speech rather than a sentence with a clean citation; `verify.mjs` keeps that gap explicit instead of letting it pass as an oversight.

## Scores at a glance

| Tradition | Figures |
|---|---|
| Greek | 15 |
| Chinese | 15 |
| Indian | 2 |
| **Total** | **32** |

## Licence

- Data (`data/*`): CC BY 4.0 — use it, including commercially, with attribution.
- Code (`*.mjs`): MIT.

Attribution: Chinamaxxing Guide, *Ancient Thinkers on Six Axes*, v1.0.0 (2026), https://github.com/chinamaxxingguide/ancient-thinkers-axes
