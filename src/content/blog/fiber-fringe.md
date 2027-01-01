---
title: "Living fringe"
description: "Grass, moss and ivy that sway in the wind and bend away from whoever walks through them: Stephen Cassidy’s design, and how it shipped."
date: 2026-11-10
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-fringe/"
cover: "/images/blog/fiber-fringe/video/fringe-test-bed.jpg"
---

Fiber’s world is made of cloth, so the scenery should move like cloth. **Fringe** is the grass, hanging moss and ivy you walk past. Each strand sways in the wind, bends away from whoever brushes through it, and tucks in front of or behind them. It shipped this week.

<figure>
<video controls muted playsinline preload="none" poster="/images/blog/fiber-fringe/video/fringe-test-bed.jpg" width="960" height="540" src="/images/blog/fiber-fringe/video/fringe-test-bed.mp4"></video>
<figcaption>A test bed: a row of grass, a ledge of moss and ivy, and a stand-in block walking through both</figcaption>
</figure>

## Designed first

Fringe was Stephen Cassidy’s design. He ran it as a wayfinder map, made a prototype of the wind and push pose, and wrote down the two decisions everything else hangs on as architecture decision records.

### Push is part of the wind, not on top of it

Fiber already had cloth math for wind: strips and branches that bend by an angle each frame and never stretch. The obvious way to add a push from a passing player is to shove the strand sideways after the wind pose, which would stretch exactly the chains that were built not to stretch. Instead, push is another **angle** in the same formula, pointing away from whoever is nearby. When both apply, push takes over from wind rather than adding to it:

```text
strength = smoothstep falloff by distance to the nearest body
angle    = lerp(wind_angle, push_angle, strength)
```

A direct shove always reads clearly instead of fighting whatever way the wind is blowing. Only the **nearest** body counts. Summing pushes from several bodies was rejected because two people on opposite sides would cancel out, and the grass would go limp instead of looking squeezed. There’s no momentum either: the pose is worked out fresh every frame, so when you leave, the strand relaxes straight back to swaying. A springy overshoot can be layered on later without changing any of this.

### No baking

Fiber’s other procedural scenery, its rocks, trees and buildings, is generated and then baked into sprite sheets in the editor, so it costs nothing at runtime. Fringe can’t be baked, because it reacts to wherever you are right now. So it skips the baking step entirely: its shape is cheap enough to generate when the level loads, and it redraws every frame. That makes performance a real question, so strands that are off screen with nobody nearby stop processing. Placing a dense field of them is the intended use.

## Built, then polished

With the map and decisions settled, the implementation went through our [agent pipeline](/blog/fiber-agents/): a data model for species with grass, moss and ivy presets, the live-drawn node, push detection, depth sorting, and gating by visibility and distance, plus a manual demo scene to check it all by eye.

Reviewing it, I tightened a few things. The push now measures from the edge of the body instead of its center, so a big mob bends grass when its side brushes it, not only when its middle gets close. The gating got stricter, I fixed the draw order, and I picked the art. Then I planted the first patch of grass in the test map.

Placing it is meant to be dull: drop a Fringe node at the point where the blade grows or the strand hangs, pick a species, and you’re done. The node sets up its own detection and visibility checks, and the editor previews it live in a gentle wind.
