// priority: 10

ServerEvents.recipes(event => {

    const POURING_PREFIX = 'perpendicular:pouring/';

    event.recipes.brewinandchewin.keg_pouring('ratatouille:compost_tea_bottle', Fluid.of('ratatouille:compost_tea', 100), 'minecraft:glass_bottle').id(`${POURING_PREFIX}compost_tea`)

})
