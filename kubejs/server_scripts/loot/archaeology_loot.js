// priority: 5

LootJS.lootTables(event => {
    const blocks = event.modifyLootTables(LootType.ARCHAEOLOGY)
    blocks.replaceItem('darkerdepths:amber', 'thaumaturge:amber')
    blocks.replaceItem('darkerdepths:rope', 'supplementaries:rope')
})
