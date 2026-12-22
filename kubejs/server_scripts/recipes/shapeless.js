// priority: 10

ServerEvents.recipes(event => {

  const RECIPE_PREFIX = 'perpendicular:crafting/';

  // Storage blocks
  //event.shapeless('4x farmersdelight:wheat_dough', 'alexscaves:dough_block').id(`${RECIPE_PREFIX}dough_from_dough_block`); //Alexs caves isn't in the pack anymore
  //event.shapeless('9x minecraft:charcoal', 'thermal:charcoal_block').id(`${RECIPE_PREFIX}charcoal_from_charcoal_block`); //Thermal isn't in the pack anymore
  //event.shapeless('9x create:bar_of_chocolate', 'alexscaves:block_of_chocolate').id(`${RECIPE_PREFIX}chocolate_from_chocolate_block`); //Alexs caves isn't in the pack anymore

  // Swap between cheese types
  //event.shapeless('rats:cheese', 'meadow:piece_of_cheese').id(`${RECIPE_PREFIX}rats_cheese_from_meadow_cheese`); //Rats and meadow isn't in the pack anymore, May I suggest 'Rats Unofficial (Fixed)'
  //event.shapeless('meadow:piece_of_cheese', 'rats:cheese').id(`${RECIPE_PREFIX}meadow_cheese_from_rats_cheese`); //<M-R>

  // Swap between XP gem types (both worth 3 XP = 60 mB)
  /* <M-R>
  event.shapeless('ars_nouveau:experience_gem', 'create:experience_nugget').id(`${RECIPE_PREFIX}xp_gem_from_nugget`); 
  event.shapeless('create:experience_nugget', 'ars_nouveau:experience_gem').id(`${RECIPE_PREFIX}xp_nugget_from_gem`);
  */
  
  // Use dragon egg for elytra duplication
  //event.shapeless(Item.of('minecraft:elytra'), ['minecraft:dragon_egg', 'minecraft:elytra']).keepIngredient('minecraft:elytra').id(`${RECIPE_PREFIX}elytra_duplication`); //Made redundent by quark (quark:tweaks/crafting/elytra_duplication)
  
  // Milk
  event.shapeless('4x neapolitan:milk_bottle', ['minecraft:milk_bucket', '4x minecraft:glass_bottle']).replaceIngredient('minecraft:milk_bucket', 'minecraft:bucket').id(`${RECIPE_PREFIX}milk_bottles_from_bucket`);
  event.shapeless('minecraft:milk_bucket', ['minecraft:bucket', '4x neapolitan:milk_bottle']).replaceIngredient('neapolitan:milk_bottle', 'minecraft:glass_bottle').id(`${RECIPE_PREFIX}milk_bucket_from_bottles`);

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
});

ServerEvents.modifyRecipeResult('copy_disk', event => {
    let sourceItem = event.grid.find('sfm:disk')
    let result = Item.of('sfm:disk', 2)
    result.applyComponentsAndValidate(sourceItem.getComponentsPatch())
    event.success(result)
})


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
