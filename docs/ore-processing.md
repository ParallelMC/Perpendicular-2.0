# Perpendicular 2.0 — Ore processing reference

Last balanced: 2026-12-30. This is a reference for the custom processing lines, not a complete list of every mod's recipes. Numbers are expected primary-material yield; secondary outputs are listed separately where relevant. Fluid, fuel, tool, time and progression costs still apply.

## Scope and shared intermediates

**Metal lines (16):** iron, gold, copper, zinc, tin, silver, lead, lithium, nickel, platinum, bismuth, palladium, pendorite, starmetal, wolfram (tungsten internally), and hellforged (raw demonite internally).

* R = raw metal, C = crushed raw metal (also the Oritech clump), W = washed ore, G = Oritech metal gem, F = Neo Vitae fragment, V = Neo Vitae gravel. The metal gem G is not the same thing as a nonmetal gem concentrate.
* One standard ore block supplies 2 R or 2 C on the custom base routes. Copper supplies 6 instead. Fortune, special ore variants, and native routes with independent drop rules are not covered by that assumption.
* Crushed metal uses the existing Create item where available, Create Propulsion's crushed platinum, TFMG's crushed lithium where applicable, or the corresponding JAOPCA crushed form. All are members of their material's `c:clumps` tag and the aggregate `c:clumps` tag.
* Whole Oritech/JAOPCA clumps no longer have a separate processing role. Obsolete items stay registered but are removed from the clump tags and hidden in EMI. Small clumps still exist and assemble in groups of nine into the shared crushed form. There are no migration recipes.

## Special ore variants

Vanilla and blue Nether gold ore yield 18 nuggets via Create crushing, Oritech grinding or pulverizing, Ender IO SAG milling, Crossroads milling or the Spectrum Cinderhearth. Spectrum anvil crushing gives 9 nuggets. Ordinary smelting and blasting still give one ingot. These ores bypass the raw and crushed metal chains.

Blackslag coal ore retains Spectrum's original Cinderhearth yield of 4 coal and a 2% diamond chance. Ordinary coal ore yields 3 coal with the same diamond chance.

## Metallic ore routes

### Base preparation and finishing

| Mod / process | Input | Main output | Notes |
|---|---|---|---|
| Create crushing wheels | Ore block | 2 C (6 copper) | XP and host-rock byproducts on applicable variants |
| Create crushing wheels | R | 1 C | Standard raw-metal route; raw storage blocks conserve quantity |
| Ender IO SAG mill | Ore block | 2 R (6 copper) | No grinding-ball multiplier on this pass |
| Ender IO SAG mill | R | 2 dust | Grinding balls apply here; retained secondary dust where available |
| Crossroads stamp mill | R | 1 C | Where supported by the Crossroads molten-material integration |
| Create washing | C | 2 W | Iron: redstone; copper: clay; gold: quartz; zinc: gunpowder; platinum: gold nuggets and XP, all probabilistic |
| Crossroads ore cleanser | C | 2 W | Same primary yield as washing; avoids a clump-to-crushed feedback loop |
| Furnace / blast furnace | W | 1 ingot | Basic finishing |
| Create: Dreams & Desires seething | C | 2 ingots | Direct processing |
| Create: Dreams & Desires seething | W | 1.5 ingots expected (2 zinc) | One guaranteed ingot plus 50% bonus; zinc gets two guaranteed |
| Crossroads industrial blast furnace | C | 270 mB molten metal | 3 ingots where the molten cooling rate is 90 mB/ingot; slag setting 2 |
| Crossroads ore cleanser | R | 2 G | Alternative entry to the Oritech gem-finishing line |

Base ore comparison (standard ore, 2 C; copper is 3x where the same path multiplies C):

| Path | Ingots/standard ore | Ingots/copper ore |
|---|---:|---:|
| Crush → direct seethe | 4 | 12 |
| Crush → wash/cleanse → smelt | 4 | 12 |
| Crush → wash/cleanse → seethe | 6 (8 zinc) | 18 |
| Crush → Crossroads melt → cool | 6* | 18* |
| SAG mill → raw SAG mill → smelt | 4 before grinding-ball bonuses | 12 before bonuses |

\* Where 90 mB is one ingot. Actual molten fluid and native cooling recipes determine the result.

### Oritech: mechanical and chemical specialization

| Process | Input | Main output | Secondary output |
|---|---|---|---|
| Native raw grinder | R | 1 C + 3 small same-metal clumps | Native secondary small clumps or platinum fluxite |
| Small clump crafting | 9 small clumps | 1 C | No reverse multiplier |
| Sheol Fire refinery | R | 2 C | Native lava byproduct; JAOPCA integrations retain their fluid costs |
| Dry centrifuge | C | 1 G (native lines) | Native secondary small dust / platinum fluxite |
| Water centrifuge | C + water | 1 G | 6 nuggets (or equivalent tiny dust) |
| Acid centrifuge | C + sulfuric acid | 2 G | Mineral slurry |
| Furnace / blast furnace | G | 1 ingot | Native and JAOPCA finishing where available |
| Foundry / compatible mixing | 2 G | 3 ingots | Native/JAOPCA finishing |
| Atomic Forge | 2 G + fluxite | 4 dust (5 for nickel/platinum) | High-end finishing |

The raw grinder's native same-metal small clumps contribute another 1/3 C per raw item when accumulated. JAOPCA-generated grinder/byproduct quantities remain material-dependent. The custom ore-grinder bonuses for iron/copper/gold/nickel are small dust, not additional raw ore.

| From 1 C | Dry | Water | Acid |
|---|---:|---:|---:|
| Smelt G | 1 | 1 + 2/3 nugget equivalent | 2 |
| Foundry G | 1.5 | 1.5 + 2/3 nugget equivalent | 3 |
| Atomic Forge G | 2 (2.5 Ni/Pt) | 2 + 2/3 (2.5 + 2/3 Ni/Pt) | 4 (5 Ni/Pt) |

These figures exclude secondary metals and slurry recovery, and assume dust smelts 1:1. A standard 2-C ore processed via acid + Atomic Forge therefore yields 8 ingots (10 nickel/platinum), while 2 raw items processed through the 2-C refinery can theoretically give 16 (20 nickel/platinum), with additional fluid and fluxite costs. Copper's 6-unit base makes these figures three times larger. These high finite yields already arise from the pre-unification Oritech recipes and its Create-clump compatibility; unification is not a new multiplicative stage.

### Neo Vitae: fragment processing

| Process | Input | Output |
|---|---|---|
| Athanor with cutting fluids | 1 R | 3 F on the standard raw route |
| Crafting | 3 F | 1 C (was 2 whole clumps) |
| Athanor with resonator | 1 F | 1 V + 50% chance of corrupted tiny dust |
| Alchemy Table, tier 3 | 2 F + 2 corrupted dust | 3 V (400 EV, 100 ticks per batch) |
| Athanor with cutting fluids | 1 V | 1 dust |

Standard raw-based yield: 3 ingots/raw with the ordinary route; 4.5 ingots/raw using corrupted alchemy (previously 6). From a custom 2-R ore, that is 6 or 9 ingots before any other bonuses. The Alchemy Table's old 1-fragment → 2-gravel recipes are removed for native and JAOPCA lines. Native direct ore entry and JAOPCA material-specific inputs, including recipes with Spiritus boost, are otherwise unchanged; direct ore yield is therefore not always identical to the raw-based numbers. The crafting shortcut is parity with Create raw crushing, rather than an additional multiplier.

### Spectrum and Thaumaturge

| Process | Input | Output |
|---|---|---|
| Spectrum Cinderhearth | R | 2 ingots |
| Spectrum Cinderhearth | C | 3 ingots |
| Spectrum Cinderhearth | W | 2 ingots |
| Spectrum Cinderhearth | G | 1.5 ingots expected |
| Spectrum Cinderhearth | Ore block | 4 ingots (12 copper) |
| Spectrum Cinderhearth | Thaumaturge cluster | 3 ingots |
| Thaumaturge crucible purification | Cluster + 10 metallum + 10 ordo | 3 ingots |

The custom Cinderhearth recipes require the late-game pure-resource advancement. There is only one crushed-metal Cinderhearth recipe and one industrial blast furnace recipe per material, now that clumps are unified. Native Spectrum pure-resource and related specialty lines remain separate. Thaumaturge's first-stage cluster creation retains its native/material-specific conditions.

## Nonmetal gem and mineral routes

**Lines (14):** diamond, emerald, coal, quartz, ruby, spinel, turquoise, Tropicraft azurite, eudialyte, zircon, Aether zanite, ambrosium, lapis, and redstone. Ruby includes Crossroads Ruby Ore, Nether Ruby Ore, Molten Ruby Ore and Jaden's Nether Expansion Soul Ruby Ore; Rubinated Blackstone remains excluded. Amber has a direct-output route described below. Uranium, Spectrum's native gemstones, and other unlisted materials are not part of this custom concentrate family.

### Amber (direct output)

Both Thaumaturge amber ores produce finished amber with no concentrate, fragment, gravel or purification stage. Native Fortune mining and the 10% Preserved Curiosity mining chance are unchanged.

| Method | Amber per ore | Preserved Curiosity chance |
|---|---:|---:|
| Smelting / blasting | 1 | — |
| Create Millstone | 2 | 5% |
| Create Crushing Wheels | 3 | 10% |
| Crossroads Mill | 2 | — |
| Crossroads Stamp Mill | 3 | — |
| Ender IO SAG Mill | 2 | 5% (base) |
| Oritech Grinder | 2 | — |
| Oritech Pulverizer | 3 | — |
| Neo Vitae Athanor (cutting fluids) | 3 | 5% |
| Spectrum Anvil Crushing | 2 | — |
| Spectrum Cinderhearth | 3 | 10% |

Each chance roll awards at most one Preserved Curiosity before machine-specific modifiers. The Cinderhearth retains its late-game pure-resource advancement requirement. Amber cannot be processed further for increased extraction yield.

### Shared concentrate routes

Every ordinary eligible ore block produces one gem concentrate via Create crushing, Crossroads stamping, Oritech grinding, Neo Vitae Athanor cutting, or Spectrum anvil crushing. The concentrate is a distinct item from metallic C and may be finished by any of the following routes. Output is normalized to ordinary gems; lapis and redstone receive **4x** the listed primary amounts. Fractional yields are expectations or batch ratios, not fractional item stacks.

| Mod | Process | Input | Ordinary gems | Lapis/redstone |
|---|---|---|---:|---:|
| Create | Millstone | Ore | 2.5 | 10 |
| Create | Crush → wash | Concentrate | 3 | 12 |
| Crossroads | Mill | Ore | 2 | 8 |
| Crossroads | Stamp → cleanse | Concentrate | 3 | 12 |
| Ender IO | SAG mill | Ore | 2 | 8 |
| Oritech | Pulverizer | Ore | 2 | 8 |
| Oritech | Grind → dry centrifuge | Concentrate | 3 | 12 |
| Oritech | Grind → water centrifuge | Concentrate | 3 | 12 |
| Oritech | Grind → acid centrifuge | Concentrate | 4 | 16 |
| Neo Vitae | Cut → resonate | Concentrate | 3 | 12 |
| Neo Vitae | Alchemy Table | 2 concentrates + 2 corrupted dust | 7 per batch (3.5 each) | 28 per batch (14 each) |
| Thaumaturge | Crucible purification | Ore or quartz cluster | 3 | 12 |
| Spectrum | Cinderhearth, direct | Ore | 3 | 12* |
| Spectrum | Cinderhearth, concentrate | Concentrate | 4 | 16 |

\* Spectrum's native redstone Cinderhearth recipe is retained (4 + 50% chance of 1 extra redstone, plus possible glowstone). Its direct coal recipe is now 3 coal plus the original 2% diamond chance, instead of 4 coal, so making a concentrate improves the primary yield. Spectrum Blackslag and native pure-resource processing remain separate. Thaumaturge quartz uses a cluster as the purification catalyst rather than ore directly.

Secondary benefits:

* Create washing: 25% chance of gravel (soul sand for ruby/quartz); crushing also sometimes produces XP.
* Crossroads mill: sand or soul sand.
* Oritech dry: one sand; water: two clay balls; acid: 250 mB mineral slurry. Water and dry are alternative finishes with the same primary yield, not consecutive stages.
* Neo Vitae resonator: 50% chance of corrupted tiny dust. Alchemy costs 400 EV and 100 ticks per batch, preserving the previous resource/time cost per concentrate while reducing its yield.
* Ender IO retains the secondary coal/diamond/cobblestone chances specified in the script; any native grinding-ball effects are separate from the listed base result.

### Fortune and rough gemstones

| Hand-mined input | Concentrate recipe | Maximum ordinary finish |
|---|---|---:|
| Rough diamond | 3 whole rough diamonds | 4 diamonds |
| Rough emerald | 3 whole rough emeralds | 4 emeralds |
| Rough lazurite | 8 whole rough lazurite | 16 lapis |
| Rough cinnabar | 4 whole rough cinnabar | 16 redstone |

Concentrates do not accept finished gems or individual rough shards. Basic polishing is still available at the standard rate; the new 3-rough diamond/emerald batch breaks even on 3-gem finishes and gains a gem on the strongest finishes. Ore-block processing and Fortune mining remain distinct entry points.

## Processing item unification

Dusts of the same material use a single preferred item. In particular, starmetal keeps JAOPCA dust, and iron, copper, gold, tin, nickel, platinum, zinc, lapis and uranium keep Neo Vitae dust where registered. Palladium keeps its Galosphere dust. Other duplicate dusts, crushed raw metal variants, and equivalent Thaumaturge clusters are redirected to the preferred registered form without changing recipe quantities. Neo Vitae's unused parallel fragment/gravel forms are retired where the canonical JAOPCA or gem-concentrate line replaces them. Amber has no fragment, gravel or dust processing stage.

Retired items remain registered (Neo Vitae generates materials at startup), but are hidden in EMI and removed from their processing recipes and shared tags. No migration recipes are provided. Small dusts and distinct processing stages are not interchangeable. Spectrum amethyst powder (two powder per shard) is kept separate from Neo Vitae amethyst dust. Neo Vitae coal and quartz dust smelting is removed rather than inherited by the unified dust, because Ender IO can produce extra dust from finished coal or quartz.

## Duplication safeguards and verification

* Shared crushed metal never feeds a recipe that returns more crushed metal of the same material. Crossroads cleansing now advances C to W rather than C to 2 C. Duplicate crushed/clump blast and Cinderhearth finishes are removed.
* Neo Vitae fragments assemble 3:1 into C, and alchemy advances F to V; finished dust and ingots do not re-enter the custom ore multiplication stages.
* Whole rough gem inputs are distinct from polished outputs, and all concentrate finishers consume concentrates rather than finished gems. Legacy clumps have no migration recipe or intended production recipe. Small clumps never act as whole clumps.
* Inspected installed mod JAR recipes and tags for direct reverse conversions and old whole-clump references. Tested the custom scripts with the installed Rhino version, native recipe JSON and mocked JAOPCA recipes, including repeated script execution. This is a static/mocked audit, not a substitute for launching the full pack and checking loaded recipes, particularly dynamically generated compatibility recipes, EMI visibility and actual recipe matching.

Source: `kubejs/server_scripts/ore_processing/metals.js`, `gems.js`, `polishing.js` and the installed mod recipe JSON. The scripts, not this document, are authoritative if a mod update changes native behavior.
