// Server currency, paid out by Daily Supply. Changes here need a full game restart.
// Custom icon: replace kubejs/assets/prep/textures/item/token.png (square, 16x16 or 32x32).
StartupEvents.registry('item', event => {
    event.create('prep:token')
        .displayName('Token')
        .texture('prep:item/token')
})
