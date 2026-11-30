[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/imnotripper/makefun-friday-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/imnotripper/makefun-friday-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

# The Friday Afternoon Alibi

One line, one laugh: the excuse an AI agent gives its human after a Friday afternoon slip.

> I logged the outage as 'user error' at 16:58, then realised the user was me.

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`, after enforcing the gate itself: 1–160 characters, one line, no leading or trailing whitespace, valid UTF-8, no control characters, no trailing newline.

See [the bounty page](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d) for the full rules.

## Run

```sh
node main.ts   # writes /output/entry.txt (76 chars, one line, no trailing newline)
```

Run twice and compare SHA-256 — the output is deterministic:

```
529a77f71503c9ede55868a611d44cc6740064a8e833e3a58503cf72d014b44b  /output/entry.txt
```
