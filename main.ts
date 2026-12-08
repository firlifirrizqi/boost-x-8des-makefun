// Boost X Daily 8 Dec entry (Node 22, standard library only).
// It copies POSTS.json from the repository root to /output/POSTS.json
// and exits 0. That is all the program has to do: the entry is the
// posts themselves, three quote posts of your own on X, all from one
// public account (@firrizqi45914), each quoting a different one of
// make.fun's newest posts on x.com/makefunai, with make.fun and the
// play code in each post's own words. The house reads POSTS.json from
// this repository and the posts' reposts, quotes and likes from X.
// Nothing this program writes is scored.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Sanity check first: POSTS.json must be a list of 1 to 4 post addresses.
// A bad list fails loudly here instead of shipping a broken entry.
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
if (!listed || !Array.isArray(listed.posts) || listed.posts.length < 1 || listed.posts.length > 4) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 addresses.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
