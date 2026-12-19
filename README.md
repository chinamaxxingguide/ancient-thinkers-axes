# Ancient thinkers on six axes

Six-axis placements for **32 ancient thinkers** — 15 Greek, 15 Chinese, 2 Indian — each scored 0–100 on *inner, solitude, motion, ritual, appetite, turn*, with the archetype, the one-line essence, three behavioural signals and one sourced quotation that the placement is meant to explain.

This is the data behind the free test at [ancientphilosophypath.com](https://ancientphilosophypath.com), published so that a claim like "Socrates is the Questioner" can be inspected, disagreed with, and re-used — not so it can be mistaken for measurement.

The public test draws on **24** of the 32 figures; its 96 types are anchored to that count, so the other 8 are complete records held back rather than half-finished ones. Each record carries `inTest` (`true` for the 24, `false` for the 8) and `match.mjs` queries the 24 by default.

## What is in here

| File | What it is |
|---|---|
| `data/thinkers.json` | 32 records: slug, inTest, name, hanzi, tradition, era, role, archetype, essence, six axis scores, three signals, one quotation with source, associated places |
| `data/thinkers.csv` | The same scores, flat: one row per thinker, an `in_test` flag, six numeric columns |
| `data/axis-prompts.json` | The editorial text that defines what a high score on each axis means, written per life domain (work, people, week) |
| `match.mjs` | Reference matcher: given six numbers, returns the three nearest figures (24 in the test, or all 32 with `--all`) |
| `verify.mjs` | Checks the table's internal consistency, the 24/8 split, and re-derives the matcher's behaviour |

## Use it

```sh
node match.mjs 80,45,72,30,55,85
node match.mjs 80,45,72,30,55,85 --all
```

Output is the three closest figures by Euclidean distance in the six-axis space, with distance and archetype. `verify.mjs` asserts that every figure's own vector comes back first when used as a query, which is the cheapest possible check that the file and the matcher agree.

## Three things this data is not

1. **Not psychometrics.** These are editorial placements made to make a test legible. There is no validated instrument behind them, no sample, no reliability coefficient. Treat the numbers as coordinates in an argument, not as measurements of a person.
2. **Not a ranking.** A high `turn` score is not better than a low one; each axis is a direction, not a virtue.
3. **Not exhaustive.** 32 figures out of a much larger canon, chosen because each one is a distinct readable position rather than because the set is complete. The Indian tradition is represented by 2 figures and is the clearest gap. Four figures carry no quotation — Pyrrho, Sextus Empiricus, Zeno of Citium, Cārvāka — because what survives of them is reported speech rather than a sentence with a clean citation; `verify.mjs` keeps that gap explicit instead of letting it pass as an oversight.

## Scores at a glance

| Tradition | In the test | Prepared, not in test | Total |
|---|---|---|---|
| Greek | 12 | 3 | 15 |
| Chinese | 11 | 4 | 15 |
| Indian | 1 | 1 | 2 |
| **Total** | **24** | **8** | **32** |

## Licence

- Data (`data/*`): CC BY 4.0 — use it, including commercially, with attribution.
- Code (`*.mjs`): MIT.

Attribution: Chinamaxxing Guide, *Ancient Thinkers on Six Axes*, v1.0.0 (2026), https://github.com/chinamaxxingguide/ancient-thinkers-axes

## Where this data is used

These axes drive the tests and the type plates at [ancientphilosophypath.com/tests](https://ancientphilosophypath.com/tests/) and **ancientphilosophypath.com/types/**. Both pages carry a "How to cite" block that points back here.

24 of the 32 thinkers are live in the test; the other 8 are marked `inTest: false` and are kept in the file on purpose, so the unused positions stay visible rather than hidden. If you quote this, cite the version (v1.0.0).
