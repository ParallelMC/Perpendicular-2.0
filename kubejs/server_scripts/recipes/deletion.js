// priority: 1000

// For each item, remove all associated recipes, remove them from loot tables, and hide them from EMI
const itemsToRemove = [

    // -----------------
    // Bugged items
    // -----------------
    'crittersandcompanions:grappling_hook', // Reportedly causes a crash: https://github.com/bonsaistudi0s/CrittersAndCompanions/issues/153
    'subterrous:citrine_spectacles', // Very laggy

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
    // Consistency
    // -----------------

    // The Ender (doesn't work with other mods' mob heads)
    'enderio:dark_steel_sword',

    // PNC seismic sensor (using Oritech's oil instead)
    'pneumaticcraft:seismic_sensor',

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

    // EnderIO spawners (so spawner transportation/modification methods from other mods aren't redundant)
    'enderio:powered_spawner',
    'enderio:broken_spawner', // Broken spawner drops disabled in the config

    // Backpack upgrades (incentivize using drawers for storage instead)
    'sophisticatedbackpacks:stack_upgrade_omega_tier',
    'sophisticatedbackpacks:inception_upgrade',

    // Universal animal feed
    'essentials:animal_feed',

    // Top-tier Productive Bees upgrades
    'productivelib:upgrade_productivity_4',
    'productivelib:upgrade_block',

    // Cap wallets at Netherite
    'lightmanscurrency:wallet_nether_star',
    'lightmanscurrency:wallet_ender_dragon',

    // Plushies are reserved for Bountiful rewards
    'plushie_buddies:fabric',
    'plushie_buddies:sewing_needle',
    'plushie_buddies:stuffing',
    'plushie_buddies:thread'
]

ServerEvents.recipes((event) => {
    // Include custom wallet upgrades whose result is resolved at craft time.
    event.remove({ id: /^lightmanscurrency:wallet\/.*wallet_nether_star$/ })
    event.remove({ input: itemsToRemove });
    event.remove({ output: itemsToRemove });
});

// Disable SFM recipe categories (so enchanting methods from other mods aren't redundant)
ServerEvents.recipes(event => {
    event.remove({ type: 'sfm:printing_press' })
});

// Disable all sewing machine recipes; plushies are bounty rewards only.
ServerEvents.recipes(event => {
    event.remove({ type: 'plushie_buddies:workbench' })
});

// Winemaker clothing is available from Brewer bounties and the wandering winemaker.
ServerEvents.recipes(event => {
    event.remove({ output: [
        'vinery:straw_hat',
        'vinery:winemaker_apron',
        'vinery:winemaker_leggings',
        'vinery:winemaker_boots'
    ] });
});

ServerEvents.tags('block', event => {
    event.removeAll('sfm:anvil_disenchanting')
});

RecipeViewerEvents.removeCategories(event => {
    event.remove('sfm:falling_anvil')
});

// Hide in EMI
ServerEvents.tags('item', event => {
    event.add('perpendicular:removed', itemsToRemove)
    //event.add("c:hidden_from_recipe_viewers", itemsToRemove);
})

// Remove items from loot tables
if (Platform.isLoaded("lootjs")) {
    LootJS.modifiers(event => {
        event.removeGlobalModifiers('lightmanscurrency:additions/ender_dragon_wallet_in_end_cities')
        event.removeGlobalModifiers('lightmanscurrency:additions/netherite_wallet_in_bastions')
    })
    LootJS.lootTables(event => {
        const tables = event.modifyLootTables(/.*/)
        itemsToRemove.forEach(id => tables.removeItem(id))
    })
};
