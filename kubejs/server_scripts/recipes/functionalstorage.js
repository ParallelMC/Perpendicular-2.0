// priority: 10

ServerEvents.recipes(event => {

    const COMPACTING_PREFIX = 'perpendicular:custom_compacting/';

    // -----------------
    // Custom compacting
    // -----------------

    // Storage blocks
    event.recipes.functionalstorage.custom_compacting('8x spelunkery:charcoal_lump', 'minecraft:charcoal').id(`${COMPACTING_PREFIX}charcoal_lump`)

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
