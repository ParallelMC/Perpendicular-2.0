// priority: 150

ServerEvents.tags('fluid', event => {

    // Fuels
    event.add('c:crude_oil', 'oritech:still_oil')
    event.add('c:heavy_oil', 'oritech:still_heavy_oil')
    event.add('c:lubrication_oil', 'pneumaticcraft:lubricant')
    event.add('c:biofuel', 'pneumaticcraft:biodiesel')

    event.remove('c:diesel', 'oritech:diesel')
    event.remove('c:diesel', 'tfmg:diesel')
    event.remove('c:naphtha', 'tfmg:naphtha')
    event.remove('c:lubrication_oil', 'tfmg:lubrication_oil')
    event.remove('c:kerosene', 'tfmg:kerosene')
    event.remove('c:gasoline', 'tfmg:gasoline')
    event.remove('c:biofuel', 'createaddition:bioethanol')
    event.remove('c:biofuel', 'oritech:still_biofuel')
    event.remove('c:biodiesel', 'oritech:still_biofuel')
    event.remove('c:lpg', 'tfmg:lpg')
    event.remove('c:heavy_oil', 'tfmg:heavy_oil')
    event.remove('c:plantoil', 'createaddition:seed_oil')

    const fireboxFuels = [
        '#c:lpg',
        '#c:diesel',
        '#c:naphtha',
        '#c:kerosene'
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
        '#c:lpg',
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
