// priority: 150

// -----------------
// Curios and accessories
// -----------------

ServerEvents.tags('item', event => {

    // Add dedicated slot for wireless terminals
    const wirelessTerminals = [
        /ae2:wireless.*terminal/,
        'merequester:wireless_requester_terminal',
        /ae2wtlib:wireless.*terminal/,
        'extendedae:wireless_ex_pat',
        'advanced_ae:wireless_quantum_crafter_terminal',
        'lightmanscurrency:portable_atm'
    ]
    wirelessTerminals.forEach((entry) => {
        event.remove('curios:curio', entry)
        event.add('curios:wireless_terminal', entry)
    });

    // Restrict portable AE2 cells to the main inventory, for consistency with the AE2 addons
    event.remove('curios:curio', [
        /ae2:portable_item_cell/,
        /ae2:portable_fluid_cell/
    ]);

    // Allow glasses in both the face and head slots
    event.add('curios:face', [
        'advancedperipherals:smart_glasses',
        'advancedperipherals:smart_glasses_netherite',
        'create:goggles',
        'thaumaturge:goggles_revealing'
    ]);

    event.add('curios:head', [
        'spectrum:glow_vision_goggles'
    ]);

    // Restrict backpacks to the curios back slot
    event.remove('accessories:back', [
        /sophisticatedbackpacks:.*backpack/
    ]);

    // Add more options for the waist and talisman slots
    event.remove('curios:hands', 'netherman:chance_totem')
    event.remove('curios:ring', 'netherman:chance_totem')
    event.remove('curios:curio', 'pneumaticcraft:memory_stick')
    event.add('curios:belt', 'pneumaticcraft:memory_stick')
    event.add('curios:charm', 'pneumaticcraft:memory_stick')
    event.add('curios:waist', [
        'pneumaticcraft:memory_stick',
        'supplementaries:quiver',
        'supplementaries:key'
    ]);
    event.add('curios:talisman', [
        'pneumaticcraft:memory_stick',
        'minecraft:totem_of_undying',
        'friendsandfoes:totem_of_freezing',
        'friendsandfoes:totem_of_illusion',
        'netherman:chance_totem'
    ]);
});
