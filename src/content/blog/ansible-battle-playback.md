---
title: "Watching a fight"
description: "How Ansible’s battles play back at 1x, 2x and FAST, what AUTO will never do for you, and the camera and arena that now run it all."
date: 2026-12-18
game: "ansible"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/ansible-battle-playback/"
revised: true
---

[Ansible’s](/blog/ansible/) battles are meant to look like a PlayStation-era RPG: camera cuts to close-ups, a snap to the shooter on a crit, hard cuts between two Drifters firing a Crossfire combo together. That’s great the first time and tiring the hundredth. A ticket I worked through with Gemini in Antigravity settled how fights play back, and how much the game will play them for you.

## 1x, 2x and FAST

One button cycles three speeds, and you can change it mid-animation. **1x** is the full show. **2x** keeps every cut but plays them faster, and shortens the hit-stop less than everything else, so hits still land with a crunch. **FAST** drops the cinematic cuts entirely and stays on the wide shot. Hits that hit several enemies at once land almost together instead of one after another, and back-to-back enemy turns lose their dead air. Enemy wind-ups and a Drifter going down still get their own beat at every speed.

Some things never speed up. The music plays at normal tempo whatever the speed, and sound effects never change pitch. While it’s your turn, the camera keeps drifting slowly between angles in real time, because you might be thinking. Speed is a setting on your device, not your account, so your phone and your desktop can play at different speeds.

Under the hood, combat runs on its own playback clock instead of slowing down the whole engine for hit-stop. That keeps the HUD, damage numbers and audio at normal speed, which slowing the whole engine would have slowed too.

## The camera and the arena

The playback clock is now in the game, along with the camera it drives:

- **Every fight opens with a sweep** across the arena, then snaps to a three-quarter wide shot while you choose.
- **Bigger actions get closer shots.** A free action gets a quick punch-in on the wide shot. One that spends one or two chambers gets a tilted close-up with letterbox bars.
- **Crits snap to the shooter’s eyes**, spaghetti-western style. A Crossfire combo cuts hard between the two Drifters.
- **While you’re thinking**, the camera moves between three angles every five seconds. When you win, it circles the squad.
- **Reduced Camera Motion** is a setting, and the camera follows it.

<figure>
<video controls muted playsinline preload="none" poster="/images/games/ansible/combat-round-cut-ins-poster.jpg" src="/images/games/ansible/combat-round-cut-ins.mp4"></video>
<figcaption>A combat round with the camera cut-ins, recorded in December before the final version landed</figcaption>
</figure>

The arena holds up to eight enemies in two rows. The front row stands in a shallow V, and the back row stands on a raised sandstone terrace behind it, staggered against the front. Enemies can join partway through a fight, and bosses and elites stand a little taller than the rest.

## What AUTO won’t do

**AUTO** plays your turns from a fixed list: interrupt an enemy winding up a big attack if it can, guard against one it can’t, heal anyone under half health, then fall back to combos, skills and plain attacks. It shows which skill and target it picked for a moment before acting, so you can follow along.

The limits matter more than the list. AUTO never uses items from your Expedition supplies and never runs away. It always starts off when a battle begins. And it turns itself off the moment a Drifter goes down, because what happens next could be permanent, and that’s your call to make, not the game’s. It also stops if the connection drops.

## Phones

Ansible runs on phones and in browsers, where the game can be put in the background at any moment. When that happens mid-fight, playback pauses with it, so you never come back to a Drifter downed while you weren’t looking. If the phone kills the app entirely, the game fetches the battle from the server and drops you straight into the current turn with a “Resumed” banner, rather than replaying what you missed.
