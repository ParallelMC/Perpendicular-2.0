// priority: 150

ServerEvents.tags("worldgen/biome", (event) => {

    // We'll often be removing these biomes from tags because WWOO changes these biomes to be wasteland-esque
    const windsweptBiomesToRemove = [
        'minecraft:windswept_forest',
        'minecraft:windswept_gravelly_hills',
        'minecraft:windswept_hills'
    ]

    // Remove NML clovers from WWOO's windswept forest/hills/gravelly hills
    const cloverTag = 'nomansland:feature_addition/has_clovers'
    const cloverBiomes = event.get(cloverTag).getObjectIds()
        .filter(id => !windsweptBiomesToRemove.includes(String(id)))
    event.removeAll(cloverTag)
    event.add(cloverTag, cloverBiomes)

    // Remove NML fallen trees from WWOO's windswept forest
    event.remove('nomansland:feature_addition/has_fallen_trees_sparse', 'minecraft:windswept_forest')

    // Remove NML field mushroom from WWOO's windswept forest/hills/gravelly hills
    event.remove('nomansland:feature_addition/has_field_mushroom', windsweptBiomesToRemove)

    // Remove NML overworld foliage from WWOO's windswept forest/hills/gravelly hills
    const overworldFoliageTag = 'nomansland:feature_addition/has_overworld_foliage'
    const overworldFoliageBiomes = event.get(overworldFoliageTag).getObjectIds()
        .filter(id => !windsweptBiomesToRemove.includes(String(id)))
    event.removeAll(overworldFoliageTag)
    event.add(overworldFoliageTag, overworldFoliageBiomes)

    // Remove NML ponds from WWOO's windswept forest/hills/gravelly hills
    const pondsTag = 'nomansland:feature_addition/has_pond_common'
    const pondsBiomes = event.get(pondsTag).getObjectIds()
        .filter(id => !windsweptBiomesToRemove.includes(String(id)))
    event.removeAll(pondsTag)
    event.add(pondsTag, pondsBiomes)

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

    // Tropicraft biomes for structures and ore generation
    const rainforests = '#perpendicular:tropics/rainforests'
    const mangroves = '#perpendicular:tropics/mangroves'
    const oceans = '#perpendicular:tropics/ocean'
    const campBiomes = ['tropicraft:tropics', 'tropicraft:rainforest', 'tropicraft:osa_rainforest']
    const allTropics = '#perpendicular:tropics/all'

    event.add('perpendicular:tropics/cave_structures', ['#minecraft:is_overworld', allTropics])
    event.add('perpendicular:tropics/rainforests', ['tropicraft:rainforest', 'tropicraft:osa_rainforest', 'tropicraft:bamboo_rainforest'])
    event.add('perpendicular:tropics/mangroves', ['tropicraft:mangroves', 'tropicraft:overgrown_mangroves'])
    event.add('perpendicular:tropics/inland', ['tropicraft:tropics', 'tropicraft:tropical_peaks', rainforests])
    event.add('perpendicular:tropics/ocean', ['tropicraft:kelp_forest', 'tropicraft:ocean'])
    event.add('perpendicular:tropics/all', ['#perpendicular:tropics/inland', mangroves, 'tropicraft:river', 'tropicraft:beach', 'tropicraft:ocean', 'tropicraft:kelp_forest'])

    const moveToTropics = (tag, biomes) => {
        event.removeAll(tag)
        event.add(tag, biomes)
    }

    // Edit tags to avoid changing unrelated structures
    event.add('perpendicular:tropics/amethyst_nest', ['minecraft:lush_caves', rainforests])
    event.add('perpendicular:tropics/jungle_structures', ['#nova_structures:collections/jungles', rainforests])
    event.add('perpendicular:tropics/mangrove_structures', ['minecraft:mangrove_swamp', mangroves])

    // Surface structures
    moveToTropics('block_factorys_bosses:kraken_ship', oceans)
    event.add('supplementaries:has_galleons', oceans)
    event.add('grim_kingdoms:ship2', oceans)
    event.add('minecraft:has_structure/shipwreck', oceans)
    event.add('minecraft:has_structure/shipwreck_beached', 'tropicraft:beach')
    event.add('minecraft:has_structure/buried_treasure', 'tropicraft:beach')
    moveToTropics('ribbits:has_structure/ribbit_village', mangroves)
    moveToTropics('betterarcheology:has_structure/archeologist_camp_grassy', campBiomes)
    event.add('minecraft:has_structure/abandoned_camp_bamboo_jungle', 'tropicraft:bamboo_rainforest')
    event.add('minecraft:has_structure/abandoned_camp_sparse_jungle', campBiomes)
    event.add('betterarcheology:has_structure/temple_jungle', rainforests)
    event.add('betterarcheology:has_structure/fossil_jungle_0', rainforests)
    event.add('betterarcheology:has_structure/fossil_jungle_1', rainforests)

    // Underground structures
    // Used only by the Rootwood dwelling and No Man's Land small dungeon overrides.
    event.add('betterdungeons:has_structure/skeleton_dungeon', allTropics)
    event.add('betterdungeons:has_structure/small_dungeon', allTropics)
    event.add('betterdungeons:has_structure/spider_dungeon', allTropics)
    event.add('betterdungeons:has_structure/zombie_dungeon', allTropics)
    event.add('zhopo:has_structure/bamboo_mineshaft', 'tropicraft:bamboo_rainforest')
    event.add('zhopo:has_structure/jungle_mineshaft', rainforests)
    event.add('zhopo:has_structure/mangrove_mineshaft', mangroves)
    event.add('zhopo:has_structure/mud_mineshaft', [mangroves, 'tropicraft:river'])
    event.add('galosphere:has_structure/forgotten_ruins', allTropics)
    moveToTropics('cataclysm:has_structure/ancient_factory_biomes', allTropics)
    moveToTropics('spectrum:has_structure/preservation_ruins', allTropics)  // This is a consequential progression change - note in Spectrum guidebook

});