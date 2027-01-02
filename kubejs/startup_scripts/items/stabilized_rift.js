StartupEvents.registry('item', event => {
    event.create('kubejs:stabilized_rift')
        .displayName('Stabilized Rift')
        .texture('runiclib:mob_effect/traversal')
        .component('minecraft:enchantment_glint_override', true)
})
