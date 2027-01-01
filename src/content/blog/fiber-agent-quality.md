---
title: "Grading the agents"
description: "Recording every human fix to agent work, tying it to the prompt that wrote it, and scoring it all in a weekly report."
date: 2026-11-30
game: "fiber"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-agent-quality/"
---

In October I wrote about [Fiber’s software factory](/blog/fiber-agents/), the process that lets AI agents write most of Fiber’s code. Since then the factory has been busy: 44 agent pull requests merged in the last week alone. But merged doesn’t mean good, and some of those only merged after I rewrote part of them. So this week I started keeping score.

## What I wanted to know

The weekly factory report already counted PRs opened, merged and closed. None of that answers the question I actually care about: how much of the agents’ work do I end up fixing, what kind of fixes are they, and is it getting better? If a prompt change makes the implementing agent sloppier, I want to see it in a week, not notice it in a month.

I worked the design out in a grilling session, wrote it up as a plan, and split it into four small pieces. All four merged the same morning.

## 1. Write down every fix

When I fix something in an agent’s PR, I run a `/log-fix` skill. It reads the diff of my fix, so it works even when I can’t describe the problem. When I logged one of the first fixes, I’d been context switching so much that I didn’t remember what the issue was. It proposes a **kind** and a **severity**, lets me correct them with one picker, and posts a comment on the PR with a small hidden marker:

```text
<!-- human-fix v1 kind=test-smell severity=nit -->
```

There are seven kinds: `spec-miss`, `logic-bug`, `multiplayer-gap`, `test-smell`, `standards`, `docs-drift` and `rebase-drift`. The last one is different: nothing was wrong with the work, but `main` moved while the PR waited. There are three severities, each with a weight: a `nit` (1) was fine to merge as it was, a `would-ship-bug` (3) was a real defect, and `blocked-merge` (5) means the PR couldn’t land without the fix. The project instructions tell any agent that fixes agent-authored work to offer `/log-fix` too, so this doesn’t depend on me remembering.

## 2. Know which prompt wrote it

A fix is only useful if I can trace it back, and the PR author can’t tell me: the routines run as my GitHub account, so agent PRs and mine look the same. Every PR an agent opens now ends with a provenance line naming the routine that ran and the `main` commit it read its prompt from:

```text
<!-- agent-provenance v1 routine=scheduled prompt_sha=d9b316d6 -->
```

It also gets an `agent-authored` label. I backfilled the label on the 26 open PRs that already had a Claude Code footer. The routines read their prompts from `main`, so the change took effect on the very next scheduled run.

## 3. Trace regressions to their source

Some problems get past review and turn up later as bugs. Whoever labels an issue `regression` now adds a line naming the PR that introduced it. That lets the report count **escaped defects**: agent work that passed review and broke something anyway.

## 4. Put it in the weekly report

The factory metrics script now has an **Agent output quality** section, with a week-on-week change beside every number:

<div class="tablewrap"><table>
<thead><tr><th>Number</th><th>What it means</th></tr></thead>
<tbody>
<tr><td>First-pass yield</td><td>Share of merged agent PRs that needed no human fix</td></tr>
<tr><td>Correction load</td><td>Severity-weighted fixes per merged agent PR</td></tr>
<tr><td>Fixes by kind and severity</td><td>Where the effort goes</td></tr>
<tr><td>Per-routine table</td><td>Each routine, and the prompt hashes that needed fixes</td></tr>
<tr><td>Escaped defects</td><td>Regressions traced to agent PRs</td></tr>
<tr><td>Rebase drift</td><td>Fixes caused only by waiting, with the median PR age</td></tr>
</tbody>
</table></div>

Rebase drift is left out of first-pass yield and correction load on purpose. It measures how long PRs sit, not how good the work was, and counting it as an agent mistake would punish the agents for my slow reviews.

## The first numbers

The first real run covered 44 merged agent PRs and the two fixes I’d logged that day. One was a test smell, a nit. The other was rebase drift on a PR that had to wait for something else to merge, and the median age of PRs fixed for drift was 13.9 days. That second number measures the review queue rather than the agents: the PR had been open almost two weeks when it needed the fix.

Two fixes don’t make a trend, and the numbers are only as good as the logging: a fix nobody logs is invisible. The point of this week was to start collecting, so that in a month the report can answer the question instead of me guessing. When one kind of fix keeps coming up, that’s the next prompt, skill or lint rule to change, and later reports will show whether the change helped.

## What’s next

This is a one-week pilot in Fiber. If the numbers turn out to be useful, the markers and the report section move into [agent-factory](https://brendonroberto.com/blog/agent-factory/), the tool I use to run the same kind of factory in other repos, so every project gets the same scorecard.
