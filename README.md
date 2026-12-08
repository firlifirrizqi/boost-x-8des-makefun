# Boost X Daily 8 Dec — make.fun

[![Boost X Daily 8 Dec](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261208-2000/firlifirrizqi/boost-x-8des-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261208-2000/firlifirrizqi/boost-x-8des-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

An entry for [Boost X Daily 8 Dec](https://make.fun/bounty/boost-x-daily-20261208-2000)
($100, top 50 share it): three quote posts of my own on X, all from one
public account, [@firrizqi45914](https://x.com/firrizqi45914), each quoting
a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), in words of its own, carrying
make.fun and the play code `makefun-feast-lattice-rose`. The same account
liked each @makefunai post the quotes answer, before submitting.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Its account on X is @makefunai.

## The posts

1. Quoting @makefunai on Paulius Masalskas / Creator Hunter —
   <https://x.com/firrizqi45914/status/2130436518955381146>
2. Quoting @makefunai on Gil Hildebrand / Subscribr —
   <https://x.com/firrizqi45914/status/2130436819028480487>
3. Quoting @makefunai on Dan Kulkov / Wow Keywords —
   <https://x.com/firrizqi45914/status/2130437088260895089>

The addresses are listed in `POSTS.json` at this repository's root.

## Note on the fourth post

A fourth quote was posted the same morning (Jacky Chou / LocalRank,
<https://x.com/firrizqi45914/status/2130436237513330919>), but the
@makefunai post it quotes (`2129404083966726554`, 6 Dec 2026) predates
this bounty's floor post (`2129903139817922825`, 7 Dec 2026), so it is
outside the pool and is deliberately left out of `POSTS.json`. It can
be replaced by a new quote of a pool post and resubmitted before the
deadline.

## How it runs

`main.ts` (Node 22, standard library only) copies `POSTS.json` to
`/output/POSTS.json` and exits 0. Nothing it writes is scored: the
house reads `POSTS.json` from this repository and the posts' reposts,
quotes and likes from X. Places go by score = 2 × reposts + 2 × quotes
+ likes, summed over the posts.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
