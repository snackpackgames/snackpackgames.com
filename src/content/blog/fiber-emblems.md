---
title: "Skills you sew"
description: "Emblems: skills as craftable items you weave, embroider and use as keys, and the first skill effect, Ember Slash."
date: 2026-04-07
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-emblems/"
cover: "/images/blog/fiber-emblems/video/emblem-tooltips.jpg"
---

In most action RPGs you level up and pick skills from a tree. In Fiber, a skill is an item. You weave it from a pattern, embroider it with modifiers, and swap it like gear. These are **emblems**.

## Weave, embroider, unstitch

Emblems reuse the crafting language from [items and affixes](/blog/fiber-stats-and-affixes/), with fiber verbs:

- **Patterns** are recipes you learn from bosses and quests. Each one lets you weave a specific emblem.
- **Weave** an emblem from a pattern and materials. It comes out at a grade, Common through Legendary, like everything else.
- **Embroider** an emblem with modifiers. It starts with one slot and can grow to three.
- **Unstitch** a modifier to get it back intact. It’s free, for the same reason pulling affixes off items is free: experimenting shouldn’t cost you.

There’s also upgrading, rerolling, slot expansion and salvage, each built as its own small operation with its own tests.

<figure>
<video controls muted playsinline preload="none" poster="/images/blog/fiber-emblems/video/emblem-tooltips.jpg" width="960" height="540" src="/images/blog/fiber-emblems/video/emblem-tooltips.mp4"></video>
<figcaption>Emblems sit in the inventory next to gear, with their own tooltips and slots</figcaption>
</figure>

## What a modifier can do

Item affixes mostly change numbers on you. Emblem modifiers change how the skill behaves:

<div class="tablewrap"><table>
<thead><tr><th>Modifier</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Projectile count</td><td>+2 projectiles</td></tr>
<tr><td>Area</td><td>+30% area</td></tr>
<tr><td>Damage</td><td>+10 damage, or +25%</td></tr>
<tr><td>Cost</td><td>−20% stamina cost</td></tr>
<tr><td>Cost conversion</td><td>Pay with HP instead of MP</td></tr>
<tr><td>Cooldown</td><td>−0.5 s cooldown</td></tr>
</tbody>
</table></div>

Skills can cost any mix of stamina, mana and health, which is what makes cost conversion interesting: a mana-hungry build can choose to spend health instead.

Under the hood, a **skill definition** describes the base skill: its type (projectile, melee, movement, buff and so on), element, costs, cooldown and attack data. When you equip an emblem, a **resolver** folds its modifiers over the definition and caches the final skill. Changing the modifiers clears the cache, so a skill isn’t recomputed every time you use it.

## Skills are keys

Emblems double as Fiber’s metroidvania keys. Gates in the world ask for a skill with the right property, like an element, a kind of movement or enough force to break something, and you open them by equipping the right emblem and using it on the gate. Your build decides where you can explore, and the keys are things you crafted.

## Managing them

Emblems live in the same inventory as items. Their cards share the item card’s layout, and there’s a management dialog to cycle through what you own, slot them into skill buttons, and embroider or unstitch.

<figure>
<video controls muted playsinline preload="none" poster="/images/blog/fiber-emblems/video/emblem-cycling.jpg" width="960" height="508" src="/images/blog/fiber-emblems/video/emblem-cycling.mp4"></video>
<figcaption>Cycling emblems and checking their details</figcaption>
</figure>

## Ember Slash

The first skill to get real visual feedback is **Ember Slash**, a fiery melee strike. A skill definition can now name an animation and an effect scene, the resolver carries them through, and the skill state plays the animation and spawns the effect when you use it. Ember Slash reuses the melee slash effect with a new fire tint shader on top, so a new elemental slash is mostly a tint and a data file.

Next, more skills to make use of all this: projectiles, buffs, and the first movement skills to use on gates.
