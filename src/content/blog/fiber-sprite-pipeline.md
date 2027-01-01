---
title: "Sketch to sprite"
description: "A local image-generation pipeline for pixel-art drafts: the fight to keep characters on model, a lot of failed animation attempts, and the hand cleanup in Aseprite. Every image is labeled as generated."
date: 2026-11-01
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-sprite-pipeline/"
cover: "/images/blog/fiber-sprite-pipeline/img/r1-fiberkin-drift.webp"
---

<p class="callout"><b>Up front:</b> every sprite and animation frame in this post is <b>generated</b> by image and video models running on my own machine, from our own sketches and sprites. This post is mostly about where that goes wrong. Nothing here is presented as hand-drawn.</p>

Fiber needs a lot of characters, and a sketch isn’t a sprite. I spent this week building a pipeline that takes a concept sketch and turns it into a pixel-art draft at the size the game uses. Getting a character to come out looking like itself turned out to be the whole job.

## The pipeline

It’s a small command-line tool that drives [ComfyUI](https://www.comfy.org/) locally on a 12 GB graphics card. A **recipe** names the character, its reference, any extra references, and the sizes to make. The tool squares and upscales the references (nearest-neighbor, so pixel art stays crisp), fills in a workflow with an identity-preserving image-editing model and pixel-art LoRAs, keys out the background, and writes everything to a timestamped folder with fixed seeds so any run can be reproduced. It’s also exposed to agents over MCP, so an agent working on a feature can ask for a placeholder in the right style.

The pilot ran five characters (the Fiberkin, an Emissary, the Loomwright, Bloby and a dinosaur) at 32, 64 and 128 pixels. The Emissary and Loomwright concept sketches are by [Dana Cassidy](https://github.com/DanasGlimpse), Stephen’s sister and another contributor to Fiber.

## Round 1: the style ate the characters

To make everything match, I passed the Fiberkin draft in as a second “style” image. The Fiberkin itself came out on model at small sizes, but at 128 pixels it turned into a human girl in a hood. Everyone else went worse: the Emissary and the Loomwright both turned into the Fiberkin, Bloby became a hooded girl, and the dino kept its body but grew the Fiberkin’s hair and a human face.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/r1-fiberkin-drift.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/r1-fiberkin-drift.webp" width="1600" height="528" loading="lazy" alt="Three generated Fiberkin sprites at 32, 64 and 128 pixels: the first two are hooded, the 128 pixel one is a girl with long hair and a human face"></a>
<figcaption>The Fiberkin at 32, 64 and 128 px. The bigger it gets, the more human it gets.</figcaption>
</figure>

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/r1-dino-override.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/r1-dino-override.webp" width="1600" height="528" loading="lazy" alt="Three generated dino sprites: an orange dinosaur, then the same dinosaur with blonde human hair and a face, then a girl in an orange dinosaur suit"></a>
<figcaption>The dino, slowly becoming a girl in a dino costume</figcaption>
</figure>

## Round 2: one reference at a time

With a single character reference and no style image, identity held: the Emissary kept its spotted hat and cloak, the Loomwright its blanket pile and shuttle, and a purple bean came out clean enough to keep as an enemy. I also tried two fallback workflows, a two-pass version and plain text-to-image. Both lost the character and drew generic hooded people.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/r2-templates.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/r2-templates.webp" width="1600" height="796" loading="lazy" alt="Two rows of generated sprites: the top row is on model (spotted hat Emissary, hooded Loomwright, purple bean, orange dino); the bottom row from fallback workflows shows noisy or generic hooded human figures"></a>
<figcaption>Top: one character reference. Bottom: the fallbacks, which forget who they’re drawing.</figcaption>
</figure>

## Round 3: describe the style instead

The fix for style was to stop showing it. A vision-language model now *describes* the style reference in words (“outline weight, flat shading and muted palette”), and that text goes into the prompt. Every character came out recognizable at 64 and 128 pixels and in one consistent style. The catch was color: the description pulled everyone toward the Fiberkin’s browns, so Bloby lost its purple and the dino its orange unless the recipe says to keep the source colors.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/round-three.webp"><img src="/images/blog/fiber-sprite-pipeline/img/round-three.webp" width="1055" height="1400" loading="lazy" alt="Grid of generated pixel-art drafts: each row starts with a reference (the Fiberkin, an Emissary sketch, a Loomwright sketch, Bloby, a dino) followed by generated sprites at 32, 64 and 128 pixels"></a>
<figcaption>Round 3: reference on the left (the Emissary and Loomwright sketches are Dana’s), drafts at 32, 64 and 128 px. Note Bloby and the dino going brown.</figcaption>
</figure>

32 pixels was the weak size every round, so Fiber’s characters are 64 or 128.

## Getting the face back

The Fiberkin’s face is fabric with a button eye. The model kept giving it a peach human face instead. A more explicit prompt alone did nothing. Weighting the reference more heavily removed the human face, and handing the model the draft’s own palette removed the skin tones. Both together came closest to the original.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/face-sweep.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/face-sweep.webp" width="1320" height="602" loading="lazy" alt="The original Fiberkin draft next to eight generated variants across two seeds: prompt only, boosted reference, palette, and both"></a>
<figcaption>The face sweep: the original draft, then prompt, boost, palette and both, across two seeds</figcaption>
</figure>

## Making it move

A player sprite needs to walk, jump, attack and more, so I also spiked turning a sprite into animation with Wan 2.2 image-to-video, using settings from the MIT-licensed [pixel-video-sprites](https://github.com/cueqzapper/pixel-video-sprites) project.

### Text prompts: good walk, terrible everything else

A text prompt was enough for a walk: on model, legs alternating. The attack started with a fine wind-up, then the Fiberkin fell over, rolled, and ended up facing the camera. The jump left the top of the frame, shrank as if the camera pulled back, and landed facing the camera too.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/anim-text-only.webp"><img src="/images/blog/fiber-sprite-pipeline/img/anim-text-only.webp" width="1550" height="640" loading="lazy" alt="Frames from text-prompted animations on green: a clean walk row, then an attack row where the character tumbles over, a jump row where it shrinks and vanishes, and a cast row"></a>
<figcaption>Text-prompted walk, attack, jump and cast. Only the walk survived.</figcaption>
</figure>

### A reference clip: the cloak throws the punch

For actions with timing, I drove the motion from a short reference clip of a one-two punch. Identity held much better, and turning the pose strength up got full punches on the beats. But the arms came out long, thin and human-length. Worse, the wrong part of the body moved: the Fiberkin’s real arm, a pale sleeve ending in a round ball hand, stayed at its side while the top of the cloak did the punching. The model rebuilds the body from the human in the clip, so it maps a human arm onto whatever sits where a human arm would be.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/anim-clip-sweep.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/anim-clip-sweep.webp" width="1600" height="884" loading="lazy" alt="Five rows of generated punch frames on green at different pose strengths and crops; the punches come from a stretched piece of the cloak rather than the character's arm"></a>
<figcaption>Pose strength and crop sweep. The cloak punches; the arm doesn’t.</figcaption>
</figure>

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/anim-arm-fixes.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/anim-arm-fixes.webp" width="1600" height="800" loading="lazy" alt="Four rows comparing fixes for the punch: a baseline, describing the arm in the prompt, a guard pose as the reference, and key poses with in-betweens"></a>
<figcaption>Three fixes for the arm, under the baseline. Describing the arm changed nothing.</figcaption>
</figure>

### Key poses and in-betweens

What finally worked was going back to stills. The static pipeline drew three **key poses**, guard, jab and cross, with the arm named explicitly in the prompt, and they came out on model. Then the video model only had to fill in the frames between two keys.

<div class="anims keys">
<figure><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/key_guard.png" width="64" height="64" loading="lazy" alt="Generated key pose: the Fiberkin in a guard stance"><figcaption>Guard</figcaption></figure>
<figure><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/key_jab.png" width="64" height="64" loading="lazy" alt="Generated key pose: the Fiberkin throwing a jab with its ball hand"><figcaption>Jab</figcaption></figure>
<figure><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/key_cross.png" width="64" height="64" loading="lazy" alt="Generated key pose: the Fiberkin throwing a cross"><figcaption>Cross</figcaption></figure>
</div>

Even that took a sweep, because the gap between keys matters. At 5 frames the in-betweens collapsed into washed-out mush. At 9 they popped between poses and the background color drifted. At 33 the model had so much freedom that the arm swung out backwards into a T-pose before punching. Seventeen frames was the sweet spot.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/anim-short-segments.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/anim-short-segments.webp" width="1600" height="480" loading="lazy" alt="Rows of generated in-between frames with short segments: washed-out, pinkish and popping frames"></a>
<figcaption>Segments that are too short: washed out, popping, drifting color</figcaption>
</figure>

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/anim-33-frames.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/anim-33-frames.webp" width="1584" height="432" loading="lazy" alt="Rows of generated in-between frames with 33-frame segments, where the arm swings backwards before the jab"></a>
<figcaption>Segments that are too long: the arm swings back before the jab</figcaption>
</figure>

### Back to pixel art

Video frames are soft, not pixel art. The last stage redraws each frame with the pixel model at low strength and then snaps every frame to **one shared palette**, the base sprite’s nine colors. That brings back hard pixels and a clean outline, pulls the face back toward the button eye, and keeps flicker low. It also needed a fix for the green screen: the refiner darkened the key green, so plain chroma keying left green specks until the keying rule was loosened. Feet and body get pinned to a baseline so the sprite doesn’t drift while it moves.

<figure>
<a href="/images/blog/fiber-sprite-pipeline/img/anim-redraw-walk.webp"><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/anim-redraw-walk.webp" width="1600" height="400" loading="lazy" alt="Walk frames before and after the pixel redraw: soft video frames on top, crisp palette-locked pixel frames below"></a>
<figcaption>Walk frames before and after the redraw and palette snap</figcaption>
</figure>

<div class="anims">
<figure><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/pipeline_fiberkin_walk.gif" width="512" height="512" loading="lazy" alt="Generated animation: the Fiberkin walking in place"><figcaption>Generated walk</figcaption></figure>
<figure><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/jab_flf_17_redrawn.gif" width="384" height="384" loading="lazy" alt="Generated animation: the Fiberkin throwing a jab from guard and returning to guard"><figcaption>Generated jab, keys plus in-betweens</figcaption></figure>
<figure><img class="pixel" src="/images/blog/fiber-sprite-pipeline/img/pipeline_fiberkin_attack.gif" width="512" height="512" loading="lazy" alt="Generated animation: the Fiberkin's attack"><figcaption>Generated attack</figcaption></figure>
</div>

## Where it lands

The pipeline gets a character from sketch to an on-model, in-style draft in a couple of minutes, and gets a simple animation most of the way there. It doesn’t get it all the way. Faces creep back, stray pixels survive the palette snap, and outlines break. In a lot of cases I needed to clean up the sprites by hand, and that’s where [Aseprite](https://www.aseprite.org/) comes into the workflow: generate the draft, then fix it pixel by pixel like any other sprite before it goes in the game.
