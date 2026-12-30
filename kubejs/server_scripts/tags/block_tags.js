// priority: 150

ServerEvents.tags('block', event => {

    // -----------------
    // JAOPCA compat
    // -----------------

    // Storage blocks
    const storageBlocks = [
        //['spectrum:polished_amethyst', 'amethyst'],
        //['spectrum:polished_citrine', 'citrine'],
        //['spectrum:polished_topaz', 'topaz'],
        //['spectrum:polished_onyx', 'onyx'],
        //['spectrum:polished_moonstone', 'moonstone'],
        ['ae2:fluix_block', 'fluix'],
        ['architects_palette:ender_pearl_block', 'ender_pearl'],
        ['tropicraft:azurite_block', 'azurite'],
        ['tropicraft:eudialyte_block', 'eudialyte'],
        ['tropicraft:manganese_block', 'manganese'],
        ['tropicraft:shaka_block', 'shaka'],
        ['tropicraft:zircon_block', 'zircon'],
        ['tropicraft:zirconium_block', 'zirconium']
    ]

    storageBlocks.forEach(([id, type]) => {
        event.add('c:storage_blocks', id)
        event.add(`c:storage_blocks/${type}`, id)
    });

    const rawMaterialBlocks = [
        ['etcetera:raw_bismuth_block', 'bismuth'],
        //['spectrum:raw_azurite_block', 'azurite'],
        ['subterrous:raw_wolfram_block', 'tungsten']
    ]

    rawMaterialBlocks.forEach(([id, type]) => {
        event.add('c:storage_blocks', id)
        event.add('c:storage_blocks/raw', id)
        event.add(`c:storage_blocks/raw_${type}`, id)
    });

    // Ores
    const oreBlocks = [
        ['netherexp:fossil_fuel_ore', 'fossil_fuel'],
        ['netherexp:fossil_ore', 'fossil'],
        ['netherexp:silt_flint_ore', 'flint'],
        ['netherexp:soul_ruby_ore', 'ruby']
    ]

    oreBlocks.forEach(([id, type]) => {
        event.add('c:ores', id)
        event.add(`c:ores/${type}`, id)
    });


    // -----------------
    // General mod compat
    // -----------------

    // Beacon bases
    event.add('minecraft:beacon_base_blocks', [
        'oritech:nickel_block',
        'oritech:platinum_block',
        'etcetera:bismuth_block',
        'netherdescent:pendorite_block',
        'jaopca:storage_blocks.starmetal',
        'rubinated_nether:ruby_block',
        'caverns_and_chasms:spinel_block',
        'tropicraft:azurite_block',
        'tropicraft:eudialyte_block',
        'tropicraft:zircon_block'
    ].filter(id => Item.exists(id)))

    // AE2 growth accelerator compat
    event.add('ae2:growth_acceleratable', 'opalescence:budding_opal');

    // Amber
    event.add('c:storage_blocks/amber', [
        'moresnifferflowers:amber_block'
    ]);

});
