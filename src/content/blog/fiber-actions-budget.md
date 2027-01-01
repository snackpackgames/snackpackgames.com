---
title: "Two thousand minutes"
description: "Fiber’s agents were about to run out of GitHub Actions minutes. Where they went, an estimate that was ten times too high, and the real bottleneck."
date: 2026-11-28
game: "fiber"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-actions-budget/"
---

Most of the repos running Actions lately are open source, and those get Actions for free. Fiber is private, so its minutes come out of GitHub’s free plan, which includes 2,000 a month. Fiber used about 1,680 in the last 30 days, and once the agent that fixes up PRs started pushing more often, the month was on pace for 1,730 to 1,920. If the minutes run out, every workflow stops, CI, playtests and the agents included, so I went looking for where they were going.

## Where they went

The biggest leak was playtests. Fiber’s [playtest pipeline](/blog/fiber-agents/) launches the real game, drives it with scripted input and records screenshots. A PR opts in with a label, and the label is sticky, so every push to that PR re-runs the playtests. That’s fine on a PR that’s passing, but on a PR whose playtests are already failing, every push just pays to find out the same thing again. In the last 30 days, **176 of Playtest’s 339 minutes** went to runs that failed.

## Three changes

### 1. Don’t re-run playtests on a PR that’s already failing

A new `gate` job runs first on pushes to a labelled PR. It finds the PR’s last run that actually ran playtests, and if that run failed, it stops this one. It costs one billed minute, against a playtest run that costs many more.

There’s one catch. A run the gate stops also finishes as “success”, so the gate can’t just look at the last run’s result, or a skipped run would look like a passing one. It checks that the last run’s `plan` job really ran. And if the gate itself errors or can’t tell, the playtests run. A check that saves minutes shouldn’t be able to hide a failure.

To run them again on purpose, re-add the label, mark the PR ready for review, or start the workflow by hand. Expected saving: about 100 to 170 minutes a month.

### 2. Don’t re-test what’s already been tested

When a PR merges, CI runs the whole test suite again on `main`. Sometimes that’s wasted: if `main` now holds exactly the tree the PR’s CI already tested, the result can’t change. A small script checks for that case, and the suite is skipped only when all four hold:

1. The commit is the merge or squash of exactly one PR.
2. That PR wasn’t behind `main` when it merged.
3. The merged tree is identical to the PR head’s tree.
4. CI passed on the head.

Any API error, or any doubt, means the tests run.

The cost analysis guessed this would save around 300 minutes a month. When I checked it against the last 12 merges, **only one qualified**. Most PRs here merge while they’re behind `main`, so the exact tree that lands was never tested. So it actually saves about 30 minutes a month, a tenth of the guess. That’s also why the check is a step inside the existing test job, not a job of its own: a separate job bills at least a minute on every push and would have cost more than it saved.

### 3. Spend a little more where it helps

PR triage, the routine that gives each PR a verdict, had gone down to once a day to save minutes. I put it back to twice a day. A run takes about 4 minutes, so the second one costs roughly 60 minutes a month, or about 36 cents at GitHub’s Linux rate. In return, a PR the fix-up agent repaired overnight gets its new verdict by lunchtime, and a PR pushed in the afternoon is judged that night instead of the next day.

<div class="tablewrap"><table>
<thead><tr><th>Change</th><th>Minutes a month</th></tr></thead>
<tbody>
<tr><td>Gate playtests on failing PRs</td><td class="num">−100 to −170</td></tr>
<tr><td>Skip already-tested trees on <code>main</code></td><td class="num">about −30</td></tr>
<tr><td>Triage twice a day</td><td class="num">about +60</td></tr>
</tbody>
</table></div>

The biggest risk the analysis found had nothing to do with the code. GitHub’s default spending limit for Actions is $0, which is why running out stops everything. With a limit of about $10 a month, a bad month costs a few dollars instead of a day where nothing runs.

## Picking the right work

The next day I changed what the agents work on, not just what CI runs. The implementing agent used to take the oldest unblocked issue. Fiber’s issues block each other through GitHub’s dependency links, so some issues matter more than others: finishing one can free up a whole chain. A new script counts everything downstream of each issue, following chains, so if A blocks B and B blocks C, finishing A unblocks two. The agents now take the issue that unblocks the most, and the fix-up agent works on PRs in the same order. The implementing agent also checks first that the plan an issue points at still exists on `main`, so it doesn’t build from a stale plan.

Running it on live data was the most useful part, because it showed where the work was stuck:

- Only **3 of 51** agent-ready issues could actually be taken. 24 were blocked, 23 already had an open PR, and 2 were assigned to someone.
- Two open PRs **each unblocked 13 issues**.

So the backlog wasn’t empty, it was stuck behind open PRs, and those PRs were stuck waiting on review. Reviewing those two would do more for the factory than any number of extra agent runs. One of them, the server calls for creating and deleting online characters, merged that evening.
