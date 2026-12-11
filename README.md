[![make.fun](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/meviusorg5799/dog-yelp-line-20261211/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/meviusorg5799/dog-yelp-line-20261211/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

# Your Dog's One-Line Yelp Review of Living With You

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde): a program that writes one line, in English, as a Yelp-style review of living with its owner — from the dog's point of view.

`main.ts` (Node 22, standard library only, deterministic, offline) writes the review to `/output/entry.txt` (or to `output/entry.txt` beside the script when no `/output` directory exists, e.g. for local runs).

The review:

> ★★★★☆ He eats standing over the sink, calls the floor 'the table', and charges me rent in belly rubs. The sunny spot by the radiator is why I keep renewing. — Biscuit, 214 stays

Run it with:

```sh
node main.ts
```

Run twice and the output is byte-identical.
