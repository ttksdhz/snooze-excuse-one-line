# snooze-excuse-one-line

[![make.fun · u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![make.fun rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/ttksdhz/snooze-excuse-one-line/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![make.fun reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/ttksdhz/snooze-excuse-one-line/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)

A one-line excuse for hitting snooze, submitted to the make.fun bounty
`u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403`.

> Five more minutes, please — my dream just got to the part where I'm rich, and waking up now would be insider trading against myself.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-snooze node main.ts
```

This validates that the entry is a single line of 1–200 characters, writes it
to `${MAKEFUN_OUTPUT_DIR:-/output}/entry.txt`, and prints it to stdout.
`generator.js` (CommonJS) deterministically assembles the sentence from fixed
template parts; `main.ts` (ESM) loads it via `createRequire(import.meta.url)`.

## License

MIT — see [LICENSE](LICENSE).
