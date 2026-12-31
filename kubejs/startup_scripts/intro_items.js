// Items for the opening sequence (changes here need a full game restart). The communicator texture is animated (see its .mcmeta).
StartupEvents.registry('item', event => {
    event.create('prep:communicator')
        .displayName('Communicator')
        .maxStackSize(1)
        .texture('prep:item/communicator')
        .tooltip('§7Standard issue. Keep it close.')
})
