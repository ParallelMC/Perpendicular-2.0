// priority: 10

ServerEvents.recipes(event => {

    const COMPACTING_PREFIX = 'perpendicular:custom_compacting/';

    // -----------------
    // Custom compacting
    // -----------------

    // Storage blocks
    event.recipes.functionalstorage.custom_compacting('8x spelunkery:charcoal_lump', 'minecraft:charcoal').id(`${COMPACTING_PREFIX}charcoal_lump`)
    event.recipes.functionalstorage.custom_compacting('4x lilis_pottery:blue_clay_ball', 'lilis_pottery:blue_clay').id(`${COMPACTING_PREFIX}blue_clay_ball`)
    event.recipes.functionalstorage.custom_compacting('4x lilis_pottery:red_clay_ball', 'lilis_pottery:red_clay').id(`${COMPACTING_PREFIX}red_clay_ball`)
    event.recipes.functionalstorage.custom_compacting('4x lilis_pottery:yellow_clay_ball', 'lilis_pottery:yellow_clay').id(`${COMPACTING_PREFIX}yellow_clay_ball`)
    event.recipes.functionalstorage.custom_compacting('4x lilis_pottery:white_clay_ball', 'lilis_pottery:white_clay').id(`${COMPACTING_PREFIX}white_clay_ball`)
    event.recipes.functionalstorage.custom_compacting('4x lilis_pottery:black_clay_ball', 'lilis_pottery:black_clay').id(`${COMPACTING_PREFIX}black_clay_ball`)
    event.recipes.functionalstorage.custom_compacting('4x tfmg:fireclay_ball', 'tfmg:fireclay').id(`${COMPACTING_PREFIX}black_clay_ball`)

    event.shapeless('tfmg:fossilstone', 'netherexp:fossil_fuel').id('perpendicular:crafting/fossilstone');


    /*
    function compacting(higher, higherCount, lower, lowerCount, id) {
        event.custom({
            "type": "functionalstorage:custom_compacting",
            "higher_input": {
                "id": higher, //Why did they change this key to 'id' from 'item' I mean thats kind of pointless...
                "count": higherCount
            },
            "lower_input": {
                "id": lower,
                "count": lowerCount
            }
        }).id(`perpendicular:custom_compacting/${id}`);
    }
    */
})
