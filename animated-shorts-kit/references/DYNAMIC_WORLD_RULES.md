# Dynamic-world rules (mandatory from 2026-12-07)
Recovered rulebook — written 2026-12-07 from the approved gap analysis against the user's reference
video ("This Shape Saved Roller Coasters": ~8 worlds in 60 s, PBR textures under stylized characters,
day/night light shifts, dramatic camera POVs, motion energy, big in-world text props, moving vehicles).
Every gap below was confirmed by frame-by-frame VLM comparison of our shawarma v2 render vs the
reference. These rules apply to EVERY new short by default (F1–F5), and the shawarma final render
applies F1–F5 before it goes out.

## What the reference does that our videos lacked
1. **Set count**: ~8 distinct worlds in 60 s (field → construction site → night meadow → wooden station
   interior → grand-opening carnival → aerial park overview → country road POV → crash hillside →
   explosion finale). Ours had 3 (two of them the same geometry, different sky).
2. **Camera drama**: our shots kept solving to "eye-level frontal camera". The reference uses
   low-angle hero shots up at giant looming structures, aerial/drone cranes over whole landscapes,
   ground-level forward flythroughs, over-the-shoulder framing, mid-air action tracking.
3. **Motion energy**: fiery trail streaks, tumbles, confetti, an explosion payoff. Ours was calm.
4. **Story props with big text**: "OPENING TOMORROW" banners, chalkboard diagrams, marquee signs do
   the story's big beats. Ours leaned on captions alone.
5. **Moving set life**: a car drives at camera. Ours had a fully static street.

## The fixes (kit-native, all verified against the engine APIs)
| # | Gap | Fix (mandatory default) |
|---|-----|-------------------------|
| F1 | Only 3 sets | **5+ distinct worlds per 40–45 s short.** Add micro-sets by reusing the street cross-section (new SHOPS-style facade entries: theater marquee "PREMIERE TONIGHT" bulbs + red carpet + paparazzi silhouettes; LA storefront "SOLD OUT" sign, different facade colors) so staging/camera keep working. Shift time-of-day/sky between worlds. |
| F2 | Eye-level monotony | **Vary POVs per shot:** hook = true LOW ANGLE up at a looming giant (tower/structure dwarfing cast); at least one AERIAL CRANE looking down a whole axis; one GROUND-LEVEL low angle into the neon/action; one OFF-CENTER (rule-of-thirds) framing via sx/sy; end on a CRANE-UP REVEAL. |
| F3 | No motion energy | **KICKS** (camera shake on impact words / number slams), **FLASHES** (strobe beats, story-matched, e.g. paparazzi on a press beat), and a **sign-slam prop** with big in-world text at the payoff (like the reference's banner payoffs). |
| F4 | Static street | **Moving set life**: a vehicle drives through the deep background (the street kit already supports cars); pedestrians crossing, queue crowds — never a dead, fully static street. |
| F5 | Hard cuts only | **A short WHIP-PAN into interior cuts** for the energy the reference gets from night-to-day dissolves; vary transitions, don't cut everything flat. |

## Also keep (reference lessons already proven)
- Photo-based PBR materials (Poly Haven CC0, per 12_POLYHAVEN.md) under the flat stylized cast —
  asphalt, concrete, wood, metal with visible reflections; wet-street reflection pools at night.
- Light tells the time of day: warm sun + soft cast shadows by day; blue night key + warm practicals,
  string lights and colored neon at night; golden-dusk grade for premiere/day-after beats.
- Scene change every 1–3.5 s (cut or travelling camera); something moves in ~90 % of frames.
