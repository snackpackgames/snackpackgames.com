---
title: "Building the Signal Mystic"
description: "Ansible’s first real character, a TV-headed drifter built by script in Blender with an agent driving and me reviewing each pass, and the approach to 3D art it turned into."
date: 2026-12-06
game: "ansible"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/ansible-signal-mystic/"
cover: "/images/blog/ansible-signal-mystic/img/palettes.webp"
---

Until this week, every character in [Ansible](/blog/ansible/) was a procedural placeholder. The Signal Mystic is the first real one: a big drifter in a dusty duster coat with an old CRT television for a head and a radio pack strapped to the back. I built the model in Blender over three days, with an agent writing the model and me watching live in Blender and reviewing every pass.

<figure>
<a href="/images/blog/ansible-signal-mystic/img/palettes.webp"><img src="/images/blog/ansible-signal-mystic/img/palettes.webp" width="1500" height="900" alt="Three copies of the same low-poly character side by side: a broad figure in a long coat with a CRT television for a head showing a pixel smiley. The first wears a dusty white coat with magenta and cyan trim, the second a brown coat with orange trim and a red bandana, the third a near-black coat with red and cyan trim and a purple bandana"></a>
<figcaption>The finished model in Godot, in its reference colours and two palette swaps</figcaption>
</figure>

## A script, not a sculpt

AI assistance helps in situations where you know what you want to do, but can’t remember the hotkeys. Somewhere in the middle of this I was asking how to select an edge loop. But I didn’t want a model that only exists as a pile of hand edits in a `.blend` file. The Signal Mystic is built by a Python script, and the script is the source of truth. Every measurement lives in one parameter dictionary: the size of the head, the rings the coat is lofted from, the path each strap takes over the shoulders. The agent talks to Blender through [blender-mcp](https://github.com/ahujasid/blender-mcp), runs the script, and takes screenshots to compare against the reference. When I make a tweak by hand in Blender, it gets baked back into the parameters before the next rebuild.

The reference is an AI-generated turnaround sheet with front, side and back views. A small script crops the three views and overlays the model on them at the same scale, so I can see exactly where it doesn’t match yet.

<figure>
<a href="/images/blog/ansible-signal-mystic/img/compare.webp"><img src="/images/blog/ansible-signal-mystic/img/compare.webp" width="1398" height="1406" loading="lazy" alt="Two rows of front, side and back views. The top row shows the painted reference character with the low-poly model overlaid semi-transparently on top. The bottom row shows the low-poly model alone: the CRT head, open coat with trim, bandana, belt, chunky boots, and a boxy radio pack with an antenna on the back"></a>
<figcaption>Top: the AI-generated turnaround with the model overlaid. Bottom: the model alone.</figcaption>
</figure>

## Pass by pass

The loop was simple. The agent makes a change and shows me a screenshot, I say what’s wrong, and it goes again. The first pass was just proportions, and my only note was that the head needed to shrink by about 10%. After that the notes got more specific:

- **Fingers, not fists.** The first hands were blocky fists. I’m going to want the rig to control each finger separately, so the fingers had to be modelled fully extended instead of balled up.
- **The head is a solid.** The coat was poking through the TV head, and nothing should ever merge with it.
- **Straps that wrap.** The backpack straps looked like a bunch of rectangles and just disappeared at the front. Now each strap is one continuous ribbon that goes over the shoulder, under the armpit and back to the pack. The pack had also drifted off to one side. The reference has it centred, so it moved to the middle of the back and got bevelled edges.
- **The collar folds over.** It started out standing straight up, and looking down into the coat from above was a mess of overlapping geometry. The neckline got simplified until the coat, collar and straps all lay together cleanly.
- **Lapels, or paint?** The lapels looked like two separate pieces stacked on top of the coat, and I asked whether they should even be modelled or just drawn on with a texture. We kept them in the mesh, but as a fold-back of the coat itself, so the lapel and coat are one shell.
- **A real bandana** instead of a flat triangle on the chest, with folds.

I also lost work twice to scenes I hadn’t saved. The second time, my computer restarted and took the bandana with it. Since the build script is the source of truth, getting it back was just a rerun, but it’s why saving after every accepted change is now part of the loop.

## Borrowing a course

Halfway through I read [How to Make Anything in 3D With Claude and Blender](https://x.com/0xrhinox/status/2126313938870522306) and folded its tips into the workflow. The ones that stuck:

- **Numbers first.** Before any geometry, the agent writes the new part’s size, position and material into the parameters and waits for my OK.
- **Three rounds, then stop.** If a fix isn’t right after three tries, it shows me where it got to instead of grinding on.
- **Check by numbers.** Every build ends with a report line. I asked for a check on floating parts too: every part says what it rests on, in a chain down to the ground, and the report flags anything that isn’t touching what it should.

The final report reads `tris 2892 | height 2.25 m (spec 2.3±0.1) ok | floating none | intersections none`.

## Textures painted by code

The textures are code too. Every part shares one 512×512 atlas, and each pixel is painted from its position on the model: grime that gets heavier toward the hem, the glowing magenta and cyan trim along the coat’s edges, pockets, buttons, the belt buckle, the grille and dials on the radio pack. A second atlas holds the glow. PS1 style is more of an inspiration than a hard rule for Ansible, so I was fine with 512 instead of something tinier, and everything still uses nearest-neighbour sampling to keep the pixels crisp.

The face is its own 64×64 texture. I asked for the eyes closer to the mouth and a wider mouth, like the reference. The result had a square, emoji-like look that I actually liked, so that stayed, and the whole face just got scaled up to fill more of the screen, and the eyes moved up about two scanlines.

## Palette swaps and faces

Once the model was in the game, I wanted recolourable characters, the way PS1 games did palette swaps. The build script now also paints a region map beside the texture, where every pixel says which part it belongs to: coat, trim, bandana, boots and so on, twelve painted regions plus the screen. A shader in Godot recolours each region from a palette while keeping the painted grime and shading. The reference palette reproduces the original texture exactly, so recolours are just different palettes.

Then I wanted the TV to emote. There are seven faces now, written as emoticons: `:)` `:D` `:(` `>:|` `:o` `:l` and `:3`. The screen is drawn live by a shader with scrolling scanlines and a rolling bright band, and when the face changes, the eyes and mouth squash flat, then pop into the new face with a stretch and a little overshoot. The mouth trails the eyes slightly.

<figure>
<video controls muted loop playsinline preload="none" poster="/images/blog/ansible-signal-mystic/video/crt-faces.jpg" width="1120" height="600" src="/images/blog/ansible-signal-mystic/video/crt-faces.mp4"></video>
<figcaption>The CRT cycling through its faces, in the reference palette and a dark one</figcaption>
</figure>

## The strategy so far

The Signal Mystic was the test case, and the way it got built is now written down as the guide every agent reads before touching Ansible’s 3D assets. Claude Code, Gemini and [agent-factory](https://brendonroberto.com/blog/agent-factory/) all load the same file. The short version:

- **Every asset is a script.** Parameters in one place, hand edits baked back in, and a full rebuild from scratch has to come out clean before anything is done.
- **Code for anything you could measure with a ruler.** Coats, CRT heads, packs, buildings, props and ship hulls are all blocky shapes, which suits the PS1 look. Curved flat outlines like hat brims or rifle stocks get traced from an orthographic view and extruded.
- **A 3D generator for organic shapes** like alien faces, creatures and rocks, things you’d have to sculpt. It costs credits, so the agent asks first, and the cleanup and rigging happen in Blender afterward.
- **Me for the decisions**: which version, and when it’s done.
- **Budgets.** Ansible has to run in a browser and on phones, so hero characters get 1,000 to 3,500 triangles. The Signal Mystic sits around 2,900. A whole battle scene gets 15,000.
- **Environments are generators, not one-offs.** Ansible needs frontier buildings, streets and outposts for battles and Expedition story scenes, and spaceships too. A house or shop is a function that takes width, floors and roof type, and a street places them so no two neighbours match.

The other three characters with turnaround sheets, the Indemnitor, the Cyber Drifter and Model Y33-H4W, only have blockouts so far. Nothing is rigged yet either, but the guide already has the rules for it: joints placed on a grid and approved before any bones go in, weights set by a script that can be rerun, and a pose test that measures how far any edge stretches.
