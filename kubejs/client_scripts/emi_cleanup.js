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

// Rubinated Nether 3.0.4 reorders its items in JEI by removing and re-adding
// them. TMRV records the removals as EMI invalidators, which run after normal
// addEntries calls. Use EMI's late index-data additions, applied after those
// invalidators. Read the item registry even when EMI's initial list is empty.
var perpRubyIndexRestore = null
function perpRestoreRubinatedIndex() {
    if (!Platform.isLoaded('emi') || !Platform.isLoaded('toomanyrecipeviewers') ||
        !Platform.isLoaded('rubinated_nether')) return
    // Rhino can redeclare block-scoped constants on the second EMI reload.
    try {
        var items = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM
        var ItemStackEntry = Java.loadClass('dev.emi.emi.api.stack.ItemEmiStack')
        var Stack = Java.loadClass('dev.emi.emi.api.stack.EmiStack')
        var Data = Java.loadClass('dev.emi.emi.data.EmiData')
        var IndexData = Java.loadClass('dev.emi.emi.data.IndexStackData')
        var Added = Java.loadClass('dev.emi.emi.data.IndexStackData$Added')
        var Suppliers = Java.loadClass('com.google.common.base.Suppliers')
        var ArrayList = Java.loadClass('java.util.ArrayList')
        var BlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')
        var TagKey = Java.loadClass('net.minecraft.tags.TagKey')
        var Registries = Java.loadClass('net.minecraft.core.registries.Registries')
        var EmiTags = Java.loadClass('dev.emi.emi.registry.EmiTags')
        // Holder.is(TagKey) resolves to the ResourceLocation overload in Rhino.
        // Query the named holder sets directly instead.
        var blocks = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK
        var hiddenItems = items.getTag(TagKey.create(Registries.ITEM, EmiTags.HIDDEN_FROM_RECIPE_VIEWERS)).orElse(null)
        var hiddenBlocks = blocks.getTag(TagKey.create(Registries.BLOCK, EmiTags.HIDDEN_FROM_RECIPE_VIEWERS)).orElse(null)
        var added = new ArrayList()
        var removed = new ArrayList()
        items.keySet().forEach(id => {
            if (String(id.getNamespace()) !== 'rubinated_nether') return
            var item = items.get(id)
            if (hiddenItems != null && hiddenItems.contains(item.builtInRegistryHolder())) return
            if (hiddenBlocks != null && item instanceof BlockItem && hiddenBlocks.contains(item.getBlock().builtInRegistryHolder())) return
            var stack = new ItemStackEntry(item.getDefaultInstance())
            // Remove any surviving equivalent first so reloads do not duplicate entries.
            removed.add(stack)
            added.add(new Added(stack, Stack.EMPTY))
        })
        if (added.isEmpty()) throw new Error('No visible Rubinated Nether items in the item registry')
        var indexData = new ArrayList(Data.stackData)
        if (perpRubyIndexRestore !== null) indexData.remove(perpRubyIndexRestore)
        perpRubyIndexRestore = Suppliers.ofInstance(new IndexData(false, added, removed, new ArrayList()))
        indexData.add(perpRubyIndexRestore)
        Data.stackData = indexData
        console.info('[EMI] Queued ' + added.size() + ' Rubinated Nether entries for index restoration')
    } catch (error) {
        console.warn('Could not restore Rubinated Nether EMI entries: ' + error)
    }
}

RecipeViewerEvents.addEntries('item', event => {
    repeatedItems.forEach(id => event.add(id))
    itemsToUnhide.forEach(id => event.add(id))
    perpRestoreRubinatedIndex()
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
