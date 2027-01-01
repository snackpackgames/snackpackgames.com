---
title: "Sewing Fiber’s UI"
description: "How Fiber’s menus, HUD, shop and auction house became fabric patches: the prototypes, the rules they settled, and screenshots from along the way."
date: 2026-10-28
game: "fiber"
topic: "feature"
author: "Brendon Roberto"
originalUrl: "https://brendonroberto.com/blog/fiber-ui/"
cover: "/images/blog/fiber-ui/img/before-inventory.webp"
---

Everything in Fiber is woven: people, monsters, places, even light. So the interface should be made of the same stuff. Every panel is a patch of cloth, every button is sewn on, and every label is a scrap pinned to the fabric.

I ran the UI as one big [design map](/blog/fiber-agents/): a single question (“what does Fiber’s UI look like?”) broken into small tickets for fonts, panels, icons, the HUD, every major screen, and finally a real [Godot](https://godotengine.org/) `Theme`. My agents built two or three working prototypes per ticket and captured screenshots of each, and I picked a direction, wrote down why, and moved to the next question. These are the decisions that stuck.

## Where it started

The first pass was functional and not much else: a placeholder parchment texture, dense tables of text and a menu kit from a third-party icon pack.

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/before-inventory.webp"><img src="/images/blog/fiber-ui/img/before-inventory.webp" width="1152" height="648" loading="lazy" alt="The old inventory: a crumpled parchment panel with dense columns of item names and stats over the game world"></a><figcaption>The old inventory</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/before-dialog.webp"><img src="/images/blog/fiber-ui/img/before-dialog.webp" width="1152" height="648" loading="lazy" alt="The old dialog box: a torn parchment strip across the bottom of the screen with an NPC portrait and two choices"></a><figcaption>The old dialog box</figcaption></figure>
</div>

## Paper first

The first real prototype was the inventory, on warm paper. That pass settled most of the layout that’s still in the game:

- Menus are a full-screen overlay that **never pauses the game**, because your friends are still playing.
- A character pane on the left third (identity, vitals, a five-attribute star and stat cards), with items and a material wallet filling the rest.
- **Two shades per rarity grade**, one for light panels and one for dark, each at about 4.5:1 contrast. One set of grade colors fails on light panels.
- The item popover groups affixes into tinted bands by where they came from (intrinsic, crafted or corrupted), with a comparison against what you have equipped.

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/paper-popover.webp"><img src="/images/blog/fiber-ui/img/paper-popover.webp" width="1152" height="648" loading="lazy" alt="Warm paper inventory prototype: a grid of item slots with a popover showing an item's affixes in tinted bands, equipment slots on the right"></a><figcaption>Item popover on the paper prototype</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/paper-character-dark.webp"><img src="/images/blog/fiber-ui/img/paper-character-dark.webp" width="1152" height="648" loading="lazy" alt="Dark version of the paper prototype's character page: vitals bars, a five-attribute star and emblem cards"></a><figcaption>The character page, in dark</figcaption></figure>
</div>

## Patches, not paper

Next, the panels became fabric. To pick a cloth, I had a tuning harness built where I could swap weaves and drag sliders for corner radius, corner taper, thread spacing, and how much the edges fray.

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/texture-herringbone.webp"><img src="/images/blog/fiber-ui/img/texture-herringbone.webp" width="1152" height="648" loading="lazy" alt="Fabric tuning harness: a blue herringbone patch with frayed edges beside a panel of sliders for corner radius, taper, thread spacing and fringe"></a><figcaption>Herringbone in the tuning harness</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/texture-felt.webp"><img src="/images/blog/fiber-ui/img/texture-felt.webp" width="1152" height="648" loading="lazy" alt="The same harness showing a gray felt patch with rounded corners"></a><figcaption>Felt, for comparison</figcaption></figure>
</div>

<figure><a href="/images/blog/fiber-ui/img/texture-closeup.webp"><img src="/images/blog/fiber-ui/img/texture-closeup.webp" width="800" height="440" loading="lazy" alt="Close-up of a herringbone patch corner with loose threads fraying off the edge"></a><figcaption>Up close: the weave and the fraying fringe</figcaption></figure>

Herringbone won. The fabric is a live shader rather than a baked texture, and each panel gets its own seed, so no two patches fray the same way. Two rules came out of living with it:

<div class="patches">
<div class="patch"><div><h3>Text sits on a card</h3><p>Never put text straight onto the weave. It always gets a flat card underneath.</p></div></div>
<div class="patch"><div><h3>No patch in a patch</h3><p>A fabric panel never nests inside another fabric panel. It turns to noise.</p></div></div>
<div class="patch"><div><h3>One seam per panel</h3><p>One dashed seam, inset from the edge. Everything else is solid.</p></div></div>
</div>

That last one took a round of over-stitching to learn. An early menu pass put dashes on the panel edge, an inner echo, the title, every button and the divider. It looked like a sewing pattern instead of a menu. Now each panel gets exactly one dashed seam, dividers are solid, and buttons are sewn-on pills: a dome shape with a solid double ring and a little cluster of stitch dots at each end.

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/herringbone-inventory.webp"><img src="/images/blog/fiber-ui/img/herringbone-inventory.webp" width="1280" height="720" loading="lazy" alt="Inventory on warm herringbone: item grid and equipment slots on flat cards over brown fabric"></a><figcaption>The inventory, sewn</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/herringbone-character.webp"><img src="/images/blog/fiber-ui/img/herringbone-character.webp" width="1280" height="720" loading="lazy" alt="Character page on warm herringbone with vitals, an attribute star and emblem cards on flat cards"></a><figcaption>The character page, sewn</figcaption></figure>
</div>

## The HUD

Three layouts went head to head: a docked stack in the top-left corner, a cluster at top center with slots on either side, and a compact badge in the bottom corner. I picked the **docked stack**: HP, SP and MP stacked at one fixed width, with the numbers taking up any spare room.

<div class="huds">
<figure><a href="/images/blog/fiber-ui/img/hud-docked.webp"><img src="/images/blog/fiber-ui/img/hud-docked.webp" width="920" height="284" loading="lazy" alt="Docked stack HUD: stitched HP, SP and MP bars in a dashed-seam patch, with weapon and shield slots beside it"></a><figcaption>A: docked stack (chosen)</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/hud-top-cluster.webp"><img src="/images/blog/fiber-ui/img/hud-top-cluster.webp" width="600" height="240" loading="lazy" alt="Top cluster HUD: the same bars centered at the top of the screen"></a><figcaption>B: top cluster</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/hud-corner.webp"><img src="/images/blog/fiber-ui/img/hud-corner.webp" width="394" height="280" loading="lazy" alt="Corner badge HUD: small bars in a compact patch with tiny slots stacked beside it"></a><figcaption>C: corner badge</figcaption></figure>
</div>

The bars are stitched: a dense run of stitches in each resource’s color. Taking damage plays a quick slash at a random angle across the lost section, which then splits in two and flies apart. The weapon and shield slots later gave way to a two-row status strip, with buffs on top and debuffs below on red thread.

## Going blue

After trying warm, green-blue and blue-violet palettes, I settled on **blue**. Fiber ships in blue-dark, with a matching blue-light built for a settings toggle later. Before locking it in, I checked the palette’s contrast against its own tokens and fixed three failures: thread color on the light theme (1.26:1, now 5.45:1), the primary button fill in the dark theme (4.3:1, now 5.6:1), and text-field borders (under 2:1, now 6.9:1 or better).

<figure><a href="/images/blog/fiber-ui/img/blue-inventory.webp"><img src="/images/blog/fiber-ui/img/blue-inventory.webp" width="1152" height="648" loading="lazy" alt="The inventory in the blue palette: a light mint frame, a blue herringbone item grid and equipment slots on flat cards"></a><figcaption>The inventory in blue</figcaption></figure>

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/blue-emblems-light.webp"><img src="/images/blog/fiber-ui/img/blue-emblems-light.webp" width="1152" height="648" loading="lazy" alt="Emblem management in blue-light: a slot bar of equipped emblems, an emblem list on herringbone and a detail panel"></a><figcaption>Emblems, blue-light</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/blue-emblems-dark.webp"><img src="/images/blog/fiber-ui/img/blue-emblems-dark.webp" width="1152" height="648" loading="lazy" alt="The same emblem management screen in blue-dark"></a><figcaption>Emblems, blue-dark</figcaption></figure>
</div>

The emblem screen went from three columns to two after feedback: a browser on the left, and one detail panel on the right with its crafted slots folded in underneath. The affix picker and the unstitch confirmation pop up as centered modals instead of crowding a column.

## Hang tags and twine

Pip’s shop lists its wares as hang tags, two to a row on herringbone, and the item you’re looking at gets one big tag with stat changes, what you have against what it costs, and sewn buttons. The tag hangs from a loop threaded through a punched hole, in front on one side and behind on the other. I tried satin and ribbon loops, a bow and a thin cord, and picked **twine**.

<figure><a href="/images/blog/fiber-ui/img/twine-loops-a.webp"><img src="/images/blog/fiber-ui/img/twine-loops-a.webp" width="1600" height="512" loading="lazy" alt="Five hang-tag loop options side by side in light and dark: two ribbon loops, a ribbon bow, a twisted twine loop and a thin cord"></a><figcaption>Loop options, light and dark. Twine is fourth.</figcaption></figure>

<figure><a href="/images/blog/fiber-ui/img/hang-tag.webp"><img src="/images/blog/fiber-ui/img/hang-tag.webp" width="340" height="200" loading="lazy" alt="A hang tag for Arcane Light Gloves, Gloves, Common, hanging from a twine loop"></a><figcaption>The finished tag</figcaption></figure>

## The auction house

The auction house reuses the shop’s hang tags for listings and stall details. Reviewing the prototype turned up real interaction gaps, so it gained:

- A **listing price builder**: pick materials and grades, set amounts, and preview the cut before you list.
- **Browse**, a refreshable grid of other players’ stalls, one fabric panel per stall.
- **Search**, a two-column trade search with match-all or match-any stat filters, inspired by Path of Exile’s trade site.

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/auction-search.webp"><img src="/images/blog/fiber-ui/img/auction-search.webp" width="1152" height="648" loading="lazy" alt="Auction house search: filters on the left with Match all and Match any buttons and stat rows, results on herringbone on the right"></a><figcaption>Search, blue-light</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/auction-search-dark.webp"><img src="/images/blog/fiber-ui/img/auction-search-dark.webp" width="1152" height="648" loading="lazy" alt="The same search screen in blue-dark"></a><figcaption>Search, blue-dark</figcaption></figure>
</div>

<div class="pair">
<figure><a href="/images/blog/fiber-ui/img/auction-storefront.webp"><img src="/images/blog/fiber-ui/img/auction-storefront.webp" width="1152" height="648" loading="lazy" alt="A player's stall: listings on herringbone and a hang-tag detail for a Needle-Point Rapier with a Buy button"></a><figcaption>Browsing a stall</figcaption></figure>
<figure><a href="/images/blog/fiber-ui/img/auction-price.webp"><img src="/images/blog/fiber-ui/img/auction-price.webp" width="1152" height="648" loading="lazy" alt="Listing an item: a modal with material and grade dropdowns, amounts, and a button to add another payment line"></a><figcaption>Building a listing price</figcaption></figure>
</div>

## Fonts and icons

Research recommended Shantell Sans, which can cover headings and body text from one family. In the end I kept **Quicksand** for text and **Patrick Hand** for headings, because every real screen had already been judged in that pair. Literal stitched or embroidered fonts were ruled out early: they’re hard to read, and licensing was a problem.

Icons are distilled glyphs, not little fabric sprites. Item icons are filled silhouettes in natural colors, independent of rarity. Menu and stat icons are single-line strokes, and every icon shares a 1.5px stroke on a 64×64 canvas.

## A design system that follows the game

<figure><a href="/images/blog/fiber-ui/img/design-system.webp"><img src="/images/blog/fiber-ui/img/design-system.webp" width="960" height="288" loading="lazy" alt="Cover of the Fiber Patchwork design system: stitched seams and sewn buttons on fabric patches in brown, tan, red and blue"></a><figcaption>Fiber Patchwork, the design system</figcaption></figure>

Alongside the game, a design system called **Fiber Patchwork** holds the tokens and components. Its rule is that the game is the source of truth: whenever a prototype settled something, the system was updated in the same session. Once the Theme landed, I synced it to the real Godot values, which caught real drift. The button label style had said bold 15px while the game rendered medium 14px.

In the game, the shared pieces live in one place: `SeamPanel`, `SewnButton`, `TexturedSurface`, `TitlePatch` and `HangTag`, all reading their colors from the Theme. Pulling them out of the prototypes caught more drift. Five copies of the tilted title patch disagreed on the angle (−3° won, four to one), and six prototypes disagreed on the divider color.

The HUD, menus and dialog box now run on the new kit in the real game. Inventory, emblems and character creation are next.
