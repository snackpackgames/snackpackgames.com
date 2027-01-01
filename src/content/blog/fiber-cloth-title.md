---
title: "A title screen made of cloth"
description: "Fiber’s title screen is now a sheet of woven cloth that dents when you touch it. How the weave is drawn, and why it moves like a curtain and not like water."
date: 2026-12-12
game: "fiber"
cover: "/images/blog/fiber-pr-triage/img/title-cloth.webp"
---

Everything in [Fiber](/blog/fiber/) is sewn from thread, but until today its title screen was three sine waves pretending to be fabric. Now it's a sheet of woven cloth, and it reacts when you touch it.

<figure>
<a href="/images/blog/fiber-pr-triage/img/title-cloth.webp"><img src="/images/blog/fiber-pr-triage/img/title-cloth.webp" width="1152" height="648" alt="Fiber’s title screen: a stitched cyan logo over a dark gray woven fabric background, with a blue menu of New Character, Settings and Quit. In the lower right the weave dips into a soft diagonal trough where the cursor was dragged"></a>
<figcaption>A cursor drag leaves a trough in the weave, lower right</figcaption>
</figure>

## The weave

The cloth isn't a picture. Every thread is drawn by a shader, crossing over and under its neighbours, with its own slight shade, thick and thin spots, and fine lines where the fiber twists. The colors come from the game's own menu theme, so the cloth changes along with light and dark mode.

## The dent

Underneath is a small grid of heights, 256 by 144, updated on the graphics card every frame. Dragging the cursor presses a soft trough, and a faster drag presses harder. A click presses a dent. So does moving through the menu with a keyboard or controller, which means the cloth responds however you play.

The first thing you'd reach for here is a ripple, like dropping a stone in a pond. Cloth doesn't do that. A heavy curtain gives, then eases back once. So the simulation is damped hard enough that a dent never rings or bounces. It's gone in about three quarters of a second.

It also runs on the simpler of Godot's renderers, which is the one the web version would use. That renderer makes it awkward to store precise heights, so each height is split across two color channels and put back together when it's read.

It's purely decoration. It was also one of 27 pull requests that got looked at that day, and [that's a story of its own](/blog/fiber-pr-triage/).
