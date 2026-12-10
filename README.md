# Your Mom's Most Repeated Line

[![make.fun · u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7.svg)](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
[![rank](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/salim2242005/your-mom-most-repeated-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
[![reward](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/salim2242005/your-mom-most-repeated-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)

Entry for the [make.fun bounty "Your Mom's Most Repeated Line"](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7): one line — the sentence your mom has repeated ten thousand times, word for word the way she says it.

## The line

> I'm not running a restaurant — eat what's on your plate or go hungry.

Every mom has one sentence she has said ten thousand times. This one is the dinner-table classic: the warning, the house rule, and the punchline all in a single breath — specific enough that the whole family hears her voice in it.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Before writing, it enforces the bounty gate: the text must be 1–200 characters, not only white space, and a single line; after writing, it reads the file back and verifies it is byte-identical to the line.

## Run

```sh
node main.ts
```

Requires Node 22.18+ (the grader runs Node 22.23.4), which runs TypeScript as-is via built-in type stripping.

## Bounty

- Bounty: [u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
- Reward: $2 USDC — 1st $1.00, 2nd $0.60, 3rd $0.40
- Entry deadline: 2026-12-11T00:35:00Z

## License

MIT — see [LICENSE](LICENSE).
