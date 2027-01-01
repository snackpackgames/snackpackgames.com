---
title: "Saves that merge themselves"
description: "Why Rubbley never asks you to pick between your local and cloud saves, and the details that keep five stores’ cloud saves safe."
date: 2026-12-02
game: "rubbley"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/rubbley-saves/"
---

You’ve probably seen the dialog: “Your local save and your cloud save are different. Which one do you want to keep?” Whichever you pick, you might lose something, and you usually can’t tell what. Rubbley, my [gravity game](/blog/rubbley-physics/), will never show it. This week its save system landed, and the trick is mostly in what the save is allowed to contain.

## Only save things that merge

A save conflict is only hard when two saves can disagree in ways nobody can settle, so Rubbley’s progress save holds only three kinds of thing, and each has an obvious answer when two copies disagree:

<div class="tablewrap"><table>
<thead><tr><th>What’s saved</th><th>How two copies merge</th></tr></thead>
<tbody>
<tr><td>Stages you’ve completed</td><td>Union: done on either device means done</td></tr>
<tr><td>Stat Modifiers you own</td><td>Union, by id</td></tr>
<tr><td>Best score on each leaderboard</td><td>The higher of the two</td></tr>
</tbody>
</table></div>

The merge is a plain function with no side effects, and it can’t lose progress:

```text
merged.completed   = local.completed ∪ remote.completed
merged.modifiers   = local.modifiers ∪ remote.modifiers
merged.best[board] = max(local.best[board], remote.best[board])
```

The important detail here is that Rubbley saves **which modifiers you own**, never the stats they add up to. Ids merge cleanly with a union. A saved number like “Mass 1.4” can’t be merged: if one device says 1.4 and the other says 1.3, there’s no telling which upgrades produced each, so the game would have to guess. The game works out the final stats from the ids each time it loads, so the numbers can’t drift.

Settings are kept out of all this. Volume levels and reduced motion live in a separate file that never syncs. You might want the sound up on your desktop and down on your phone.

## Five stores, three kinds of cloud

Rubbley is planned for Steam, Epic, the App Store, Google Play and itch.io, and they don’t agree on what a cloud save is. The game talks to all of them through one Platform Services layer, and each store reports which kind of cloud saves it has:

<div class="tablewrap"><table>
<thead><tr><th>Store</th><th>Cloud saves</th></tr></thead>
<tbody>
<tr><td>Steam, Epic</td><td><b>File sync</b>: the launcher copies the save file when the game closes</td></tr>
<tr><td>App Store, Google Play</td><td><b>In code</b>: the game pushes and pulls the save itself</td></tr>
<tr><td>itch.io, web</td><td>None</td></tr>
</tbody>
</table></div>

### File sync: never leave a half-written file

When a launcher syncs your save, it copies whatever file is on disk. If the game was halfway through writing it, the cloud gets half a save. So Rubbley never writes the save file in place. It writes a temporary file next to it, checks that the write succeeded, flushes and closes it, and only then renames it over the old one. A rename is atomic, so the file on disk is always either the whole old save or the whole new one.

### In code: pull first, then push, and not too often

On the App Store and Google Play, the game does the syncing itself:

- **At launch** it pulls the cloud save and merges it with the local one.
- **It won’t push until that pull has finished.** Otherwise a fresh install could upload its empty save over your real progress before it had even seen it.
- **Pushes are debounced.** Finishing a stage and buying a modifier in quick succession becomes one upload a moment later, not two.
- **Failed pushes retry** on the next reconnect, and the game flushes any pending push when it goes to the background or closes.

Every save also carries a format version. An older copy of the game that finds a newer save in the cloud leaves it alone, rather than “fixing” it into a format it understands and losing whatever the newer version added.

## Unlocked, even offline

Rubbley has a free tier and a one-time unlock for the full game. On mobile, “do you own the full game?” is a question for the store, and the store isn’t reachable on a plane. So the last answer the store gave is cached on the device. While the store can’t be reached, the cache answers. As soon as the store answers again, its answer replaces the cache. If that changes your tier in either direction, the game hears about it straight away.

## Tested without a store

None of this needs a real store to test. Each store sits behind the same small interface, so the tests use a fake store that can be slow, offline or out of date on demand. They cover the merge, the debouncer, a push that waits for a pull still in flight, an offline push that retries later, a newer cloud save the game must not touch, and the full-game cache. The suite now runs 359 unit tests and 21 input tests. With this in place, the four real store backends can be built one at a time, each just filling in the same interface.
