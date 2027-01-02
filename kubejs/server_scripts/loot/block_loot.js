// priority: 5

LootJS.lootTables(event => {
    const blocks = event.modifyLootTables(LootType.BLOCK)
    
    // Replacements
    blocks.replaceItem('darkerdepths:amber', 'thaumaturge:amber')
    blocks.replaceItem('moresnifferflowers:amber_shard', 'thaumaturge:amber')
    blocks.replaceItem('aether:gingerbread_man', 'create_confectionery:gingerbread_man')
    blocks.replaceItem('etcetera:cotton_seeds', 'weaversparadise:cotton_seeds')
    blocks.replaceItem('faunaandorchestra:cotton_seeds', 'weaversparadise:cotton_seeds')
    blocks.replaceItem('etcetera:cotton_flower', 'weaversparadise:cotton_boll')
    blocks.replaceItem('faunaandorchestra:cotton', 'weaversparadise:cotton_boll')

    // Removals
    blocks.removeItem('dimdoors:frayed_filament') // Doesn't do anything
    blocks.removeItem('oritech:banana') // Replace with bananas from Neapolitan plants. Still obtainable through cursed sag mill recipe

    // Try one random fossil after Silk Touch and before the bone fallback.
    const fossilDrop = LootEntry.group().when(conditions => {
        conditions.survivesExplosion()
        conditions.randomTableBonus('minecraft:fortune', [0.01, 0.0125, 0.015, 0.0175])
    })
    const fossils = ['chicken', 'creeper', 'guardian', 'ocelot', 'sheep', 'villager', 'wolf']
    fossils.forEach(mob => {
        fossilDrop.addEntry(LootEntry.of('betterarcheology:' + mob + '_fossil_head'))
        fossilDrop.addEntry(LootEntry.of('betterarcheology:' + mob + '_fossil_body'))
    })

    const orePool = event.getLootTable('netherexp:blocks/fossil_ore').firstPool()
    const alternatives = orePool.getEntries().get(0).getEntries()
    alternatives.add(1, fossilDrop)
})
