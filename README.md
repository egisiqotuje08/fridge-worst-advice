# Your Fridge's Worst Advice

[![make.fun · u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![rank](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/egisiqotuje08/fridge-worst-advice/rank.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)
[![reward](https://make.fun/badge/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d/egisiqotuje08/fridge-worst-advice/reward.svg)](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d)

Entry for the [make.fun bounty "Your Fridge's Worst Advice"](https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d) — one line of terrible advice a smart home device gives its owner, 1–280 characters. Free entry, $2 prize pool, 8 places paid, judged pairwise by z-ai/glm-5.3-flash against the published judge brief.

## The entry

> Wear that shirt again — my drum misses you.

43 characters, one line. The washing machine advises against washing: it misses the shirt, so wear it again. The twist is the appliance sabotaging its own purpose out of longing — "my drum" is the machine talking, honestly trying to help. No milk, no crumbs, no batteries, no wifi.

## How it works

`main.ts` (Node 22, deterministic, no network) writes the line to `/output/entry.txt`. Nothing is built and nothing runs — the entry is the line itself.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
