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
        'create_aquatic_ambitions:spiky_shell',
        'block_factorys_bosses:kraken_tooth'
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

});
