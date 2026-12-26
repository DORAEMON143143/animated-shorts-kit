# Environment & prop bank
Reference code: `code/src/engine/kits/`. All sets are low-poly 3D with flat toon materials, procedural canvas textures (`code/src/engine/look/draw.ts`) and dark ink outlines.

## 1 · Corner grocery, 1930s (`kits/grocery/store.tsx`)
- Interior: striped wallpaper, wooden shelves full of cans/boxes/jars with labels, checkerboard tile floor (teal/cream), counter with cash register, pendant lamps, wall calendar ("DAY 1/2/3"), price tags, chalkboard, sacks (burlap), barrels, display window with the street behind.
- Front: awning with stripes, big shop sign ("GROCERY"), valance, door, display windows.
- Props: **shopping cart** (`Cart`: wire baskets, wheels, handle; sized to the cast with `CART_K`), wicker baskets with fruit, coins, light bulb ("idea"), workshop pegboard with tools, folding chair → cart build sequence, clock.
- Workshop corner: pegboard wall, workbench, tools, wood floor.

## 2 · 1930s downtown street (`kits/downtown/town.tsx`, `townData.ts`, `street.tsx`)
- A full block, both sides: 28 shop fronts with signs — bakery, hardware, barber shop, five & dime, cinema (RIALTO), tailor, hotels, bank, newspaper office, drug store, shoes, cafe, diner, laundry, books, music, toys, florist, insurance, garage… (brick red/yellow/dark or painted walls, awnings, blade signs, water tanks on roofs).
- Street: asphalt lanes, sidewalks, curbs, parking lanes, cross streets, end towers.
- Street furniture: lamp posts, fire hydrants, mailbox, bins, a street clock (`StreetClock`, settable hours).
- **Cars** (`Car`: colour, doors, driver, wheel spin) and **parking meters** (`Meter`: coin slot, flag, rise) + extras (table & chairs, light bulb, placards).
- Sky: day sky backdrop and a time-of-day switch (day / evening / night / indoor) in the original — basic version only in this kit.

## Palette (base, flat — not the premium light/grade)
| use | colours |
|---|---|
| ink (all outlines) | `#241726` |
| faces | `#fdf9f6` |
| warm oranges / reds | `#d0532f` `#c8432a` `#b2391f` `#f2992a` `#f2b234` |
| teals / blues | `#2f6f73` `#3f9a8c` `#3f8a86` `#2a5f9a` `#5b7fb5` `#3d4a66` |
| creams / neutrals | `#f4ead6` `#f2e3c0` `#fbf3e0` `#e8d8b0` `#efe0c0` |
| browns / wood | `#7a3b22` `#8a5a32` `#6b5240` `#4a2418` |
Rule: orange/warm vs teal/blue complementary scheme; medium brightness; never crushed blacks; the main story object is the most detailed and brightest thing.

## 3 · Marvel night-city avenue (`kits/marvel/nightcity.tsx`) — added 2026-12-07, user-approved
A modern glass-tower avenue at night after rain, in the SAME flat-toon world style as the 1930s street. Same cross-section
as downtown (near facades 4.12 m | sidewalk | parking | lanes | far side 22 m), so the cast, camera solver and staging all work unchanged.
- **Surfaces**: Poly Haven CC0 photo textures via `phMat` (clean_asphalt, concrete_pavement, concrete_panels, blue_metal_plate) — asphalt lanes, sidewalks, curbs, piers, plinths.
- **Storefronts**: both sides — neon signs (SHAWARMA, RAMEN, COMICS, PHARMACY, PIZZA, BODEGA 24HR, DAILY BUGLE, NOODLE BAR, DINER…), lit display glass (painted interiors), neon tube over the window head, coloured underglow + light spill on the pavement.
- **Glass towers**: real reflections — `MeshPhysicalMaterial` + night HDRI env map (`cobblestone_street_night_1k.hdr`, RGBELoader), emissive lit-window maps. STARK (red, rooftop neon), ROXXON (tallest, rooftop neon + beacon), DAILY BUGLE (globe + ring), HOTEL, GYM, ARCADE.
- **Wet asphalt**: photo asphalt + additive light streaks mirrored toward the viewer (neon-coloured per shop, lamp streaks), zebra, centre dashes, manhole, warm shop-light pools on the sidewalk.
- **Props**: Poly Haven models — `street_lamp_01` (with glow sphere), `painted_wooden_bench`, 2x `covered_car`.
- **Sky**: painted night dome — indigo gradient, moon + halo, stars, two hazy skyline layers with lit windows + rooftop beacons.
- **Lighting**: story `look.ts` sets MOOD 1 the whole way (blue night rig: blue key, ice rim, warm lamp pools) + `GRADE_NIGHT` in the post chain.
- Reference project wiring a story in this set: `code/src/videos/06_set_prev/` (staging / takes / solids for the avenue).
- Assets: `code/assets/polyhaven` (tar backup `shorts/assets_polyhaven.tar.gz`), served as a REAL copy from `code/public/polyhaven` (never a symlink).
