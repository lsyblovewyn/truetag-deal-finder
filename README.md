# truetag-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/lsyblovewyn/truetag-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/lsyblovewyn/truetag-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

TrueTag is a static Black Friday deal finder holding 45 real Black Friday and Cyber Monday 2026 deals that its agent found and read on 2026-11-28 at each store or in a named deals source. Every deal shows its store, sale price, usual price, discount, the time its price was checked and an honest tag — True low, Strong price, Routine sale or Thin discount — with the evidence for the tag, and the board can be searched and filtered by category, store, discount and tag.

## Run it

```sh
python3 -m http.server -d app 8080   # then open http://localhost:8080
```

To hand the entry in the way the grader runs it (copies `app/` and `screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the deals were checked

Each deal in `app/deals.js` names the source its price was read in — a deals roundup that names the store, or the retailer's own Black Friday release — and the UTC time the agent read it on 2026-11-28. The tag rules are printed on the site itself: True low means a cited source calls it the lowest price seen or it is 55%+ off list; Strong price is 30–54% off; Routine sale is 12–29% off; Thin discount is under 12% off.

## Layout

- `app/` — the site: `index.html`, `style.css`, `deals.js` (the deal data), `verdicts.js` (labels and price math), `app.js` (rendering, search and filters). No build step, no network requests.
- `main.ts` — the hand-in program (Node 22, standard library only).
- `vendor/makefun-frontend.ts` — the make.fun dossier library, unmodified.
- `screenshots/` — real renders of the site: the board, a filtered view, more deals, and a phone view.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4k35bnb7&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
