// priority: 85
ServerEvents.recipes(event => {
    // -----------------
    // Fluid standardization
    // -----------------

    // Allow Crossroads and Oritech steam to work interchangeably
    event.remove({ id: 'oritech:cooler/snow' })
    event.recipes.oritech.cooler('3x minecraft:snow_block', [], 200, { fluid: '#c:steam', amount: 1000 }).id('perpendicular:cooler/snow')

    // Vegetable oil (use PNC version)
    event.remove({id: 'createaddition:compacting/seed_oil'})
    event.recipes.create.compacting(Fluid.of('pneumaticcraft:vegetable_oil', 40), Ingredient.of('#c:seeds')).id('perpendicular:compacting/vegetable_oil')

    // Biofuel (use PNC version)
    event.replaceOutput({ id: 'createaddition:mixing/bioethanol' }, Fluid.of('createaddition:bioethanol'), Fluid.of('pneumaticcraft:ethanol'));
    event.remove({ id: 'oritech:centrifuge/fluid/biofuel' })
    event.recipes.oritech.centrifuge_fluid([], 'oritech:biomass_block', 20, Fluid.of('minecraft:water', 100), { fluid: 'pneumaticcraft:biodiesel', amount: 100 }).id('perpendicular:centrifuge/biodiesel')

    // Honey (use Create version)
    const honeyBucketRecipes = [
        'productivebees:honey_bucket',
        'productivebees:honey_bucket_from_block',
        'productivebees:honey_bucket_to_honey_block',
        'productivebees:honey_bucket_to_honey_bottles'
    ]
    honeyBucketRecipes.forEach(recipe => event.remove({ id: recipe }));

    event.replaceOutput({}, Fluid.of('productivebees:honey'), Fluid.of('create:honey'));
    event.remove({ id: 'brewinandchewin:pouring/honey_bottle' })
    event.recipes.brewinandchewin.keg_pouring('minecraft:honey_bottle', Fluid.of('create:honey', 250), 'minecraft:glass_bottle').id('perpendicular:pouring/honey_bottle')

    // Fuels (prioritize Create and Oritech versions)
    // TFMG distillation recipes
    event.remove({ id: /tfmg:distillation/ })
    event.recipes.tfmg.distillation(Fluid.sizedIngredientOf('#c:crude_oil', 340), [
        Fluid.of('oritech:still_heavy_oil', 120),
        Fluid.of('pneumaticcraft:diesel', 60),
        Fluid.of('pneumaticcraft:kerosene', 30),
        Fluid.of('oritech:still_naphtha', 10),
        Fluid.of('pneumaticcraft:gasoline', 60),
        Fluid.of('pneumaticcraft:lpg', 60)
    ], 1200).id('perpendicular:distillation/crude_oil')
    event.recipes.tfmg.distillation(Fluid.sizedIngredientOf('#c:crude_oil', 330), [
        Fluid.of('oritech:still_heavy_oil', 120),
        Fluid.of('pneumaticcraft:diesel', 60),
        Fluid.of('pneumaticcraft:kerosene', 30),
        Fluid.of('pneumaticcraft:gasoline', 60),
        Fluid.of('pneumaticcraft:lpg', 60)
    ], 1000).id('perpendicular:distillation/crude_oil_no_naphtha')
    event.recipes.tfmg.distillation(Fluid.sizedIngredientOf('#c:crude_oil', 200), [
        Fluid.of('oritech:still_heavy_oil', 150),
        Fluid.of('pneumaticcraft:diesel', 45),
        Fluid.of('pneumaticcraft:gasoline', 5)
    ], 600).id('perpendicular:distillation/crude_oil_light_distillation')
    event.recipes.tfmg.distillation(Fluid.sizedIngredientOf('#c:heavy_oil', 200), [
        Fluid.of('oritech:still_heavy_oil', 100),
        Fluid.of('pneumaticcraft:lubricant', 25),
        Fluid.of('pneumaticcraft:diesel', 50),
        Fluid.of('pneumaticcraft:kerosene', 20),
        Fluid.of('oritech:still_naphtha', 5)
    ], 1000).id('perpendicular:distillation/heavy_oil')
    event.recipes.tfmg.distillation(Fluid.sizedIngredientOf('#c:heavy_oil', 200), [
        Fluid.of('oritech:still_heavy_oil', 100),
        Fluid.of('pneumaticcraft:lubricant', 30),
        Fluid.of('pneumaticcraft:diesel', 50),
        Fluid.of('pneumaticcraft:kerosene', 20)
    ], 800).id('perpendicular:distillation/heavy_oil_no_naphtha')
    event.recipes.tfmg.distillation(Fluid.sizedIngredientOf('#c:heavy_oil', 200), [
        Fluid.of('oritech:still_heavy_oil', 100),
        Fluid.of('pneumaticcraft:lubricant', 50),
        Fluid.of('pneumaticcraft:diesel', 50)
    ], 600).id('perpendicular:distillation/heavy_oil_light_distillation')

    // Oritech refinery recipes
    event.remove({ id: 'oritech:refinery/biodiesel' })
    event.recipes.oritech.refinery([], 'oritech:clay_catalyst_beads', 50, { fluid: '#c:biofuel', amount: 1000 }, [
        { fluid: 'pneumaticcraft:diesel', amount: 500 },
        { fluid: 'oritech:still_naphtha', amount: 200 }
    ]).id('perpendicular:refinery/biodiesel')
    event.remove({ id: 'oritech:refinery/heavyoil' })
    event.recipes.oritech.refinery([], '#minecraft:sand', 50, { fluid: '#c:heavy_oil', amount: 1000 }, [
        { fluid: 'pneumaticcraft:diesel', amount: 1000 },
        { fluid: 'oritech:still_naphtha', amount: 250 },
        { fluid: 'oritech:still_sulfuric_acid', amount: 250 }
    ]).id('perpendicular:refinery/heavy_oil')
    event.remove({ id: 'oritech:refinery/oilalt' })
    event.recipes.oritech.refinery([], 'oritech:clay_catalyst_beads', 50, { fluid: '#c:crude_oil', amount: 1000 }, [
        { fluid: 'pneumaticcraft:diesel', amount: 500 },
        { fluid: 'oritech:still_naphtha', amount: 500 },
        { fluid: 'oritech:still_sulfuric_acid', amount: 500 }
    ]).id('perpendicular:refinery/crude_oil')
    
    // LPG buckets
    event.replaceInput({id: 'tfmg:crafting/materials/freezer'}, 'tfmg:lpg_bucket', 'pneumaticcraft:lpg_bucket')
    event.remove({ id: 'tfmg:filling/lpg_tank' })
    event.recipes.create.filling('tfmg:lpg_bucket', ['minecraft:bucket', Fluid.of('pneumaticcraft:lpg', 1000)])
        .id('tfmg:filling/lpg_tank')

    // Oritech turbofuel
    event.remove({id: 'oritech:mixing/compat/create/turbofuel'})
    event.remove({id: 'oritech:centrifuge/fluid/compat/pneumaticcraft/fuel'})

    event.recipes.create.mixing(Fluid.of('oritech:still_fuel', 1000), [
        'oritech:fluxite',
        Fluid.sizedIngredientOf('#c:diesel', 1000)
    ]).id('perpendicular:mixing/turbofuel')

    // Sulfuric acid (use Oritech version)
    event.replaceInput({id: 'tfmg:crafting/materials/accumulator'}, 'tfmg:sulfuric_acid_bucket', 'oritech:still_sulfuric_acid_bucket')
    event.remove({ id: 'tfmg:vat/sulfuric_acid' })
    event.recipes.tfmg.vat([
        Ingredient.of('#c:dusts/sulfur'),
        Ingredient.of('#c:dusts/sulfur'),
        Ingredient.of('#c:dusts/sulfur'),
        Ingredient.of('#c:dusts/saltpeter'),
        Fluid.sizedIngredientOf('minecraft:water', 1000)
    ], [Fluid.of('oritech:still_sulfuric_acid', 500)], 5)
        .machines(['tfmg:mixer'])
        .minSize(1)
        .id('perpendicular:vat/sulfuric_acid')

    event.remove({ id: 'tfmg:vat/etched_circuit_board' })
    event.recipes.tfmg.vat([
        'tfmg:coated_circuit_board',
        Fluid.sizedIngredientOf('#c:sulfuric_acid', 250)
    ], 'tfmg:etched_circuit_board', 100)
        .machines(['tfmg:mixer'])
        .minSize(1)
        .id('perpendicular:vat/etching_with_sulfuric_acid')
    event.recipes.tfmg.vat([
        'tfmg:coated_circuit_board',
        Fluid.sizedIngredientOf('pneumaticcraft:etching_acid', 250)
    ], 'tfmg:etched_circuit_board', 100)
        .machines(['tfmg:mixer'])
        .minSize(1)
        .id('perpendicular:vat/etching_with_etching_acid')

});
