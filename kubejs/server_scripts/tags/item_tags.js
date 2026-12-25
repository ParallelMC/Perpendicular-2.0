// priority: 100

// Reasons why something is commented out:
// <M-R> == A mod was removed/not in pack, And this line is not-longer applicable.
// <F-R> == Something that was from Forge, And is now something diffrent in Neoforge.

ServerEvents.tags('item', event => {
    // Structure locators
    event.add('perpendicular:structure_locators', [
        'minecraft:ender_eye',
        'ae2:meteorite_compass',
        'aquamirae:echo_compass',
        'bosses_of_mass_destruction:blazing_eye',
        'bosses_of_mass_destruction:soul_star',
        'bosses_of_mass_destruction:void_lily',
        /cataclysm:.*eye/,
        'netherexp:sanctum_compass',
        'piglinproliferation:travelers_compass',
        'quark:soul_bead',
        'spectrum:mysterious_compass'
    ]);

    // Eccentric Tome books
    event.add('perpendicular:tomes', [
        'patchouli:guide_book',
        'aether:book_of_lore',
        'ae2:guide',
        'aquamirae:logbook',
        'astralsorcery:tome',
        'essentials:guide_book',
        'ftbquests:book',
        'guided:guide_book',
        'modonomicon:modonomicon',
        'moresnifferflowers:beroot_cook_book',
        'neovitae:guide_book',
        'pulsetech:datasheet',
        'spectrum:guidebook',
        'spectrum:imbrifer_cookbook',
        'spectrum:imperial_cookbook',
        'spectrum:melochites_cookbook_vol_1',
        'spectrum:melochites_cookbook_vol_2',
        'spectrum:brewers_handbook',
        'spectrum:poisoners_handbook',
        'starcatcher:starcatcher_guide',
        'thaumaturge:thaumonomicon'
    ]);

    // Morph-O-Tool wrench-like items
    event.add('perpendicular:morph_tools', [
        'advanced_ae:throughput_monitor_configurator',
        'ae2:memory_card',
        'ae2:network_tool',
        'astralsorcery:wand',
        'astralsorcery:linking_tool',
        'betterp2p:advanced_memory_card',
        'caverns_and_chasms:tuning_fork',
        'create:wrench',
        'crossroads:omnimeter',
        'essentials:circuit_wrench',
        'essentials:linking_tool',
        'essentials:wrench',
        'faunaandorchestra:baton',
        'faunaandorchestra:legendary_baton',
        'fluxnetworks:flux_configurator',
        'functionalstorage:configuration_tool',
        'functionalstorage:linking_tool',
        'immersive_furniture:mallet',
        'littletiles:wrench',
        'neovitae:node_router',
        'neovitae:ritual_reader',
        'oritech:wrench',
        'oritech:target_designator',
        'oritechthings:advanced_target_designator',
        'oritechthings:frame_placer',
        'pneumaticcraft:camo_applicator',
        'pneumaticcraft:logistics_configurator',
        'pneumaticcraft:pneumatic_wrench',
        'sfm:labelgun',
        'sfm:network_tool',
        'spectrum:paintbrush',
        'supplementaries:wrench',
        'tfmg:electricians_wrench',
        'tfmg:screwdriver',
        'thaumaturge:golem_bell',
        'tracks:suspension_key'
    ]);

    // Knives
    event.add('c:tools/knife', [
        'aether:lightning_knife',
        'dungeonsdelight:zanite_knife',
        'dungeonsdelight:gravitite_knife'
    ]);

    // Milk
    event.add('c:drinks/milk', [
        'aether:skyroot_milk_bucket'
    ]);

    // Rubber
    event.add('perpendicular:rubber', [
        'etcetera:rubber',
        'tfmg:rubber_sheet'
    ]);

    // Rubber
    event.add('perpendicular:magnets', [
        'neovitae:sigil_magnetism',
        'tfmg:magnet',
        'spelunkery:item_magnet',
        'enderio:electromagnet',
        'the_beyond:magnet'
    ]);

    // Plastic
    event.add('c:plates/plastic', [
        'pneumaticcraft:plastic'
    ]);

    // Salt
    event.add('c:dusts/salt', 'spelunkery:salt');

    // Rock salt blocks
    event.add('perpendicular:rock_salt_blocks', [
        'galosphere:pink_salt',
        'galosphere:rose_pink_salt',
        'galosphere:pastel_pink_salt'
    ]);

    // Amber
    event.add('c:storage_blocks/amber', [
        'moresnifferflowers:amber_block'
    ]);

    // Limestone blocks
    event.add('perpendicular:limestone_blocks', [
        //'alexscaves:limestone', //<M-R>
        'create:limestone',
        'quark:limestone',
        //'meadow:limestone' //<M-R>
    ]);

    // -----------------
    // Curios and accessories
    // -----------------

    // Add dedicated slot for wireless terminals
    const wirelessTerminals = [
        /ae2:wireless.*terminal/,
        'merequester:wireless_requester_terminal',
        /ae2wtlib:wireless.*terminal/,
        'extendedae:wireless_ex_pat',
        'advanced_ae:wireless_quantum_crafter_terminal'
    ]
    wirelessTerminals.forEach((entry) => {
        event.remove('curios:curio', entry)
        event.add('curios:wireless_terminal', entry)
    });

    // Restrict portable AE2 cells to the main inventory, for consistency with the AE2 addons
    event.remove('curios:curio', [
        /ae2:portable_item_cell/,
        /ae2:portable_fluid_cell/
    ]);

    // Allow glasses in both the face and head slots
    event.add('curios:face', [
        'advancedperipherals:smart_glasses',
        'advancedperipherals:smart_glasses_netherite',
        'create:goggles',
        'thaumaturge:goggles_revealing'
    ]);

    event.add('curios:head', [
        'spectrum:glow_vision_goggles'
    ]);

    // Restrict backpacks to the curios back slot
    event.remove('accessories:back', [
        /sophisticatedbackpacks:.*backpack/
    ]);

    // Add more options for the waist and talisman slots
    event.remove('curios:hands', 'netherman:chance_totem')
    event.remove('curios:ring', 'netherman:chance_totem')
    event.remove('curios:curio', 'pneumaticcraft:memory_stick')
    event.add('curios:belt', 'pneumaticcraft:memory_stick')
    event.add('curios:charm', 'pneumaticcraft:memory_stick')
    event.add('curios:waist', [
        'pneumaticcraft:memory_stick',
        'supplementaries:quiver',
        'supplementaries:key'
    ]);
    event.add('curios:talisman', [
        'pneumaticcraft:memory_stick',
        'minecraft:totem_of_undying',
        'friendsandfoes:totem_of_freezing',
        'friendsandfoes:totem_of_illusion',
        'netherman:chance_totem'
    ]);
});
