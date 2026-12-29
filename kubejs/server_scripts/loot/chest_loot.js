// priority: 5

const chestLootToRemove = [
    // Backpacks
    'sophisticatedbackpacks:iron_backpack',
    'sophisticatedbackpacks:gold_backpack',
    'sophisticatedbackpacks:magnet_upgrade',
    'sophisticatedbackpacks:advanced_magnet_upgrade',

    // Ender IO
    'enderio:dark_steel_ingot',
]

LootJS.lootTables(event => {
    const chests = event.modifyLootTables(LootType.CHEST)
    chestLootToRemove.forEach(id => chests.removeItem(id))

    // Item replacements
    chests.replaceItem('darkerdepths:amber', 'thaumaturge:amber')
    chests.replaceItem('darkerdepths:rope', 'supplementaries:rope')
    chests.replaceItem('etcetera:cotton_seeds', 'weaversparadise:cotton_seeds')
    chests.replaceItem('farmersdelight:rope', 'supplementaries:rope')
    chests.replaceItem('caverns_and_chasms:depth_gauge', 'spelunkery:depth_gauge')
    chests.replaceItem('caverns_and_chasms:silver_ingot', 'oreganized:silver_ingot')
})


// Attempt to nerf vanilla loot tables
// Reserved for those that appear very frequently in new modded structures or have a lot of modded items added
const nerfedLootTables = [
    'minecraft:chests/abandoned_mineshaft',
    //'minecraft:chests/ruined_portal',
    'minecraft:chests/simple_dungeon',
    'minecraft:chests/stronghold_crossing',
    'minecraft:chests/trial_chambers/corridor'
]

// Vibecoded this part. Seems to work alright.
LootJS.modifiers(event => {
    const keepRatio = 0.6
    const minimum = 4
    const maximum = 14

    nerfedLootTables.forEach(id => {
        event.addTableModifier(id).customAction((context, loot) => {
            let remaining = loot.size()
            const target = Math.min(maximum, Math.max(minimum, Math.round(remaining * keepRatio)))
            let toRemove = remaining - target

            // Give every generated stack the same chance of being kept.
            const iterator = loot.iterator()
            while (toRemove > 0 && iterator.hasNext()) {
                iterator.next()
                if (Math.random() < toRemove / remaining) {
                    iterator.remove()
                    toRemove--
                }
                remaining--
            }
        })
    })
})
