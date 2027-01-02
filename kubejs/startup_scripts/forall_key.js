// The ∀ Key (changes here need a full game restart). Uses the Supplementaries key texture with a glint.
StartupEvents.registry('item', event => {
    event.create('prep:forall_key')
        .displayName('∀ Key')
        .maxStackSize(1)
        .glow(true)
        .texture('supplementaries:item/key')
        .tooltip('§7Right click to use it. Some names mean something.')
})
