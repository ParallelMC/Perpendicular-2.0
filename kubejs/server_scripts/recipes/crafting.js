// priority: 10

ServerEvents.recipes(event => {

    const RECIPE_PREFIX = 'perpendicular:crafting/';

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


    //CC:T disk coloring, I spent far too long on this...
    event.shapeless('computercraft:disk', ['computercraft:disk', 'minecraft:red_dye', 'advancedperipherals:computer_tool'])
        .id(`${RECIPE_PREFIX}disk_dye_addRed`)
        .keepIngredient('advancedperipherals:computer_tool')
        .modifyResult("diskRedPlus");

    event.shapeless('computercraft:disk', ['computercraft:disk', 'minecraft:green_dye', 'advancedperipherals:computer_tool'])
        .id(`${RECIPE_PREFIX}disk_dye_addGreen`)
        .keepIngredient('advancedperipherals:computer_tool')
        .modifyResult("diskGreenPlus");

    event.shapeless('computercraft:disk', ['computercraft:disk', 'minecraft:blue_dye', 'advancedperipherals:computer_tool'])
        .id(`${RECIPE_PREFIX}disk_dye_addBlue`)
        .keepIngredient('advancedperipherals:computer_tool')
        .modifyResult("diskBluePlus");

    event.shapeless('computercraft:disk', ['computercraft:disk', 'minecraft:white_dye', 'advancedperipherals:computer_tool'])
        .id(`${RECIPE_PREFIX}disk_dye_resetWhite`)
        .keepIngredient('advancedperipherals:computer_tool')
        .modifyResult("diskResetWhite");

    event.shapeless('computercraft:disk', ['computercraft:disk', 'minecraft:black_dye', 'advancedperipherals:computer_tool'])
        .id(`${RECIPE_PREFIX}disk_dye_resetBlack`)
        .keepIngredient('advancedperipherals:computer_tool')
        .modifyResult("diskResetBlack");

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

// CC:T disk coloring
ServerEvents.modifyRecipeResult('diskRedPlus', event => {
    const inputDisk = event.grid.find('computercraft:disk');
    let diskNBT = inputDisk.getComponents();
    const amountAdd = 9; //Amount to add to the Dcecimal color

    //console.log("COMP")
    //console.log(diskNBT)
    const diskId = diskNBT.get("computercraft:disk_id") ? diskNBT.get("computercraft:disk_id").id() : -1
    //If rgb is somehow ever missing, Then something has gone really wrong and the disk has lost its color...
    let dyed; //This mess brought to you in part by @graypinkfurball, Thank you pink!
    const currentColor = (dyed = diskNBT.get("minecraft:dyed_color")) && dyed.rgb() || 0;
    //console.log("CurCol")
    //console.log(currentColor)
    //console.log(comp["minecraft:dyed_color"]["DyedItemColor"])

    const outputColor = Math.min((currentColor >> 16) + Math.abs(amountAdd), 255) << 16 | currentColor & 0xFFFF;

    //Please just trust me that there was a good solution here at one point; There isn't anymore, Only in spirit now...
    let itemData = diskId != -1 ? `computercraft:disk[minecraft:dyed_color={rgb:${outputColor}, show_in_tooltip:1b}, computercraft:disk_id=${diskId}]` : `computercraft:disk[minecraft:dyed_color={rgb:${outputColor}, show_in_tooltip:1b}]`
    //console.log("C")
    //console.log(whatTheFuck)

    //Hate. Let me tell you how much I've come to hate-
    event.success(Item.of(itemData));
});

ServerEvents.modifyRecipeResult('diskGreenPlus', event => {
    const inputDisk = event.grid.find('computercraft:disk');
    let diskNBT = inputDisk.getComponents();
    const amountAdd = 9; //Amount to add to the Dcecimal color

    const diskId = diskNBT.get("computercraft:disk_id") ? diskNBT.get("computercraft:disk_id").id() : -1
    //If rgb is somehow ever missing, Then something has gone really wrong and the disk has lost its color...
    let dyed; //This mess brought to you in part by @graypinkfurball, Thank you pink!
    const currentColor = (dyed = diskNBT.get("minecraft:dyed_color")) && dyed.rgb() || 0;
    const outputColor = Math.min((currentColor >> 8 & 0xFF) + Math.abs(amountAdd), 255) << 8 | currentColor & 0xFF00FF;

    //Please just trust me that there was a good solution here at one point; There isn't anymore, Only in spirit now...
    let itemData = diskId != -1 ? `computercraft:disk[minecraft:dyed_color={rgb:${outputColor}, show_in_tooltip:1b}, computercraft:disk_id=${diskId}]` : `computercraft:disk[minecraft:dyed_color={rgb:${outputColor}, show_in_tooltip:1b}]`
    event.success(Item.of(itemData));
});

ServerEvents.modifyRecipeResult('diskBluePlus', event => {
    const inputDisk = event.grid.find('computercraft:disk');
    const diskNBT = inputDisk.getComponents();
    const amountAdd = 9; //Amount to add to the Dcecimal color
    
    const diskId = diskNBT.get("computercraft:disk_id") ? diskNBT.get("computercraft:disk_id").id() : -1
    //If rgb is somehow ever missing, Then something has gone really wrong and the disk has lost its color...
    let dyed; //This mess brought to you in part by @graypinkfurball, Thank you pink!
    const currentColor = (dyed = diskNBT.get("minecraft:dyed_color")) && dyed.rgb() || 0;
    const outputColor = Math.min((currentColor & 0xFF) + Math.abs(amountAdd), 255) | currentColor & 0xFFFF00;

    //Please just trust me that there was a good solution here at one point; There isn't anymore, Only in spirit now...
    let itemData = diskId != -1 ? `computercraft:disk[minecraft:dyed_color={rgb:${outputColor}, show_in_tooltip:1b}, computercraft:disk_id=${diskId}]` : `computercraft:disk[minecraft:dyed_color={rgb:${outputColor}, show_in_tooltip:1b}]`
    event.success(Item.of(itemData));
});

ServerEvents.modifyRecipeResult('diskResetWhite', event => {
    const inputDisk = event.grid.find('computercraft:disk');
    const diskNBT = inputDisk.getComponents();  
    const diskId = diskNBT.get("computercraft:disk_id") ? diskNBT.get("computercraft:disk_id").id() : -1
    
    event.success(Item.of(diskId != -1 ? `computercraft:disk[minecraft:dyed_color={rgb:${0xFFFFFF}, show_in_tooltip:1b}, computercraft:disk_id=${diskId}]` : `computercraft:disk[minecraft:dyed_color={rgb:${0xFFFFFF}, show_in_tooltip:1b}]`));
});

ServerEvents.modifyRecipeResult('diskResetBlack', event => {
    const inputDisk = event.grid.find('computercraft:disk');
    const diskNBT = inputDisk.getComponents();  
    const diskId = diskNBT.get("computercraft:disk_id") ? diskNBT.get("computercraft:disk_id").id() : -1
    
    event.success(Item.of(diskId != -1 ? `computercraft:disk[minecraft:dyed_color={rgb:${0x000000}, show_in_tooltip:1b}, computercraft:disk_id=${diskId}]` : `computercraft:disk[minecraft:dyed_color={rgb:${0x000000}, show_in_tooltip:1b}]`));
});
