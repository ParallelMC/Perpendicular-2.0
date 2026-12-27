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
})
