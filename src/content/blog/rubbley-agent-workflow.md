---
title: "Porting the factory"
description: "Bringing Fiber’s agent workflow to Rubbley: the multiplayer gate that became a feel gate, and why the word Chapter came first."
date: 2026-12-01
game: "rubbley"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/rubbley-agent-workflow/"
---

[Fiber’s software factory](/blog/fiber-agents/) turns loose ideas into plans, and plans into pull requests that agents write overnight. Porting it to Rubbley is a priority, because it should speed up the rest of the game’s development. It’s also the only way to find out how much of it quietly depends on Fiber’s repos, Fiber’s test runner and Fiber’s priorities. This week the first real piece of it moved over.

## Planning the port with the process itself

The port is a wayfinder map like any other feature: a GitHub issue with a destination and a set of question tickets. Two of those tickets have already settled the shape of it.

**Can the cloud agents even build Rubbley?** Mostly. Installing Godot, importing the project, the lint checks and the unit tests all run in a cloud session the same way Fiber’s do. Rubbley’s input tests need a display, so they stay on CI for now.

**What comes over, what changes, what stays behind?** The pipeline docs, the four routine prompts, the skills that chart and hand off maps, and the triage, merge and metrics workflows come over, adapted. A handful of older Fiber-only skills stay behind. Fiber spreads its work over several repos, with a project board and a separate repo for ideas that keeps future ideation apart from current work. I work on Rubbley alone, so there’s no need for that separation. Rubbley keeps everything in one repo and uses milestones instead of a board.

Every ported file opens with a header naming the Fiber file and commit it came from. Keeping the two copies in sync is a separate problem, tracked in [agent-factory](https://brendonroberto.com/blog/agent-factory/): the goal is one shared setup that both games use.

## Hand-off, ported

The first skill across is `/wayfinder-handoff`, the step that turns a finished map into an implementation plan merged to `main` and one agent-ready issue per phase. It’s the strictest part of the process, because it decides what an agent is allowed to build without asking. Most of it came over unchanged, with two changes.

### The multiplayer gate becomes a feel gate

Fiber is co-op first, so its hand-off refuses any gameplay plan that doesn’t say how other players see each change. Rubbley is single-player, so that gate means nothing there. But the reason for the gate carries over: there’s one thing about each game that an agent is most likely to get wrong and least likely to notice. For Fiber that’s multiplayer. For Rubbley it’s **feel**. Rubbley is a game about [pulling yourself around with gravity](/blog/rubbley-physics/), and a plan can be correct in every test and still feel wrong to play.

So the gate now reads:

<blockquote><p>A gameplay plan cites the GDD section(s) it implements, by heading, and says how its feel is checked against the prototype. If the cited section is silent on the behaviour, or is an open or sketch section, that’s an unresolved design decision. File a grilling ticket and stop. Design answers come from the maintainer, never from the plan’s author.</p></blockquote>

Every gameplay plan now has a **Feel** section where Fiber’s have a Multiplayer one. It names the prototype behaviour it matches, which tuning file holds each number so there are no magic numbers in code, which tests pin those numbers, and what I should try by hand when it lands. And when PR triage comes over, agent PRs that touch tuning, physics, input or the camera will always count as high-risk, because I want to approve any feel change by playtesting it myself.

### Checking the design doc is current

Rubbley’s game design document lives in a Google Doc, and the repo keeps an exported snapshot for agents to read. A plan that cites a stale snapshot is worse than one that cites nothing, so the hand-off now starts by asking whether the doc has changed since the last export, and re-exports it first if it has. Agents never edit the design doc itself. When the routines come over, they can flag it as needing an update and suggest what to change, but I make the changes in a session of my own.

## Settling the words first

The same week, Rubbley settled a design question that had been blocking several others: are levels separate stages picked from a map, one open world, or something in between? The answer is large, explorable **Stages** picked from a branching **Chapter map**, with secret exits and in-stage challenges that open alternate paths, in the spirit of Star Fox and Super Mario World. Each Chapter tracks a completion percentage, but you only need to beat its final Stage to move on.

The words went into the glossary before any code: **Stage**, never “level” (a `Level` scene is just how a Stage is built), **Chapter**, never “world” or “area”, and **Chapter map**, never “world map” or “level select”. Agents read the glossary, and they take terms literally. If an issue says “world” and the code says “chapter”, an agent will happily build a second thing. So the glossary, the design doc and six issues that used the old words were all updated together.

## What’s left

The map is still open. The routine that picks up issues, daily wayfinding, PR triage with auto-merge, the fix-up agent and the weekly metrics each come over as their own piece. The first map waiting on all this is Rubbley’s death and checkpoint system, which is ready to be worked on but can’t be handed to an agent until the hand-off exists in full. Once it all runs here, I want about a one-week pilot before moving it into agent-factory.
