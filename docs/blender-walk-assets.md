# Blender assets for the walk

> **Superseded for look and colours by [`docs/blender-brief/`](blender-brief/BRIEF.md).**
> The brief (and its `PROMPT.md` and references) is the source of truth for
> the palette, the sun, baking and each model's detailing. This file is kept
> for its export notes and the sizes the code expects; where the two differ,
> follow the brief.

The walk at `/walk` is built in code from simple shapes ("greybox"). This file
lists the models that replace those shapes, the exact sizes the code expects,
how to export them, and a prompt for each one to paste into the Claude desktop
app with MCP for Blender connected.

Each model swaps in on its own: until a file exists, the greybox version stays.
So make them in any order; the list below goes from biggest visual impact to
smallest.

---

## 1. How the hand-off works

1. In the Claude desktop app, with Blender open and the MCP for Blender add-on
   connected, paste the **style lock** (section 3) once, then one asset prompt
   from section 6.
2. Check the result in Blender. Ask Claude for changes until it looks right.
3. Save the `.blend` (keep it; it is the source), then export the `.glb` with
   the settings in section 4.
4. Put the `.glb` in the repository at `public/walk/models/<name>.glb`. The
   simplest way: on github.com, open the repository, switch to the branch
   `claude/eloquent-bohr-wif3a3`, go to `public/walk/models/` (create it with
   "Add file → Create new file" and the name `public/walk/models/.keep` if it
   doesn't exist), then "Add file → Upload files".
5. Tell me in the Claude Code session. I compress it (meshopt and WebP, the same
   pipeline as the hero models), wire it in place of the greybox, and check it
   on desktop and phone.

---

## 2. Rules for every model

| Rule | Value |
| --- | --- |
| Units | Metres. 1 Blender unit = 1 m. Real-world size. |
| Up axis | Model with Z up in Blender; the glTF exporter converts to Y up. |
| Facing | The side people see faces **-Y in Blender** (which becomes +Z in the scene, toward the visitor). |
| Origin | At the base, centred, on the floor (z = 0). Apply all transforms (Ctrl+A → All Transforms) before export. |
| Materials | Principled BSDF only: Base Color, Roughness, Metallic, Normal, Emission. No procedural nodes that can't bake. |
| Textures | 1024 or 2048 px, power of two. Bake procedurals to images before export. |
| Lighting | No lights or cameras in the export. Light comes from the scene (and from bakes, see section 5). |
| Poly budget | Whole world under 150,000 triangles. Per-asset budgets below. |
| File size | Each `.glb` under 4 MB before compression (I compress to roughly a quarter). |
| Names | Lowercase with dashes, exactly as listed in section 6. |

---

## 3. The style lock (paste this first)

> I'm building models for a portfolio website: a light, hazy, architectural
> world, decluttered and designed like a high-end architecture studio's
> renders. Keep everything clean and minimal: no clutter, no grunge, no busy
> details, gentle bevels on every edge (0.5–2 cm), matte surfaces.
> Palette: warm paper white `#ECE9E3` (main surfaces), pale stone `#DCD8D1`
> (floors and plinths), graphite `#222A35` (accents, letters, fins), light oak
> `#D8C6AC` (office wood), and one accent blue `#2F5BFF` used only for small
> glowing details. Emission for light strips is a cool white `#E4EEFF`.
> Use real-world scale in metres, Z up, the visible face toward -Y, origin at
> the centre of the base on the floor, and apply all transforms. Save the
> .blend often before running code.

---

## 4. Export settings (File → Export → glTF 2.0)

- **Format:** glTF Binary (`.glb`)
- **Include:** Selected Objects only. Uncheck Cameras, Punctual Lights.
- **Transform:** +Y Up checked.
- **Data → Mesh:** Apply Modifiers, UVs, Normals checked. Tangents unchecked.
- **Data → Material:** Export. **Images:** WebP (or Automatic).
- **Data → Compression:** off (I compress afterwards).
- **Animation:** only for the mascot (actions `idle`, `walk`, `wave`). Off for everything else.

---

## 5. Baked light (what makes it look premium)

Soft shadows and light bouncing between surfaces are what make worlds like
krupowies.com look expensive. Blender can render that light into the textures
("baking"), so the browser shows it for free.

- **Unique pieces** (the letters, the office, the cross wall): bake full
  lighting. In Cycles: add an overcast sky (Sky Texture, low sun strength) and
  a soft sun, UV-unwrap with Smart UV Project (margin 0.02), add a 2048 image
  per object, Bake → Combined (or Diffuse with Direct + Indirect), then plug
  the baked image into Base Color and remove the lights.
- **Repeated pieces** (portal frame, fin, signboard stands): bake only
  **ambient occlusion** into the colour (Bake → Ambient Occlusion, multiplied
  over the base colour), because the same piece is reused in many places with
  different light.
- Ask Claude in Blender to do the bake for you; the prompts in section 6 say
  which kind.

---

## 6. The assets, with prompts

### 6.1 `letters-archit.glb` — the name (highest impact)

What the code expects: the word **ARCHIT**, bold geometric sans-serif capitals,
cap height **16.7 m**, depth **3 m**, letters 0.6 m apart, total width about
90 m, standing on the floor. The visitor walks **through the H**: the gap
between its uprights must stay **6.9 m wide**, and the underside of its
crossbar **7.4 m** above the floor. Origin: the middle of the H's gap, on the
floor. About 20,000 triangles.

> Using the style lock: create the word "ARCHIT" as six separate solid 3D
> letters in a bold geometric sans-serif (like Helvetica Bold), cap height
> 16.7 m, extruded 3 m deep, 0.6 m between letters, standing on the ground.
> Keep the H's opening exactly 6.9 m wide with its crossbar underside at
> 7.4 m, because a path runs through it. Put the origin at the centre of the
> H's opening at floor level. Graphite #222A35, slightly satin (roughness
> 0.55), 2 cm bevels. Add a very subtle 1 cm horizontal groove every 1.2 m of
> height, like stacked stone courses. Then bake full lighting (overcast sky,
> soft sun from front-left) into 2048 textures, one per letter.

### 6.2 `portal-frame.glb` — the corridor's repeating frame

What the code expects: an upside-down U standing on the floor, outer **10.4 m
wide × 8.4 m tall**, the band **0.6 m** thick, **0.7 m** deep, top corners
rounded (radius 1.8 m outside). A thin cool-white light line (7 cm wide)
runs along the middle of the front face. About 3,000 triangles. Origin:
centre of the base.

> Using the style lock: model a portal frame shaped like an upside-down U,
> outer size 10.4 m wide by 8.4 m tall, band 0.6 m thick and 0.7 m deep,
> rounded top corners (1.8 m outer radius). Paper white #ECE9E3, matte. Inlay
> a 7 cm wide light strip along the middle of the front face, following the U,
> with emission #E4EEFF at strength 4. Add a 10 cm stone plinth at the foot
> of each leg. Bake ambient occlusion into the colour.

### 6.3 `fin.glb` — the wall fins

What the code expects: a slender vertical slab **1.1 m deep × 7.6 m tall ×
0.2 m thick**, repeated every 1.05 m along both walls. About 200 triangles.

> Using the style lock: model a slender architectural fin, 1.1 m deep, 7.6 m
> tall, 0.2 m thick, graphite #222A35, with 1 cm bevels and a 3 cm darker
> shadow gap 20 cm above the floor. Bake ambient occlusion into the colour.

### 6.4 `mascot.glb` — the companion (animated)

What the code expects: an original cute character about **0.8 m tall**, facing
-Y in Blender, with three actions named `idle`, `walk` and `wave`. It must be
our own design, not a copy of any existing character. Under 15,000 triangles,
one 1024 texture.

> Using the style lock: design an original, cute companion character about
> 0.8 m tall for a portfolio site. A soft, rounded, slightly squashed capsule
> body in warm white #F7F5F0 with a gentle satin finish; two big glossy black
> oval eyes with small white highlights; faint pink blush cheeks; two short
> rounded arms; two stubby dark graphite feet; a thin antenna on top with a
> small sphere that glows accent blue #2F5BFF. Friendly, calm, minimal: no
> mouth, no clothes, no logos. Rig it with a simple armature and make three
> looping actions: "idle" (gentle breathing bob, 3 s), "walk" (bouncy waddle,
> feet stepping, arms swinging, 1 s loop) and "wave" (one arm waves, 1.5 s).
> Origin between the feet on the floor, facing -Y.

### 6.5 `office.glb` — the room at the end (daylight version)

What the code expects: a room **11 m wide × 18 m deep**, entered through a
glass partition at its front, with a wide window wall at the back. The desk
top is **1.8 × 0.85 m at 0.76 m high**; place its centre **1.25 m to the
right** of the room's centre line and **13.3 m** in from the partition.
Origin: middle of the partition, on the floor. Under 60,000 triangles.

> Using the style lock: model a calm, daylight office room, 11 m wide and
> 18 m deep, 4.4 m ceiling height but no ceiling (open to the sky). Front:
> a full-width glass partition with slim graphite mullions and a 2.6 m
> opening in the middle. Back: a window wall with slim graphite mullions.
> Floor in light oak #D8C6AC planks. Furniture, sparse and designed: a
> 1.8 × 0.85 m oak desk at 0.76 m height with slim graphite legs, centred
> 1.25 m right of the middle and 13.3 m from the partition; an office chair
> pushed back to the desk's left; one tall plant in a stone pot; a low
> bookshelf along the left wall. No laptop (the code adds it). Bake full
> lighting with soft daylight from the back window into 2048 textures.

### 6.6 `door-wall.glb` — the two doors

What the code expects: a cross wall **11.2 m wide × 4.6 m tall × 0.3 m deep**.
The walk-through opening is on the **left**: **2.6 m wide**, centred **1.7 m
left** of the wall's middle, **3.9 m** high with a 0.7 m lintel above it. Both
doors are on the **right**, each **1.6 × 3.0 m**, centred **1.2 m** and **3.6 m
right** of the middle, graphite, with a thin light line under each. (The text
on the site always sits on the left of the screen, so everything to look at
sits on the right.) Origin: the middle of the wall, on the floor. The signs
above the doors stay in code, so their text stays editable.

> Using the style lock: model a cross wall 11.2 m wide, 4.6 m tall and
> 0.3 m deep, paper white. Cut a walk-through opening on the left side:
> 2.6 m wide, centred 1.7 m left of the wall's middle, 3.9 m high, leaving a
> 0.7 m lintel above it. On the right side set two doors into the wall,
> centred 1.2 m and 3.6 m right of the middle: each 1.6 m wide and 3.0 m
> tall, graphite #222A35, with a slim recessed frame and a minimal vertical
> bar handle; under each door a 4 cm light line glowing #E4EEFF. Leave a
> clear 2.15 × 0.62 m area above each door for a sign. Put the origin at the
> middle of the wall on the floor, and bake full lighting.

### 6.7 `board-stand.glb`, `gallery-frame.glb`, `monolith.glb`, `shelf.glb` — the display pieces

The boards' text stays in code (so it updates with the content), so these are
only the physical holders. Sizes the code expects:

| File | What | Size |
| --- | --- | --- |
| `board-stand.glb` | A plinth and back plate for a portrait signboard | Board 1.5 × 2.35 m, raised 0.35 m |
| `gallery-frame.glb` | A stand for a landscape case-study board | Board 3.0 × 1.9 m, raised 0.85 m |
| `monolith.glb` | A stone slab for a headline number | 2.5 × 4.6 × 0.55 m |
| `shelf.glb` | A long low shelf for the article cards | 1.2 × 0.9 × 19 m |

> Using the style lock: model four display pieces as separate objects:
> (1) "board-stand": a 0.35 m stone plinth with a slim paper-white back plate
> sized for a 1.5 × 2.35 m portrait board; (2) "gallery-frame": a minimal
> easel-like stand that holds a 3.0 × 1.9 m landscape board 0.85 m above the
> floor; (3) "monolith": a stone slab 2.5 m wide, 4.6 m tall, 0.55 m deep with
> 2 cm bevels; (4) "shelf": a low paper-white shelf 19 m long, 1.2 m deep,
> 0.9 m high. Leave the board faces flat and blank (the website draws the
> text). Bake ambient occlusion into the colour. Export each as its own .glb.

---

## 7. Downloaded models (Poly Haven, Sketchfab, Hyper3D)

The site brings you consulting work, so treat it as commercial use:

- **Poly Haven:** everything is CC0. Free to use, no credit needed.
- **Sketchfab:** use only **CC0** or **CC BY** models (CC BY needs a credit,
  which I add to the site's credits). Avoid **NC** (non-commercial) and **ND**
  (no derivatives) licences, and anything marked "Editorial".
- **Hyper3D Rodin:** check that your plan allows commercial use of what it
  generates.
- Whatever you download, note the source link and licence in
  `public/walk/models/CREDITS.md` (or just tell me, and I'll add it).

Keep downloaded pieces to props (a plant, a chair, books). The architecture,
the letters and the mascot should be our own models, so the world stays
consistent and the mascot is ours.
