// priority: 100

ServerEvents.tags('block', event => {
    // Ores with missing tag
    event.add('forge:ores', [
        'spelunkery:andesite_zinc_ore',
        'spelunkery:diorite_zinc_ore',
        'spelunkery:granite_zinc_ore'
    ]);

    // AE2 growth accelerator compat
    event.add('ae2:growth_acceleratable', 'opalescence:budding_opal');

});
