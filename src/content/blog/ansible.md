---
title: "Introducing Ansible"
description: "A neon spaghetti western with PlayStation-era battles: the pitch, the Godot, Rust and Nakama stack, and how battles stay fair when a phone loses signal."
date: 2026-12-01
game: "ansible"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/ansible/"
cover: "/images/blog/ansible/video/battle-playtest.jpg"
---

Ansible is a neon spaghetti western. You keep a lonely frontier outpost running at the edge of known space and staff it with Drifters: humans, aliens and robots. You send them out on Expeditions across a fog-covered Star Map, where they fight turn-based battles staged like the PlayStation-era Final Fantasy games. It’s early, but there’s a playable battle, and this week the big architecture questions got answered, so it’s a good time to introduce it.

<figure>
<video controls muted playsinline preload="none" poster="/images/blog/ansible/video/battle-playtest.jpg" width="1280" height="720" src="/images/blog/ansible/video/battle-playtest.mp4"></video>
<figcaption>The battle vertical slice, recorded automatically by CI. The models are procedural low-poly placeholders.</figcaption>
</figure>

## The pitch

- **The outpost.** An Ansible is a frontier station. You build it up, research upgrades and keep it defended, and Drifters wander in looking for work.
- **Expeditions.** Roguelike runs across a Star Map you reveal as you go, with story scenes, skill checks and fights along the way.
- **Battles.** Three Drifters in a line facing up to eight enemies, with a camera that cuts like a cutscene: an establishing sweep, an over-the-shoulder shot when you pick a command, a Dutch angle when a big move lands.
- **Shared squads.** You can publish a squad for other players to borrow as a fourth guest in their battles, and both of you earn rewards, capped daily. Co-op without anyone needing to be online at the same time.

The look is “neon western”: holographic HUD panels with notched, wanted-poster frames, a turn order called the High-Noon timeline, and a shared ammo-style resource, the **Cylinder**. Basic attacks and Guard load a chamber, and signature skills fire one or two. Turn order works like Final Fantasy X’s: faster Drifters act more often, heavy skills push your next turn back, and the HUD previews the new order before you commit.

<div class="pair">
<figure><a href="/images/blog/ansible/img/bounty-mark.webp"><img src="/images/blog/ansible/img/bounty-mark.webp" width="1280" height="720" loading="lazy" alt="An outlaw in a wide-brimmed hat caught in a gold targeting reticle, with a CRIT -30 popup and a MARKED status, the High-Noon turn order across the top and the squad's health bars at the bottom right"></a><figcaption>Vega Vance uses Bounty Mark</figcaption></figure>
<figure><a href="/images/blog/ansible/img/outlaw-turn.webp"><img src="/images/blog/ansible/img/outlaw-turn.webp" width="1280" height="720" loading="lazy" alt="An outlaw in a long purple coat while a banner reads Redline Kid takes 8 burn damage and the command box reads Outlaw turn, Baron Vex taking aim"></a><figcaption>Baron Vex takes aim, while Burn ticks on Redline Kid</figcaption></figure>
</div>

That HUD was the first pass, and all that neon made a battle hard to read. For the second pass I used Red Dead Redemption 2’s UI as the north star: calm, matte dark panels with light text, and neon saved for the selected command and status tags. The prototype built three directions, and I picked the one it named **Starlight Ink**: dark ink panels with torn edges and a straight top, and a solid cyan bar on whatever’s selected. Targeting moved into the scene too. You click an enemy, or move to one with WASD or a stick, instead of picking it from a list.

<div class="pair">
<figure><a href="/images/blog/ansible/img/starlight-ink-commands.webp"><img src="/images/blog/ansible/img/starlight-ink-commands.webp" width="1280" height="720" loading="lazy" alt="The Starlight Ink HUD: matte dark panels with torn edges along the bottom of the screen, showing the squad's health, Vega Vance's revolver cylinder with three rounds loaded, and a command list with Quickdraw highlighted in solid cyan, with a plain-text turn queue at the top right"></a><figcaption>Starlight Ink: picking a command</figcaption></figure>
<figure><a href="/images/blog/ansible/img/starlight-ink-targeting.webp"><img src="/images/blog/ansible/img/starlight-ink-targeting.webp" width="1280" height="720" loading="lazy" alt="The same battle with Quickdraw locked in, a cyan reticle and ground ring on Redline Kid, the enemy nameplate highlighted, and Back and Draw buttons in the command panel"></a><figcaption>Aiming at Redline Kid in the scene</figcaption></figure>
</div>

## The stack

Ansible is meant to run in a browser and on phones, and battles have to be fair when other players’ squads are involved. That pushed the architecture into three pieces:

<ul class="stack">
<li><b>Client: Godot 4</b>Using the Compatibility renderer, so the same build runs on WebGL2 in a browser and on mobile.</li>
<li><b>Rules: a Rust simulation core</b>Battles are resolved by deterministic Rust compiled to WebAssembly. The same inputs always produce the same battle, down to the random rolls.</li>
<li><b>Server: Nakama with a Go plugin</b>The server runs that same WebAssembly file through wazero, a WebAssembly runtime written in pure Go, so the server checks battles with exactly the code the rules are written in.</li>
</ul>

One week’s work went into proving the seam between Rust and Go actually holds up. Each call passes JSON across the boundary, the simulation does all its math in integers so every machine agrees, and the WebAssembly needs no system interface at all. Hardening it turned up the kind of details that only matter once real players are involved. One example: battle seeds are 64-bit numbers, and JavaScript can’t represent every 64-bit integer exactly, so seeds now travel as strings. The random number generator is also pinned to one specific algorithm, so a library update can’t quietly change every roll in the game.

## Losing signal mid-battle

The question I spent the most time on was what happens when a phone loses signal in the middle of an Expedition. Waiting on the server every turn would mean a spinner on every command. Trusting the client completely would make the shared squad rewards easy to cheat. So the game is split in two.

**Battles run on the device.** The server starts a battle and hands out its seed and starting state. From there every turn runs locally with no latency, and the client saves an ordered **Action Log** after each turn in case the app crashes. When the battle ends, the client sends the whole log in one request, and the server replays it with the same Rust code to check the result. If you lose signal, you can still finish the fight you’re in, and the log goes up when you reconnect. That’s one request per battle instead of one per turn.

**Everything else is the server’s call.** Map reveals, story rolls, loot, recruiting, outpost timers and currency all need a connection. While offline you can still browse your roster, the map you’ve already revealed and your outpost, with a clear “requires connection” on anything that would change them.

Then the edge cases:

- **A log that doesn’t replay.** If the client and server are on the same version and the log doesn’t replay to the same result, the battle is forfeited. That only works if an honest client can never hit it by accident, so the plan makes it a required CI check that Godot’s battle code and the Rust core produce identical results from the same logs.
- **A patch mid-battle.** If a balance patch ships while you’re fighting, the server sees an older version, skips the penalty, and puts you back at the checkpoint before the battle.
- **Two devices.** If you play on your phone and your laptop, the server’s copy wins and the stale device resyncs.
- **No account, no signal.** You get an offline demo battle, clearly labelled as unsaved, that never gets merged into an account later.

## Built factory-first

Ansible is an old idea, but its current code is only a couple of weeks old, so it got the process from day one. CI came before most of the gameplay: Rust formatting, lints and tests, the Go bridge built against the fresh WebAssembly, Godot tests run headless, and a playtest job that plays a battle under a virtual display and records the video at the top of this post. Every design question is a ticket on a [wayfinder map](/blog/fiber-agents/), and the answers above came out of those tickets. And since this week, a nightly agent picks up ready issues and opens pull requests, scheduled by [agent-factory](https://brendonroberto.com/blog/agent-factory/), the tool I built so this setup isn’t tied to one repo.

Next on the list is the connection itself: signing in, restoring a session, and reconnecting cleanly in a browser tab. The first pull request for it is already open. After that, the battles and the Expedition story scenes need real environments, buildings and streets, and spaceships too.
