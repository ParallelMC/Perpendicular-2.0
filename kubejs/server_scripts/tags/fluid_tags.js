// priority: 100

ServerEvents.tags('fluid', event => {

    // TFMG fluid compatibility
    event.add('c:crude_oil', 'oritech:still_oil')
    event.add('c:heavy_oil', 'oritech:still_heavy_oil')
    event.add('c:lubrication_oil', 'pneumaticcraft:lubricant')

    const fireboxFuels = [
        'pneumaticcraft:lpg',
        'oritech:still_diesel',
        'pneumaticcraft:diesel',
        'oritech:still_naphtha',
        'pneumaticcraft:kerosene'
    ]
    fireboxFuels.forEach((entry) => {
        event.add('tfmg:firebox_fuel', entry)
    });

    const fuels = [
        '#c:biodiesel',
        '#c:diesel',
        '#c:gasoline',
        '#c:lpg',
        '#c:naphtha',
        '#c:kerosene',
        'createbb:hydrogen'
    ]
    fuels.forEach((entry) => {
        event.add('c:fuel', entry)
    });

    const gases = [
        'pneumaticcraft:lpg',
        'createbb:hydrogen',
        'createbb:oxygen'
    ]
    gases.forEach((entry) => {
        event.add('tfmg:gas', entry)
    });

    const flammable = [
        '#c:biodiesel',
        '#c:plantoil',
        '#c:crude_oil',
        '#c:heavy_oil',
        '#c:diesel',
        '#c:gasoline',
        '#c:lpg',
        '#c:naphtha',
        '#c:kerosene',
        '#c:lubrication_oil',
        'createbb:hydrogen'
    ]
    flammable.forEach((entry) => {
        event.add('tfmg:flammable', entry)
        event.add('c:ignites', entry)
        event.add('create_dragons_plus:fragile_fluid_tank/explosive', entry)
    });

    // Liquid silicon
    const liquidSilicon = [
        'oritech:still_silicon_wash',
        'tfmg:liquid_silicon'
    ]
    liquidSilicon.forEach((entry) => {
        event.add('perpendicular:liquid_silicon', entry)
    });

});
