# late-excuse-one-line

[![make.fun competition](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/hungndp/late-excuse-one-line/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/hungndp/late-excuse-one-line/reward.svg)](https://make.fun)

An entry for "The Funniest One-Line Excuse for Being Late" on
[make.fun](https://make.fun): a one-line excuse for being late,
written by a tiny TypeScript program.

Ana is owed dinner. The lateness is a precise 26 minutes. The lasagne
slid off the bike, six dogs followed the latecomer to her door, and the
cost is still running tomorrow — they expect a sequel.

## Run

Requires Node 22.18 or later (it runs TypeScript as it is):

```sh
node main.ts
```

This writes the excuse to `/output/entry.txt`. Set
`MAKEFUN_OUTPUT_DIR` to write `entry.txt` somewhere else instead:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program guards the gate itself — it refuses to write anything that
is not exactly one line of 1–120 characters — and reads the file back
to verify it matches the intended line byte for byte.

## License

MIT — see [LICENSE](LICENSE).
