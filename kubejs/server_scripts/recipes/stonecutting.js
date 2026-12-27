// priority: 10

ServerEvents.recipes(event => {
    const RECIPE_PREFIX = 'perpendicular:stonecutting/';

    // Backported vanilla blocks
    event.stonecutting('minecraft:cinnabar', 'spelunkery:cinnabar').id(`${RECIPE_PREFIX}cinnabar_block`);
})
