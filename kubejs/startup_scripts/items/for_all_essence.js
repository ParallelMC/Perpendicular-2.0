StartupEvents.registry('item', event => {
    event.create('kubejs:for_all_essence')
        .displayName('∀ Essence')
        .texture('thaumaturge:mob_effect/warp_ward')
        .component('minecraft:enchantment_glint_override', true)
})
