---
title: "Fiber"
description: "A four-player co-op platformer where the whole world is sewn from thread: the world, the Fiberkin and the systems underneath."
date: 2026-11-08
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber/"
cover: "/images/blog/fiber/img/fiberkin.png"
---

## A world you can hold in your hands

Fiber is a co-op platformer for up to four friends. You live in warm, handmade guild towns, and you head out room by room with your friends, gathering threads, rescuing folk and bringing it all home to craft with.

The tone I keep coming back to is Studio Ghibli: Irontown and the Valley of the Wind, warm, busy communities where everyone has a craft. It's built in [Godot](https://godotengine.org/) 4, with an online backend on Nakama.

<div class="patches">
<div class="patch"><div><h3>Squad up</h3><p>Four-player online co-op, built in from day one.</p></div></div>
<div class="patch"><div><h3>Craft, don’t grind</h3><p>Power comes from threads you weave into gear and skills, not XP bars.</p></div></div>
<div class="patch"><div><h3>Draft the descent</h3><p>The party builds each dungeon together, card by card, before going in.</p></div></div>
</div>

## Everything is woven

People, monsters, places, weather, even light. Damage is fraying and healing is re-weaving. The farther you travel, the older and more tangled the weave gets.

<div class="layers">
<div class="l1"><span class="tag">Layer 1</span><h3>The Weave</h3><p>The surface. Guild towns, craft halls and the folk who keep the world stitched together.</p></div>
<div class="l2"><span class="tag">Layer 2</span><h3>The Between</h3><p>The wilds between the towns: mossy, overgrown and full of materials, monsters and folk who need a hand.</p></div>
<div class="l3"><span class="tag">Layer 3</span><h3>The Ancient Knot</h3><p>The oldest, most tangled weave in the world, far below the towns.</p></div>
</div>

## The Fiberkin

<div class="pair">
<figure><img class="pixel" src="/images/blog/fiber/img/fiberkin.png" width="768" height="1024" alt="The Fiberkin pixel sprite: a patchwork hood stitched from tan and brown scraps, a stitched smile, a cloak and stubby legs"></figure>
<div>
<p>The hero is a small guild member stitched together from found scraps: a patchwork hood with visible seams, a stitched smile, and a cloak that trails behind every jump.</p>
<p>The sprite has to read at 64 pixels, stay charming at 128, and be simple enough for four players to tell apart by cloth color alone. All five colors come from a palette swap of the same rig, so every animation works in every color.</p>
</div>
</div>

<figure><img class="pixel" src="/images/blog/fiber/img/fiberkin-colors.png" width="1200" height="320" alt="The Fiberkin in its five cloth colors: beige, green, purple, yellow and pink"><figcaption>One rig, five cloth colors to pick from</figcaption></figure>

## Four friends, one room at a time

<div class="patches loop">
<div class="patch"><div><h3>1 · Gather</h3><p>Shop, craft and pick a gate with your guild in town.</p></div></div>
<div class="patch"><div><h3>2 · Descend</h3><p>Each room rolls an encounter: monsters, treasure or someone in trouble.</p></div></div>
<div class="patch"><div><h3>3 · Harvest</h3><p>Loot materials and threads. Rescue folk for your town.</p></div></div>
<div class="patch"><div><h3>4 · Weave</h3><p>Turn the haul into gear, skills and keys. Go deeper.</p></div></div>
</div>

The inspirations: [MapleStory](https://maplestory.nexon.net/)’s party play, [Monster Hunter](https://www.monsterhunter.com/)’s gather-and-craft rhythm and [Path of Exile](https://pathofexile2.com/)’s itemization, with a metroidvania world to open up as your build grows. Grinding is for materials, not experience.

## Threads: pull it out, weave it in somewhere else

Every modifier in Fiber is a thread: a twist of fiber you can unstitch from one thing and sew into another. Nothing you find is ever wasted.

<div class="patches">
<div class="patch"><div><h3>Soul thread</h3><p><b>Who you are.</b> Woven into yourself for stats and innate bonuses. Wool takes a blow; silk is precise.</p></div></div>
<div class="patch"><div><h3>Item thread</h3><p><b>What you carry.</b> Gear affixes like “+8% Fire Resistance” or “Spells ignite on crit”.</p></div></div>
<div class="patch"><div><h3>Emblem thread</h3><p><b>What you can do.</b> Skill behavior: extra projectiles, a new element, an on-kill burst.</p></div></div>
</div>

Threads come in five grades from Common to Legendary. Crafting can reroll, upgrade or corrupt them, and corruption is a deliberate gamble: risk for power the guilds sealed away.

## Skills are sewn, not learned

Beat a boss and you earn its pattern. Weave the pattern into an **[emblem](/blog/fiber-emblems/)**, then embroider it with threads to bend how the skill behaves. You can unstitch a thread back out intact, or corrupt the emblem for something stronger and stranger.

Emblems double as keys. World gates ask for a skill with the right element or movement, so your build decides where you can explore. It’s the metroidvania layer, except the keys are skills you crafted.

## The party builds the dungeon before it runs it

A crafted key opens an instanced dungeon. Its type sets the biome, its grade sets the stakes, and its affixes bend the whole run. Then everyone drafts: in turn, each player picks a room card from a hand of three or four and may lay a modifier on it. The last room is always the boss.

Same key, different party, different dungeon. Preparation is the key crafting, strategy is the draft, and execution is the run. More in [Drafting dungeons](/blog/fiber-dungeon-drafting/).

## Soft materials, sharp combat

- **Hit stop** freezes frames on impact, scaled to how hard you hit.
- **Knockback** is a decaying force that sends cloth bodies tumbling.
- **Attack riders** fire on cast, hit, crit or kill, stacked from gear and skills.
- **Four elements**: Fire, Ice, Lightning and Void.
- **Crowd control**: Root pins you in place, Silence locks your emblems, and teammates break you free.
- **[Living fringe](/blog/fiber-fringe/)**: grass, moss and ivy sway in the wind and bend aside as you brush past.

## Every control is sewn down

The interface is made of the same stuff as the world: fabric patches, paper and thread. Every panel has one dashed seam inset from its edge. Titles are hand-lettered and tilted like pinned labels. Health bars tear open when you take damage. And menus never pause the game, because your friends are still playing. I wrote up [how the UI got there](/blog/fiber-ui/).

## Folk you’ll meet on the way

<div class="cast">
<figure><img src="/images/blog/fiber/img/loomwright.png" width="1024" height="1024" alt="The Loomwright: a hooded, cream-robed figure with a shadowed face carrying a wooden shuttle"><figcaption>The Loomwright, a weaver you can recruit to your town</figcaption></figure>
<figure><img src="/images/blog/fiber/img/emissary.png" width="1024" height="1024" alt="An Emissary: a spotted, mushroom-capped cloaked figure"><figcaption>The Emissaries, spotted, capped and quiet</figcaption></figure>
<figure><img src="/images/blog/fiber/img/bloby.png" width="1024" height="1024" alt="Bloby: a round, smiling tan blob creature"><figcaption>Bloby, an early townsfolk draft</figcaption></figure>
</div>

These are generated early drafts from my [pixel-art pipeline](/blog/fiber-sprite-pipeline/), which turns concept sketches into on-model sprites in the Fiberkin’s outline weight and palette. The Loomwright and Emissary sketches are by [Dana Cassidy](https://github.com/DanasGlimpse). Folk you rescue on runs move into your guild town and unlock buffs, recipes and skills.

## Where it’s at

<div class="stats">
<div><b>30+</b>game systems built and documented</div>
<div><b>378</b>automated test files, run on every change</div>
<div><b>4</b>player online co-op</div>
</div>

The client is Godot 4.7 with GDScript throughout. Scripted playtests capture frames, metrics and video, the same agentic workflow I use on [Rubbley](/blog/rubbley-physics/). Next up: bosses, guild towns and an alpha demo.
