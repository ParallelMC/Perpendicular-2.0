// priority: 1000

// For each item, remove all associated recipes, remove them from loot tables, and hide them from EMI
const disableList = [
    // -----------------
    // Bugged items
    // -----------------
    'crittersandcompanions:grappling_hook',

    // -----------------
    // Unimplemented and deprecated items
    // -----------------
    'enderio:glider_wing',
    'enderio:glider',
    //'moresnifferflowers:vivicus_antidote', //This seems to work actually?
    'dimdoors:rift_pearl',
    'dimdoors:enduring_fibers',
    'dimdoors:fabric_of_finality',
    'dimdoors:frayed_filament',
    'dimdoors:liminal_lint',
    'dimdoors:fuzzy_fireball',

    // -----------------
    // Balancing
    // -----------------

    // SFM processing items
    'sfm:printing_press',
    'sfm:xp_goop',

    // Chunk loaders
    'pneumaticcraft:chunkloader_upgrade',
    'ae2:spatial_anchor',
    'advancedperipherals:chunk_controller',

    // EnderIO spawner
    'enderio:powered_spawner',
    'enderio:broken_spawner',

    // Teleportation items
    'astralsorcery:celestial_gateway',
    'dimdoors:rift_signature',
    'dimdoors:stabilized_rift_signature',
    /* Turns out removing the teleposer recipe breaks the guidebook.
    'neovitae:teleposer',
    'neovitae:teleposer_focus',
    'neovitae:sigil_teleposition',
    'neovitae:enhanced_teleposer_focus',
    'neovitae:reinforced_teleposer_focus',
    */

    // Backpack upgrades
    'sophisticatedbackpacks:stack_upgrade_omega_tier',
    'sophisticatedbackpacks:inception_upgrade',

    // Universal animal feed
    'essentials:animal_feed'
]

ServerEvents.recipes((event) => {
    event.remove({ input: disableList });
    event.remove({ output: disableList });
});

// Clean up recipes not removed by the above

// Hide in EMI
/*
ServerEvents.tags('item', event => {
event.add("c:hidden_from_recipe_viewers", disableList);
})
*/

// Disable SFM recipe categories
ServerEvents.recipes(event => {
    event.remove({ type: 'sfm:printing_press' })
});

ServerEvents.tags('block', event => {
    event.removeAll('sfm:anvil_disenchanting')
});

RecipeViewerEvents.removeCategories(event => {
    event.remove('sfm:falling_anvil')
});

// Remove items from loot tables
if (Platform.isLoaded("lootjs")) {
    LootJS.lootTables(event => {
        const tables = event.modifyLootTables(/.*/)
        disableList.forEach(id => tables.removeItem(id))
    })
};
