StartupEvents.registry('item', event => {
    event.create('kubejs:aetherium_alloy')
        .displayName('Aetherium Alloy')
        .texture('create_aquatic_ambitions:item/prismarine_alloy')
        .component('minecraft:enchantment_glint_override', true)
        .tag(['c:ingots', 'aeronautics:levitite'])
})
