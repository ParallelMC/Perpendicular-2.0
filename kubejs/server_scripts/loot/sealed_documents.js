// Remains already use vanilla loot containers. Reliable Replacer converts the
// four reinforced chests, preserving each structure's original LootTable.
LootJS.lootTables(event => {
    global.illagerDocuments.forEach(doc => {
        event.modifyLootTables('immersive_pillagers:chests/' + doc[0])
            .replaceItem('immersive_pillagers:research_note', 'kubejs:sealed_document_' + doc[1])
    })
})

global.illagerDocuments.forEach(doc => {
    const topic = doc[1]
    ItemEvents.rightClicked('kubejs:sealed_document_' + topic, event => {
        if (event.level.isClientSide()) return
        const player = event.player
        const inventory = player.getInventory()
        // Let KubeJS match the registered item directly, including keys with components.
        const slot = inventory.find('immersive_pillagers:rusty_key')
        if (slot >= 0) {
            const key = inventory.getStackInSlot(slot)

            // Reading the original note awards the criterion through the mod's own handler.
            const note = Item.of('immersive_pillagers:research_note', 1, {
                'minecraft:custom_data': {
                    ResearchId: topic,
                    ScribbleImage: 'immersive_pillagers:textures/gui/scribbles/' + topic + '.png',
                    Title: 'document.immersive_pillagers.' + topic + '.title',
                    Text: 'document.immersive_pillagers.' + topic + '.text'
                }
            })
            if (note.isEmpty()) return
            key.shrink(1)
            player.setItemInHand(event.hand, note)
            event.cancel()
            return
        }
        player.displayClientMessage(Text.gold('You need a Rusty Key to break the seal.'), true)
        event.cancel()
    })
})
