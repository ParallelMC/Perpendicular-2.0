// priority: 5

LootJS.lootTables(event => {
    const mobs = event.modifyLootTables(LootType.ENTITY)

    // Removals
    mobs.removeItem('bettertridents:trident_fragment') // There are 3 other ways to get tridents

    // Replacements
    mobs.replaceItem('tropicraft:frog_leg', 'nomansland:frog_leg')
    mobs.replaceItem('friendsandfoes:penguin_feather', 'faunaandorchestra:penguin_feather')

    // Extra loot
    // Crab claw from Naturalist crab
    event.getLootTable('naturalist:entities/crab').createPool(pool => {
        pool.rolls(1).addEntry(LootEntry.of('friendsandfoes:crab_claw').matchCustomCondition({
            condition: 'minecraft:random_chance_with_enchanted_bonus',
            enchantment: 'minecraft:looting',
            unenchanted_chance: 0.10,
            enchanted_chance: {type: 'minecraft:linear', base: 0.15, per_level_above_first: 0.05}
        }))
    })

    // Fur and morsels from Caverns and Chasms rat
    event.getLootTable('caverns_and_chasms:entities/rat').createPool(pool => {
        pool.rolls(1).addEntry(LootEntry.reference('naturalist:entities/rat'))
    })

    // Dragonfly wings from Naturalist dragonfly
    /* We are keeping the Critters and Companions dragonfly so this is not needed
    event.getLootTable('naturalist:entities/dragonfly').createPool(pool => {
        pool.rolls(1).addEntry(LootEntry.reference('crittersandcompanions:entities/dragonfly'))
    })
    */

    // Fur and dirt from Galosphere mole
    event.getLootTable('galosphere:entities/mole').createPool(pool => {
        pool.rolls(1).addEntry(LootEntry.reference('naturalist:entities/mole'))
    })

})
