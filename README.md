# ROCKET DODGE — one prompt, one game

[![bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Zaianlpfp/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Zaianlpfp/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

An entry for the make.fun bounty
["The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100 total, top 50 paid).

## The game

**ROCKET DODGE** — a tiny browser game built from exactly one prompt:

> Build a tiny browser game where a rocket dodges falling asteroids —
> arrow keys to steer, score for survival, 3 lives, game over screen.

Open `game/index.html` in any browser and play: steer the rocket with the
arrow keys / WASD or by dragging, dodge the falling rocks, survive as long as
you can. Score grows with survival time and every rock dodged; three hits
and it is game over. One self-contained HTML file, no network needed while
playing.

Verified in headless Chromium: title → playing on Space, score 4 → 294
under simulated arrow-key input, one collision cost a life (3 → 2), and an
idle rocket reaches game over (score 429, 0 lives) — zero console errors.

## The video

`video/post-x-video.mp4` (1080×1920, 44.6 s, H.264 + AAC) shows the whole
arc in one short clip: the single prompt on screen, the agent working
(real terminal output from the build session), the finished game running
(real gameplay captured from headless Chromium with simulated input), and
make.fun's referral end card from the press pack with referral code
`vdteqqjz` typed into its field.

## The post

The video is posted natively on X from a public account; `POST.json` holds
the post's address once it is up:

    {"url": "https://x.com/<handle>/status/<id>"}

The post's text carries the bounty's line plus the entrant's play code
`makefun-footpath-bucket-fennel`. Places go by the post's score: views +
10 × (likes + reposts + quotes + replies), read by the house after the
deadline.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
