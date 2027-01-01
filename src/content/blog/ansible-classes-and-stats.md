---
title: "Grit, Hustle and Moxie"
description: "Designing Ansible’s five battle classes, the M.I.G.H.T. stat block, Drifter Origins, and the permanent traits and quirks every Drifter rolls on arrival."
date: 2026-12-10
game: "ansible"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/ansible-classes-and-stats/"
---

Ansible’s Drifters got their classes and their stats this week and last. Both came out of grilling sessions, where an agent works through a design ticket one question at a time and I answer, push back or rename things. The classes were locked on December 1. The stats, Origins and traits took most of December 9, and that’s the session where I disagreed with the agent the most.

## Two kinds of role

The first problem was the word “role.” The glossary used it for what a Drifter does at the outpost and for what they do in a fight, and those aren’t the same thing. So it’s split in two. An **Outpost Role** is a job back at base: Builder, Researcher or Defender. A **Battle Class** is how a Drifter fights on an Expedition. Enemy archetypes are modelled separately again, under their faction, instead of sharing one big enum with the players.

## Five classes

When the session opened, the agent started designing classes from scratch. I’d already grilled this in an earlier session and settled on Gunslinger, Vanguard, Shaman, Bounty Hunter and a fifth, Demolitionist, so we picked up from there instead. The old placeholder names, TechShaman and Bounty-Sniper, are retired.

<div class="tablewrap"><table>
<thead><tr><th>Class</th><th>Job</th><th>Signature</th></tr></thead>
<tbody>
<tr><td><b>Gunslinger</b></td><td>Single-target damage</td><td>Crit bursts, sure-hit deadeye shots, bouncing Ricochet shots, finishers on Marked targets</td></tr>
<tr><td><b>Vanguard</b></td><td>Tank</td><td>Taunt, Shields, front-row cleaves, slams that Stun and push an enemy’s next turn back</td></tr>
<tr><td><b>Shaman</b></td><td>Support and control</td><td>Heals, cleanses, party Shields, Haste, Shock and Slow</td></tr>
<tr><td><b>Bounty Hunter</b></td><td>Generalist</td><td>Fills whatever gap the squad has: Marked primers, snares, disruption, an emergency med-patch</td></tr>
<tr><td><b>Demolitionist</b></td><td>Swarm clearing</td><td>Splash, row and all-enemy ordnance, stacking Burn, and burning enemies that explode when they die</td></tr>
</tbody>
</table></div>

One idea carried over from my 2016 design doc for Ansible, back when it was a roguelike card game: classes should feel different because of effects only they have, not because their numbers are shuffled around. Each class has its own hooks. A Gunslinger can counter-draw when they’re hit or dodge. A Vanguard can step in front of an ally who’s being targeted. A Demolitionist’s kills chain into explosions.

## The kit

Every Drifter gets the same five commands every turn: **Attack**, **Skills**, **Guard**, **Item** and **Flee**. Attack and Guard are free and each load a chamber of the Cylinder, the squad’s shared five-chamber action pool. Skills spend one or two chambers. Under Skills, a Drifter equips three active skills from a pool of six for their class, and one to three passives from a six-node tree as they level. You swap them between fights.

Players don’t have cooldowns. The Cylinder is the limit, along with how long an action delays your next turn: quick actions put you back on the turn order at 75% of your normal wait, standard ones at 100%, heavy finishers at 125%. Enemies use cooldowns instead, because that keeps what they’re about to do readable. A borrowed fourth Drifter from another player’s squad shares the Cylinder, so with a guest in the line-up the squad starts with four chambers loaded instead of three.

## Statuses and the rule that fixed a bug

There are eleven statuses, seven debuffs and four buffs, plus Shield, a pool of extra health that soaks damage before HP does. Most refresh when reapplied. Burn and Shock stack up to three times. Stun comes with a short immunity afterward, so a boss can’t be stunned forever.

The rule that took the most thought was when buffs run out. The battle prototype had a bug where a buff a Drifter put on themselves could run out before it did anything. Now buffs like Guard, Taunt and Haste count down at the start of their holder’s next turn, so a one-turn Guard always lasts until that Drifter acts again. Debuffs count down at the end of the afflicted combatant’s turn.

Passives react to things that happen in a fight, like an ally being targeted or a crit landing, and those reactions can trigger other reactions. To keep that from looping, the chain stops two levels deep, and each passive fires at most once per action. Without that second rule, a Demolitionist hitting eight enemies at once could set off eight counter-attacks.

## From four stats to M.I.G.H.T.

On December 1 the stats were `grit`, `aim`, `tech` and `speed`. When the stats ticket came up on December 9, the agent recommended keeping exactly those four so no stat would be dead weight in combat. I wanted a fifth, **Moxie**, and I didn’t want it to be dead weight either. So Moxie powers Crossfire, the paired combo attack two Drifters do together, and the potency of some buff skills. Outside of battle it covers bluffing and parley checks in story scenes and morale at the outpost.

I also wanted something more western than “speed.” I was thinking “swift,” but it didn’t quite fit. The agent offered Draw, Hustle, Quick and Reflex. Hustle won, because it works for turn speed in a fight and for how fast a Drifter works at the outpost.

Then I looked at the five letters and asked whether they spelled anything. I saw GMATH. Swapping one name made it work: `aim` became **Ironsight**, and the stats spell **M.I.G.H.T.**

<div class="tablewrap"><table>
<thead><tr><th>Stat</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><b>Moxie</b></td><td>Crossfire power, buff potency, social checks, outpost morale</td></tr>
<tr><td><b>Ironsight</b></td><td>Weapon damage, crit chance, accuracy</td></tr>
<tr><td><b>Grit</b></td><td>Max HP, damage mitigation, status resistance</td></tr>
<tr><td><b>Hustle</b></td><td>Turn speed, evasion, work pace</td></tr>
<tr><td><b>Tech</b></td><td>Gadgets and explosives, heals and Shields, Burn and Shock damage</td></tr>
</tbody>
</table></div>

Hustle feeds the turn order directly: a Drifter’s wait between turns is `10000 / hustle`, in integer math so the server and every client agree.

## Origins

The design doc called Drifter lineages “Species,” with placeholder names like Vexari and Chitinoid. That’s now **Origin**: it’s the Drifter’s origin. The four launch Origins match the four character turnaround sheets I already have, and one of them, the [Signal Mystic](/blog/ansible-signal-mystic/), has a finished model. I want Ansible to be a hero collector, so more Origins, alien and human, will come later.

Each Origin has a starting stat profile worth 65 points, on a scale of roughly 8 to 18, and every Drifter rolls up to two points either way on each stat. Each one also rolls one permanent Origin Perk from a pool of three, so two Signal Mystics don’t play the same.

<div class="tablewrap"><table>
<thead><tr><th>Origin</th><th class="num">M</th><th class="num">I</th><th class="num">G</th><th class="num">H</th><th class="num">T</th><th>Available</th></tr></thead>
<tbody>
<tr><td><b>Cyber-Drifter</b>, an augmented frontier gunslinger</td><td class="num">13</td><td class="num">16</td><td class="num">10</td><td class="num">16</td><td class="num">10</td><td>From the start</td></tr>
<tr><td><b>Signal Mystic</b>, a robed synth with a CRT for a head</td><td class="num">15</td><td class="num">10</td><td class="num">11</td><td class="num">12</td><td class="num">17</td><td>From the start</td></tr>
<tr><td><b>Model Y33-H4W</b>, a horned industrial mecha-bot</td><td class="num">10</td><td class="num">14</td><td class="num">17</td><td class="num">11</td><td class="num">13</td><td>From the start</td></tr>
<tr><td><b>Indemnitor</b>, a talisman-sealed spacesuit with something void-touched inside</td><td class="num">14</td><td class="num">10</td><td class="num">14</td><td class="num">12</td><td class="num">15</td><td>Unlocked later</td></tr>
</tbody>
</table></div>

You start with one of each of the first three, so your first squad shows off all three starter silhouettes.

## Traits and quirks

Every Drifter also arrives with positive **Traits** and one **Quirk**. I asked for 15 traits and 10 quirks, with five of each mirroring the stats: a +2 trait and a −2 quirk for every letter of M.I.G.H.T. The rest cover combat, outpost jobs and story scenes. The agent drafted names and I renamed about half of them. First-Light became **Quick-Draw**, Iron-Nerve became **Resilient**, Frontier-Wright became **Busy-Hands**, and Partner-Up, the Crossfire bonus, became **Like-Kilkenny-Cats**.

For the quirks, the agent recommended trade-offs: a small upside with a real downside, so curing one would be a *Darkest Dungeon*-style “cure it or lean into it” decision. I went the other way. Quirks are purely negative, and they’re permanent. Injuries and Scars from battle can be treated, but a quirk is part of who that Drifter is, and you can’t remove it. Bad-Reputation became **Outlaw**, a penalty on peaceful parley checks that also tags the Drifter for outlaw story beats.

Rolls are guarded so they can’t contradict themselves. No Drifter gets **Dead-Eye** and **Shaky-Hands**, or **Smooth-Talker** and **Outlaw**, or an outpost work trait with **Slacker**.

## Who shows up

New Drifters wander into the Saloon. They arrive at one of three Bounty Grades: 1★ Greenhorn, 2★ Ace with five more stat points and a second trait, or 3★ Legend, whose traits are half again as strong. Any Drifter can be promoted all the way to 3★ at the outpost, so the starters you get attached to never become obsolete.

I want the collecting without gacha, at least I think so. How Ansible makes money is still undecided and gets its own planning map later. What I did lock is a server-enforced cap of six free arrivals a day, which can grow with outpost upgrades. Without it, people who grind would pull far ahead of people who play casually. A **Drifter Beacon** skips the cap and brings in higher-grade candidates right away, and that’s the hook monetization might hang on. If your roster drops below three living Drifters, free Greenhorns show up anyway, so losing Drifters can never lock you out of the game.

Drifters can die, so there’s also a **Drifter Codex**. It tracks the Origins you’ve found, and you can pin your favourite Drifters to it, living, retired or fallen, with their traits, deeds and scars, so you have a record of them after they’re gone.

None of this is in the Rust battle core yet. The combat tickets waiting to be built will use the M.I.G.H.T. names from the start, and the next question to grill is how one Drifter can hold an outpost job and a battle class at the same time.
