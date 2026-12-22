# card-format-benchmark-js

Zero-dependency JavaScript combinatorics and rule-divergence benchmark comparing **3-card Teen Patti**, **5-card Texas Hold'em Poker**, **13-card Indian Rummy vs. Rummy 500**, and **AK47 vs. Hukam** wildcard probabilities.

Built as an open mathematical reference accompanying [TeenPattiBench](https://teenpattibench.com/) — strictly educational and non-monetary, aligned with India's May 2026 online gaming rules ([PIB PRID=2254606](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254606)).

## 1. Hand-Rank Inversion: 3-Card (`22,100`) vs. 5-Card (`2,598,960`)

| Tier | 3-Card Count (`/ 22,100`) | 3-Card Probability | 5-Card Hold'em (`/ 2,598,960`) | 5-Card Probability |
| :--- | :---: | :---: | :---: | :---: |
| **Pure Sequence / Straight Flush** | `48` | `0.217%` | `40` | `0.0015%` |
| **Trail / Three of a Kind** | `52` | `0.235%` | `54,912` | `2.113%` |
| **Mixed Sequence / Straight** | `720` | `3.258%` | `10,200` | `0.392%` |
| **Color / Flush** | `1,096` | `4.959%` | `5,108` | `0.197%` |
| **One Pair** | `3,744` | `16.941%` | `1,098,240` | `42.257%` |
| **High Card** | `16,440` | `74.389%` | `1,302,540` | `50.118%` |

See the full [Teen Patti vs Poker 3-card vs 5-card comparison](https://teenpattibench.com/comparisons/teen-patti-vs-poker/) and the [A-K-Q vs A-2-3 & 2-3-5 tie-breaker specification](https://teenpattibench.com/comparisons/teen-patti-hand-tie-breakers-akq-vs-a23-and-235/).

## 2. Wildcard Hit Rates: AK47 vs. Hukam

| Variation | Wildcards in Deck | `P(≥ 1 wildcard in 3 cards)` | Exact Formula |
| :--- | :---: | :---: | :--- |
| **AK47** | `16` (A, K, 4, 7) | **`67.69%`** | `1 - C(36, 3) / C(52, 3)` |
| **Hukam (4-card rank model)** | `4` (1 rank) | **`21.74%`** | `1 - C(48, 3) / C(52, 3)` |
| **Hukam (exposed cut deck)** | `3` left in `51` | **`16.95%`** | `1 - C(48, 3) / C(51, 3)` |

## 3. Scoring Matrix: 13-Card Indian Rummy vs. Rummy 500

| Rule Dimension | 13-Card Indian Rummy | Rummy 500 (500 Rum) |
| :--- | :--- | :--- |
| **Decks** | `2` decks (104 + 2 printed jokers) | `1` deck (52 + optional jokers) |
| **Mandatory Meld** | 2 sequences incl. **1 Pure Sequence** (no jokers) | Any valid set or sequence |
| **Discard Pickup** | Top card only | Any depth down the discard pile (must meld picked card) |
| **Score Direction** | Negative points, capped at `-80` per deal | Positive points toward `+500` target |

Full specification: [Indian Rummy vs Rummy 500 scoring specification](https://teenpattibench.com/comparisons/rummy-vs-rummy-500/).

## Run Locally

```bash
node benchmark.js
```

## Interactive Reference

Compare 8 Indian card-game formats side-by-side (learning speed, strategy depth, rule clarity, and 2026 compliance) using the [100-point card-game format comparator](https://teenpattibench.com/tools/format-comparator/).

## License

MIT — for non-monetary mathematical analysis and educational tooling only.
