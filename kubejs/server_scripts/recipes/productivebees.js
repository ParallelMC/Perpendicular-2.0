// priority: 10

ServerEvents.recipes(event => {
    // Recipes with a productivebees:bee_exists condition are skipped automatically.
    // This removes the remaining recipes that reference disabled bee types.
    const disabledBeeRecipes = [
        'productivebees:centrifuge/ae2/honeycomb_fluix',
        'productivebees:centrifuge/materials/honeycomb_silicon',
        'productivebees:centrifuge/fluids/honeycomb_chocolate',
        'productivebees:centrifuge/fluids/honeycomb_latex',
        'productivebees:centrifuge/fluids/honeycomb_tea',
        'productivebees:centrifuge/honeycomb_experience',
        'productivebees:centrifuge/honeycomb_experience_fluid',
        'productivebees:centrifuge/materials/honeycomb_plastic',
        'productivebees:centrifuge/pneumaticcraft/honeycomb_compressed_iron',
        'productivebees:create/mixing/create_enchantment_industry/honeycomb_super_experience',
        'productivebees:shaped/imperial_bee_spawn_egg_easy',
        'productivebees:tconstruct/honeycomb/brass',

        // Unavailable materials
        'productivebees:centrifuge/dusts/honeycomb_osmium',
        'productivebees:centrifuge/raw_materials/honeycomb_iridium',
        'productivebees:centrifuge/raw_materials/honeycomb_osmium',
        'productivebees:centrifuge/tconstruct/honeycomb_cobalt',
        'productivebees:item_conversion/reactors/ludicrite_bee',
        'productivebees:tconstruct/honeycomb/cobalt'
    ]

    disabledBeeRecipes.forEach(id => event.remove({ id: id }))

    // Replace Productive Bees honey with Create honey
    // replaceOutput only targets explicitly declared fluids, so this also handles implicit outputs
    event.forEachRecipe({ type: 'productivebees:centrifuge' }, recipe => {
        const original = recipe.originalJson || recipe.json
        if (!original.has('fluid')) {
            recipe.set('fluid', Fluid.sizedIngredientOf('create:honey', 100))
            return
        }

        const fluid = original.getAsJsonObject('fluid')
        if (fluid.has('fluid') && fluid.get('fluid').getAsString() === 'productivebees:honey') {
            const amount = fluid.has('amount') ? fluid.get('amount').getAsInt() : 1000
            // A zero amount is invalid for SizedFluidIngredient; PB's codec falls back to its 100 mB default in that case
            recipe.set('fluid', Fluid.sizedIngredientOf('create:honey', amount > 0 ? amount : 100))
        }
    })

    // Fix raw material outputs
    const materialCombFixes = [
        ['aluminum', 'aluminium', { item: 'tfmg:bauxite' }],
        ['bismuth', 'bismuth', { tag: 'c:raw_materials/bismuth' }]
    ]

    materialCombFixes.forEach(([bee, recipeName, material]) => {
        event.remove({ id: `productivebees:centrifuge/dusts/honeycomb_${recipeName}` })
        event.remove({ id: `productivebees:centrifuge/raw_materials/honeycomb_${recipeName}` })

        event.custom({
            type: 'productivebees:centrifuge',
            ingredient: {
                type: 'productivebees:component',
                components: { 'productivebees:bee_type': `productivebees:${bee}` },
                items: 'productivebees:configurable_honeycomb'
            },
            outputs: [
                { item: material, chance: 0.4 },
                { item: { item: 'productivebees:wax' } }
            ],
            fluid: { fluid: 'create:honey', amount: 100 }
        }).id(`productivebees:centrifuge/raw_materials/honeycomb_${recipeName}`)
    })

    // Add custom Tropicraft and Aether ore bees
    const replacedOreBeeRecipes = [
        'productivebees:bee_conversion/gems/zircon_bee',
        'productivebees:bee_produce/gems/zircon_bee',
        'productivebees:centrifuge/gems/honeycomb_zircon',
        'productivebees:bee_breeding/chemlib/manganese_bee',
        'productivebees:bee_produce/chemlib/manganese_bee',
        'productivebees:bee_produce/modern_industrialization/manganese_bee',
        'productivebees:centrifuge/modern_industrialization/honeycomb_manganese'
    ]
    replacedOreBeeRecipes.forEach(id => event.remove({ id: id }))

    // Create Tropicraft bees
    const tropicalOreBees = [
        ['azurite', 'lapis', 'tropicraft:azurite_block', 'tropicraft:azurite_gem', 0.5],
        ['eudialyte', 'redstone', 'tropicraft:eudialyte_block', 'tropicraft:eudialyte_gem', 0.5],
        ['zircon', 'diamond', 'tropicraft:zircon_block', 'tropicraft:zircon_gem', 0.5],
        ['manganese', 'iron', 'tropicraft:manganese_block', 'tropicraft:manganese_ore', 0.4],
        ['shaka', 'copper', 'tropicraft:shaka_block', 'tropicraft:shaka_ore', 0.4]
    ]

    // Create Aether bees using dungeon keys
    const aetherOreBees = [
        ['ambrosium', 'coal', 'aether:bronze_dungeon_key', 'aether:ambrosium_shard', 0.5],
        ['zanite', 'ambrosium', 'aether:silver_dungeon_key', 'aether:zanite_gemstone', 0.5],
        ['gravitite', 'zanite', 'aether:gold_dungeon_key', 'aether:gravitite_ore', 0.25]
    ]

    function addOreBees(mod, bees) {
        if (!Platform.isLoaded(mod)) return

        bees.forEach(([bee, parent, conversionItem, material, chance]) => {
            const beeType = `productivebees:${bee}`
            const comb = {
                type: 'productivebees:component',
                components: { 'productivebees:bee_type': beeType },
                items: 'productivebees:configurable_honeycomb'
            }

            event.custom({
                type: 'productivebees:bee_conversion',
                source: `productivebees:${parent}`,
                result: beeType,
                item: { item: conversionItem },
                chance: 1.0
            }).id(`perpendicular:bees/${mod}/conversion/${bee}`)

            event.custom({
                type: 'productivebees:advanced_beehive',
                ingredient: beeType,
                results: [
                    { item: comb },
                    { item: { tag: 'c:pollens' }, chance: 0.05 }
                ]
            }).id(`perpendicular:bees/${mod}/production/${bee}`)

            event.custom({
                type: 'productivebees:centrifuge',
                ingredient: comb,
                outputs: [
                    { item: { item: material }, chance: chance },
                    { item: { item: 'productivebees:wax' } }
                ],
                fluid: { fluid: 'create:honey', amount: 100 }
            }).id(`perpendicular:bees/${mod}/centrifuge/${bee}`)
        })
    }
    addOreBees('tropicraft', tropicalOreBees)
    addOreBees('aether', aetherOreBees)
})
