// priority: 0

// Show only one entry for each of these in the EMI index
const repeatedItems = [
    'minecraft:suspicious_stew',
    'quark:seed_pouch',
    'enderio:soul_vial'
]

const itemsToUnhide = [
    // For some reason Tropicraft ores don't show up in the index
    'tropicraft:azurite_ore',
    'tropicraft:eudialyte_ore',
    'tropicraft:manganese_ore',
    'tropicraft:shaka_ore',
    'tropicraft:zircon_ore'
]

// Dimensional Doors automatically registers variants of other mods' doors and
// trapdoors, but only these four generated variants have crafting recipes.
const craftableDimensionalDoors = [
    'dimdoors:item_ag_dim_minecraft_oak_door',
    'dimdoors:item_ag_dim_minecraft_iron_door',
    'dimdoors:item_ag_dim_dimdoors_gold_door',
    'dimdoors:item_ag_dim_dimdoors_quartz_door'
]

const uncraftableSpecialDoors = [
    'dimdoors:dungeon_door',
    'dimdoors:unstable_dimensional_door',
    'dimdoors:wood_dimensional_trapdoor'
]

RecipeViewerEvents.addEntries('item', event => {
    repeatedItems.forEach(id => event.add(id))
    itemsToUnhide.forEach(id => event.add(id))
})

RecipeViewerEvents.removeEntries('item', event => {
    event.remove('#perpendicular:legacy_clumps')  // Old ore processing materials
    event.remove('#perpendicular:legacy_processing')
    event.remove(stack => {
        const id = String(stack.id)
        return uncraftableSpecialDoors.includes(id) ||
            (id.startsWith('dimdoors:item_ag_dim_') && !craftableDimensionalDoors.includes(id))
    })
    const kept = []
    event.remove(stack => {
        const id = stack.id
        if (!repeatedItems.includes(id)) return false
        if (!stack.isComponentsPatchEmpty() || kept.includes(id)) return true

        kept.push(id)
        return false
    })
})
