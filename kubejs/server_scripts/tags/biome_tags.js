// priority: 150

ServerEvents.tags("worldgen/biome", (event) => {

    // Fixed bugged biome modifier from Jaden's Nether Expansion
    event.add('netherexp:soul_has_feature/ecto_soul_sand', '#netherexp:has_feature/ecto_soul_sand')

    // Disable Farmers Respite coffee plants 
    event.removeAll('farmersrespite:coffee_biomes')

    // Disable PNC oil deposits
    event.removeAll('pneumaticcraft:has_surface_oil_lakes')
    event.removeAll('pneumaticcraft:has_underground_oil_lakes')

});
