// priority: 90

// Wrenches (prioritize wrenches with special abilities)
const wrenches = [
    // Block modification - covered by various other mods
    // Keep the Essentials, PNC, Create, and Oritech wrenches
    'ae2:certus_quartz_wrench',
    'ae2:nether_quartz_wrench',
    'enderio:yeta_wrench',
    // Block rotation - covered by Supplementaries
    'etcetera:wrench'
]

// Copper equipment (use Vanilla Backport versions)
const copperEquipment = [
    'caverns_and_chasms:copper_helmet',
    'caverns_and_chasms:copper_chestplate',
    'caverns_and_chasms:copper_leggings',
    'caverns_and_chasms:copper_boots',
    'caverns_and_chasms:copper_shovel',
    'caverns_and_chasms:copper_pickaxe',
    'caverns_and_chasms:copper_axe',
    'caverns_and_chasms:copper_hoe',
    'caverns_and_chasms:copper_sword',
    'caverns_and_chasms:copper_horse_armor'
]

// Silver equipment (use Oreganized versions)
const silverEquipment = [
    'silver_helmet',
    'silver_chestplate',
    'silver_leggings',
    'silver_boots',
    'silver_shovel',
    'silver_pickaxe',
    'silver_axe',
    'silver_hoe',
    'silver_sword'
]

// Add other hidden items to this list
const itemsToHide = [
    'ratatouille:salt',
    'ae2:silicon',
    'oritech:silicon',
    'oritech:raw_silicon',
    'tfmg:silicon_ingot',
    'tfmg:plastic_sheet',
    'oritech:plastic_sheet',
    'createaddition:biomass',
    'ratatouille:compost_mass',
    'subterrous:citrine_block',
    'subterrous:citrine_shard',
    /subterrous:cut_citrine/,
    'subterrous:chiseled_citrine',
    'subterrous:budding_citrine',
    /subterrous:.*citrine_bud/,
    'subterrous:citrine_cluster',
    'subterrous:citrine_rose',
    'upgrade_aquatic:prismarine_rod',
    'enderio:powdered_ender_pearl',
    'etcetera:cotton_seeds',
    'etcetera:cotton_flower',
    'faunaandorchestra:cotton_seeds',
    'faunaandorchestra:cotton',
    'tfmg:slag',
    'naturalist:cooked_egg',
    'create:wheat_flour',
    'create:dough',
    'neapolitan:chocolate_bar',
    'createaddition:chocolate_cake',
    'createaddition:cake_base',
    'ratatouille:cocoa_powder',
    'ratatouille:cocoa_butter',
    'dndesires:strawberry_milkshake',
    'dndesires:chocolate_milkshake',
    'mynethersdelight:slices_of_bread',
    'mynethersdelight:toasts',
    'neapolitan:milk_bottle',
    'productivebees:milk_bottle',
    'rusticdelight:pancake',
    'dungeonsdelight:amethyst_rock_candy',
    'nomansland:cooked_venison',
    'buzzier_bees:honey_apple',
    'farmersrespite:wild_coffee_bush',
    'farmersrespite:coffee_beans',
    'farmersrespite:coffee_beans_sack',
    'farmersrespite:coffee_berries',
    'caverns_and_chasms:depth_gauge',
    'railways:jukeboxcart',
    'beautify:rope',
    'darkerdepths:rope',
    'farmersdelight:rope',
    'createaddition:capacitor',
    'pneumaticcraft:capacitor',
    'pneumaticcraft:transistor'
].concat(
    wrenches,
    copperEquipment,
    silverEquipment.map(item => `caverns_and_chasms:${item}`)
)

ServerEvents.tags('item', event => {
    event.add('perpendicular:removed', itemsToHide)
    //event.add('c:hidden_from_recipe_viewers', itemsToHide)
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

    // -----------------
    // Redundant recipe removal
    // -----------------

    // Remove cheaper piston recipe
    event.remove({ id: 'essentials:piston' });

    // Vanilla foods (tags remove the need for these extra recipes)
    const vanillaFoodRecipes = [
        'farmersdelight:cake_from_milk_bottle',
        'naturalist:cake',
        'neapolitan:cake',
        'caverns_and_chasms:cake',
        'aether:moa_egg_cake',
        'aether:skyroot_milk_bucket_cake',
        'aether:skyroot_milk_bucket_moa_egg_cake',
        'vanillabackport:cake',
        'aether:moa_egg_pumpkin_pie',
        'naturalist:pumpkin_pie',
        'vanillabackport:pumpkin_pie'
    ]
    vanillaFoodRecipes.forEach(recipe => event.remove({ id: recipe }));

    // Remove Crafts and Additions netherrack recipe
    // Dreams & Desires adds at least two other ways to farm netherrack
    event.remove({ id: 'createaddition:mixing/netherrack' })
    
    // -----------------
    // General materials
    // -----------------

    // Salt (prioritize Spelunkery version)
    // Crossroads salt is hardcoded into the boiler recipe so we'll make them interchangable using #c:dusts/salt
    event.replaceOutput({ id: 'ratatouille:mixing/salt_from_boil' }, 'ratatouille:salt', 'spelunkery:rock_salt');
    replaceEverywhere('spelunkery:rock_salt', 'galosphere:pink_salt_shard')
    event.replaceInput({ id: 'galosphere:cured_membrane' }, 'galosphere:pink_salt_shard', '#c:dusts/salt')
    event.remove({ id: 'spelunkery:leather' }) // Use salt for jerky instead
    event.replaceInput({ id: 'galosphere:salted_jerky' }, 'galosphere:pink_salt_shard', '#c:dusts/salt');
    event.recipes.enderio.sag_milling([
        '2x spelunkery:salt', SagMillOutput.of('spelunkery:salt', 0.75)
    ], 'galosphere:pink_salt_shard', 2400).id('perpendicular:sag_milling/salt')

    // Silicon (use EnderIO version)
    replaceEverywhere('ae2:silicon', 'enderio:silicon')

    event.remove({ id: 'spectrum:mod_integration/ae2/cinderhearth/silicon_from_rock_crystal' })
    event.recipes.spectrum.cinderhearth('24x enderio:silicon', 'spectrum:rock_crystal', 1200, 1)
        .requiredAdvancement('spectrum:hidden/collect_rock_crystal')
        .id('perpendicular:cinderhearth/silicon_from_rock_crystal')

    event.remove({ id: 'spectrum:mod_integration/ae2/cinderhearth/silicon' })
    event.recipes.spectrum.cinderhearth('3x enderio:silicon', { item: 'ae2:certus_quartz_dust' }, 200, 1)
        .id('perpendicular:cinderhearth/silicon')

    event.remove({ id: 'oritech:crafting/alloy/rawsilicon' })
    event.remove({ id: 'oritech:silicon_blockblock' })
    event.remove({ id: 'oritech:silicon_blockblockinv' })
    event.remove({ id: 'oritech:silicon_from_smelting_raw_silicon' })
    event.remove({ id: 'oritech:refinery/siliconwashing' })
    // Oritech uses { fluid, amount } for tagged inputs and concrete fluid outputs.
    event.recipes.oritech.refinery('4x enderio:silicon', Ingredient.of('#minecraft:sand'), 160, { fluid: '#perpendicular:liquid_silicon', amount: 1000 }).id('perpendicular:refinery/silicon_washing')

    // Printed silicon (use AE2 version)
    event.replaceInput({}, 'tfmg:silicon_ingot', 'ae2:printed_silicon')
    event.remove({ id: 'tfmg:casting/silicon' })
    event.recipes.tfmg.casting(Fluid.sizedIngredientOf('#perpendicular:liquid_silicon', 90), 'ae2:printed_silicon', 200).id('perpendicular:casting/printed_silicon')
    event.remove({ id: 'oritech:centrifuge/fluid/siliconwafers' })
    event.recipes.oritech.centrifuge_fluid('4x ae2:printed_silicon', 'oritech:carbon_fibre_strands', 100, { fluid: '#perpendicular:liquid_silicon', amount: 1000 }).id('perpendicular:centrifuge/printed_silicon')
    event.remove({ id: 'oritech:atomicforge/wafer' })
    event.recipes.oritech.atomic_forge('ae2:printed_silicon', ['#c:carbon_fibre', '#c:silicon', '#c:silicon'], 5).id('perpendicular:atomic_forge/printed_silicon_from_silicon')
    event.remove({ id: 'oritech:atomicforge/advcomputer' })
    event.recipes.oritech.atomic_forge('oritech:advanced_computing_engine', ['oritech:processing_unit', 'ae2:printed_silicon', 'ae2:printed_silicon'], 5).id('perpendicular:atomic_forge/printed_silicon')

    // Plastic sheets (use PNC version)
    // Replace TFMG plastic sheets
    replaceEverywhere('tfmg:plastic_sheet', 'pneumaticcraft:plastic')
    event.remove({ id: 'tfmg:vat/plastic_from_ethylene' })
    event.recipes.tfmg.vat(Fluid.sizedIngredientOf('tfmg:ethylene', 200), Fluid.of('pneumaticcraft:plastic', 1000), 30)
        .heatLevel(2)
        .machines(['tfmg:mixer'])
        .id('perpendicular:vat/plastic_from_ethylene')
    event.remove({ id: 'tfmg:vat/plastic_from_propylene' })
    event.recipes.tfmg.vat(Fluid.sizedIngredientOf('tfmg:propylene', 200), Fluid.of('pneumaticcraft:plastic', 1000), 30)
        .heatLevel(2)
        .machines(['tfmg:mixer'])
        .id('perpendicular:vat/plastic_from_propylene')
    event.remove({ id: 'tfmg:casting/plastic_sheet' })
    event.recipes.tfmg.casting(Fluid.sizedIngredientOf('pneumaticcraft:plastic', 1000), 'pneumaticcraft:plastic', 30).id('perpendicular:casting/plastic')

    // Replace Oritech plastic sheets
    event.remove({ id: 'oritech:plastic_blockblock' })
    event.remove({ id: 'oritech:plastic_blockblockinv' })
    event.replaceOutput({ output: 'oritech:plastic_sheet' }, 'oritech:plastic_sheet', 'pneumaticcraft:plastic')
    event.remove({ id: 'oritech:cooler/compat/pneumaticcraft/plastic' })
    event.recipes.oritech.cooler('pneumaticcraft:plastic', [], 200, { fluid: 'pneumaticcraft:plastic', amount: 1000 }).id('perpendicular:cooler/plastic')

    event.remove({ id: 'oritech:centrifuge/fluid/plasticoil' })
    /* Disabling this recipe as it's a lot cheaper than the TFMG and PNC alternatives
    event.recipes.oritech.centrifuge_fluid('pneumaticcraft:plastic', 'oritech:raw_biopolymer', 120, { fluid: 'minecraft:water', amount: 500 })
        .id('perpendicular:centrifuge_fluid/plastic_from_raw_biopolymer')
    */
    event.remove({ id: 'oritech:centrifuge/fluid/plasticoilbetter' })
    event.recipes.oritech.centrifuge_fluid('2x pneumaticcraft:plastic', 'oritech:raw_biopolymer', 120, { fluid: 'oritech:still_mineral_slurry', amount: 250 })
        .id('perpendicular:centrifuge_fluid/plastic_from_raw_biopolymer_with_slurry')

    event.remove({ id: 'oritech:centrifuge/fluid/plasticbio' })
    event.recipes.oritech.centrifuge_fluid('2x pneumaticcraft:plastic', 'oritech:polymer_resin', 40, { fluid: 'minecraft:water', amount: 500 })
        .id('perpendicular:centrifuge_fluid/plastic_from_polymer_resin')
    event.remove({ id: 'oritech:centrifuge/fluid/plasticbiobetter' })
    event.recipes.oritech.centrifuge_fluid('4x pneumaticcraft:plastic', 'oritech:polymer_resin', 40, { fluid: 'oritech:still_mineral_slurry', amount: 250 })
        .id('perpendicular:centrifuge_fluid/plastic_from_polymer_resin_with_slurry')
    

    // Biomass (use Oritech version)
    replaceEverywhere('createaddition:biomass', 'oritech:biomass')

    event.remove({id: 'ratatouille:composting/composting'})
    event.recipes.ratatouille.composting(
        [
            Fluid.of('ratatouille:compost_residue_fluid', 60),
            Fluid.of('ratatouille:compost_tea', 30),
            Fluid.of('ratatouille:bio_gas', 10)
        ],
        'oritech:biomass'
    ).time(200).id('perpendicular:composting/composting')

    event.remove({id: 'ratatouille:squeezing/compost_from_melon'})
    event.recipes.ratatouille.squeezing('9x oritech:biomass', 'minecraft:melon').time(200).id('perpendicular:squeezing/compost_from_melon')

    event.remove({id: 'ratatouille:squeezing/compost_2to1'})
    event.recipes.ratatouille.squeezing({ id: 'oritech:biomass', chance: 0.5 }, '#ratatouille:compostable_items_2to1').time(200).id('perpendicular:squeezing/compost_2to1')

    event.remove({id: 'ratatouille:squeezing/compost_1to1'})
    event.recipes.ratatouille.squeezing('oritech:biomass', '#ratatouille:compostable_items_1to1').time(200).id('perpendicular:squeezing/compost_1to1')

    event.remove({id: 'ratatouille:squeezing/compost_1to4'})
    event.recipes.ratatouille.squeezing('4x oritech:biomass', '#ratatouille:compostable_items_1to4').time(200).id('perpendicular:squeezing/compost_1to4')

    event.remove({id: 'ratatouille:squeezing/compost_4to1'})
    event.recipes.ratatouille.squeezing({ id: 'oritech:biomass', chance: 0.25 }, '#ratatouille:compostable_items_4to1').time(200).id('perpendicular:squeezing/compost_4to1')

    // Citrine (use Spectrum version)
    event.remove({ id: 'subterrous:citrine_block' });
    event.remove({ id: /subterrous:cut_citrine/ });
    event.remove({ id: /subterrous:chiseled_citrine/ });
    event.replaceInput({id: 'subterrous:lucent_glass'}, 'subterrous:citrine_shard', 'spectrum:citrine_shard')
    event.replaceInput({id: 'subterrous:citrine_torch'}, 'subterrous:citrine_shard', 'spectrum:citrine_shard')
    event.replaceInput({id: 'subterrous:calibrated_daylight_detector'}, 'subterrous:citrine_shard', 'spectrum:citrine_shard')
    event.shaped('subterrous:ametrine_block', ['AB', 'BA'], { A: 'minecraft:amethyst_shard', B: 'spectrum:citrine_shard' }).id('perpendicular:crafting/ametrine_block')
    event.remove({ id: 'subterrous:cut_ametrine_checker_cut' });
    event.replaceInput({id: 'subterrous:cut_ametrine_checker'}, 'subterrous:citrine_block', 'spectrum:citrine_block')

    // Prismarine rods (tridents now exclusively use prismarine alloy)
    event.remove({id: 'upgrade_aquatic:prismarine_rod'})
    event.replaceInput({id: 'upgrade_aquatic:prismarine_rod_bundle'}, 'upgrade_aquatic:prismarine_rod', 'create_aquatic_ambitions:prismarine_alloy_rod')
    event.replaceOutput({id: 'upgrade_aquatic:prismarine_rod_from_prismarine_rod_bundle'}, 'upgrade_aquatic:prismarine_rod', 'create_aquatic_ambitions:prismarine_alloy_rod')

    // Ender pearl dust (use AE2 version)
    event.remove({id: 'oritech:centrifuge/compat/enderio/endericcompound'})
    event.remove({id: 'enderio:sag_milling/ender_pearl'})
    event.replaceInput({id: 'enderio:enderios'}, 'enderio:powdered_ender_pearl', '#c:dusts/ender_pearl')
    event.recipes.enderio.sag_milling('ae2:ender_dust', Ingredient.of("#c:ender_pearls"), 2400).id('perpendicular:sag_milling/ender_dust')

    // Cotton (use Weavers Paradise version)
    event.replaceInput({mod: 'etcetera'}, 'etcetera:cotton_flower', 'weaversparadise:raw_cotton')
    event.replaceInput({input: 'faunaandorchestra:cotton'}, 'faunaandorchestra:cotton', 'weaversparadise:raw_cotton')

    // Slag (use Crossroads version)
    replaceEverywhere('tfmg:slag', 'crossroads:slag')
    event.remove({id: 'tfmg:crushing/slag_block'})
    event.recipes.create.crushing(['2x crossroads:slag', CreateItem.of('crossroads:slag', 0.3)], 'tfmg:slag_block').id('perpendicular:crushing/slag_block')

    // -----------------
    // Foods
    // -----------------

    // Fried eggs (use Farmers Delight version)
    const friedEggRecipes = [
        'naturalist:cooked_egg_from_campfire_cooking',
        'naturalist:cooked_egg_from_smoking',
        'naturalist:cooked_egg'
    ]
    friedEggRecipes.forEach(recipe => event.remove({ id: recipe }));

    // Flour (use PNC version)
    replaceEverywhere('create:wheat_flour', 'pneumaticcraft:wheat_flour')

    const flourRecipes = [
        'enderio:sag_milling/wheat',
        'enderio:alloy_smelting/cookie'
    ]
    flourRecipes.forEach(recipe => event.remove({ id: recipe }));

    event.recipes.enderio.sag_milling(['pneumaticcraft:wheat_flour', SagMillOutput.of('minecraft:wheat_seeds', 0.2)], '#c:crops/wheat', 2400).id('perpendicular:sag_milling/flour')
    event.recipes.enderio.alloy_smelting('8x minecraft:cookie', ['pneumaticcraft:wheat_flour', 'minecraft:cocoa_beans'], 2000, 0.3).id('perpendicular:alloy_smelting/cookie')

    // Create Confectionery recipes don't have KubeJS support
    // Gingerdough and honey candy recipes changed individually through datapacks

    // Dough (use Farmers Delight version)
    const doughRecipes = [
        'minecraft:farmersdelight.dough', //What even is this?
        'enderio:smelting/create/smelting/bread',
        'farmersdelight:wheat_dough',
        'oritech:centrifuge/fluid/compact/create/dough',
        'ratatouille:composting/more_dough',
        'toomanyrecipeviewers:ratatouille/composting/more_dough',
    ]
    doughRecipes.forEach(recipe => event.remove({ id: recipe }));
    
    event.replaceOutput({}, 'create:dough', 'farmersdelight:wheat_dough')
    event.replaceInput({}, 'create:dough', '#c:foods/dough')

    event.recipes.ratatouille.composting(
        ['3x farmersdelight:wheat_dough'],
        [
            '#c:foods/dough',
            'pneumaticcraft:wheat_flour',
            { type: 'neoforge:single', fluid: 'minecraft:water', amount: 100 }
        ]
    ).time(200).id('perpendicular:composting/wheat_dough')

    // Chocolate (use Create version)
    // Neapolitan's chocolate bricks handled in the unify_blocks file
    event.replaceOutput({id: 'neapolitan:chocolate_bar_from_chocolate_block'}, 'neapolitan:chocolate_bar', 'create:bar_of_chocolate')
    event.replaceInput({id: 'neapolitan:chocolate_block'}, 'neapolitan:chocolate_bar', 'create:bar_of_chocolate')
    event.remove({id: 'neapolitan:chocolate_strawberries'})
    event.recipes.create.filling('neapolitan:chocolate_strawberries', [Fluid.of('create:chocolate', 250), 'neapolitan:strawberries']).id('perpendicular:filling/chocolate_strawberries')
    event.replaceInput({id: 'neapolitan:vanilla_chocolate_fingers'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')
    event.replaceInput({id: 'neapolitan:mint_chocolate'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')
    event.replaceInput({id: 'neapolitan:chocolate_cake'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')
    event.replaceInput({id: 'neapolitan:chocolate_spider_eye'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')
    event.replaceInput({id: 'neapolitan:chocolate_ice_cream'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')
    event.replaceInput({id: 'neapolitan:neapolitan_ice_cream'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')
    event.replaceInput({id: 'neapolitan:neapolitan_ice_cream_from_vanilla_ice_cream'}, 'neapolitan:chocolate_bar', '#supplementaries:chocolate_bars')

    // Chocolate cake (use Neapolitan version)
    event.remove({id: 'createaddition:filling/chocolate_cake'})
    event.recipes.create.filling('neapolitan:chocolate_cake', [Fluid.of('create:chocolate', 250), 'createaddition:cake_base_baked']).id('perpendicular:filling/chocolate_cake')

    // Cake base (use Ratatouille version)
    replaceEverywhere('createaddition:cake_base', 'ratatouille:cake_base')

    // Cocoa powder (use Create Confectionery version)
    event.replaceOutput({id: 'ratatouille:milling/cocoa_powder'}, 'ratatouille:cocoa_powder', 'create_confectionery:cocoa_powder')

    // Cocoa butter (use Create Confectionery version)
    event.replaceOutput({id: 'ratatouille:mixing/cocoa_press'}, 'ratatouille:cocoa_butter', 'create_confectionery:cocoa_butter')
    event.replaceInput({id: 'ratatouille:mixing/chocolate'}, 'ratatouille:cocoa_butter', 'create_confectionery:cocoa_butter')

    // Milkshakes (use Neapolitan version)
    event.replaceOutput({id: 'dndesires:filling/strawberry'}, 'dndesires:strawberry_milkshake', 'neapolitan:strawberry_milkshake')
    event.replaceOutput({id: 'dndesires:emptying/strawberry'}, 'dndesires:strawberry_milkshake', 'neapolitan:strawberry_milkshake')
    event.replaceOutput({id: 'dndesires:filling/chocolate'}, 'dndesires:chocolate_milkshake', 'neapolitan:chocolate_milkshake')
    event.replaceOutput({id: 'dndesires:emptying/chocolate'}, 'dndesires:chocolate_milkshake', 'neapolitan:chocolate_milkshake')

    // Sliced bread (use Some Assembly Required version)
    event.replaceOutput({output: 'mynethersdelight:slices_of_bread'}, 'mynethersdelight:slices_of_bread', 'someassemblyrequired:bread_slice')

    // Toast (use Some Assembly Required version)
    event.remove({ output: 'mynethersdelight:toasts' })

    // Milk bottles (use Farmers Delight version)
    const milkBottleRecipes = [
        'productivebees:milk_bucket',
        'neapolitan:milk_bottle',
        'neapolitan:milk_bucket',
        'neapolitan:milk/milk_bottles_from_bucket',
        'neapolitan:milk/milk_bucket_from_bottles',
        'create:filling/compat/neapolitan/milk_bottle',
        'brewinandchewin:filling/create/milk_bottle',
        'productivebees:bottler/milk_bottle',
    ]
    milkBottleRecipes.forEach(recipe => event.remove({ id: recipe }));

    event.shapeless('4x farmersdelight:milk_bottle', ['minecraft:milk_bucket', '4x minecraft:glass_bottle']).replaceIngredient('minecraft:milk_bucket', 'minecraft:bucket').id('perpendicular:crafting/milk_bottles_from_bucket');
    event.shapeless('minecraft:milk_bucket', ['minecraft:bucket', '4x farmersdelight:milk_bottle']).replaceIngredient('farmersdelight:milk_bottle', 'minecraft:glass_bottle').id('perpendicular:crafting/milk_bucket_from_bottles');

    // Pancakes (use Supplementaries version)
    replaceEverywhere('rusticdelight:pancake', 'supplementaries:pancake')
    event.remove({id: 'nomansland:integration/farmersdelight/pancake'})
    event.remove({ id: 'rusticdelight:cutting/pancakes' })
    event.recipes.farmersdelight.cutting('rusticdelight:pancakes', '#c:tools/knife', ['6x supplementaries:pancake', 'minecraft:bowl']).id('perpendicular:cutting/pancakes')

    // Amethyst rock candy (use Spectrum version)
    event.remove({id: 'dungeonsdelight:amethyst_rock_candy'})

    // Venison
    event.replaceInput({id: 'nomansland:seared_venison'}, 'nomansland:cooked_venison', 'naturalist:cooked_venison')

    // Honeyed apple (use No Mans Land version)
    event.remove({ id: 'buzzier_bees:honey_apple' })

    // Coffee (use Rustic Delight and Tropicraft versions)
    // Farmers Respite coffee bushes should be disabled by the biome tag script
    event.remove('farmersrespite:coffee_beans_from_coffee_beans_sack')
    event.remove('farmersrespite:coffee_beans_sack_from_coffee_beans')
    event.remove('farmersrespite:cutting/coffee_beans_from_coffee_berries')
    event.recipes.farmersdelight.cutting('tropicraft:coffee_berry', '#c:tools/knife', 'tropicraft:raw_coffee_bean').id('perpendicular:cutting/coffee_berry')
    event.remove('farmersrespite:brewing/gamblers_tea')
    event.recipes.farmersrespite.brewing(
        { fluid: 'farmersrespite:gamblers_tea', count: 1000 },
        { fluid: 'minecraft:water', count: 1000 },
        ['tropicraft:coffee_berry', 'minecraft:glow_berries'],
        300,
        0.7
    ).id('perpendicular:brewing/gamblers_tea')

    // -----------------
    // Equipment
    // -----------------

    event.remove({ output: wrenches })
    event.replaceInput({ id: 'ae2:tools/network_tool' }, '#ae2:quartz_wrench', 'supplementaries:wrench');

    copperEquipment.forEach(recipe => event.remove({ id: recipe }));

    // Netherite equipment (use Vanilla Backport versions)
    event.remove({ id: 'caverns_and_chasms:netherite_horse_armor_smithing' });

    // Something (Almost Unified? a built-in override from Oreganized or C&C?) seems to be removing the Oreganized recipes. We will undo that
    silverEquipment.forEach(item => event.replaceOutput({ id: `caverns_and_chasms:${item}` }, `caverns_and_chasms:${item}`, `oreganized:${item}`));

    // Altimeter (use Spelunkery version)
    event.remove({ id: 'caverns_and_chasms:depth_gauge' });

    // -----------------
    // Other items
    // -----------------

    // Minecart with Jukebox (use Etched version)
    event.remove({ id: 'railways:jukeboxcart' });

    // Rope (use Supplementaries version)
    event.remove({ id: 'beautify:rope' })
    event.replaceInput({ id: 'beautify:hanging_pot' }, 'beautify:rope', 'supplementaries:rope')
    event.remove({ id: 'darkerdepths:rope' })
    replaceEverywhere('farmersdelight:rope', 'supplementaries:rope')

    // Capacitor (use TFMG version)
    event.remove({ id: 'createaddition:crafting/capacitor_1' });
    event.remove({ id: 'createaddition:crafting/capacitor_2' });
    event.replaceInput({mod: 'createaddition'}, 'createaddition:capacitor', 'tfmg:capacitor')

    event.replaceInput({ input: 'pneumaticcraft:capacitor' }, 'pneumaticcraft:capacitor', 'tfmg:capacitor')
    event.remove({id: 'pneumaticcraft:pressure_chamber/capacitor'})
    event.recipes.pneumaticcraft.pressure_chamber(['tfmg:capacitor'], [
        { tag: 'pneumaticcraft:wiring', count: 2 },
        { tag: 'c:slimeballs', count: 1 },
        { item: 'pneumaticcraft:plastic', count: 1 }
    ], 1.0).id('perpendicular:pressure_chamber/capacitor')

    // Transistor (use TFMG version)
    event.replaceInput({ input: 'pneumaticcraft:transistor' }, 'pneumaticcraft:transistor', 'tfmg:transistor')
    event.remove({id: 'pneumaticcraft:pressure_chamber/transistor'})
    event.recipes.pneumaticcraft.pressure_chamber(['tfmg:transistor'], [
        { tag: 'pneumaticcraft:wiring', count: 3 },
        { tag: 'c:dusts/redstone', count: 1 },
        { item: 'pneumaticcraft:plastic', count: 1 }
    ], 1.0).id('perpendicular:pressure_chamber/transistor')

    // Butterfly net (use Fauna and Orchestra version)
    // Actually this is useful for other Naturalist mobs even if the butterflies are disabled
    //event.remove({ id: 'naturalist:capture net' });
});
