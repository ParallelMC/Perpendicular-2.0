// priority: 150

ServerEvents.tags("worldgen/biome", (event) => {

    // Fixed bugged biome modifier from Jaden's Nether Expansion
    event.add('netherexp:soul_has_feature/ecto_soul_sand', '#netherexp:has_feature/ecto_soul_sand')

    // Disable Farmers Respite coffee plants 
    event.removeAll('farmersrespite:coffee_biomes')

    // Disable PNC oil deposits
    event.removeAll('pneumaticcraft:has_surface_oil_lakes')
    event.removeAll('pneumaticcraft:has_underground_oil_lakes')

    // Make Cataclysm prison and abandoned structures more common
    event.add('cataclysm:has_structure/frosted_prison_biomes', [
        'minecraft:ice_spikes', 'minecraft:snowy_taiga', 'nomansland:frozen_woods'
    ])
    // Move Cataclysm acropolis to the Aether
    // This was 1 block too tall to fit in the dimension so there is a custom structure file as well
    event.removeAll('cataclysm:has_structure/acropolis_biomes')
    event.add('cataclysm:has_structure/acropolis_biomes', '#aether:is_aether')

});
