---
title: "Faces that float"
description: "Rubbley’s characters get faces and reactions: the design questions, the throwaway prototypes that settled the feel, and how it all came together in the game."
date: 2026-12-24
game: "rubbley"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/rubbley-faces/"
revised: true
cover: "/images/blog/rubbley-faces/img/face-prototype.webp"
---

Rubbley is a little asteroid with a face, and until this month that face was a placeholder. In mid-December the character animation map for [Rubbley](/blog/rubbley-physics/) got worked through from start to finish: what faces Rubbley and the bodies around him can make, what drives them, and how it all should feel. The design questions were settled in sessions with an agent asking the questions, and the feel was settled in throwaway prototypes.

## Expressions and Reactions

The first question was which faces we need. Besides the obvious ones, I asked for a generic happy face, separate from the excited face when Rubbley picks up debris, plus sad and scared faces for features I already know are coming. “Stunned by a Repel Pulse” became just **Stunned**, because there will be other reasons to stun something. Holding Attract on himself gets an **Effort** face, and Spin gets a face of its own. Spin should also really spin the asteroid in a random direction.

My first instinct for wiring this up was one actor state machine per character, driving both gameplay and animation. The catch is that states overlap: a body can be stunned while it’s in orbit, or hit while it’s being pulled. So gameplay state stays in components that send signals up, and a **Reaction layer** is the only state machine for animation. A Reaction sets an expression, a body animation and where the eyes look. There are fifteen in the first set, from Idle and Hit through Captured, Orbited, Spin and Break apart. Scripts can drive the layer too, and a scripted Reaction wins until the script lets go.

Every Reaction can play once or be held. In play, Stunned plays for as long as the stun lasts, but a cutscene might want to hold a Hit or a Spin as long as it likes. Some Reactions are a single beat, like Hit’s squash. When one of those is held, the beat plays once, then the face and gaze stay put while the body settles back into idle.

## A face on a tumbling rock

The face floats in front of the body instead of being painted on it. The prototype for that put four Rubbleys side by side, each treating the face differently. The first stays upright no matter what. The second bobbles when the body tumbles. The third rolls with a Spin, and the fourth does both. Keys tuned each lane live while a loop of hits, Spins, growing and shrinking played on repeat.

<figure>
<a href="/images/blog/rubbley-faces/img/face-prototype.webp"><img src="/images/blog/rubbley-faces/img/face-prototype.webp" width="1152" height="648" loading="lazy" alt="A dark prototype screen with four rocky brown asteroids in a row, each with a cartoon face of white eyes, angled brows and an open grin. Labels underneath read A upright, B bobble on tumble, C roll with Spin, and D both. Tuning keys and the event loop are listed at the top"></a>
<figcaption>The face-placement prototype, with four ways for the face to follow the body</figcaption>
</figure>

The winner rolls with the Spin. Two things came out of watching it. Each face had a dark copy behind it, a fake drop shadow meant to show the gap between face and body, and it looked wrong, so faces now have no shadow of any kind. And at the end of a Spin the face snapped from upside down to upright in a single frame. Now it always rolls whole turns and eases into upright on the Spin’s own slow-down. If the spin axis points mostly across the screen, the face doesn’t roll at all, rather than wobbling halfway.

<figure>
<video controls muted loop playsinline preload="none" poster="/images/blog/rubbley-faces/video/spin-roll.jpg" width="1152" height="648" src="/images/blog/rubbley-faces/video/spin-roll.mp4"></video>
<figcaption>The four lanes after the fix. Watch lanes C and D ease out of a Spin.</figcaption>
</figure>

## Breaking apart

When a body runs out of mass it breaks apart. The prototype for that had four presets breaking at once on a loop, each with a beat of the Doomed face, wide eyes and darting pupils, while the body shakes and swells, before it bursts into rock chunks and dust. My favourite was the **snappy pop**, but **rumble then burst** was close. The agent pointed out they suit different moments. When Rubbley himself goes critical, the moment should feel desperate, so he gets the long, hard rumble. Enemies and planets break all the time during play, so they get the snappy pop, a 0.4-second beat and twenty fast chunks that don’t stall the action. Chunk size and dust scale with the body’s size, so a planet’s burst reaches much further than an enemy’s.

## Settling numbers by eye

With every question answered, I ran the hand-off that turns the map into plans for agents. It stopped. Only breaking apart and face placement had ever been tuned with me. The squash on a hit, the sway while stunned, blinks, gaze ranges and how long each Reaction lasts had all been named, but none of them had numbers I’d approved. The hand-off’s rule is that a number with no source is a stop, so instead of making them up it filed a ticket to tune them.

That ticket became the biggest prototype yet. It has a page for every Reaction, each playing on three bodies side by side at subtle, medium and bold values. Keys cycle each lane’s values, and one key copies a lane to the other two. I went through every page and mostly picked the subtle lane. Then the hand-off stopped a second time. Rubbley already swells when he absorbs debris and flashes when he takes damage, and the new Grow and Hit Reactions do something similar on the same triggers. Whether they replace those, stack or get retuned is a design call, so that’s a ticket too. Both stops were right. They’re the reason no agent will make up how Rubbley feels.

The answer on Grow was to replace: the old absorb pop is gone, and the new Reaction took its place. The damage flash stayed.

## What an artist delivers

The last question was what a face artist hands over, written up as a decision record. One PNG per part (eyes, pupils, brows, mouths), each drawn in place on a full-face 256 × 256 cell so parts need no alignment data and a face can be checked by stacking layers. A part can have an optional mask marking where the character’s single tint colour applies. A packing script builds the atlases. Every face style carries all eleven shared expressions, and only Rubbley adds Effort and Spin. Planets can’t be stunned yet, but I wanted them to have a Stunned face anyway.

## In the game

By Christmas Eve it was all built. Rubbley and every planet now wear a floating face, and it reacts to what’s happening:

- **Rubbley** plays Hit when something knocks into him at 1 m/s or more, and harder hits read as harder. He reacts to Spins, casts, deflecting things, absorbing debris, and being captured by a planet or getting away from one.
- **Planets** notice too. They react to being hit, pushed or pulled, and to something finishing its first lap around them.
- **Eyes wander.** Rubbley looks at whatever you’re aiming at, or at the nearest thing closing in on him. An idle planet watches Rubbley when he comes near.
- **Spin winds up.** The body brakes, twists back 25 degrees, holds for a frame, then whips through exactly two turns and settles.

Breaking apart is built as well, with the rumble for Rubbley and the snappy pop for planets, but nothing in the game sets it off yet.

The face art is still a placeholder set drawn by a script, ready to be swapped for the real thing.

## Also: rubs only on Rubbley

On a touch screen, a one-finger swipe on Rubbley spins him. That swipe was being picked up anywhere on screen, which meant I could hardly ever pinch. Now a swipe only counts as a rub if the finger lands on Rubbley, and “on Rubbley” is generous, so he’s easier to tap for anything that needs him. The zone is a setting in the input tuning file, in case it feels too big on a phone.
