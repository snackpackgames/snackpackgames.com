---
title: "Redrawing Fiberkin"
description: "Fiber’s player character, animated twice in a month: first as a cut-out puppet in Aseprite, then redrawn pose to pose with bending knees, a torso that squashes, and no cape."
date: 2026-12-18
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-fiberkin-animation/"
revised: true
cover: "/images/blog/fiber-fiberkin-animation/img/first-five.webp"
---

In October I built [a pipeline that generates Fiber’s sprites](/blog/fiber-sprite-pipeline/), animations included. The stills hold up. The animations don’t: from frame to frame the stitches wander, the patches change shape and the face slides around. This month Fiberkin, the player character, moved to hand animation. It started as a cut-out puppet in Aseprite, posed mostly by an agent through an MCP server. Then every clip was redrawn.

## Picking a server

I looked at two Aseprite MCP servers, [diivi/aseprite-mcp](https://github.com/diivi/aseprite-mcp) and [sloplink/aseprite-mcp](https://github.com/sloplink/aseprite-mcp). The agent recommended sloplink, because it’s the only one of the two that edits the sprite you have open in Aseprite, so you could watch and paint alongside it. diivi works on files on disk. I went with diivi anyway. It has far more users and fixes bugs quickly, and I didn’t want a core part of the art pipeline to depend on a project without an active maintainer. Working on files turned out not to matter much, because the rig scripts work on files anyway.

## A cut-out puppet

The rig is Fiberkin’s base sprite split into part layers: a big hooded head, a small torso, two legs, two sleeves with pale ball hands, and two cape pieces. Each animation is a small JSON spec that builds frames from the rig. It shifts parts by whole pixels, redraws each arm bent around a shoulder fixed to the torso, fills the gap between the cape and the body with lining colour, and patches any hole left in the figure. Running a spec again rebuilds exactly the same frames, so tweaking a pose means changing a number and re-running it.

After every pass a check runs on each frame. It looks for transparent holes inside the figure, for any pixel that isn’t in the palette, and for feet that aren’t on the ground row. The palette check matters because each of Fiberkin’s colour variants is an exact colour swap of the base sheet, so a single stray colour would show up in all five.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/first-five.webp"><img src="/images/blog/fiber-fiberkin-animation/img/first-five.webp" width="1600" height="980" loading="lazy" alt="A sheet of pixel-art frames of a small character in a big patchwork hood and cape, in five rows labelled idle, walk, run, attack and jump. The run row leans forward with the cape trailing, the attack row extends a pale ball fist, and the jump row crouches and then rises with one arm raised"></a>
<figcaption>The first five animations, posed from the rig</figcaption>
</figure>

The jump took the most rounds. The first version had the arms flailing through a lot of in-between frames, and I didn’t like it. I wanted it closer to just a start frame and an end frame, and it ended up as three drawings, crouch, push-off and leap, each held for two frames. The crouch still went by too fast to register, and both arms were too long, the back one especially, which made the perspective look wrong. What I took away from it, and what’s now in the docs: two or three strong poses with holds read better in a platformer than a lot of in-betweens, and the movement has to start on the frame you press the button.

## Twice the size

Once the new frames were in the game, I recorded some footage and Fiberkin looked about half the size I expected. The sprite also had an offset to keep it from floating above the floor. Rather than keep the offset, I asked for the art itself to be shifted so the feet sit on the bottom of the cell. The art is now exported at twice the scale, and the player’s collision changed from a circle to a capsule that fits the new body.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/size-before-after.webp"><img src="/images/blog/fiber-fiberkin-animation/img/size-before-after.webp" width="1152" height="1296" loading="lazy" alt="Two game screenshots stacked. The top one shows a tiny pink character mid-air above floating grass platforms. The bottom one shows the hooded character much larger, standing on the floor of a dark cave with a soft light around it and enemy silhouettes on the ledges above"></a>
<figcaption>Before and after: the old sprite on top, the new one at twice the size below</figcaption>
</figure>

That change failed CI, but not because of a test. Fiber’s test run counts the objects still alive when Godot shuts down, and the bigger sprite sheets pushed the count over its limit. The tests did free their players. What survived was the player scene itself: a script held it in a constant, and Godot keeps scripts loaded until after it prints the leak report. Only certain tests running together loaded that script, which is why no single test reproduced it. It took a bisection across the map tests to find. The scene now loads the first time a player spawns, and the limit went back to where it was instead of being raised.

## An attack worth copying

For the attack I generated a reference animation of a punch I liked, but I only wanted its motion. The warping stitches and details had to go. Getting there took a few rounds of notes:

- **The punching arm grew to double its length.** The attack had its own arm override, and it stretched the arm from 4.5 + 4.5 pixels to 10 + 11. Limbs now keep the same length in every animation and only bend.
- **The cape covered the fist.** I suggested splitting the arm into two layers. Now the upper arm stays under the cape, and the forearm and hand are drawn above it.
- **The front leg came loose from the body** mid-lunge, so it had to stay attached.
- **The cape didn’t move at all.** It now shears a little more each frame, so it trails and flutters behind the punch.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/attack-compare.gif"><img class="pixel" src="/images/blog/fiber-fiberkin-animation/img/attack-compare.gif" width="980" height="580" loading="lazy" alt="Two hooded pixel-art characters side by side throwing a punch. On the left, the generated reference, whose stitches and patches shift from frame to frame. On the right, Fiberkin from the rig, following the same lunge with the drawing unchanged"></a>
<figcaption>The generated reference on the left, the rigged attack on the right</figcaption>
</figure>

That version is merged as the new attack, a lunging jab.

## The rest of the moveset

Fiberkin was still missing seven animations: attacking up and down, cast, slam, slide, wall slide and deflecting. Most of them already had generated reference runs. They’re all posed now, along with a reworked fall. My notes on that batch were mostly about bodies holding together. A back leg seemed to end abruptly in front of the torso, and on the wall slide the far foot had to bend back to touch the wall too. The slide lost its back leg completely. The slam left a gap between the cloak and Fiberkin’s back, and the cape kept overlapping arms that should be in front of it.

The same pull request added a few things the game didn’t have before. Fiberkin now walks by default and sprints while you hold dash, so there’s a walk cycle as well as the run. Pressing down on solid ground ducks instead of playing the drop. The idle got longer, with a light sway and a blink every few seconds, and the eyes squeeze shut on the strike frames of the attacks. The rig also learned to bend the back of the hood on its own layer, so the hood trails in the wind during the run, dash, slide, fall and slam without the face moving. That’s sixteen animations in all.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/all-sixteen.gif"><img class="pixel" src="/images/blog/fiber-fiberkin-animation/img/all-sixteen.gif" width="512" height="592" loading="lazy" alt="A grid of sixteen small animated pixel-art panels of the pink hooded character, labelled idle, walking, running, dash, jumping, falling, drop, duck, slide, wall slide, slam, attack, attack up, attack down, cast and deflecting"></a>
<figcaption>All sixteen animations, posed from the rig</figcaption>
</figure>

Each colour variant is an exact colour swap of the base sheets, so all sixteen animations come in all five colours without any extra posing.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/colour-variants.gif"><img class="pixel" src="/images/blog/fiber-fiberkin-animation/img/colour-variants.gif" width="640" height="148" loading="lazy" alt="Five copies of the hooded character walking side by side, in pink, beige, green, purple and yellow"></a>
<figcaption>The walk cycle in all five colours</figcaption>
</figure>

## Trying a 3D model

The rig moves flat cut-out parts of one drawing, so the hood can’t turn or fold and the silhouette never changes. [Ansible](/blog/ansible/) builds its characters as 3D models rendered down to pixel art, so I had an agent try the same thing for Fiberkin as a throwaway prototype. It modelled Fiberkin in Blender with bone chains for the hood and cape, posed all sixteen animations, and rendered each frame at four times the size. A script then turns every block of 4×4 pixels into one pixel of the most common part, maps the lighting onto Fiberkin’s palette, and adds the outline, eyes and stitched mouth in 2D. The output is an ordinary sprite sheet in the game’s layout, so the colour variants still come for free.

The motion is better. The hood and cape trail the body a beat late and bend as they go, which the 2D rig can only fake by shifting columns of pixels, and the shading follows the shape in every pose. A new animation is a short pose function instead of a new drawing, and the whole set renders in about fifteen seconds. What it loses is everything hand-drawn: the patchwork seams and stitches, the sharp front of the hood and the expressive face. The first hood was a sphere with a cone stuck on it and read as a ball with a nub, so it was rebuilt as a lofted cone that matches the drawing more closely.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/run-3d-compare.gif"><img class="pixel" src="/images/blog/fiber-fiberkin-animation/img/run-3d-compare.gif" width="512" height="276" loading="lazy" alt="Two beige hooded characters running side by side. On the left, the hand-posed version with patchwork seams and a stiff hood. On the right, the 3D-rendered version, smoother and without seams, with its hood and cape swinging behind it"></a>
<figcaption>The run cycle, hand-posed on the left and rendered from the 3D model on the right</figcaption>
</figure>

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/3d-all-sixteen.gif"><img class="pixel" src="/images/blog/fiber-fiberkin-animation/img/3d-all-sixteen.gif" width="512" height="592" loading="lazy" alt="A grid of sixteen small animated pixel-art panels of a beige hooded character rendered from a 3D model, labelled idle through deflecting, with the hood and cape swinging in most of them"></a>
<figcaption>All sixteen animations rendered from the 3D model</figcaption>
</figure>

The 3D version stayed a prototype. It’s on our ideas list for later.

## Redrawn pose to pose

What shipped in the end is a third version. All sixteen clips were redrawn pose to pose, and the puppet’s pose files are gone from the repo.

The movement clips (idle, walk, run, jump, fall, dash, duck and wall slide) take their motion from a 16-pixel platformer template: arm angles, foot positions, bob and lean. The attacks, cast, deflect, drop, slam and slide keep the timing and arm poses worked out on the puppet. The drawing is new in all of them:

- **The body bends.** The torso leans, squashes and stretches instead of sliding around as one piece.
- **Legs have knees.** Each leg is a thigh and a shin, and planted boots stay on the ground.
- **The hood follows.** Its tip trails behind the motion.
- **The face works harder.** A toothy mouth shows on effort frames, and the eyes squint on hits.
- **The cape is gone.** So is the small gap at the neck between the hood and the body.

The run also grew from six frames to eight.

<figure>
<a href="/images/blog/fiber-fiberkin-animation/img/redrawn-sixteen.gif"><img class="pixel" src="/images/blog/fiber-fiberkin-animation/img/redrawn-sixteen.gif" width="512" height="592" loading="lazy" alt="A grid of sixteen small animated pixel-art panels of a tan hooded character with no cape, labelled idle, walk, run, dash, jump, fall, drop, duck, slide, wall slide, slam, attack, attack up, attack down, cast and deflect"></a>
<figcaption>All sixteen animations, redrawn</figcaption>
</figure>

## Writing it down

I wanted this to work for anyone with ComfyUI installed, not just on my machine. So the scripts moved out of the agent’s scratch folder and into the repo, with a guide that has no machine-specific paths. Everything runs from the command line or through the MCP server, and the two give identical results. To check the scripts, the agent rebuilt seven animations from their specs on copies of the files and compared them with the committed art, and found zero pixels of difference. The rig itself is still in the repo, because the character creator uses it.
