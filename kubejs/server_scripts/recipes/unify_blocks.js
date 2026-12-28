// priority: 80

// -----------------
// Building block standardization
// -----------------

// Use this script as a source for Reliable Replacer settings

// Building blocks
const buildingBlocks = [
    // Stone
    'cataclysm:stone_pillar', // Use Some More Blocks stone pillar
    /cataclysm:stone_tile/, // Use Some More Blocks stone tile

    // Cobblestone
    /caverns_and_chasms:cobblestone_brick/, // Use No Man's Land cobble brick
    /caverns_and_chasms:mossy_cobblestone_brick/,

    // Andesite
    /caverns_and_chasms:andesite_brick/, // Use Some More Blocks andesite brick
    /create:cut_andesite_brick/,
    /subterrous:polished_andesite_brick/,
    'caverns_and_chasms:andesite_pillar', // Use Some More Blocks andesite pillar
    'create:andesite_pillar',
    'subterrous:andesite_pillar',
    'create:cut_andesite', // Use Some More Blocks smooth andesite
    'create:cut_andesite_stairs',
    'create:cut_andesite_slab',
    'create:cut_andesite_wall',

    // Diorite
    /caverns_and_chasms:diorite_brick/, // Use Some More Blocks diorite brick
    /create:cut_diorite_brick/,
    /subterrous:polished_diorite_brick/,
    'caverns_and_chasms:diorite_pillar', // Use Some More Blocks diorite pillar
    'create:diorite_pillar',
    'subterrous:diorite_pillar',
    'create:cut_diorite', // Use Some More Blocks smooth diorite
    'create:cut_diorite_stairs',
    'create:cut_diorite_slab',
    'create:cut_diorite_wall',

    // Granite
    /caverns_and_chasms:granite_brick/, // Use Some More Blocks granite brick
    /create:cut_granite_brick/,
    /subterrous:polished_granite_brick/,
    'caverns_and_chasms:granite_pillar', // Use Some More Blocks granite pillar
    'create:granite_pillar',
    'subterrous:granite_pillar',
    'create:cut_granite', // Use Some More Blocks smooth granite
    'create:cut_granite_stairs',
    'create:cut_granite_slab',
    'create:cut_granite_wall',

    // Dripstone
    /caverns_and_chasms:dripstone_brick/, // Use Some More Blocks dripstone brick
    'architects_palette:dripstone_pillar', // Use Some More Blocks dripstone pillar
    'create:dripstone_pillar',
    /caverns_and_chasms:polished_dripstone/, // Use Some More Blocks polished dripstone
    /create:.*_cut_dripstone/,

    // Tuff
    'architects_palette:tuff_bricks', // Use Vanilla Backport tuff brick
    'architects_palette:tuff_brick_slab',
    'architects_palette:tuff_brick_vertical_slab',
    'architects_palette:tuff_brick_stairs',
    'architects_palette:tuff_brick_wall',
    'create:cut_tuff_bricks',
    'create:cut_tuff_brick_stairs',
    'create:cut_tuff_brick_slab',
    'create:cut_tuff_brick_wall',
    'architects_palette:tuff_pillar', // Use Some More Blocks tuff pillar
    'create:tuff_pillar',
    /create:polished_cut_tuff/, // Use Vanilla Backport polished tuff
    /caverns_and_chasms:.*tuff/,

    // Calcite
    'architects_palette:calcite_bricks', // Use Some More Blocks and Spectrum calcite brick
    'architects_palette:calcite_brick_slab',
    'architects_palette:calcite_brick_stairs',
    'architects_palette:calcite_brick_wall',
    'create:cut_calcite_bricks',
    'create:cut_calcite_brick_stairs',
    'create:cut_calcite_brick_slab',
    'create:cut_calcite_brick_wall',
    'architects_palette:calcite_pillar', // Use Spectrum calcite pillar
    'somemoreblocks:calcite_pillar',
    'create:calcite_pillar',
    'create:polished_cut_calcite', // Use Spectrum polished calcite
    'create:polished_cut_calcite_stairs',
    'create:polished_cut_calcite_slab',
    'create:polished_cut_calcite_wall',
    /somemoreblocks:polished_calcite/,
    /caverns_and_chasms:.*calcite/,

    // Basalt
    /dndecor:.*basalt_brick/, // Use Some More Blocks and Spectrum basalt brick
    /netherexp:polished_basalt_brick/, 
    /architects_palette:.*basalt_tile/, // Use Spectrum basalt tile
    'dndecor:basalt_pillar', // Use Spectrum basalt pillar
    /somemoreblocks:polished_basalt/,
    /caverns_and_chasms:.*basalt/, // Use Spectrum smooth basalt blocks

    // Blackstone
    'architects_palette:twisting_blackstone_bricks', // Use Jaden's Nether Expansion twisted/weeping brick
    'architects_palette:weeping_blackstone_bricks',
    'cataclysm:blackstone_pillar', // Use Some More Blocks blackstone pillar
    'dndecor:blackstone_pillar',
    'netherexp:polished_blackstone_pillar',

    // End stone
    'architects_palette:chiseled_end_stone_bricks', // Use Some More Blocks chiseled end stone brick
    'cataclysm:chiseled_end_stone_bricks',
    'architects_palette:cracked_end_stone_bricks', // Use Some More Blocks cracked end stone brick
    'cataclysm:end_stone_pillar', // Use Some More Blocks end stone pillar
    'cataclysm:polished_end_stone', // Use Some More Blocks polished end stone
    'cataclysm:polished_end_stone_slab',
    'cataclysm:polished_end_stone_stairs',

    // Deepslate
    'create:deepslate_pillar', // Use Some More Blocks deepslate pillar

    // Amethyst
    /galosphere:amethyst_brick/, // Use Design & Decor and Spectrum amethyst brick
    /somemoreblocks:.*amethyst/,
    'galosphere:chiseled_amethyst', // Use Spectrum chiseled amethyst
    'subterrous:chiseled_amethyst',
    'dndecor:amethyst_pillar', // Use Spectrum amethyst pillar
    /caverns_and_chasms:cut_amethyst/, // Use Design & Decor cut amethyst
    /subterrous:cut_amethyst/,

    // Packed ice
    'architects_palette:polished_packed_ice', // Use Some More Blocks polished ice
    'architects_palette:polished_packed_ice_slab', 
    'architects_palette:polished_packed_ice_stairs', 
    'architects_palette:packed_ice_pillar', // Use Some More Blocks packed ice pillar

    // Lapis
    /caverns_and_chasms:lapis_brick/, // Use Some More Blocks lapis brick
    'caverns_and_chasms:lapis_pillar', // Use Some More Blocks lapis pillar

    // Nether brick
    'netherexp:nether_brick_pillar', // Use Some More Blocks nether brick pillar

    // Quartz
    'netherexp:cracked_quartz_bricks', // Use Some More Blocks cracked quartz bricks

    // Shingles
    /somemoreblocks.*shingles/, // Use Arts and Crafts shingles

    // Mud
    'somemoreblocks:cracked_mud_bricks', // Use Better Archaeology cracked mud bricks

    // Spruce boards
    'dawnoftimebuilder:spruce_boards', // Use Architects Palette spruce boards
    'dawnoftimebuilder:spruce_boards_plate',
    'dawnoftimebuilder:spruce_boards_slab',
    'dawnoftimebuilder:spruce_boards_stairs',

    // Bookshelves
    'nomansland:acacia_bookshelf', // Use Quark/Every Compat bookshelves
    'nomansland:bamboo_bookshelf',
    'nomansland:birch_bookshelf',
    'nomansland:cherry_bookshelf',
    'nomansland:crimson_bookshelf',
    'nomansland:dark_oak_bookshelf',
    'nomansland:jungle_bookshelf',
    'nomansland:mangrove_bookshelf',
    'nomansland:rootwood_bookshelf',
    'nomansland:spruce_bookshelf',
    'nomansland:virid_bookshelf',
    'nomansland:warped_bookshelf',

    // Chocolate brick (use Create Confectionery version)
    /neapolitan:.*chocolate_brick/
]

// Add other hidden blocks to this list
const blocksToHide = [
    // Natural blocks with no recipes:
    // - Use Buzzier Bees buttercup over Friends and Foes version
    // - Use No Mans Land cattail over Some More Blocks cattail and Tropicraft reeds
    // - Use Spectrum clover over Some More Blocks version
    // - Use Nethers Delight fungus colonies over Some More Blocks version
    // - Remove Some More Blocks tall fungus colonies and all mushroom colonies
    // - Use No Mans Land duckweed over Tropicraft version
    // - Use Weavers Paradise wild cotton over Fauna and Orchestra wild cotton
    // - Use No Mans Land reeds over Some More Blocks version
    // - Use Some More Blocks beachgrass over No Mans Land and Upgrade Aquatic versions
    // - Use No Mans Land barrel cactus over Some More Blocks tiny cactus

    'friendsandfoes:buttercup',
    'somemoreblocks:cattail',
    'tropicraft:reeds',
    'somemoreblocks:clover',
    /somemoreblocks:.*colony/,
    'tropicraft:duckweed',
    'somemoreblocks:reeds',
    'vinery:apple_bag',
    'caverns_and_chasms:rotten_flesh_block',
    'caverns_and_chasms:amethyst_block',
    'architects_palette:charcoal_block',
    'tropicraft:mangrove_planks',
    'tropicraft:mangrove_stairs',
    'tropicraft:mangrove_slab',
    'tropicraft:mangrove_fence',
    'tropicraft:mangrove_fence_gate',
    'tropicraft:mangrove_door',
    'tropicraft:mangrove_trapdoor',
    'tropicraft:mangrove_button',
    'tropicraft:mangrove_pressure_plate',
    'tropicraft:mangrove_sign',
    'create:copper_bars',
    /caverns_and_chasms:.*copper_bars/,
    /caverns_and_chasms:.*copper_chain/,
    /caverns_and_chasms:.*copper_golem/,
    /caverns_and_chasms:.*copper_lantern/,
    /caverns_and_chasms:.*lightning_rod/,
    /friendsandfoes:.*lightning_rod/,
    'tfmg:sulfur',
    'spelunkery:sulfur_block',
    'darkerdepths:amber_block',
    'darkerdepths:amber',
    'moresnifferflowers:amber_shard',
    'spelunkery:rock_salt_block',
    'spelunkery:rock_salt_stairs',
    'spelunkery:rock_salt_slab',
    'spelunkery:rock_salt_wall',
    'caverns_and_chasms:flint_block',
    'essentials:fertile_soil',
    'upgrade_aquatic:beachgrass',
    'decorative_blocks:brazier',
    'decorative_blocks:soul_brazier',
    'dndesires:inverse_gearshift',
    'dndesires:omni_gearbox',
    'dndesires:fluid_hatch',
    'etcetera:light_bulb',
    'etcetera:tinted_light_bulb',
    'beautify:lamp_light_bulb',
    'netherexp:soul_candle'
].concat(buildingBlocks)

ServerEvents.tags('item', event => {
    event.add('perpendicular:removed', blocksToHide)
    //event.add('c:hidden_from_recipe_viewers', blocksToHide)
});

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

    // Storage blocks
    const storageBlockRecipes = [
        // Use NML apple crate
        'vinery:apple_bag',
        'vinery:apples',

        // Use Architects Palette flesh block
        'caverns_and_chasms:rotten_flesh_block',
        'caverns_and_chasms:rotten_flesh',

        // Use Spectrum amethyst block
        'caverns_and_chasms:amethyst_block',
        'caverns_and_chasms:amethyst_from_amethyst_block',

        // Use Caverns & Chasms charcoal block
        'architects_palette:charcoal_block',
        'architects_palette:smoking/charcoal_block_from_logs_that_burn_smoking',
        'architects_palette:charcoal'
    ]

    storageBlockRecipes.forEach(recipe => event.remove({ id: recipe }));
    event.remove({ output: buildingBlocks });

    // Vanilla mangrove blocks from Tropicraft mangrove
    event.replaceOutput({ output: 'tropicraft:mangrove_planks' }, 'tropicraft:mangrove_planks', 'minecraft:mangrove_planks')
    event.replaceOutput({ output: 'tropicraft:mangrove_stairs' }, 'tropicraft:mangrove_stairs', 'minecraft:mangrove_stairs')
    event.replaceOutput({ output: 'tropicraft:mangrove_slab' }, 'tropicraft:mangrove_slab', 'minecraft:mangrove_slab')
    event.replaceOutput({ output: 'tropicraft:mangrove_fence' }, 'tropicraft:mangrove_fence', 'minecraft:mangrove_fence')
    event.replaceOutput({ output: 'tropicraft:mangrove_fence_gate' }, 'tropicraft:mangrove_fence_gate', 'minecraft:mangrove_fence_gate')
    event.replaceOutput({ output: 'tropicraft:mangrove_door' }, 'tropicraft:mangrove_door', 'minecraft:mangrove_door')
    event.replaceOutput({ output: 'tropicraft:mangrove_trapdoor' }, 'tropicraft:mangrove_trapdoor', 'minecraft:mangrove_trapdoor')
    event.replaceOutput({ output: 'tropicraft:mangrove_button' }, 'tropicraft:mangrove_button', 'minecraft:mangrove_button')
    event.replaceOutput({ output: 'tropicraft:mangrove_pressure_plate' }, 'tropicraft:mangrove_pressure_plate', 'minecraft:mangrove_pressure_plate')
    event.replaceOutput({ output: 'tropicraft:mangrove_sign' }, 'tropicraft:mangrove_sign', 'minecraft:mangrove_sign')
    event.replaceInput({ id: 'tropicraft:mangrove_boardwalk' }, 'tropicraft:mangrove_slab', 'minecraft:mangrove_slab')

    // Copper blocks (use Vanilla Backport versions)
    event.remove({ id: 'create:copper_bars_from_ingots_copper_stonecutting'})
    event.remove({ id: /caverns_and_chasms:.*copper_bars/ })
    event.remove({ id: /caverns_and_chasms:.*copper_chain/ })
    event.remove({ id: /caverns_and_chasms:.*copper_golem/ })
    event.remove({ id: /caverns_and_chasms:.*copper_lantern/ })
    event.remove({ id: /caverns_and_chasms:.*lightning_rod/ })
    event.remove({ id: /friendsandfoes:.*lightning_rod/ })

    // Sulfur (use Vanilla Backport sulfur block, TFMG sulfur dust)
    event.remove({ id: 'tfmg:crushing/sulfur' })
    event.remove({ id: 'spelunkery:sulfur_block' })
    event.remove({ id: 'spelunkery:sulfur_from_block' })
    shaped2x2('minecraft:sulfur', '#c:dusts/sulfur', 'sulfur_block')
    event.shapeless('4x tfmg:sulfur_dust', 'minecraft:sulfur').id('perpendicular:crafting/sulfur_from_block')

    // Amber (use Thaumaturge's amber and amber block, keep More Sniffer Flowers amber block as "raw amber")
    event.replaceInput({ id: 'thaumaturge:amber_brick' }, 'thaumaturge:amber_block', '#c:storage_blocks/amber')
    event.replaceInput({ id: 'darkerdepths:void_soul_requiem' }, 'darkerdepths:amber_block', '#c:storage_blocks/amber')
    event.replaceInput({ id: 'darkerdepths:void_soul_torch' }, 'darkerdepths:amber', 'thaumaturge:amber')
    event.replaceInput({ id: 'darkerdepths:porous_petrified_log' }, 'darkerdepths:amber', 'thaumaturge:amber')
    event.remove({ id: 'darkerdepths:amber' })
    event.remove({ id: 'darkerdepths:amber_block' })
    event.replaceInput({ id: 'moresnifferflowers:aroma_armor_trim_smithing_template_from_trim_crafting' }, 'moresnifferflowers:amber_shard', 'thaumaturge:curio_preserved')
    event.remove({ id: 'moresnifferflowers:amber_mosaic' })
    event.shaped('moresnifferflowers:amber_mosaic', [' A ', 'A A', ' A '], { A: 'thaumaturge:amber' }).id('perpendicular:crafting/amber_mosaic')

    // Salt blocks
    const saltBlockRecipes = [
        'spelunkery:rock_salt_block',
        'spelunkery:rock_salt_stairs',
        'spelunkery:rock_salt_stairs_from_stonecutting',
        'spelunkery:rock_salt_slab',
        'spelunkery:rock_salt_slab_from_stonecutting',
        'spelunkery:rock_salt_wall',
        'spelunkery:rock_salt_wall_from_stonecutting',
    ]
    saltBlockRecipes.forEach(recipe => event.remove({ id: recipe }));
    event.replaceInput({}, 'spelunkery:rock_salt_block', '#perpendicular:rock_salt_blocks')

    // Flint blocks (use Supplementaries version for storage and Architects Palette for building)
    event.remove({ id: 'caverns_and_chasms:flint_block' })

    // Fertile soil (use Farmers Delight rich soil)
    event.remove({ id: 'essentials:fertile_soil' })

    // Beach grass (use Some More Blocks version)
    event.replaceInput({ id: 'upgrade_aquatic:beachgrass_thatch' }, 'upgrade_aquatic:beachgrass', 'somemoreblocks:dune_grass')

    // Braziers (use Caverns and Chasms versions)
    event.remove({ id: 'decorative_blocks:brazier'})
    event.remove({ id: 'decorative_blocks:soul_brazier'})

    // Inverse gearshift (use Create Connected version)
    event.remove({ id: 'dndesires:crafting/inverse_gearshift'})

    // 6-way gearbox (use Create Connected version)
    event.remove({ id: 'dndesires:crafting/omni_gearbox'})

    // Fluid hatch (use Dragons+ version)
    event.remove({ id: 'dndesires:crafting/fluid_hatch'})

    // Light bulb (use TFMG version)
    event.remove({ id: 'etcetera:light_bulb'})
    event.remove({ id: 'etcetera:tinted_light_bulb'})
    event.remove({ id: 'beautify:lamp_light_bulb'})

    // Soul candle (use Buzzier Bees version)
    event.remove({ id: 'netherexp:soul_candle'})
    event.replaceInput({ id: 'netherexp:soul_skeleton_skull_candle' }, 'netherexp:soul_candle', 'buzzier_bees:soul_candle')
});
