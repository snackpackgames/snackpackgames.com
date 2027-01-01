---
title: "Tests that lied"
description: "One debugger flag turned a crashing test batch into a green check. What else was hiding behind it, and two playtests that failed for reasons that had nothing to do with the game."
date: 2026-12-02
game: "fiber"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-tests-that-lied/"
cover: "/images/blog/fiber-tests-that-lied/img/golden-path-fight.webp"
---

A pull request in Fiber went green with a failing test in it. And not a flaky one, either. The test failed an assertion, crashed, and took the rest of its batch down with it, and CI still reported success. When agents are writing most of the code, a green check is the main thing standing between a bug and `main`, so I chased this one down.

## One flag

Fiber’s tests run in Godot with GUT, in several batches. CI launched Godot with `-d`, the debug flag. With `-d`, a runtime script error doesn’t fail the test. It stops at Godot’s `debug>` prompt and waits for someone to type a command. On a CI runner there’s nobody there. The prompt reads end-of-input, Godot exits with code 0, and there’s no test summary and no results file. CI saw exit code 0 and counted the batch as passed. Every test after the error simply never ran.

The PR that exposed it added a codec for inventory entries. One of its new tests failed an assertion, then hit a null value and threw a script error. The batch exited 0, and the PR went green.

At one point this was sitting on a wayfinder map as a question ticket, “Can a GUT test that hits a runtime script error pass CI?” I didn’t see why that needed to be a ticket when we could just answer it, and the answer was yes.

## The fix

- **Drop `-d`.** Without it, GUT records a script error as a failed test, and the run carries on. A test file with one pass, one script error and one failed assertion now reports one passing and two failing, writes its results and exits 1. With `-d` it never finished at all.
- **Don’t trust the exit code alone.** A run now fails if its log has no totals block, or its results file is missing or empty, whatever code it exits with. A run that didn’t finish can’t pass.

The rule I wrote into the PR was: if a batch fails after this change, it’s a test that was being skipped before, so fix the test, not the check. Two did. One looked up real emblems without loading them first, and only passed when an earlier file in its batch happened to have loaded them. The other round-tripped equipment through a save, and loading applies item effects, which needs a character’s stats to apply them to. Both were already broken, and CI had been hiding them.

## What else was hiding

Fixing one check made me look at its neighbour. Fiber also checks that tests don’t leak objects, and that check had a quiet bug of its own: it searched the log for `ObjectDB instances leaked at exit`, but Godot 4.7 prints `ObjectDB instances were leaked at exit`. Half of the leak check had never matched anything. With it working, the leak counts from five green runs were identical every time, and the worst batch was over the old limit, so the limit went up from 45 to 70 with the measurements written beside it. That same batch also leaks two real nodes, which may be a genuine leak, so it’s flagged for a separate look.

I also checked the other two games. Ansible’s test runner never used `-d` and already fails on any script error, a missing pass line or zero tests run. Rubbley uses a different test framework, gdUnit4, and I proved it was safe by writing a test that throws a script error on purpose: the run recorded it as an error and exited non-zero.

## Two playtests that weren’t about the game

The same day, two of Fiber’s scripted playtests, `golden_path` and `crafting`, were red in CI. Neither failure had anything to do with gameplay.

**The town loaded without its tiles.** Maps are now loaded fresh by path in the background instead of preloaded. The loader split that work across several threads, and on CI’s Linux runner that left the town’s tileset broken. No tiles means no collision, so in `golden_path` the player fell straight through the town, and `crafting` hung waiting for a floor. Loading on a single background thread fixed both.

**The scripted player swung at thin air.** I watched the fight in the playtest and the problem was pretty clear. Mobs go into a flee state when their health gets low, and the fight step attacked every second or two whether or not the mob was in range, so the mob could just “escape” and the step timed out. The playtest now casts a ray toward the nearest mob, as long as the basic attack’s 80-pixel reach, and only swings if it hits the mob before any wall. Otherwise it walks toward it, so the player can actually catch the mob.

<figure>
<a href="/images/blog/fiber-tests-that-lied/img/golden-path-fight.webp"><img src="/images/blog/fiber-tests-that-lied/img/golden-path-fight.webp" width="1152" height="648" loading="lazy" alt="A playtest capture on a test map with flat placeholder backgrounds: the player in a corridor, swinging a sword at a green mob with a damage number above it"></a>
<figcaption>The <code>golden_path</code> fight step, now in reach. This is a test map, so the flat backgrounds are placeholders.</figcaption>
</figure>

Fixing the loader alone got the town and crafting steps passing three runs out of three, but the fight still failed two runs out of three. With both fixes, all three steps passed three runs out of three.

One flaky unit test went with them. A music test slept a fixed 0.3 seconds before checking that the music director had waited for the next bar line. After one slow frame on CI, both waits could expire in the same frame, and the test checked before the director’s timer fired. It now polls for up to two seconds instead. A test that injected a 350 ms frame failed the old version three times out of three, and passes the new one.
