# The prompt to paste

Use this in the Claude desktop app with MCP for Blender connected. Best set-up:
a **Claude Project** called "ARCHIT walk: Blender" with `BRIEF.md` and every
image in `references/` added as project knowledge, so every chat sees them. If
you don't use a Project, attach `BRIEF.md` and the images to the first message.

---

```
You're helping me build the 3D models for my portfolio website in Blender, through the Blender connection. Everything you need is in BRIEF.md and the reference images (palette, the current greybox of every stop, and the mascot close-up). Read the whole brief and look at every image before touching Blender.

The brief is the source of truth: exact sizes, the one shared sun, the colour targets for baked light, the "do" and "don't" lists, and each model's budget. Keep to the look it describes: light, architectural, decluttered, cool concrete and near-black navy under a cloudy sky with side sun, with a few precise details. When in doubt, leave it out.

Work one model at a time, in this order: corridor-slice, letters-archit, mascot, bollard, plaza-floor, door-wall, office, then the display pieces.

For each model:
1. Tell me in two or three lines how you'll build it.
2. Build it. Save the .blend before running code.
3. Set up the brief's sun, world and colour management, and bake as the brief says for that model.
4. Run the brief's section 6 check. Show me the two screenshots and the answers.
5. Wait for my OK. Then export the .glb to Desktop/archit-walk with the brief's export settings, and move on.

If anything in the brief can't be done as written, or two requirements conflict, stop and ask me rather than improvising.

Start with corridor-slice.
```

---

After each model: upload the `.glb` to GitHub at `public/walk/models/` on the
branch `claude/eloquent-bohr-wif3a3`, and tell the Claude Code session.
