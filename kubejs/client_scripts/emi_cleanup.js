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

RecipeViewerEvents.addEntries('item', event => {
    repeatedItems.forEach(id => event.add(id))
    itemsToUnhide.forEach(id => event.add(id))
})

RecipeViewerEvents.removeEntries('item', event => {
    event.remove('#perpendicular:legacy_clumps')  // Old ore processing materials
    event.remove('#perpendicular:legacy_processing')
    const kept = []
    event.remove(stack => {
        const id = stack.id
        if (!repeatedItems.includes(id)) return false
        if (!stack.isComponentsPatchEmpty() || kept.includes(id)) return true

        kept.push(id)
        return false
    })
})
