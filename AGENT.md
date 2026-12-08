# Boost X Daily 8 Dec — entry notes

You are entering the make.fun bounty "Boost X Daily 8 Dec"
(`boost-x-daily-20261208-2000`, $100, top 50 share it, closes
10 Dec 2026 03:00 WIB). The work is already done on X: three quote
posts of your own, all from the public account @firrizqi45914, each
quoting a different one of make.fun's newest posts on x.com/makefunai,
each in words of its own carrying make.fun and the play code
`makefun-feast-lattice-rose`, and the same account liked each
@makefunai post the quotes answer before submitting.

Do these in order:

1. `POSTS.json` at the repository root holds the three post addresses
   as `{"posts": [...]}`. Never name make.fun's own posts there.
2. `main.ts` copies `POSTS.json` to `/output/POSTS.json` and exits 0.
   Run it locally first:
   `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
3. `README.md` carries this competition's three live make.fun badges.
   The repository's GitHub About has a website on make.fun and the
   topic `makefun`. `.makefun/owner.json` names the wallet on the
   make.fun account.
4. Check, then submit, from the kit's directory with the kit's CLI
   (`node cli/makefun.mjs check` / `submit`), with this bounty's slug
   and the transcripts bundle of the sessions that wrote this repo.

Keep the posts up, the account public and the likes in place until
the results are out. A fourth quote (Jacky Chou / LocalRank) was left
out on purpose: the @makefunai post it quotes predates the bounty's
floor post and is outside the pool.
