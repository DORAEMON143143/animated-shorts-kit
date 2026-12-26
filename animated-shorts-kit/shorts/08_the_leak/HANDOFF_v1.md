# 08_the_leak — "The Leak" · v1 handoff (2026-12-07)

Story: his studio said no for a decade — so one night, he leaked his own movie.
The 2014 Deadpool test-footage leak: Ryan Reynolds leaks two minutes of CG test footage over
Comic-Con weekend, the internet explodes, Fox greenlights the movie, and it opens at $132 million —
the biggest R-rated opening ever. Years later he confesses: "Yes. I cheated a little."

Five worlds (DYNAMIC_WORLD_RULES F1): the wet neon night avenue (hook + fire), a grey studio
boardroom, a dim archive bay, a comic-con hall, and the golden-dusk premiere street with the red
carpet, bulb marquee and paparazzi.

Camera drama (F2): low-angle hook up at the studio tower, whip-pan into the boardroom, dolly along
the archive shelves, ground-level push at the flaring screen, drone crane down the neon avenue,
off-center boss MCU, crane-up reveal to the marquee.
Motion energy (F3): KICKS on every number slam, phone-flash strobes through the boardroom window,
paparazzi FLASHES at the premiere, the GREENLIT stamp slam, the $132,000,000 board slam.
Moving set life (F4): a taxi crosses the deep background on the fire beat + two walkers.
Transitions (F5): whip-pans into both interior cuts.

Cast: **redhero** = the movie's star — NEW SUPERHERO (masked red mercenary: dark eye-band mask, white
lenses, chest strap, utility belt), added to the engine hero pack (`chars/heroes.ts`) alongside
ironman / spiderman / hulk / thor / groot / captain. He appears in 9 shots: tiny under the tower in
the hook, looming behind reyn's shoulder through the whole boardroom scene, silhouetted against the
flaring screen at the con with ironman / captain / thor, a fan pointing up at the climbing counter on
the fire avenue, and ON the premiere carpet next to reyn ·
**reyn** = the actor — NEW character (dark swept hair, red jacket tying him to the hero on the screen) ·
**exec** = the studio boss — NEW character (silver hair, glasses, heavy charcoal power-suit) ·
**suit1 / suit2** = the modern boardroom suits — NEW characters (the 1930s fedora extras would be an anachronism) ·
teen / gamer / kid + the six Marvel heroes (ironman, captain, thor, hulk, groot, spiderman) =
the comic-con crowd · woman / man / youngwoman / grandma / kid = the premiere queue.
The four new looks live in `code/src/videos/08_the_leak/cast.ts` and register into the shared rig
(same Look/Shape language, so lighting, poses, gaze and the framing solver treat them like any
library character) — per your OK to create new characters for the story.

Voice: 45.7 s (target 40–45 ✓), the approved deeper/faster profile (am_michael ×1.3, −2 st,
am_onyx does the boss's line). Words timed with real Whisper.

Checks: **GATES: PASS, hard=0** — and 07 still passes with its exact v1 baseline (156 soft
warnings, hard=0), so the engine patches are backward compatible.
Heroes verified with vision per frame: pitch beat 8/10 (the hero looms unmistakably), con 8/10
(four costumed silhouettes against the screen), premiere 9/10 (carpet + poles + the man and the
red-masked hero both on it), full sheet 8/10. See `08_the_leak_v1_stills.jpg`.

## Render on your computer (30 s preview / a few min full)
1. Unzip `animated-shorts-kit-2026-12-07.zip` (or the v1 package) anywhere.
2. Windows PowerShell (or double-click `render.command` on Mac):
   ```powershell
   cd animated-shorts-kit\code
   .\render.ps1
   ```
3. Answer the prompts:
   - Video: **08_the_leak**
   - LIGHT: **Full** (the look you approved for the last videos)
   - SIZE: **Preview (540x960)** first — renders in well under a minute.
   Output lands in `code\out\08_the_leak_full_preview.mp4` (the script keeps every render, _b, _c…).
4. Then SIZE 2 (Full HD 1080x1920) when you're happy with the preview.

First run only: `npm install` runs automatically (a few minutes, needs Node.js LTS).
Checks run again before every render — they must say PASS.

## Send back
- `out\08_the_leak_full_preview.mp4` — I'll run the contact-sheet check (every ~0.5 s) and we do
  v2 if anything bothers you.

## Fact base (all verified, sources opened this round)
- TheWrap (Jul 28, 2014): the CG test footage leaked online over Comic-Con weekend.
  https://www.thewrap.com/deadpool-movie-test-footage-leaks-ryan-reynolds-video
- EW (Sep 5, 2025) / IGN: Reynolds finally admitted he personally leaked it —
  "Yes, I cheated a little… I think I was justified."
- Yahoo/AP (Sep 2025): per Reynolds, Fox gave the green light a day later; the film went on to
  nearly $800 M worldwide. https://sg.news.yahoo.com/ryan-reynolds-finally-reveals-leaked-185816582.html
- Collider (Mar 28, 2016): opened to $132.4 M — the biggest R-rated opening weekend ever at the time.
  https://collider.com/deadpool-box-office-records-highest-grossing-r-rated-movie

## Shot list (13 shots, 45.7 s)
hook 0.0 | hero 3.58 | boss 8.52 | shelf 11.8 | con 15.56 | fire 18.28 | phones 20.34 |
who 23.88 | caves 25.47 | opens 29.31 | yousee 33.48 | confess 39.88 | sting 43.06 (seconds)

## Engine notes (shared-kit improvements in this build)
- `nightcity.tsx`: the sky moved into the MarvelCity component with a `golden` prop (dusk sky
  for premiere beats); 07 renders unchanged (night default).
- `render/Video.tsx`: stories may export `INTERIORS: Record<shotName, Interior>` for several
  rooms (single `INTERIOR` still works), and `FXLAMPS: false` to hide the legacy grocery lamp
  glows (they float mid-air in down-axis avenue views).
- `check_framing.ts`: the prop-subject occlusion check now honors `occOK` (intentional overlap),
  like the car branch always did.
- New kit file `kits/marvel/leakworld.tsx`: the three interiors, the premiere dressing and the
  viral counter banners — all reusable for future stories.

