---
title: "A pipeline that builds itself"
description: "More of Fiber’s agent pipeline moves to Rubbley: bootstrapping a pipeline that has to build itself, a deploy that failed one run in five, and line endings that broke a check on Windows."
date: 2026-12-11
game: "rubbley"
topic: "behind-the-scenes"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/rubbley-pipeline-port/"
---

Last week I started [porting Fiber’s agent workflow to Rubbley](/blog/rubbley-agent-workflow/), beginning with the hand-off skill. This week the rest of the port got planned as eleven phases, and seven of them landed. Most of what was interesting happened before any agent wrote code.

## A pipeline that has to build itself

The port is a wayfinder map, and its type said `human-implementation`. Nobody wrote down why. The likely reason is that the pipeline can’t pick up its own first issue before issue pickup exists. I wanted it switched to `afk-implementation`, so the hand-off would end in issues agents can do unattended. But some of the work can’t be done by an agent at all: creating GitHub Apps, adding secrets, splitting the branch rules and scheduling the cloud routines all happen in dashboards, as me.

So the setup only I can do became its own ticket, and the hand-off won’t run until that ticket is closed. When it closes, it records every ID the later issues need: App IDs, bot logins and the ruleset ID. Then every issue the hand-off writes can assume the setup exists. For the dashboard steps, the agent wrote a throwaway wizard script that walks me through each page and saves the IDs as it goes. The order is simple: I run the first phase myself, because it’s the one that brings issue pickup online, and from then on pickup takes the remaining phases one a day in dependency order. The routines are scheduled up front. Until a routine’s prompt file is on `main`, it starts, finds nothing and exits.

One detail I almost missed: pickup takes any issue labelled `ready-for-agent`, and five older Rubbley issues already had that label. They’ve lost it until the port is done, so the first thing pickup works on is the pipeline itself.

The agents act through two GitHub Apps, one that triages and one that merges. Rather than give Rubbley its own pair, it now shares Fiber’s, renamed so they belong to no single game. I wrote up [why they’re split by job and not by repo](https://brendonroberto.com/blog/agent-github-apps/) separately.

## A deploy that failed one run in five

Every merge to Rubbley’s `main` publishes a web build I can playtest. A merge failed to deploy, and it turned out the deploy had failed on 4 of the last 21 merges. The deploy job uploads the build, and seconds later GitHub’s Pages deploy action looks up the run’s uploads exactly once, with no retry. When GitHub’s list hasn’t caught up yet, it can’t find the build. Now the build job uploads it as its last step, so the gap between the two jobs gives the list time to catch up.

## Line endings, again

The second phase split the agent instructions into an `AGENTS.md`, which Antigravity reads as well as Claude Code. Skills keep a single source in `.claude/skills/`, with an exact mirror in `.agents/skills/`, and a check fails if the two differ. On my Windows checkout that check failed even though nothing had changed. Git stores the files with Unix line endings, but some copies on disk had Windows ones, so the mirror differed byte for byte. The comparison now ignores trailing carriage returns, and my checkout was reset so every file on disk matches git.

The third phase moved CI’s checks into one shared gate, so the merge bot can rerun exactly the same checks before it merges. The four phases left, starting with that merge bot, are all ready for agents.
