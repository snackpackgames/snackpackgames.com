---
title: "Seven hours to seven minutes"
description: "Fiber’s test suite couldn’t finish in an afternoon. One reload per test, a cached asset import, and an old crash that turned out to be gone."
date: 2026-12-07
game: "fiber"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-test-speed/"
---

Fiber has 4,207 unit tests. On my machine, running all of them in one go didn’t finish in seven hours, so I’d been running them one folder at a time. In CI they were split into eight batches plus four files run on their own, with a retry loop for a crash. On December 7 I finally went after it, and by the end of the day the whole suite ran in one process in under seven minutes locally.

## One reload per test

The slowest file was `test_weapon_moveset.gd`: 22 tests, 538 seconds. My guess going in was the `DefinitionRegistry`, which holds every item, mob, moveset and emblem the game ships with. A recent change had started calling `DefinitionRegistry.reload()` after every test, so state from one test couldn’t leak into the next. I wanted to keep that isolation. I just didn’t want to pay for it this way.

The guess was right. `reload()` started by clearing the registry, and the registry held the only references to about 500 shipped definitions. So Godot freed them, and every reload read every `.tres` file from disk again. That’s 0.3 seconds per reload, which is bad enough. But the test runner passes `-v`, verbose mode, because the leak check needs its output, and with `-v` Godot logs every file it loads. On Windows that logging was about 85 times slower than the loads themselves, so each reload took 24 seconds.

## Keep them loaded, then check

The fix has two parts:

- **A cheaper reset.** The registry now keeps the shipped definitions loaded, and `reload()` rebuilds its lookups from memory, in about 2 ms. The game doesn’t behave any differently, since the lookups already pointed at those same objects.
- **A guard for isolation.** Now every test shares the same definition objects, so a test that changes one could break the tests after it. Before the first test, a hook snapshots every definition and everything reachable from it. After each test file, it puts back anything the file changed and fails a test that names the file. It costs about 18 ms per file.

Restoring from a snapshot instead of reloading from disk matters for one reason: `.tres` files don’t store values left at their defaults. If a test changes a default, reloading the file can’t undo it. A throwaway test that flipped a real bow moveset’s `trail_enabled` showed exactly that, and the guard caught it and named the moveset. The rule for agents is in AGENTS.md now: `duplicate()` a definition before you change it, or build the fixture with `.new()`.

Isolation is actually stricter than it was. Before, a change only got undone if nothing else happened to be holding the definition, which is exactly the kind of order-dependent leak I was worried about. The moveset file dropped from 538 seconds to 38, and the full suite ran in 6.7 minutes in a single process, with no failures.

## CI’s time was somewhere else

CI passed, and the tests themselves were about 40% faster there: summed across the eight batches, 102 seconds went down to 64. But the CI job still took about four and a half minutes, because the tests weren’t where most of the time went.

<div class="tablewrap"><table>
<thead><tr><th>Part of the CI test job</th><th class="num">Time</th></tr></thead>
<tbody>
<tr><td>Checkout, Python and the GDScript linter</td><td class="num">~40 s</td></tr>
<tr><td>Godot’s asset import, from scratch</td><td class="num">~1m45s</td></tr>
<tr><td>Eight test batches, each starting Godot</td><td class="num">~1m50s</td></tr>
<tr><td>Four test files run on their own</td><td class="num">~12 s</td></tr>
</tbody>
</table></div>

Every CI run imported every asset in the project before it could do anything. A new shared action now caches Godot’s imported assets, the `.godot/imported/` folder, between runs. It only caches that folder. The UID and script-class caches are rebuilt every time, so CI can’t hit the “invalid UID” errors I sometimes get locally. It also only saves the cache when the import actually changed something.

On the same commit, the import went from 92 seconds to 17.5, restoring the 103 MB cache took 1.4 seconds, and the test job went from 332 seconds to 203. It replaced all seven places CI imports, so the export and playtest jobs got about 75 seconds faster each too.

## The crash behind the batches

The batches existed because of an old crash. On Linux, running the whole suite in one process used to crash about half the time, and the diagnosis at the time blamed GUT’s orphan-node tracking reading an object that had already been freed. That was on Godot 4.6.1 and an older GUT. We’re on Godot 4.7.2 and GUT 9.7.1 now, and I wanted to stop sharding, so I asked whether it was still real.

It wasn’t. A temporary workflow ran the whole suite in one process twelve times in parallel on CI’s Linux runner, and all twelve finished in 73 to 92 seconds with no crash. None of the last 49 CI runs had hit the crash or triggered a retry either. So CI now runs the suite once, in one Godot process: one startup instead of twelve, and no retry loop. The test step takes 77 seconds instead of about two minutes.

Running everything in one process made the leak counts deterministic: every run leaked exactly the same objects. So the leak check’s limits now sit at those exact numbers, and any new leak fails CI. Thirteen of the leaks were nodes that two test files never freed, and those got fixed in the same PR. One leak, a single `DummyMaterial`, only shows up with every test in one process, and it has its own ticket.

One more thing had to change. The agent that merges PRs decided whether the tests had run by looking for each batch’s result file. Those files don’t exist anymore, so without a fix it would have quietly stopped blaming PRs for real test failures. It reads the single run’s log now.

## Two failures that weren’t real

The first push of the single-process change failed CI, and that one was the agent’s fault: an edit left a literal `\n` in the test command where a line break should have been, so the suite never started. The second failure was GitHub’s. After I merged the import cache, I got a notification that CI had failed, and it turned out GitHub Actions was in a major outage. The run on `main` sat in the queue and never started. Once Actions came back, an empty commit got the PR a fresh run, and it went green.

That morning, a CI test run took about four and a half minutes. With all three changes, it should take about two and a quarter. Locally, the whole suite went from never finishing to under seven minutes, so I can actually run it before I push.
