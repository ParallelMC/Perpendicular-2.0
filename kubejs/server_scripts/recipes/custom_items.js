// priority: 10

ServerEvents.recipes(event => {
    
    // Aetherium Alloy
    // Used to gate flight-related items

    // Item.of resolves the aspect through the server registry before KubeJS builds the ingredient.
    const volatusCrystal = Item.of({
        id: 'thaumaturge:essentia_crystal',
        components: {
            'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:volatus' }
        }
    })

    event.recipes.create.mixing('kubejs:aetherium_alloy', [
        Fluid.sizedIngredientOf('enderio:fluid_vapor_of_levity_still', 1000),
        Fluid.sizedIngredientOf('aeronautics:levitite_blend', 1000),
        'crossroads:solid_anti_densus',
        'spectrum:paltaeria_gem',
        'aether:enchanted_gravitite',
        'oritech:ion_thruster',
        'pneumaticcraft:reinforced_air_canister',
        'faunaandorchestra:floating_blossom',
        '4x dungeonsdelight:ghastly_spirits',
        '4x neovitae:reagent_air',
        Ingredient.of(volatusCrystal, 16)
    ]).superheated().id('perpendicular:mixing/aetherium_alloy')

    // Stabilized Rift
    // Used to gate teleportation-related items
    event.recipes.thaumaturge.infusion({
        catalyst: { item: 'crossroads:gateway_frame' },
        components: [
            { item: 'thaumaturge:void_seed' },
            {
                type: 'neoforge:components',
                items: 'astralsorcery:lumen_crystal',
                components: { 'astralsorcery:lumen': 'astralsorcery:virel' }
            },
            { item: 'ae2:quantum_entangled_singularity' },
            { item: 'neovitae:enhanced_teleposer_focus' },
            { item: 'spectrum:resonance_shard' },
            { item: 'oritechthings:addon_block_cross_dimensional' },
            { item: 'enderio:ender_crystal' },
            { item: 'sophisticatedcore:ender_linker' }
        ],
        aspects: [
            { aspect: 'thaumaturge:alienis', amount: 50 },
            { aspect: 'thaumaturge:vacuos', amount: 50 },
            { aspect: 'thaumaturge:motus', amount: 50 },
            { aspect: 'thaumaturge:permutatio', amount: 25 }
        ],
        result: { id: 'kubejs:stabilized_rift', count: 1 },
        instability: 7,
        research: { entry: 'thaumaturge:void_siphon' }
    }).id('perpendicular:infusion/stabilized_rift')

    // ∀ (For All) Essence
    // Use for the most endgame of endgame items
    event.recipes.advanced_ae.reaction({
        output: { '#t': 'ae2:i', id: 'kubejs:for_all_essence', '#': 1 },
        input_items: [
            { ingredient: { item: 'kubejs:stabilized_rift' } },
            { ingredient: { item: 'kubejs:aetherium_alloy' } },
            { ingredient: { item: 'advanced_ae:quantum_alloy' } },
            { ingredient: { item: 'oritech:prometheum_ingot' } },
            { ingredient: [{ item: 'cataclysm:ignitium_ingot' }, { item: 'cataclysm:cursium_ingot' }] },
            { ingredient: { item: 'neovitae:prismatic_spiritus_gem' } },
            { ingredient: { item: 'tfmg:heavy_electric_motor' } },
            { ingredient: { item: 'productivebees:inactive_dragon_egg' } },
            { ingredient: { item: 'lightmanscurrency:coin_gold' } }
        ],
        input_fluid: {
            ingredient: { fluid: 'createbb:liquid_blue_methamphetamine' },
            amount: 1000
        },
        input_energy: 1000000
    }).id('perpendicular:reaction/for_all_essence')
})
