// priority: 90
ServerEvents.recipes(event => {
    function shaped2x2(output, input, recipeID) {
        event.shaped(output, ['AA', 'AA'], { A: input }).id(`perpendicular:crafting/${recipeID}`);
    };

    function shaped3x3(output, input, recipeID) {
        event.shaped(output, ['AAA', 'AAA', 'AAA'], { A: input }).id(`perpendicular:crafting/${recipeID}`);
    };

    function donut(output, input, recipeID) {
        event.shaped(output, ['AAA', 'A A', 'AAA'], { A: input }).id(`perpendicular:crafting/${recipeID}`);
    };

    function bordered(output, wrap, center, recipeID) {
        event.shaped(output, ['AAA', 'ABA', 'AAA'], { A: wrap, B: center }).id(`perpendicular:crafting/${recipeID}`);
    };

    function replaceEverywhere(from, to) {
        event.replaceInput({}, from, to)
        event.replaceOutput({}, from, to)
    };


    // -----------------
    // Progression gates for powerful mods (nothing too crazy)
    // -----------------

    // Gate Flux Networks behind steel
    event.remove({ id: 'fluxnetworks:flux_block' });
    event.shaped('fluxnetworks:flux_block', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'fluxnetworks:flux_dust',
        B: 'fluxnetworks:flux_core',
        C: Ingredient.of(['#c:plates/steel', '#c:ingots/steel']) //'#forge:plates/steel' // forge: is now c: for tags.
    }).id('perpendicular:crafting/flux_block');

    // Gate Immersive Aircraft behind Create components
    event.remove({ id: 'immersive_aircraft:sail' })
    event.replaceInput({input: 'immersive_aircraft:sail'}, 'immersive_aircraft:sail', 'simulated:white_symmetric_sail')
    event.replaceInput({ id: 'immersive_aircraft:engine' }, 'minecraft:blast_furnace', 'simulated:engine_assembly');
    event.remove({ id: 'immersive_aircraft:propeller' })
    event.replaceInput({input: 'immersive_aircraft:propeller'}, 'immersive_aircraft:propeller', 'create:propeller');
    event.replaceInput({id: 'immersive_aircraft:gyroscope'}, 'minecraft:compass', 'simulated:gyroscopic_mechanism');

    // -----------------
    // Gate flight items behind Aetherium Alloy
    // -----------------

    // Flight/gliding methods not included:
    // Immersive Aircraft
    // Mounts: Aether moas, phyg, flying cow; Better Horses glidewing harness
    // Aether valkyrie armor (very short duration)
    // Crossroads whirligig (vertical ascent only)
    // Localized flight/gliding methods (e.g., Soaring Skies ritual, table of elevation)
    // Levitation effect-applying items (e.g., Staff of Levity)

    // Neo Vitae flight flask
    // Keep the guidebook's original recipe ID. Combinations retain this duration.
    const flightRecipeId = 'neovitae:flask/suspended_to_flight'
    event.remove({id: flightRecipeId})
    event.recipes.neovitae.flask_effect_transform(
        [{effect: 'neovitae:flight', duration: 1200}],
        ['neovitae:combinational_catalyst'],
        ['neovitae:suspended', 'minecraft:levitation'],
        1000, 200, 1
    ).id(flightRecipeId)
    const flightUpgrades = [
        'length_flight',
        'length_average_flight',
        'potency_flight',
        'potency_average_flight'
    ]
    flightUpgrades.forEach(id => event.remove({id: `neovitae:flask/${id}`}))


    // Elytra variants: Crossroads propelled wingpack, Oritech boosted elytra
    // Nerfed by Elytra Tuning mod

    // Oritech jetpacks
    // Less powerful than the flight augment but also less expensive

    // Oritech flight augment
    // This is the crafting gate; the research is gated separately behind 2 ∀ Essence
    // This is the most expensive flight item because it is permanent once applied

    // Quantum armor flight card
    // The quantum armor is gated separately behind ∀ Essence

    // Neo Vitae tome of unbounded flight

    // -----------------
    // Gate teleportation items behind Stabilized Rift
    // -----------------
    
    // Teleportation items not included:
    // Time rewinding items (Crossroads time rewinder, Rewind effect)
    // Crossroads stargate (used as a base item for the Rift; allowing it earlier because it's more complicated to use than the other options)
    // Short-range teleportation (e.g., staff of traveling, traversal wand)
    // Ender pearls (stasis chambers still possible)

    // Dimensional Doors
    // Oak door is the exception, since it doesn't create a pocket dimension

    // AE2 spatial storage

    // Spectrum ender splice
    // A high price to pay for a consumable item, but it can be used anywhere so it's very powerful
    // By the time you can craft this, you'll also be able to make it last longer with Unbreaking and work cross-dimensionally with Resonance
    
    // Astral sorcery gateways
    // Make 2 of them so they can connect

    // Neo Vitae teleposer
    // Make 2 of them so they can connect

    // Teleposer
    // Make 2 of them so they can connect

    // Oritech teleport augment
    // This is the crafting gate; the research is gated separately

    // -----------------
    // Gate general endgame items behind ∀ Essence
    // -----------------

    // Quantum Armor
    // Even un-upgraded, quantum armor has more armor toughness than any other gear in the pack
    // Also makes for a good endgame goal

    // Tome of Deus Sanguinis
    // Grants up to 90% damage reduction when fully upgraded

    // Oritech research
    // The augments are permanent and very powerful. Fully unlocking the research will be the most expensive thing in the modpack for a reason
    // We won't require essence for researching every augment, just those that gate the most powerful ones

    // Flash Steps (large speed boost)
    // Hyper Mining Speed
    // Reactive Plating (+6 armor)
    // Luck (boosts all loot tables)
    // Portal (return to the enhancement table anytime)
    // Weapon Reach

    // -----------------
    // Miscellaneous Oritech augments
    // -----------------

    // Since the augments make Oritech super powerful, we will require items from other mods even before we hit the endgame gates


    // -----------------
    // Shared ingredients for specific functions
    // -----------------

    // Prickly can for voiding
    event.replaceInput({id: 'ae2:materials/cardvoid'}, 'ae2:calculation_processor', 'etcetera:prickly_can')
    event.replaceInput({id: 'sophisticatedbackpacks:void_upgrade'}, '#c:ender_pearls', 'etcetera:prickly_can')
    event.remove({id: 'functionalstorage:void_upgrade'})
    event.shapeless('functionalstorage:void_upgrade', ['etcetera:prickly_can', '#functionalstorage:drawer']).id('perpendicular:crafting/void_upgrade');
    // neo vitae void sigil

    // Magnets for magnet-like items
    event.replaceInput({ id: 'enderio:vacuum_chest' }, 'enderio:pulsating_crystal', '#perpendicular:magnets')
    event.replaceInput({ id: 'simulated:redstone_magnet' }, 'create:copper_sheet', '#perpendicular:magnets')
    event.replaceInput({ id: 'pneumaticcraft:magnet_upgrade' }, '#pneumaticcraft:plastic_sheets', '#perpendicular:magnets')
    event.replaceInput({ id: 'ae2wtlib:magnet_card' }, 'ae2:annihilation_plane', '#perpendicular:magnets')
    event.remove({ id: 'sophisticatedbackpacks:magnet_upgrade' })
    event.shapeless('sophisticatedbackpacks:magnet_upgrade', ['sophisticatedbackpacks:pickup_upgrade', '#perpendicular:magnets']).id('perpendicular:crafting/magnet_upgrade');
    event.remove({ id: 'sophisticatedbackpacks:advanced_magnet_upgrade' })
    event.shapeless('sophisticatedbackpacks:advanced_magnet_upgrade', ['sophisticatedbackpacks:advanced_pickup_upgrade', '#perpendicular:magnets']).id('perpendicular:crafting/advanced_magnet_upgrade');
    event.remove({ id: 'advanced_ae:magnet_card' })
    event.shaped('advanced_ae:magnet_card', ['ABA', 'CDC', 'CCC'], { A: 'advanced_ae:quantum_alloy', B: '#perpendicular:magnets', C: 'minecraft:iron_block', D: 'advanced_ae:quantum_upgrade_base' }).id('perpendicular:crafting/advanced_magnet_card')
    // neo vitae magnetism sigil

    // SFM water tank for infinite water sources
    event.replaceInput({id: 'extendedae:water_cell'}, 'minecraft:water_bucket', 'sfm:water_tank')
    //event.remove({id: 'neovitae:alchemytable/reagent_water'})
    //event.recipes.neovitae.alchemytable('neovitae:reagent_water', 'extendedae:water_cell', 300, 200, 1).id('perpendicular:alchemytable/reagent_water')
    event.remove({id: 'functionalstorage:water_generator_upgrade'})
    event.shapeless('functionalstorage:water_generator_upgrade', ['sfm:water_tank', '#functionalstorage:drawer']).id('perpendicular:crafting/water_generator_upgrade');

    // Thermal lagging for insulation
    event.replaceInput({id: 'crossroads:heat_sink'}, 'minecraft:iron_bars', 'pneumaticcraft:thermal_lagging')
    event.replaceInput({id: 'oritech:crafting/condenser'}, '#c:glass_blocks', 'pneumaticcraft:thermal_lagging')

    // Rope for rope-like items
    event.replaceInput({ id: 'create:crafting:kinetics/rope_pulley' }, '#minecraft:wool', 'supplementaries:rope')
    event.remove({ id: 'simulated:rope_coupling' })
    event.shaped('simulated:rope_coupling', ['ABA'], { A: 'minecraft:iron_nugget', B: 'supplementaries:rope' }).id('perpendicular:crafting/rope_coupling')
    event.shaped('3x supplementaries:rope', [' A ', ' A ', ' A '], { A: 'spelunkery:tangle_roots' }).id('perpendicular:crafting/rope_from_roots')

    // Dice for RNG-based items
    event.replaceInput({id: 'quark:automation:crafting/redstone_randomizer'}, 'minecraft:prismarine_crystals', 'etcetera:dice')


    // -----------------
    // Interchangeable materials
    // -----------------

    // Memory essence from items
    event.recipes.create.mixing(Fluid.of('pneumaticcraft:memory_essence', 540), 'create:experience_block').heated().id(`perpendicular:mixing/memory_essence_from_experience_block`)

    // Memory essence from other XP fluids
    event.recipes.create.mixing(Fluid.of('pneumaticcraft:memory_essence', 100), Fluid.of('sophisticatedcore:xp_still', 100)).id(`perpendicular:mixing/memory_essence_from_sophisticatedcore`)
    event.recipes.create.mixing(Fluid.of('pneumaticcraft:memory_essence', 100), Fluid.of('neovitae:liquified_experience_source', 100)).id(`perpendicular:mixing/memory_essence_from_neovitae`)

    // Convert TFMG asphalt to Dreams & Desires asphalt.
    event.shapeless('dndesires:asphalt', 'tfmg:asphalt').id('perpendicular:crafting/asphalt_conversion');

    // Allow TFMG rubber for Etcetera recipes
    event.replaceInput({ id: 'etcetera:rubber_button' }, 'etcetera:rubber', '#perpendicular:rubber')
    event.replaceInput({ id: 'etcetera:rubber_chicken' }, 'etcetera:rubber', '#perpendicular:rubber')
    event.replaceInput({ id: 'etcetera:redstone_wires' }, 'etcetera:rubber', '#perpendicular:rubber')
    event.replaceInput({ id: 'etcetera:rubber_block' }, 'etcetera:rubber', '#perpendicular:rubber')

    // Add more compatibility for alternative types of leather
    event.replaceInput({ not: { id: 'quark:building/crafting/compressed/bonded_leather' } }, 'minecraft:leather', '#c:leathers')

    // Allow the various trident crafting materials to work with each other
    event.remove({ id: 'bettertridents:trident' });
    event.remove({ id: 'upgrade_aquatic:trident' });
    event.remove({ id: 'friendsandfoes:trident' });
    event.remove({ id: 'create_aquatic_ambitions:crafting/materials/trident' });
    event.recipes.create.pressing('bettertridents:trident_fragment', Ingredient.of('#perpendicular:trident_tips'))
    event.shaped('minecraft:trident', [' AA', ' BA', 'B  '], { A: 'bettertridents:trident_fragment', B: 'create_aquatic_ambitions:prismarine_alloy_rod'}).id('perpendicular:crafting/trident')

    // Make tooth blocks craftable with any kind of tooth
    event.remove( {id: 'upgrade_aquatic:tooth_block' })
    event.remove( {id: 'upgrade_aquatic:thrasher_tooth' })
    event.remove( {id: 'upgrade_aquatic:tooth_bricks' })
    shaped3x3('upgrade_aquatic:tooth_block', '#perpendicular:teeth')
    event.replaceInput({id: 'upgrade_aquatic:tooth_door'}, 'upgrade_aquatic:thrasher_tooth', '#perpendicular:teeth')
    event.replaceInput({id: 'upgrade_aquatic:tooth_trapdoor'}, 'upgrade_aquatic:thrasher_tooth', '#perpendicular:teeth')
    event.replaceInput({id: 'upgrade_aquatic:tooth_lantern'}, 'upgrade_aquatic:thrasher_tooth', '#perpendicular:teeth')
    shaped2x2('4x upgrade_aquatic:tooth_bricks', 'upgrade_aquatic:tooth_block')
    event.stonecutting('upgrade_aquatic:tooth_bricks', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_bricks_from_block')
    event.stonecutting('upgrade_aquatic:tooth_brick_stairs', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_brick_stairs_from_block')
    event.stonecutting('2x upgrade_aquatic:tooth_brick_slab', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_brick_slab_from_block')
    event.stonecutting('upgrade_aquatic:tooth_brick_wall', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_brick_wall_from_block')
    event.stonecutting('upgrade_aquatic:chiseled_tooth_bricks', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/chiseled_tooth_bricks_from_block')
    event.stonecutting('upgrade_aquatic:tooth_tiles', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_tiles_from_block')
    event.stonecutting('upgrade_aquatic:tooth_stairs', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_stairs_from_block')
    event.stonecutting('2x upgrade_aquatic:tooth_slab', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_slab_from_block')
    event.stonecutting('upgrade_aquatic:tooth_wall', 'upgrade_aquatic:tooth_block').id('perpendicular:stonecutting/tooth_wall_from_block')

    // Make pearl blocks craftable with any kind of pearl
    event.replaceInput({id: 'the_beyond:pearl'}, 'the_beyond:pearl_bead', '#perpendicular:pearls')

    // Since Naturalist snails are gone, rework shellstone to use seashells
    event.replaceInput({ id: 'naturalist:shellstone' }, 'naturalist:snail_shell', '#perpendicular:seashells');


    // -----------------
    // Make modded gems more useful
    // -----------------


    // -----------------
    // Make modded ores more useful
    // -----------------


    // -----------------
    // Make miscellaneous items more useful
    // -----------------

    // Fur
    event.replaceInput({ id: 'naturalist:plush_bear' }, 'minecraft:string', 'naturalist:fur');

    // Strawberries
    event.replaceInput({ id: 'dndesires:mixing/strawberry' }, 'minecraft:sweet_berries', 'neapolitan:strawberries')

    // Bandages
    event.replaceInput({id: 'icys-better-horses:horse_medkit_gear'}, '#minecraft:wool', '#perpendicular:healing_bandages')

    // Ruby laser (removed in Rubinated Nether update)
    // event.shapeless('simulated:optical_sensor', ['create:brass_casing', 'rubinated_nether:ruby_laser']).id('perpendicular:crafting/optical_sensor');

    // Shell horn recipe for Captain Cornelia re-summoning
    event.shapeless('aquamirae:shell_horn', ['create_aquatic_ambitions:spiky_shell', 'takesapillage:ravager_horn', 'upgrade_aquatic:thrasher_tooth']).id('perpendicular:crafting/shell_horn');

    // Gravisand to unstable nacre
    event.shapeless('the_beyond:unstable_nacre', ['the_beyond:nacre', 'quark:gravisand']).id('perpendicular:crafting/unstable_nacre');

    // Fossil fuel to fossil stone
    event.shapeless('tfmg:fossilstone', ['netherexp:fossil_fuel', '#c:stones']).id('perpendicular:crafting/fossilstone');

    // Eye blocks
    event.remove({ id: 'neovitae:dungeon/dungeon_eye' });
    event.shapeless('neovitae:dungeon_eye', ['neovitae:dungeon_stone', 'minecraft:glowstone', 'netherman:eye_block']).id('perpendicular:crafting/dungeon_eye');
    event.remove({ id: 'neovitae:dungeon/dungeon_eye_c' });
    event.shapeless('neovitae:dungeon_eye_c', ['neovitae:dungeon_stone_c', 'minecraft:glowstone', 'netherman:eye_block']).id('perpendicular:crafting/dungeon_eye_c');
    event.remove({ id: 'neovitae:dungeon/dungeon_eye_d' });
    event.shapeless('neovitae:dungeon_eye_d', ['neovitae:dungeon_stone_d', 'minecraft:glowstone', 'netherman:eye_block']).id('perpendicular:crafting/dungeon_eye_d');
    event.remove({ id: 'neovitae:dungeon/dungeon_eye_st' });
    event.shapeless('neovitae:dungeon_eye_st', ['neovitae:dungeon_stone_st', 'minecraft:glowstone', 'netherman:eye_block']).id('perpendicular:crafting/dungeon_eye_st');
    event.remove({ id: 'neovitae:dungeon/dungeon_eye_v' });
    event.shapeless('neovitae:dungeon_eye_v', ['neovitae:dungeon_stone_v', 'minecraft:glowstone', 'netherman:eye_block']).id('perpendicular:crafting/dungeon_eye_v');
});
