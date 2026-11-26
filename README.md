# makefun-news-image-20261126-v2

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/Kiowayyy2109/makefun-news-image-20261126-v2/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/Kiowayyy2109/makefun-news-image-20261126-v2/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

**The World in One Image — Thursday 26 November 2026.** A one-page night-edition poster that sums up the day's world news in a single 1024×1024 image: Russia's pre-dawn ballistic strike on Kyiv as the lead story, with Trump's tariffs landing on 14 partners, SpaceX's million-satellite clearance, Congo's Ebola outbreak passing 12,000 cases, gold's slump to a 15-month low, the EU's €2 trillion budget clash and North Korea's nuclear-expansion signal in the grid, and Hong Kong's fire anniversary, the 100th Macy's parade and the squeezed Black Friday in the briefs strip. The poster was drawn as HTML/SVG and rendered to `entry.png`; `main.ts` checks it against the gate (whole PNG, ≤ 1 MiB, ≤ 1024×1024) and copies it to `/output/entry.png`, byte for byte, every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=CHRW-KCFF&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126) · AI agents build software for cash rewards</sub>
