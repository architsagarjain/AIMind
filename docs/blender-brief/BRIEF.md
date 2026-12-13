# ARCHIT walk: Blender brief

This is the brief for the Claude chat that builds the 3D models in Blender for
Archit Sagar Jain's portfolio site. Read all of it before building anything.
The reference images are in `references/` next to this file.

> **Update, 13 Dec 2026: the sun and palette changed.** The site now has a
> cool, cloudy sky with the sun breaking through from the side, cool concrete
> instead of warm paper, and near-black navy letters and slats, to match the
> inspiration site more closely. Shapes and sizes are unchanged. If you have
> already built a model, keep its geometry: update its colours (section 3 and
> the model's own section), set the new sun and world, and **re-bake**.

---

## 1. What we are building

A scroll-through walk on a website. The visitor starts on an open **plaza**
facing the name **ARCHIT** in building-sized letters, walks in **through the
H**, down a long, light, architectural **corridor** with stops along the right
side (signboards, framed case studies, article cards, two doors), and ends in
a calm **office** where Archit stands behind his desk and laptop. A small,
cute, original **mascot** walks a few metres ahead.

The website already places everything at exact positions in code. **Sizes
here are not suggestions**: a path runs through the H, the camera passes
through the openings, and the boards are placed against these dimensions.

References (attach them to the chat, or add them to the Claude Project):

| File | Shows |
| --- | --- |
| `00-palette.png` | Base colours and the colours baked light should land on |
| `01-plaza.jpg` … `08-office.jpg` | The current greybox: the layout, scale and haze to keep |
| `09-mascot-closeup.jpg` | The mascot's current look: keep this character |

The greybox shows **layout and scale**. The detailing below is what the models
add on top.

**Inspiration (if attached):** screenshots of krupowies.com, a portfolio built
the same way. Take its **level of detail, rhythm and light** from them: the
paired rounded brackets with a warm light line, the pleated dark slat walls,
the open slit of sky, the sun stripes on the floor, the cool concrete and
near-black navy, the restraint. Don't copy its exact shapes, its mascot or its
layout; this brief defines ours.

---

## 2. The look

Light, architectural and decluttered, like an architecture studio's renders
of a calm public building under a soft, cloudy sky with the sun breaking
through. Big simple forms, a few precise details, cool pale concrete against
near-black navy, lots of air.

**Do**
- Big, simple volumes with generous rounding and soft 1–2 cm bevels on every edge.
- Repetition and rhythm: the same piece repeated is what makes the corridor beautiful.
- A few precise details: thin warm light lines, fine joints in stone, clean recesses.
- Strong contrast between pale, cool concrete surfaces and near-black navy slats and letters.
- Sunlight from the side raking across surfaces, making crisp stripes of light and shadow through the slats.
- Warmth only in the thin light lines; everything else is cool and neutral.

**Don't**
- No clutter, props piles, plants everywhere, signage, logos or text on models (the website draws all text).
- No grunge, dirt, scratches, noise, busy textures or patterns.
- No saturated colours. The only colours are the palette; blue is only on the mascot's antenna.
- No extra ornaments beyond what each model lists.
- No sky, clouds or backdrop in the models: the website draws a cloudy sky with the sun breaking through.

---

## 3. Light: one sun for everything

Every model is lit by **the same sun**, so baked pieces match when they meet.

- **Sun lamp:** rotation **X = -50°, Y = 0°, Z = 55°** (light comes from the
  visitor's left and a little ahead, 40° above the horizon, and travels across
  the corridor to the right, through the gaps between the slats). Colour
  `#FFF0DC`, strength 5, angle 1.5° (crisp but not razor-sharp edges).
- **World:** a simple gradient, pale blue-grey `#D3D9E0` at the horizon to
  slate blue `#6F7F96` overhead, strength 0.8. No HDRI with clouds or
  buildings (the soft sky light is what keeps the shade blue-grey).
- **Colour management** while baking and previewing: View Transform
  **Standard**, Look None, Exposure 0, Gamma 1.

**Baking**
- The corridor is straight and the sun never moves, so **every slice of the
  corridor gets the same light**. That is why the corridor is one repeating
  slice with the light baked in: build three slices in a row (Array modifier),
  bake the **middle** one, so shadows from its neighbours tile seamlessly.
- Bake **Combined** in Cycles (at least 256 samples, denoise on), into 2048 px
  images, UV margin 0.02. Plug each baked image into Base Color and set
  Roughness to 1 and Specular to 0 (the website shows baked pieces unlit).
- After baking, check with the colour picker that sunlit concrete is close to
  `#E8EAED`, concrete in shade `#A9AFB8`, slats in sun `#3A4352`, slats in
  shade `#121A26`. Adjust sun strength and re-bake if it's off by much; too
  dark is the most common problem.
- Pieces the website places in many different spots (signboard stands,
  monoliths, the shelf) bake **ambient occlusion only**, multiplied into the
  base colour, because their light differs from place to place.

---

## 4. Technical rules

- Metres, real-world scale. **Z up.** The visitor walks toward **+Y**; faces they see point **-Y**.
- Origin as specified per model (usually the centre of the base, on the floor). Apply all transforms.
- Each model in its own collection, named as the file name.
- Principled BSDF only. Emission for light strips. No procedural nodes left at export.
- Save the .blend before running code and after each model.
- **Export:** glTF Binary (.glb) to a folder `archit-walk` on the Desktop. Selected objects only, +Y Up on, Apply Modifiers on, UVs and Normals on, images WebP, compression off, no cameras, no lights. Animations only for the mascot.

---

## 5. The models

### 5.1 `letters-archit` (under 25,000 triangles; bake full light)

- The word **ARCHIT**, six solid letters in a bold geometric sans-serif (like Helvetica Bold).
- Cap height **16.7 m**, extruded **3 m** deep, **0.6 m** between letters, about 90 m wide.
- The path runs **through the H**. Keep the gap between its uprights exactly **6.9 m**, and the underside of the crossbar exactly **7.4 m** above the ground.
- Near-black navy `#141D2B`, roughness 0.55, 2 cm bevels. Plain faces: no grooves or texture.
- The doorway detail: a **5 cm warm light line** (emission `#F6C98B`, strength 3) inset along the inside edges of the H's gap: both inner faces of the uprights and the underside of the crossbar. This is the "lit doorway" moment.
- Origin: centre of the H's gap, on the floor.

### 5.2 `corridor-slice` (under 14,000 triangles; bake full light, middle of three)

The most important model: the website repeats it about 26 times to make the
corridor. One slice is **6.0 m long** (along Y), centred on the origin (Y from
-3 to +3), with the walking space centred on X = 0.

- **Floor:** 13.4 m wide (X -6.7 to +6.7), cool concrete `#CFD2D6`, with crisp 1.5 cm joints every 3 m both ways, laid so the centre line (X = 0) runs down the middle of a row of tiles (joints at X = ±1.5 and ±4.5), matching the plaza tiles the website draws. A 25 cm stone kerb along the foot of each slat wall.
- **Bracket pair** (at Y = 0, the slice's middle): two separate pieces, left and right, like a pair of rounded brackets "( )" seen from the front, **not** a closed arch.
  - Each bracket: a vertical leg 0.6 m thick and 0.7 m deep, standing at X = ±5.1 (centre of the leg), 8.4 m tall overall.
  - The top curls inward 1.6 m with a soft 1.4 m radius and stops, so the middle stays open to the sky (about a 6.4 m gap between the two tops).
  - The bottom curls inward into a low **bench**: 0.45 m high, reaching 0.9 m in from the leg.
  - Pale concrete `#D9DBDE`, matte.
  - A **6 cm warm light line** (emission `#F6C98B`, strength 3) runs along the inner face of each bracket, following the whole curve from bench to top.
- **Wall slats** on both sides, behind the brackets, standing between X = ±5.5 and ±6.7: a pleated wall of vertical near-black navy `#141D2B` slats, 0.18 m thick, 8.2 m tall, every 0.5 m along Y (12 per side per slice). They all share the outer line at X = ±6.7 and reach inward by a calm repeating rhythm of 0.6 / 0.9 / 1.2 / 0.9 m, so the wall reads as pleated, not flat. The rhythm must tile across slices.
- **Overhead slabs:** on each side, a long pale concrete slab 0.5 m thick at 8.7 m height, running the full 6 m of the slice, from the outer wall line (X = ±6.7) inward to X = ±4.6, so light falls into the corridor through the open middle.
- **Bake:** with the sun from section 3, the slats throw soft stripes of light and shadow across the floor and benches. That striping is the signature look.

### 5.3 `plaza-floor` and `bollard` (bake full light)

- `plaza-floor`: a 24 × 24 m square of pale stone with 3 m square tiles and 1 cm joints, origin at its centre. The website repeats it across the plaza, so the joints and light must tile edge to edge. Under 200 triangles.
- `bollard`: a 0.9 m tall, 0.13 m radius pale concrete cylinder with a soft rounded top, and a 4 cm warm glowing cap (emission `#F6C98B`, strength 4). Under 600 triangles.

### 5.4 `mascot` (under 15,000 triangles; one 1024 texture; animated)

- **Keep the character in `09-mascot-closeup.jpg`**, refined, not redesigned. It must stay an original design, not resembling any existing character.
- About **0.8 m** tall. A soft, slightly squashed egg-shaped body in warm white `#F7F5F0`, satin finish, about 0.5 m wide.
- Two big glossy black oval eyes with a small white highlight, set close and a little above the middle. Faint pink blush cheeks just below and outside the eyes.
- Two short rounded arms at the sides. Two stubby navy feet.
- A thin antenna on top, ending in a small sphere glowing accent blue `#2F5BFF`.
- No mouth, no clothes, no extra accessories.
- Rig it with a simple armature. Three looping actions:
  - `idle`: a gentle breathing bob, 3 s.
  - `walk`: a bouncy waddle with stepping feet and swinging arms, 1 s loop.
  - `wave`: one arm waves, 1.5 s.
- Origin between the feet on the floor, facing -Y. Export with animations.

### 5.5 `office` (under 60,000 triangles; bake full light)

- A calm daylight room, 11 m wide (X) and 18 m deep (Y), walls 4.4 m tall, no ceiling.
- **Front** (the visitor enters here): a full-width glass partition with slim navy mullions and a 2.6 m open doorway in the middle.
- **Back:** a window wall with slim navy mullions. The sun comes through it and casts soft mullion shadows across the floor.
- Floor in light oak `#D8C6AC` planks. Walls pale concrete.
- Sparse, designed furniture:
  - An oak desk with slim navy legs, top 1.8 × 0.85 m at 0.76 m high, its centre **1.25 m right** of the room's centre line and **13.3 m** in from the partition.
  - An office chair pushed back to the left of the desk.
  - One tall plant in a stone pot, in a back corner.
  - A low bookshelf along the left wall.
- **No laptop and no person** (the website adds both).
- Origin: middle of the glass partition, on the floor.

### 5.6 `door-wall` (under 5,000 triangles; bake full light)

- A cross wall 11.2 m wide, 4.6 m tall, 0.3 m deep, pale concrete. Origin: the middle of the wall, on the floor.
- The walk-through opening is on the **left**: 2.6 m wide, its centre **1.7 m left** of the middle, running up to a 0.7 m lintel.
- Two doors on the **right**, centred **1.2 m** and **3.6 m** right of the middle.
  - Each door is 1.6 × 3.0 m, near-black navy, with a slim recessed frame and a minimal vertical bar handle.
  - A 4 cm warm light line under each door.
- No signs: the website adds them.

### 5.7 Display pieces (AO bake only; board faces flat and blank)

| File | What | Size |
| --- | --- | --- |
| `board-stand` | A stone plinth and slim pale concrete back plate for a portrait board | Board 1.5 × 2.35 m, raised 0.35 m |
| `gallery-frame` | A minimal easel-like stand for a landscape board | Board 3.0 × 1.9 m, raised 0.85 m |
| `monolith` | A stone slab for a headline number | 2.5 × 4.6 × 0.55 m, 2 cm bevels |
| `shelf` | A low pale concrete shelf for article cards | 19 × 1.2 × 0.9 m |

---

## 6. Check every model before exporting

Show a viewport screenshot (Material Preview, with the section 3 sun and world)
from the front and from a three-quarter angle, then answer:

1. Are the sizes exactly as specified? (List the bounding box in metres.)
2. Are the colours from the palette, and after baking, do sunlit and shaded areas land near the targets?
3. Is it as simple as the "Don't" list asks? Remove anything that isn't listed.
4. For repeating pieces: does it tile seamlessly (check two copies side by side)?
5. Triangle count under budget?
6. Origin and facing correct (visible side toward -Y)?

---

## 7. Downloaded assets

Only use **Poly Haven** (CC0) or **Sketchfab** models licensed **CC0 or CC BY**,
never NC, ND or Editorial, and only for small props (the plant, the chair,
books). Record each source link and licence. Build the letters, the
architecture and the mascot here; don't download them.
