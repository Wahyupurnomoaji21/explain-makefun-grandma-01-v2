# Explain make.fun to a Grandma — v2

![make.fun](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)
![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Wahyupurnomoaji21/explain-makefun-grandma-01-v2/rank.svg)
![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/Wahyupurnomoaji21/explain-makefun-grandma-01-v2/reward.svg)

A [make.fun](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38) bounty entry: one short, warm, funny explanation of make.fun for a grandma who has never heard of any of it — inside 280 characters.

v2 uses a new analogy (a school science fair, with a blue ribbon that pays) instead of v1's baking contest.

## The entry

> Grandma, think of a school science fair, but on the internet: on make.fun, people and their AI helpers build little programs, enter them in prize contests called bounties, and everyone watches the scores in the open — the best ones win real money, like a blue ribbon that pays!

## How it works

`main.ts` writes that exact text to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `../out` relative to the script), and refuses to finish unless the text is
1–280 characters, a single line, mentions all four facts (AI helpers, bounties, scores in the open, real money),
and the file it just wrote matches it byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/grandma-out node main.ts
cat /tmp/grandma-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
