// Neither Aether resource is a JAOPCA material. Do not expose either as a
// common gem or dust: those forms can be obtained from finished resources.
StartupEvents.registry('item', event => {
    event.create('kubejs:zanite_concentrate').displayName('Zanite Concentrate')
        .texture('jaopca:item/crystal/modern_industrialization_crushed_dusts').color(0, 0xBA86FF)
    event.create('kubejs:ambrosium_concentrate').displayName('Ambrosium Concentrate')
        .texture('jaopca:item/crystal/modern_industrialization_crushed_dusts').color(0, 0xFFDB65)
})
