// priority: 150

// Reasons why something is commented out:
// <M-R> == A mod was removed/not in pack, And this line is not-longer applicable.
// <F-R> == Something that was from Forge, And is now something diffrent in Neoforge.

ServerEvents.tags('item', event => {

    // -----------------
    // Tags for custom recipes
    // -----------------

    // Rock salt blocks
    event.add('perpendicular:rock_salt_blocks', [
        'galosphere:pink_salt',
        'galosphere:rose_pink_salt',
        'galosphere:pastel_pink_salt'
    ]);

    // Rubber
    event.add('perpendicular:rubber', [
        'etcetera:rubber',
        'tfmg:rubber_sheet'
    ]);

    // Magnets
    event.add('perpendicular:magnets', [
        'neovitae:sigil_magnetism',
        'tfmg:magnet',
        'spelunkery:item_magnet',
        'enderio:electromagnet',
        'the_beyond:magnet'
    ]);

    // Trident materials
    event.add('perpendicular:trident_tips', [
        'upgrade_aquatic:thrasher_tooth',
        'friendsandfoes:barnacle_tooth',
        'create_aquatic_ambitions:spiky_shell'
    ]);

    // Teeth
    event.add('perpendicular:teeth', [
        'upgrade_aquatic:thrasher_tooth',
        'friendsandfoes:barnacle_tooth',
        'endermanoverhaul:enderman_tooth',
        'naturalist:tooth'
    ]);

    // Healing bandages
    event.add('perpendicular:healing_bandages', [
        'nomansland:medicinal_bandage',
        'pneumaticcraft:bandage'
    ]);

    // Pearls
    event.add('perpendicular:pearls', [
        'crittersandcompanions:pearl',
        'the_beyond:pearl_bead',
        'starcatcher:pearl',
        'tropicraft:white_pearl'
    ]);

    // Seashells
    event.add('perpendicular:seashells', [
        'minecraft:nautilus_shell',
        '#tropicraft:shells',
        'create_aquatic_ambitions:spiky_shell',
        'nomansland:seashells',
        'tropicraft:white_pearl'
    ]);


    /*
    // Limestone blocks <M-R>
    event.add('perpendicular:limestone_blocks', [
        //'alexscaves:limestone', //<M-R>
        'create:limestone',
        'quark:limestone',
        //'meadow:limestone' //<M-R>
    ]);
    */


    // -----------------
    // JAOPCA compat
    // -----------------

    const rawMaterials = [
        //['spectrum:raw_azurite', 'azurite'],
        ['spectrum:raw_malachite', 'malachite'],
        ['spectrum:raw_bloodstone', 'bloodstone'],
    ]

    rawMaterials.forEach(([id, type]) => {
        event.add('c:raw_materials', id)
        event.add(`c:raw_materials/${type}`, id)
    });

    // Ores
    const oreBlocks = [
        ['netherexp:fossil_fuel_ore', 'fossil_fuel'],
        ['netherexp:fossil_ore', 'fossil'],
        ['netherexp:silt_flint_ore', 'flint'],
        ['netherexp:soul_ruby_ore', 'ruby']
    ]

    // Dusts
    const dusts = [
        ['spelunkery:salt', 'salt'],
        ['crossroads:dust_salt', 'salt'],
        ['spectrum:amethyst_powder', 'amethyst'],
        ['spectrum:citrine_powder', 'citrine'],
        ['spectrum:topaz_powder', 'topaz'],
        ['spectrum:onyx_powder', 'onyx'],
        ['spectrum:moonstone_powder', 'moonstone']
    ]

    dusts.forEach(([id, type]) => {
        event.add('c:dusts', id)
        event.add(`c:dusts/${type}`, id)
    });

    // Gems
    const gems = [
        ['oritech:uranium_gem', 'uranium'],
        //['spectrum:citrine_shard', 'citrine'],
        //['spectrum:topaz_shard', 'topaz'],
        //['spectrum:onyx_shard', 'onyx'],
        //['spectrum:moonstone_shard', 'moonstone']
    ]

    gems.forEach(([id, type]) => {
        event.add('c:gems', id)
        event.add(`c:gems/${type}`, id)
    });

    // -----------------
    // General materials
    // -----------------

    // Plastic
    event.add('c:plates/plastic', 'pneumaticcraft:plastic');


    // -----------------
    // Foods
    // -----------------

    // Bread
    event.remove('c:foods/bread', 'mynethersdelight:slices_of_bread')
    event.add('c:foods/bread', 'someassemblyrequired:bread_slice')

    // Milk
    event.add('c:drinks/milk', 'aether:skyroot_milk_bucket');

    // Coffee
    event.add('c:crops/coffee', 'tropicraft:raw_coffee_bean')
    event.add('rusticdelight:coffee_ingredients', 'tropicraft:roasted_coffee_bean')

    // Pearls
    event.add('supplementaries:chocolate_bars', [
        'create_confectionery:bar_of_black_chocolate',
        'create_confectionery:bar_of_white_chocolate',
        'create_confectionery:bar_of_ruby_chocolate'
    ]);


    // -----------------
    // Equipment
    // -----------------

    // Knives
    event.add('c:tools/knife', [
        'aether:lightning_knife',
        'dungeonsdelight:zanite_knife',
        'dungeonsdelight:gravitite_knife'
    ]);


    // -----------------
    // Other items
    // -----------------
    
    // Cotton
    event.add('c:seeds', 'weaversparadise:cotton_seeds')
    event.add('c:seeds/cotton', 'weaversparadise:cotton_seeds')
    event.add('c:crops', 'weaversparadise:raw_cotton')
    event.add('c:crops/cotton', 'weaversparadise:raw_cotton')

    // Salt
    event.add('c:salts', 'crossroads:dust_salt')

    // Wax
    event.add('c:wax', 'productivebees:wax')

    // Stone blocks for the Quarry Bee
    event.add('productivebees:flowers/quarry', [
        'architects_palette:craterstone',
        'architects_palette:moonshale',
        'architects_palette:moonstone',
        'architects_palette:sunstone',
        'architects_palette:twisting_blackstone',
        'architects_palette:wardstone',
        'architects_palette:warpstone',
        'architects_palette:weeping_blackstone',
        'arts_and_crafts:black_soapstone',
        'arts_and_crafts:blue_soapstone',
        'arts_and_crafts:brown_soapstone',
        'arts_and_crafts:cyan_soapstone',
        'arts_and_crafts:gray_soapstone',
        'arts_and_crafts:green_soapstone',
        'arts_and_crafts:light_blue_soapstone',
        'arts_and_crafts:light_gray_soapstone',
        'arts_and_crafts:lime_soapstone',
        'arts_and_crafts:magenta_soapstone',
        'arts_and_crafts:orange_soapstone',
        'arts_and_crafts:pink_soapstone',
        'arts_and_crafts:purple_soapstone',
        'arts_and_crafts:red_soapstone',
        'arts_and_crafts:soapstone',
        'arts_and_crafts:white_soapstone',
        'arts_and_crafts:yellow_soapstone',
        'darkerdepths:arid_deepslate',
        'darkerdepths:aridrock',
        'darkerdepths:grimestone',
        'dawnoftimebuilder:marble',
        'dawnoftimebuilder:puuc_cobbled_limestone',
        'dawnoftimebuilder:puuc_limestone',
        'dndecor:dolomite',
        'dndecor:gabbro',
        'dndecor:weathered_limestone',
        'naturalist:shellstone',
        'netherexp:pale_soul_slate',
        'quark:black_corundum',
        'quark:blue_corundum',
        'quark:green_corundum',
        'quark:indigo_corundum',
        'quark:orange_corundum',
        'quark:red_corundum',
        'quark:soul_sandstone',
        'quark:violet_corundum',
        'quark:white_corundum',
        'quark:yellow_corundum',
        'subterrous:arkose',
        'the_beyond:gaussanite',
        'the_beyond:vilet',
        'the_beyond:zymote'
    ]);
    
    event.remove('productivebees:flowers/quarry', [
        'betterarchaeology:fossiliferous_dirt'
    ]);
});
