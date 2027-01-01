---
title: "Gravity at your fingertips"
description: "Rubbley’s three moves now work on a touch screen and a controller: pinching, swiping, a snapping cursor, and prompts that change when you switch devices."
date: 2026-11-22
game: "rubbley"
cover: "/images/games/rubbley/clip-fling-and-spin-poster.jpg"
---

Rubbley has three moves: Attract, Repel and Spin. What you aim at decides what each one does, so Attract on Rubbley pulls everything toward him, and Attract on empty space drops a Gravity Well. That's simple with a mouse. This week it also became playable on a touch screen and on a controller.

<figure>
<video controls muted playsinline preload="none" poster="/images/games/rubbley/clip-fling-and-spin-poster.jpg" src="/images/games/rubbley/clip-fling-and-spin.mp4"></video>
<figcaption>Flinging and spinning in the playtest build</figcaption>
</figure>

## Touch

- **Pinch in** to Attract, aimed at the middle of the pinch, for as long as both fingers stay down.
- **Pinch out** to Repel.
- **Swipe** with one finger to Spin.
- **Drag two fingers** to Nudge. It springs back when you lift.

The hard part is telling a pinch from a drag. Two fingers that land close together in time are treated as a pair, and the game watches which changes first. If the gap between them changes, it's a pinch. If the middle point moves, it's a Nudge. The choice is made once, early, and stays locked until you lift, so a pinch can't turn into a drag halfway through.

A third finger can still Spin during a pinch. Fingers are also much bigger than a mouse pointer, so touch gets a forgiving radius: a near miss on a planet still counts as the planet.

## Controller

- **Left trigger** Attracts while you hold it. **Right trigger** fires one Repel.
- **Any face button** Spins.
- **The right stick** Nudges.
- **The left stick** moves a cursor around Rubbley. Let go and you're aiming at Rubbley himself.

Hitting a distant planet with a stick is fiddly, so the cursor helps. Near a body that can be picked, it snaps to it. Push the stick all the way and it picks the best body in a narrow cone, out to twice the normal range. **R1 / RB** cycles through whatever can be picked right now.

Two small details matter more than they sound. A trigger has to go past 60% to press and back under 40% to let go, so a finger resting near the press point doesn't make it chatter. And when you let go of the stick, your last aim is kept for just over a tenth of a second, so releasing the stick and pulling the trigger at the same moment still hits what you were aiming at.

## Switching between them

There's no setting for which device you're using. Whichever one you touched last takes over the aim, and the prompts on screen change to match. If a controller disconnects mid-move, the move stops cleanly instead of sticking.

## Update, December 2026

Playing on a phone changed a few of these. A swipe now only Spins if it starts on Rubbley, because quick pinches kept being read as swipes. A **long press** on Rubbley or a planet now Attracts, because pinching him got too hard once he'd shrunk. Pinching in now only places Gravity Wells. And both touch and mouse are more generous about what counts as clicking on Rubbley.

You can try it in the [playtest build](/play/rubbley).
