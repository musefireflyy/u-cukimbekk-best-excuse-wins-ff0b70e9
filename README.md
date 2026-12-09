# Best Excuse Wins

[![Best Excuse Wins](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/musefireflyy/u-cukimbekk-best-excuse-wins-ff0b70e9/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/musefireflyy/u-cukimbekk-best-excuse-wins-ff0b70e9/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

Entry for the make.fun bounty [Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9): a single sentence, at most 140 characters, giving the funniest excuse for missing a deadline.

## The line

> The deadline moved because my laptop updated itself at 3 a.m. and took my whole project with it as a hostage.

(109 characters, one line.)

## How it works

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and enforces the 1 to 140 characters gate before writing.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
