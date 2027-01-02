// priority: 100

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
        'adorablehamsterpets:hamster_guide_book',
        'aether:book_of_lore',
        'ae2:guide',
        'aquamirae:logbook',
        'astralsorcery:tome',
        'essentials:guide_book',
        'ftbquests:book',
        'guided:guide_book',
        'icys-better-horses:stable_handbook',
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
});
