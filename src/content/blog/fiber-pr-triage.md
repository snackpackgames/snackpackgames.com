---
title: "Twenty-seven pull requests"
description: "A day getting Fiber’s open PRs under 10, cloth on the title screen, a vignette that darkened the HUD, blue boxes that were never level art, and a freeze that had been there all along."
date: 2026-12-12
game: "fiber"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-pr-triage/"
cover: "/images/blog/fiber-pr-triage/img/title-cloth.webp"
---

[Fiber’s agents](/blog/fiber-agents/) open pull requests every night, and they open them faster than I review them. By Saturday morning there were 27 open. My goal for the day was under 10, with an agent doing the legwork and me looking at every PR before it merged.

## Merging on fresh CI

Every PR has one check that matters, the test run, and the repo has no branch protection. So nothing stopped a PR merging on a green check from three weeks ago. Before each merge, the agent updated the branch from `main`, waited for a fresh test run and read the diff. Then it brought me what it found, and merged only the PRs I approved. It worked through them oldest first, in batches, and closed a couple that only explored ideas their tickets had already recorded.

Most of the day was ordinary review, but a few things turned up that I want to remember:

- **A test that passed by luck.** A fix for gates picking the same carrier twice came with a test that passed without the fix, because seed 1 happens to pick two different carriers. The test now runs over 20 seeds, so a collision is certain without the fix.
- **Two functions with the same name, and no error.** Fiber’s server code runs on Nakama, which loads every JavaScript module into one shared global scope. Two PRs each defined a top-level `recordResponse`, and in Nakama one silently replaces the other. Another pair would have clashed on `parsePayload`. Both got renamed before merging, and a test that fails on duplicate globals is now a ticket.
- **A guard that only `main` could trip.** `main` has a test that bans retired terms. One PR passed its own CI, merged, and then failed that test on `main`, because one of its test fixtures still used a retired term. A small follow-up PR fixed it the same evening.
- **A renamed prompt.** One PR renamed the prompt file that the daily issue pickup reads, so I had the scheduled task updated to point at the new name the same day.

By early evening the count was 9.

## Cloth on the title screen

One of the merges was a new title screen. I’d asked whether [NeDO](https://github.com/zhojyu/nedo), a brand-new neural cloth solver, could give it a realistic fabric background that ripples under the cursor. It couldn’t. It’s an offline research tool that needs an NVIDIA GPU on Linux, and a pre-rendered clip can’t react to the cursor, which was the whole point. So the old background shader, three sine waves, became woven cloth that behaves like a heavy curtain instead. Dragging the cursor leaves a soft trough, a click leaves a dent, and both spring back in under a second. I made it gray, so the blue menu stands out.

<figure>
<a href="/images/blog/fiber-pr-triage/img/title-cloth.webp"><img src="/images/blog/fiber-pr-triage/img/title-cloth.webp" width="1152" height="648" loading="lazy" alt="Fiber’s title screen: a stitched cyan logo over a dark gray woven fabric background, with a blue menu of New Character, Settings and Quit. In the lower right the weave dips into a soft diagonal trough where the cursor was dragged"></a>
<figcaption>A cursor drag leaves a trough in the weave, lower right</figcaption>
</figure>

## A vignette over the HUD

One PR made caves darker the further you are from a light, and I wanted to see it myself before it merged. The agent set it up in its own worktree, launched the game, and added a local-only helper that warps me straight into the procedural cave after spawning. The darkness worked, but it darkened the HUD too. Only game elements should be darkened, never the UI. The overlay now draws inside the game world, on top of everything else there, instead of on a UI layer. The terrain, the background and the mobs go dark, and the health bars, dialogs and damage numbers stay bright.

<figure>
<a href="/images/blog/fiber-pr-triage/img/vignette.webp"><img src="/images/blog/fiber-pr-triage/img/vignette.webp" width="1152" height="648" loading="lazy" alt="A dark cave level in Fiber. A soft circle of warm light surrounds a small round character on a ledge, showing the green terrain at full colour. Beyond it everything is dim, with enemy silhouettes on the ledges above. The health, stamina and mana panel in the top-left corner is at full brightness"></a>
<figcaption>The static cave with the fix: dark beyond the player’s light, HUD untouched</figcaption>
</figure>

### The blue boxes

In the procedural cave I noticed the rooms were invisible, just collision you couldn’t see. I was sure they used to be blue boxes, and asked what had removed them. Nothing had. The rooms have never had any visuals. My editor has **Debug → Visible Collision Shapes** switched on for the project, so whenever I pressed F5, Godot drew every collision shape as a blue box, and I’d been taking the debug view for the rooms themselves. A game launched from the command line, like the agent’s, has nothing to show. The room authoring guide says every room should be painted with the cave tileset, and none ever was, so that’s a ticket now.

## The freeze that was always there

While testing the cave I noticed a big freeze every time I triggered an encounter, and assumed one of the day’s merges had caused it. None had. `main` without the vignette PR froze for 1.1 to 2.3 seconds, and `main` from December 1 froze for 1.2. I don’t know what made it noticeable now.

The encounter spawned its four mobs inside the physics callback that fires when you cross into the room. Godot refuses collision shape changes while it’s still processing that physics step, and each spawn tried about a dozen of them. Each refusal logged an error with a full backtrace, on top of leftover debug prints in the mob code, one of which ran on every physics tick of a knockback. Writing all that to the console is what froze the game. With the output sent to a file instead, the same spike was 91 ms. Running from the editor is worse still, because the editor’s debugger collects every error too.

The fix spawns the mobs just after the physics step, so every collision change is accepted and nothing is logged. The debug prints are gone, and a new test fails if a print shows up again in the mob, lifecycle or component code. In the scripted cave encounter, the worst frame dropped from about 2,300 ms to between 118 and 157. I checked it in the editor myself, and the slowness was gone completely. Once it merged, 8 PRs were left open.
