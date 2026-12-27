// priority: 150

ServerEvents.tags("worldgen/biome", (event) => {

    // Disable Farmers Respite coffee plants 
    event.removeAll('farmersrespite:coffee_biomes')

    // Disable PNC oil deposits
    event.removeAll('pneumaticcraft:has_surface_oil_lakes')
    event.removeAll('pneumaticcraft:has_underground_oil_lakes')

});
