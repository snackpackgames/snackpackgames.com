---
title: "Model Y33-H4W"
description: "Ansible’s second character, a horned frontier robot, built and rigged by script in Blender. This time Gemini drove, and the guide from the Signal Mystic held up."
date: 2026-12-17
game: "ansible"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/ansible-model-y33-h4w/"
cover: "/images/blog/ansible-model-y33-h4w/img/turnaround.webp"
---

Model Y33-H4W is a horned orange frontier robot, and one of the three Drifters every [Ansible](/blog/ansible-classes-and-stats/) player starts with. It’s the second character built the way I built [the Signal Mystic](/blog/ansible-signal-mystic/): a Python script in Blender makes the whole model, an agent writes the script, and I review every pass. The difference this time is the agent. Claude Code built the Mystic, and this one was Gemini in Antigravity, working from the guide that came out of the Mystic.

## Starting from the sheet

The first problem was mine: the turnaround in the folder was an old one with a blank gap where the side view should be. With the right sheet in place, the agent measured everything off it before building anything. The model stands 2.10 m to the horn tips, one pixel of the sheet is 1.5 mm, and the triangle budget is the PS1 hero range of 1,000 to 3,500.

<figure>
<a href="/images/blog/ansible-model-y33-h4w/img/turnaround.webp"><img src="/images/blog/ansible-model-y33-h4w/img/turnaround.webp" width="1600" height="893" loading="lazy" alt="A character turnaround sheet with front, side and back views of an orange armoured robot with bull horns, a slit visor, chunky forearm guards, ribbed grey joints and a boxy backpack"></a>
<figcaption>The AI-generated turnaround the model is measured against</figcaption>
</figure>

The guide’s rules carried over as they were. Save before the first change. The spec at the top of the script is the source of truth, so any edit I make by hand in Blender gets copied back into the spec. Rebuild one part at a time. And after every pass, run the checks: triangle count, height, no floating parts and no parts cutting through each other. The first pass built thirteen parts and came out right in all three views.

## Pass by pass

Most of my notes were about the head. The visor had a single Y-shaped slit, so I edited the face by hand to split it into two vertical slits like the reference, and the agent copied my edit into the script. The reference also has recessed eye slots with green orbs set inside them, and without those the face looked cartoony and silly. So the slots are now cut 2.8 cm into the helmet under an overhanging brow, with a faceted green orb in each one. I asked for the cheekbones to be exaggerated, which gave the face a chiselled bull-skull shape. Elsewhere, the shoulder pauldrons were turned 90 degrees the wrong way, facing forward instead of into the shoulder.

By then the model was at 3,492 triangles, 8 under the budget.

<figure>
<a href="/images/blog/ansible-model-y33-h4w/img/compare.webp"><img src="/images/blog/ansible-model-y33-h4w/img/compare.webp" width="1262" height="1466" loading="lazy" alt="Two rows of front, side and back views of the orange horned robot. The top row overlays the low-poly model semi-transparently on the painted reference. The bottom row shows the flat-shaded low-poly model alone, with green eyes in its visor"></a>
<figcaption>The model over the reference, and on its own</figcaption>
</figure>

### Watching it live

For the first few passes I had to reopen the file in Blender to see each change. I asked why, and it turned out the Blender MCP server was only set up for Claude Code, so Gemini had been running Blender headless in the background and writing the file to disk. Once the server was added to Antigravity’s config too, changes showed up live in the Blender window I had open, like they had for the Mystic.

Live editing brought one scare. Gemini rebuilt the head twice without first checking whether I’d edited it, then apologised for possibly wiping out my work. It hadn’t, as it happens. My edits had only cleaned up a few stray edges around the eye slits, and the script had cleaned them up too. But the rule is now stricter: compare the live scene to the script before *every* partial rebuild, not just at the start of a session.

## Paint and palette

The textures follow the Mystic’s pipeline: one 512 × 512 atlas painted by code with nearest-neighbour filtering, an emission map that makes only the eye orbs glow, and a region map that splits the model into ten areas, such as armour, helmet, horns, pack and trim, so any Drifter of this Origin can be recoloured in the game. I also had the reference images in the scene cropped so each one shows only its own view, at the model’s exact scale, which makes checking a silhouette from the front, side or back much easier.

## Rigged

The Mystic post ended with the rules for rigging, written before anything had been rigged: joints placed on a grid and approved before any bones go in, weights set by a script that can be rerun, and a pose test that measures how far any edge stretches. Model Y33-H4W is the first model to go through them. The agent plotted every joint on front and side views with a 5 cm grid. They made sense to me, and I asked for articulated fingers. That came to 55 bones in Godot’s humanoid layout, including thirty finger bones and two sockets for whatever the hands hold. Every vertex follows at most two bones, and none is left unweighted.

<figure>
<a href="/images/blog/ansible-model-y33-h4w/img/pose-test.webp"><img src="/images/blog/ansible-model-y33-h4w/img/pose-test.webp" width="1600" height="798" loading="lazy" alt="Eight renders of the textured orange robot in test poses, front and side: arms out in a T-pose, fists raised, a mid-stride walk, and a twisted torso"></a>
<figcaption>The pose test, in front and side views</figcaption>
</figure>

It isn’t in Godot yet. I’d rather import it once it can move, so the next step is the first animations: idle, walk and a first attack.
