// Hide variants of items with unique component data from EMI
const repeatedItems = [
    'minecraft:suspicious_stew',
    'quark:seed_pouch',
    'enderio:soul_vial'
]

RecipeViewerEvents.addEntries('item', event => {
    repeatedItems.forEach(id => event.add(id))
})

RecipeViewerEvents.removeEntries('item', event => {
    const kept = []
    event.remove(stack => {
        const id = stack.id
        if (!repeatedItems.includes(id)) return false
        if (!stack.isComponentsPatchEmpty() || kept.includes(id)) return true

        kept.push(id)
        return false
    })
})
