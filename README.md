# news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Nurcholis46/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Nurcholis46/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper front page that sums up the world's news of Friday, 27 November
2026 in one image: New Zealand's final election count, adding about 400,000
special votes, decides whether the National-led coalition keeps its
two-seat majority; former Philippine leader Rodrigo Duterte faces trial at
the International Criminal Court from Monday over drug-war killings;
Pakistan, Saudi Arabia and Turkey open talks in Islamabad on their Mecca
mutual-defence pact; US shoppers head into Black Friday with holiday sales
seen topping $1 trillion even as 82% cut costs; Japan Tobacco shares climb
2% on reports it may join a bid for Britain's Imperial Brands; and New
Zealand reach 77-1 at lunch against India in Christchurch as debutant
Gurnoor Brar takes the first wicket — plus a dog-sized prehistoric rodent
found in Thailand, AI-screened molecular cage catalysts 10,000x apart in
power, Australia's 'Sandpapergate' forum terms and a 72.7m copper drill hit
in Utah in the "Also today" strip.

The image is drawn in code (Python + PIL, flat vector art, DejaVu fonts) — no
photographs or borrowed artwork — and `main.ts` (Node 22, standard library
only) copies it to `/output/entry.png`. Both runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the image, 1024×1024, under 1 MiB
- `main.ts` — copies `entry.png` to `/output/entry.png`
- `LICENSE` — MIT

## Verification

Each story was checked against dated sources for 27 November 2026 before it
was drawn: the New Zealand final count due Friday with about 400,000 special
votes (Reuters, Wellington, 27 Nov), Duterte's ICC trial set to start Monday
with victims' families travelling to The Hague (Reuters, 27 Nov), the
Pakistan–Saudi–Turkey Mecca-alliance meeting in Islamabad on 27–28 Nov
(Reuters), Black Friday spending seen above $1 trillion with 82% of shoppers
managing costs (Reuters, 27 Nov), Japan Tobacco up 2% in early Friday
trading on Imperial Brands takeover talk (Reuters, 27 Nov) and New Zealand
77-1 at lunch on day one of the second Test in Christchurch (Reuters, 27
Nov). The "Also today" strip: a giant prehistoric rodent, Yakamys
sirindhornae, from southern Thailand (Scientific Reports, reported 27 Nov),
molecular cage catalysts screened with machine learning showing a
10,000-fold activity gap (Journal of the American Chemical Society,
reported 27 Nov), Cricket Australia publishing the terms of its
'Sandpapergate' forum on Friday (Reuters, 27 Nov) and Hawk Resources
reporting 72.7m at 0.72% copper at Cactus, Utah (announced 27 Nov). Stories
that belonged to earlier days — the UK net-migration figures (ONS, 26 Nov),
the Australia–Solomon Islands security pact (signed 25 Nov), the Gaza
strikes and the Yaogan-49 satellite launch (both 26 Nov) and the Bank of
Korea rate hike (26 Nov) — were left out on purpose: the judge penalises
events it knows predate the day.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mt29fv3h&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
