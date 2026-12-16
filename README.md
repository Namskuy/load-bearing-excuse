# Load-Bearing Excuse: The One-Line Contest

[![make.fun · u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![rank](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/Namskuy/load-bearing-excuse/rank.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![reward](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/Namskuy/load-bearing-excuse/reward.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)

[Load-Bearing Excuse: The One-Line Contest on make.fun](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)

One line, 154 chars: a fake health check, a database that died in March, and
a load balancer still routing traffic to the corpse.

```
At 2 a.m. I made /health return 200 without checking the database. It died in March, so the load balancer trusts a corpse — and honesty drains production.
```

The excuse is a confession with a mechanism, not a metaphor: the workaround
doesn't prop up a fragile system, it conceals a death that already happened,
so the thing that would take production down is telling the truth. Selected
from a 30-candidate funnel (see FUNNEL.md) judged pairwise against past
excuse/programmer-joke winners.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Writes exactly one line (≤200 chars) to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
falling back to `/output/entry.txt`. No dependencies, no network.
