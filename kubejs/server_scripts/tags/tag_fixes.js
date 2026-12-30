// priority: 200
// Restore valid entries from malformed upstream tag files.
ServerEvents.tags('block', event => {
    const registered = new Set();
    event.getElementIds().forEach(id => registered.add(String(id)));
    const add = (tag, ids) => {
        const valid = ids.filter(id => registered.has(id));
        if (valid.length) event.add(tag, valid);
    };

    // Sable Physics Compat 1.3.0: trailing comma invalidates the whole tag.
    add('sable:bouncy', [
        'galosphere:stranded_membrane_block',
        'the_bumblezone:royal_jelly_block',
        'netherexp:magma_cream_block',
        'ironfurnaces:million_furnace',
        'alexscaves:sundrop',
        'moresnifferflowers:corrupted_sludge',
        'enderscape:drift_jelly_block'
    ]);

    // Tracks 1.0.1: uppercase "Tracks:" is not a valid resource namespace.
    const tracks = ['tracks:track_mount', 'tracks:suspension_track', 'tracks:track_drive_wheel'];
    add('minecraft:mineable/axe', ['tracks:track_mount']);
    add('minecraft:mineable/pickaxe', tracks);
    add('create:safe_nbt', tracks);
});

ServerEvents.tags('entity_type', event => {
    // No Man's Land references a fish that is not registered in this version.
    const registered = new Set();
    event.getElementIds().forEach(id => registered.add(String(id)));
    if (!registered.has('nomansland:cave_carp')) {
        event.remove('c:fishes', 'nomansland:cave_carp');
    }
});
