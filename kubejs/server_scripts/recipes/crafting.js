// priority: 10

const RECIPE_PREFIX = 'perpendicular:crafting/'

ServerEvents.recipes(event => {

    function shaped2x2(output, input, recipeID) {
        event.shaped(output, ['AA', 'AA'], { A: input }).id(`${RECIPE_PREFIX}${recipeID}`);
    };

    function shaped3x3(output, input, recipeID) {
        event.shaped(output, ['AAA', 'AAA', 'AAA'], { A: input }).id(`${RECIPE_PREFIX}${recipeID}`);
    };

    function donut(output, input, recipeID) {
        event.shaped(output, ['AAA', 'A A', 'AAA'], { A: input }).id(`${RECIPE_PREFIX}${recipeID}`);
    };

    function bordered(output, wrap, center, recipeID) {
        event.shaped(output, ['AAA', 'ABA', 'AAA'], { A: wrap, B: center }).id(`${RECIPE_PREFIX}${recipeID}`);
    };

    // Use dragon egg for elytra duplication
    //event.shapeless(Item.of('minecraft:elytra'), ['minecraft:dragon_egg', 'minecraft:elytra']).keepIngredient('minecraft:elytra').id(`${RECIPE_PREFIX}elytra_duplication`); //Made redundent by quark (quark:tweaks/crafting/elytra_duplication)

    // Building blocks
    bordered('8x arts_and_crafts:soapstone', '#c:stones', 'supplementaries:soap', 'soapstone_from_soap')

    // Corundum blocks from clusters
    const corundumColors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet', 'white', 'black']
    corundumColors.forEach((color) => shaped2x2(`quark:${color}_corundum`, `quark:${color}_corundum_cluster`, `${color}_corundum_from_cluster`))

    // Dyes from Upgraded Aquatic coral
    const upgradeAquaticCoral = [
        ['acan', 'cyan'],
        ['finger', 'orange'],
        ['star', 'lime'],
        ['moss', 'green'],
        ['petal', 'light_blue'],
        ['branch', 'black'],
        ['rock', 'brown', 'rock'],
        ['pillow', 'white', 'pillow'],
        ['silk', 'purple'],
        ['chrome', 'gray']
    ]

    upgradeAquaticCoral.forEach(([coral, color]) => {
        event.shapeless(`minecraft:${color}_dye`, `upgrade_aquatic:${coral}_coral`)
            .id(`perpendicular:crafting/${color}_dye_from_coral`)
        event.shapeless(`minecraft:${color}_dye`, `upgrade_aquatic:${coral}_coral_fan`)
            .id(`perpendicular:crafting/${color}_dye_from_coral_fan`)
    })

    // SFM disk copying
    event.shapeless(Item.of('sfm:disk', 2), ['sfm:disk', 'ae2:printed_silicon'])
        .modifyResult('copy_disk')
        .id(`${RECIPE_PREFIX}program_disk_copying`);

    // Filled eccentric tome
    event.shaped(Item.of('eccentrictome:tome', global.ECCENTRIC_TOME_DATA), [
        'ABC',
        'DEF',
        'GHI'
    ], {
        A: 'minecraft:lapis_lazuli',
        B: 'minecraft:amethyst_shard',
        C: '#c:raw_materials/cinnabar', //'thermal:cinnabar' // Thermal got removed, Sad that theres not port. 
        D: 'minecraft:diamond',
        E: '#c:bookshelves', //'#forge:bookshelves', // Old forge tag prefx
        F: Ingredient.of(['#c:salt', '#c:dusts/saltpeter', '#perpendicular:rock_salt_blocks']), //'thermal:niter', // Yet again thermal got removed, So I found some salt and saltpeter related stuff and make a mix.
        G: 'minecraft:emerald',
        H: '#c:gems/ruby',
        I: 'minecraft:quartz'
    }).id(`${RECIPE_PREFIX}filled_eccentric_tome`);

});

// SFM disk copying
ServerEvents.modifyRecipeResult('copy_disk', event => {
    let sourceItem = event.grid.find('sfm:disk')
    let result = Item.of('sfm:disk', 2)
    result.applyComponentsAndValidate(sourceItem.getComponentsPatch())
    event.success(result)
})