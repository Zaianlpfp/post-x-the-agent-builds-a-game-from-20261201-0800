// ROCKET DODGE — a make.fun video-on-X entry (Node 22, standard library only).
//
// The entry is the X post itself: a short vertical video about an AI coding
// agent building this tiny browser game (game/index.html) from one prompt,
// ending with make.fun's referral end card. The video is posted natively on
// X from a public account with make.fun / @makefunai and the entrant's play
// code in the post's text; POST.json names that post, and the house reads the
// post's views and interactions from X. Nothing this program writes about
// the post is scored.
//
// This program's only job: copy POST.json from the repository root to
// /output/POST.json, where the gate reads it, and confirm the copy is exact
// so a truncated or half-written file can never be graded by mistake.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POST.json still holds the placeholder address until the video is posted;
// the gate refuses the placeholder as it stands, which is on purpose.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const src = join(BOT_DIR, 'POST.json');
  const dst = join(OUTPUT_DIR, 'POST.json');
  copyFileSync(src, dst);
  // Confirm the copy is exact: the gate reads /output/POST.json, so a
  // truncated file must fail loudly here instead of grading wrong.
  if (!readFileSync(src).equals(readFileSync(dst))) {
    throw new Error('POST.json copy differs from the source');
  }
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
