---
title: "The Wheel"
description: "Fiber’s crafting moves out of the inventory and onto a table in town: three tools, eight operations, and no confirm dialogs. The table now works from end to end."
date: 2026-12-24
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-wheel/"
revised: true
cover: "/images/blog/fiber-wheel/img/character-screen.webp"
---

Until this month, you crafted in [Fiber](/blog/fiber/) by right-clicking an item in your inventory and picking Manage. It worked, but Fiber is a game about thread and the people who work it, and crafting was just a menu option. So crafting has moved to a place in the world, a table called the **Wheel**. All eight operations now work on it.

## A table, three tools, three crafters

In the design, the Wheel is a spinning wheel with a table in front of it and three crafters, the Weaving Three, standing behind. For now Bloby, one of the townsfolk, hosts the table. You talk to Bloby and pick “Open the Wheel”. Closing the table brings you back to that menu, the way you’d step back from a conversation, and you leave from there.

The table view looks down at the table, with three tools on it. Each tool belongs to one of the Three, and each covers a family of crafting operations:

<div class="tablewrap"><table>
<thead><tr><th>Tool</th><th>Crafter</th><th>What they do</th></tr></thead>
<tbody>
<tr><td>Drop spindle</td><td>The Spinner</td><td>Craft a new affix from a pattern, or slot a thread into an item</td></tr>
<tr><td>Measuring tape</td><td>The Measurer</td><td>Reroll an affix, upgrade its grade, or add a crafted slot</td></tr>
<tr><td>Scissors</td><td>The Cutter</td><td>Salvage an item for materials, unslot a thread, or copy one</td></tr>
</tbody>
</table></div>

You set one item on the table and then work on it with any of the eight operations, in any order, as often as you like. You can drag an item from your bag onto the table, and dropping it on an operation opens that operation’s panel.

## How it plays

The design came out of a [wayfinder map](/blog/fiber-agents/) with a throwaway prototype and a run of design tickets. Some of the rules it settled:

- **No confirm dialogs.** Every operation’s panel follows the same steps: choose, see the cost, see a preview, act. The panel *is* the confirmation, and one press commits. Salvage is the one operation that destroys an item, so instead of an “are you sure?” it makes you pick which thread to keep, with nothing picked by default.
- **Show what can happen, not the odds.** A preview shows the range a reroll can land in, never a percentage. Where an operation’s result is certain, the preview shows exactly what you’ll get.
- **Results happen in place.** The changed line on the item updates before your eyes, and the panel stays open with your choices kept, so doing it again is one press.
- **Say why, in one place.** If an operation can’t apply to the item, its spot on the table is greyed with the reason. Being short on materials doesn’t grey it out. The panel opens and tells you what you’re missing, so you can see what you’re saving up for.
- **Two places for focus.** On a controller, focus moves between just two areas, your bag and the table, and Back steps out one level at a time: put down what you’re holding, close the panel, then close the table.

The middle of the table is left empty for now. Corruption, Fiber’s deliberate gamble with an item, will go there, and it gets a design pass of its own.

## Crafting with friends around

Fiber is co-op, so the design has to say what everyone else sees. The table view itself is yours alone. The plan is for your friends to see your character standing at the table, the tools reacting when you use them, and the Three remarking on your results. The Three only speak up for others on results, like an upgrade to Legendary or a salvage. Their grumbles when you’re short on materials stay between you and them. And there’s no queue: any number of players can use the Wheel at once, each at their own table.

That shared part isn’t in yet. Today your friends see nothing of what you’re doing at the Wheel.

## Clearing the way

Before the table could be built, the inventory had to become just an inventory.

First, **Character became its own screen.** It used to be a tab inside the inventory. Now the menu has three full screens, Inventory, Character and Map, and **Q**/**E** or the shoulder buttons page between them. **C** opens Character directly. I didn’t want it on the left stick click, though, so that binding is gone. Character is now the only place to manage emblems, [the skills you sew](/blog/fiber-emblems/), and it has its own keyboard and controller cursor over every stat and emblem card. Chat had been on C, so it moved to **T**.

<figure>
<a href="/images/blog/fiber-wheel/img/character-screen.webp"><img src="/images/blog/fiber-wheel/img/character-screen.webp" width="1152" height="648" loading="lazy" alt="Fiber's Character screen: the player's portrait, HP, SP and MP bars, five stat circles and an Offense breakdown on the left, and three skill slots on the right, the first holding Arcane Bolt"></a>
<figcaption>The new Character screen, captured by a playtest right after equipping an emblem</figcaption>
</figure>

Then **crafting left the inventory.** An item’s menu is now just Equip and Drop, and neither crafting nor emblems can be reached from the inventory anymore. The crafting code underneath stayed as it was, waiting for the Wheel to use it.

<figure>
<a href="/images/blog/fiber-wheel/img/item-menu.webp"><img src="/images/blog/fiber-wheel/img/item-menu.webp" width="1152" height="648" loading="lazy" alt="Fiber's Inventory screen with a material wallet across the top, an item grid with a Light Sword's card open, a small menu offering only Equip and Drop, and empty equipment slots on the right"></a>
<figcaption>Right-clicking an item: Equip or Drop, and no more Manage</figcaption>
</figure>

The change also fixed a playtest. The crafting playtest clicked fixed screen positions to embroider and unstitch an emblem, and when the menus moved, those positions had quietly drifted. The playtest had been passing without ever actually embroidering anything. Moving it to keyboard input along with this change fixed it, and it now really does sew an emblem, unstitch it and equip it, with screenshots of each step.

## Building the table

The Wheel went in over six phases in December, split between Stephen Cassidy and me:

- **The table itself.** Stephen built the hand-off from conversation into the table view, then the bag, the working item and moving focus between them.
- **The panel every operation shares.** It shows what you need against what you have, previews the result, and has one action button. If the action isn’t available, the button says why. Adding a crafted slot was the first operation to use it.
- **The spindle.** Crafting from a pattern picks the best grade you can afford to start with. Slotting a thread is free.
- **The tape.** Reroll shows your current value and the best it could become, and never rolls lower. Upgrade warns you when the new grade could roll below what you have now.
- **The scissors.** Salvage makes you choose the thread to keep, shows exactly what you’ll get, and then hands you a receipt. Threads that came woven into an item can’t be pulled out, only copied.

A new playtest now walks the basic path: talk to Bloby, open the Wheel, put a sword on the table, open a panel, back out and walk away.

Next are the Three themselves, and letting your friends see you at work.
