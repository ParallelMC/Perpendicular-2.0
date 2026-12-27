// priority: 10

ServerEvents.recipes(event => {

    const CUTTING_PREFIX = 'perpendicular:cutting/';

    // -----------------
    // Cutting
    // -----------------

    // Replace Crayfish cutting board
    // <Input(Ingredent/Item)> <Tool(Item)> <Outputs(Item[])>
    //event.recipes.farmersdelight.cutting('refurbished_furniture:cooked_vegetable_pizza', '#c:tools/knives', ['6x refurbished_furniture:vegetable_pizza_slice']).id(`${CUTTING_PREFIX}vegetable_pizza_slice`);
    //event.recipes.farmersdelight.cutting('refurbished_furniture:cooked_meatlovers_pizza', '#c:tools/knives', ['6x refurbished_furniture:meatlovers_pizza_slice']).id(`${CUTTING_PREFIX}meatlovers_pizza_slice`);
    //event.recipes.farmersdelight.cutting('pneumaticcraft:failed_pcb', '#computercraft:computer', ['sfm:manager']).id(`${CUTTING_PREFIX}testRecipeImGoingToForgetToRemove`);

    // Dyes from coral
    const vanillaCoral = [
        ['tube', 'blue'],
        ['brain', 'pink'],
        ['bubble', 'magenta'],
        ['fire', 'red'],
        ['horn', 'yellow']
    ]

    vanillaCoral.forEach(([coral, color]) => {
        event.recipes.farmersdelight.cutting(`minecraft:${coral}_coral`, '#c:tools/knife', [`2x minecraft:${color}_dye`],).id(`${CUTTING_PREFIX}${color}_dye_from_coral`);
        event.recipes.farmersdelight.cutting(`minecraft:${coral}_coral_fan`, '#c:tools/knife', [`2x minecraft:${color}_dye`]).id(`${CUTTING_PREFIX}${color}_dye_from_coral_fan`);
    })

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
        event.recipes.farmersdelight.cutting(`upgrade_aquatic:${coral}_coral`, '#c:tools/knife', [`2x minecraft:${color}_dye`]).id(`${CUTTING_PREFIX}${color}_dye_from_coral`);
        event.recipes.farmersdelight.cutting(`upgrade_aquatic:${coral}_coral_fan`, '#c:tools/knife', [`2x minecraft:${color}_dye`]).id(`${CUTTING_PREFIX}${color}_dye_from_coral_fan`);
    })

})
