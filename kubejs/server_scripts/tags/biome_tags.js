// priority: 150

ServerEvents.tags("worldgen/biome", (event) => {

  // Helper function to add biomes to tags
  const addBiomes = (tags, biomes) => {
    tags.forEach(tag => event.add(tag, biomes))
  }

  // Outer End biomes
  const outerEndBiomes = event.get('#minecraft:is_end').getObjectIds()
  outerEndBiomes.remove('minecraft:the_end')

  // We'll often be removing these biomes from tags because WWOO changes these biomes to be wasteland-esque
  const windsweptBiomesToRemove = [
   'minecraft:windswept_forest',
   'minecraft:windswept_gravelly_hills',
   'minecraft:windswept_hills'
  ]

  // Add Tropicraft ocean biomes to #minecraft:is_ocean
  event.add('minecraft:is_ocean', [
    'tropicraft:kelp_forest',
    'tropicraft:ocean'
  ])

  // Remove NML clovers from WWOO's windswept forest/hills/gravelly hills
  const cloverTag = 'nomansland:feature_addition/has_clovers'
  const cloverBiomes = event.get(cloverTag).getObjectIds()
   .filter(id => !windsweptBiomesToRemove.includes(String(id)))
  event.removeAll(cloverTag)
  event.add(cloverTag, cloverBiomes)

  // // Remove NML clovers
  // event.removeAll('nomansland:feature_addition/has_clovers')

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
  const tropicRainforests = '#perpendicular:tropics/rainforests'
  const tropicMangroves = '#perpendicular:tropics/mangroves'
  const tropicOceans = '#perpendicular:tropics/ocean'
  const tropicCampBiomes = ['tropicraft:tropics', 'tropicraft:rainforest', 'tropicraft:osa_rainforest']
  const allTropics = '#perpendicular:tropics/all'

  event.add('perpendicular:tropics/cave_structures', ['#minecraft:is_overworld', allTropics])
  event.add('perpendicular:tropics/rainforests', ['tropicraft:rainforest', 'tropicraft:osa_rainforest', 'tropicraft:bamboo_rainforest'])
  event.add('perpendicular:tropics/mangroves', ['tropicraft:mangroves', 'tropicraft:overgrown_mangroves'])
  event.add('perpendicular:tropics/inland', ['tropicraft:tropics', 'tropicraft:tropical_peaks', tropicRainforests])
  event.add('perpendicular:tropics/ocean', ['tropicraft:kelp_forest', 'tropicraft:ocean'])
  event.add('perpendicular:tropics/all', ['#perpendicular:tropics/inland', tropicMangroves, 'tropicraft:river', 'tropicraft:beach', 'tropicraft:ocean', 'tropicraft:kelp_forest'])

  const moveToTropics = (tag, biomes) => {
      event.removeAll(tag)
      event.add(tag, biomes)
  }

  // Edit tags to avoid changing unrelated structures
  event.add('perpendicular:tropics/amethyst_nest', ['minecraft:lush_caves', tropicRainforests])
  event.add('perpendicular:tropics/jungle_structures', ['#nova_structures:collections/jungles', tropicRainforests])
  event.add('perpendicular:tropics/mangrove_structures', ['minecraft:mangrove_swamp', tropicMangroves])

  // Surface structures
  event.add('supplementaries:has_galleons', tropicOceans)
  event.add('grim_kingdoms:ship2', tropicOceans)
  event.add('minecraft:has_structure/shipwreck', tropicOceans)
  event.add('minecraft:has_structure/shipwreck_beached', 'tropicraft:beach')
  event.add('minecraft:has_structure/buried_treasure', 'tropicraft:beach')
  moveToTropics('ribbits:has_structure/ribbit_village', tropicMangroves)
  moveToTropics('betterarcheology:has_structure/archeologist_camp_grassy', tropicCampBiomes)
  event.add('minecraft:has_structure/abandoned_camp_bamboo_jungle', 'tropicraft:bamboo_rainforest')
  event.add('minecraft:has_structure/abandoned_camp_sparse_jungle', tropicCampBiomes)
  event.add('betterarcheology:has_structure/temple_jungle', tropicRainforests)
  event.add('betterarcheology:has_structure/fossil_jungle_0', tropicRainforests)
  event.add('betterarcheology:has_structure/fossil_jungle_1', tropicRainforests)

  // Underground structures
  // Used only by the Rootwood dwelling and No Man's Land small dungeon overrides.
  event.add('betterdungeons:has_structure/skeleton_dungeon', allTropics)
  event.add('betterdungeons:has_structure/small_dungeon', allTropics)
  event.add('betterdungeons:has_structure/spider_dungeon', allTropics)
  event.add('betterdungeons:has_structure/zombie_dungeon', allTropics)
  event.add('zhopo:has_structure/bamboo_mineshaft', 'tropicraft:bamboo_rainforest')
  event.add('zhopo:has_structure/jungle_mineshaft', tropicRainforests)
  event.add('zhopo:has_structure/mangrove_mineshaft', tropicMangroves)
  event.add('zhopo:has_structure/mud_mineshaft', [tropicMangroves, 'tropicraft:river'])
  event.add('galosphere:has_structure/forgotten_ruins', allTropics)
  moveToTropics('cataclysm:has_structure/ancient_factory_biomes', allTropics)
  moveToTropics('spectrum:has_structure/preservation_ruins', allTropics)  // This is a consequential progression change - note in Spectrum guidebook



  // Prevent Vanilla Backport bushes from spawning in WWOO's windswept forest/hills/gravelly hills
  const bushesTag = 'minecraft:spawns_bushes'
  const bushesBiomes = event.get(bushesTag).getObjectIds()
   .filter(id => !windsweptBiomesToRemove.includes(String(id)))
  event.removeAll(bushesTag)
  event.add(bushesTag, bushesBiomes)
  // Spawn bushes in some NML biomes
  event.add(bushesTag, [
    'nomansland:autumnal_forest',
    'nomansland:boreal_forest',
    'nomansland:maple_forest',
    "#nomansland:old_growth_forest"
  ])

  // Prevent Vanilla Backport from spawning fallen oak trees in WWOO's windswept forest/hills/gravelly hills
  const fallenOakTag = 'minecraft:spawns_fallen_oak_trees'
  const fallenOakBiomes = event.get(fallenOakTag).getObjectIds()
   .filter(id => !windsweptBiomesToRemove.includes(String(id)))
  event.removeAll(fallenOakTag)
  event.add(fallenOakTag, fallenOakBiomes)

  // Prevent Vanilla Backport from spawning rare fallen spruce trees in WWOO's windswept forest/hills/gravelly hills
  const fallenSpruceTag = 'minecraft:spawns_fallen_spruce_trees_rarely'
  const fallenSpruceBiomes = event.get(fallenSpruceTag).getObjectIds()
   .filter(id => !windsweptBiomesToRemove.includes(String(id)))
  event.removeAll(fallenSpruceTag)
  event.add(fallenSpruceTag, fallenSpruceBiomes)

  // Prevent Vanilla Backport from spawning firefly bushes in WWOO's windswept forest/hills/gravelly hills
  const fireflyTag = 'minecraft:spawns_firefly_bushes'
  const fireflyBiomes = event.get(fireflyTag).getObjectIds()
   .filter(id => !windsweptBiomesToRemove.includes(String(id)))
  event.removeAll(fireflyTag)
  event.add(fireflyTag, fireflyBiomes)

  // Add some abandoned camps to NML biomes
  event.add('minecraft:has_structure/abandoned_camp_dappled_forest', 'nomansland:autumnal_forest')
  event.add('minecraft:has_structure/abandoned_camp_forest', [
    'nomansland:boreal_forest',
    'nomansland:maple_forest',
    "#nomansland:old_growth_forest"
  ])
  event.add('minecraft:has_structure/abandoned_camp_meadow', 'nomansland:lavender_field')
  event.add('minecraft:has_structure/abandoned_camp_snowy_taiga', 'nomansland:frozen_woods')
  event.add('minecraft:has_structure/abandoned_camp_swamp', [
    'nomansland:bog',
    'nomansland:dark_swamp'
  ])
  event.add('minecraft:has_structure/abandoned_camp_taiga', 'nomansland:dark_taiga')

  // Add subterrous + quark cave biomes to #c:is_cave tag
  event.add('c:is_cave', [
    'quark:glimmering_weald',
    'subterrous:redstone_caves',
    'subterrous:rootwood_thicket'
  ])

  // Add Galosphere forgotten ruins to more biomes
  event.add('galosphere:has_structure/forgotten_ruins', [
    '#c:is_desert',
    '#c:is_cave',
    '#c:is_swamp',
    '#c:is_plains',
    '#c:is_stony_shores',
    '#c:is_icy',
    '#c:is_savanna',
    '#c:is_snowy'
  ])

  // Add more biomes to some Darker Depths structures
  event.add('darkerdepths:has_structure/rope_mine_desert', '#c:is_desert')
  event.add('darkerdepths:has_structure/rope_mine_forest', [
    'nomansland:boreal_forest',
    "#nomansland:old_growth_forest",
    'nomansland:prairie'
  ])

  // Add Neapolitan plants to more biomes
  event.add('neapolitan:has_feature/banana_plant/rare', 'nomansland:tropical_beach')
  event.add('neapolitan:has_feature/adzuki_sprouts', [
    'minecraft:dappled_forest',
    "nomansland:autumnal_forest",
	  "nomansland:boreal_forest",
	  "nomansland:maple_forest",
    "#nomansland:old_growth_forest",
  ])
  const mintPondTag = 'neapolitan:has_feature/mint_pond'
  const mintPondBiomes = event.get(mintPondTag).getObjectIds()
   .filter(id => !windsweptBiomesToRemove.includes(String(id)))
  event.removeAll(mintPondTag)
  event.add(mintPondTag, mintPondBiomes)

  event.add('neapolitan:has_feature/strawberry_bush', 'nomansland:prairie')
  event.add('neapolitan:banana_plant_requires_sand', 'nomansland:tropical_beach')

  // Other misc Neapolitan stuff
  event.add('neapolitan:spawns_jungle_variant_chimpanzees', 'nomansland:lush_river')
  event.add('neapolitan:spawns_rainforest_variant_chimpanzees', 'nomansland:bayou')

  // Aether structure stuff
  event.add('aether:has_ruined_portal_desert', '#c:is_desert')
  event.add('aether:has_ruined_portal_jungle', 'nomansland:lush_river')
  event.add('aether:has_ruined_portal_standard', [
    'nomansland:boreal_forest',
    'nomansland:frozen_shore',
    'nomansland:frozen_woods'
  ])
  event.add('aether:has_ruined_portal_swamp', [
    "nomansland:blackwater_river",
	  "nomansland:bog",
	  "nomansland:dark_swamp"
  ])

  // Add more biomes to Dimensional Doors gateways
  event.add('dimdoors:enclosed_endstone_gateway', '#minecraft:is_end')
  event.add('dimdoors:enclosed_gateway', [
    '#minecraft:is_beach',
    '#minecraft:is_forest',
    '#minecraft:is_plains',
    '#minecraft:is_taiga'
  ])
  event.add('dimdoors:enclosed_mud_gateway', '#c:is_swamp')
  event.add('dimdoors:enclosed_prismarine_gateway', '#c:is_ocean')
  event.add('dimdoors:enclosed_quartz_gateway', '#minecraft:is_mountain')
  event.add('dimdoors:enclosed_sandstone_gateway', '#c:is_desert')
  
  // Remove some of the Quark fallen logs (covered by Vanilla Backport; NML's fallen trees seem to be all oak)
  event.removeAll('quark:has_fallen_birch')
  event.removeAll('quark:has_fallen_jungle')
  event.removeAll('quark:has_fallen_oak')
  event.removeAll('quark:has_fallen_spruce')

  // Configure some of the Quark fallen logs to be in more biomes
  event.add('quark:has_fallen_dark_oak', 'minecraft:dark_forest')
  event.add('quark:has_fallen_mangrove', 'minecraft:mangrove_swamp')

  // Thaumaturge mob spawning
  event.add('thaumaturge:has_spawn/brainy_husk', '#c:is_desert')

  // Thaumaturge block spawning
  event.add('thaumaturge:has_cinderpearl', '#c:is_desert')
  event.add('thaumaturge:has_cinderpearl', [
    'minecraft:pale_garden',
    'nomansland:dark_swamp',
    'nomansland:dark_taiga'
  ])

  // Jaden's Nether Expansion mob stuff
  event.add('netherexp:spawns_damp_variant_striders_and_siltmarram', 'netherdescent:crimson_gardens')

  // Jaden's Nether Expansion structure stuff
  event.add('netherexp:has_structure/chapel', 'netherdescent:crimson_gardens')

  // Spectrum biome tag stuff
  event.add('spectrum:colored_trees_generating_in', '#c:is_plains')

  // Arts & Crafts stuff
  event.add('arts_and_crafts:gypsum_can_generate_in', '#c:is_desert')
  event.add('arts_and_crafts:ochre_pietraforte_patch', [
    '#c:is_desert',
    'nomansland:tropical_beach'
    ])
  event.add('arts_and_crafts:soapstone_can_generate_in', [
    '#minecraft:is_jungle',
    'nomansland:tropical_beach',
    'minecraft:dappled_forest', // adding some non-snowy forest biomes here
    'minecraft:pale_garden',
    '#nomansland:old_growth_forest', 
    'nomansland:autumnal_forest',
    'nomansland:boreal_forest',
    'nomansland:maple_forest',
    '#c:is_desert',
    'darkerdepths:glowshroom_forest',
    'galosphere:lichen_caves',
    'subterrous:rootwood_thicket',
    'quark:glimmering_weald',
    'nomansland:lavender_field', // #c:is_floral without the spectrum biome
    'nomansland:dark_taiga',
    '#c:is_plains'
  ])
  event.add('arts_and_crafts:verdant_pietraforte_patch', 'nomansland:boreal_forest')

  // Fix Better Archaeology biome collection tags
  event.add('betterarcheology:collections/deserts', '#c:is_desert')
  event.add('betterarcheology:collections/meadows', 'nomansland:lavender_field')
  event.add('betterarcheology:collections/plains', '#c:is_plains')
  event.add('betterarcheology:collections/taigas', '#minecraft:is_taiga')

  // Fix YUNG's Better Dungeons biome tags
  const betterDungeonTypes = [
    'betterdungeons:has_structure/skeleton_dungeon',
    'betterdungeons:has_structure/small_dungeon',
    'betterdungeons:has_structure/spider_dungeon',
    'betterdungeons:has_structure/zombie_dungeon'
  ]
  const betterDungeonBiomes = [
    '#c:is_desert',
    '#c:is_icy',
    '#c:is_plains',
    '#c:is_savanna',
    '#c:is_cave',
    '#c:is_swamp'
  ]
  addBiomes(betterDungeonTypes, betterDungeonBiomes)

  // Fix YUNG's Better Witch Huts biome tags
  event.add('betterwitchhuts:has_structure/better_witch_hut', '#c:is_swamp')
  event.add('betterwitchhuts:has_structure/witch_circle', '#c:is_swamp')
  
  // Fix BOMD biome tags
  event.add('bosses_of_mass_destruction:collections/cold', '#c:is_cold/overworld')
  event.add('bosses_of_mass_destruction:collections/in_end', outerEndBiomes)
  event.add('bosses_of_mass_destruction:has_structure/void_blossom', [
    '#c:is_desert',
    '#c:is_cave',
    '#c:is_swamp',
    '#c:is_plains',
    '#minecraft:is_savanna',
    '#c:is_snowy'
  ])

  // Fix Buzzier Bees tags
  event.add('buzzier_bees:has_feature/white_clover', [
    'nomansland:boreal_forest',
    '#nomansland:old_growth_forest'
  ])
  event.remove('buzzier_bees:has_feature/white_clover', 'minecraft:windswept_forest')

  // Fix Cataclysm tags
  event.add('cataclysm:koboleton_spawn', '#c:is_desert')
  event.add('cataclysm:has_structure/cursed_pyramid_biomes', '#c:is_desert')

  // Fix Caverns and Chasms tags
  event.add('caverns_and_chasms:has_feature/spinel_ore', [
    'darkerdepths:glowshroom_forest',
    'galosphere:lichen_caves',
    'subterrous:rootwood_thicket',
    'quark:glimmering_weald'
  ])
  event.add('caverns_and_chasms:has_monster/lost_goat', 'nomansland:maple_grove')

  // Dungeon's Delight
  event.add('dungeonsdelight:wild_rotbulb_generates_in', '#c:is_swamp')

  // Enderman Overhaul
  event.add('endermanoverhaul:badlands_spawns', '#minecraft:is_badlands')
  event.add('endermanoverhaul:cave_spawns', '#c:is_cave')
  event.add('endermanoverhaul:crimson_forest_spawns', 'netherdescent:crimson_gardens')
  event.add('endermanoverhaul:dark_oak_spawns', [
    '#c:is_dark_forest',
    'nomansland:dark_swamp',
    'nomansland:dark_taiga'
  ])
  event.add('endermanoverhaul:desert_spawns', '#c:is_desert')
  event.add('endermanoverhaul:flower_fields_spawns', 'nomansland:lavender_field')
  event.add('endermanoverhaul:snowy_spawns', '#c:is_snowy')
  event.add('endermanoverhaul:soulsand_valley_spawns', 'netherexp:black_ice_glaciers')
  event.add('endermanoverhaul:swamp_spawns', '#c:is_swamp')

  // Envelope
  event.add('envelope:allows_charred_pigeon_spawns', '#netherdescent:nether')
  event.add('envelope:allows_pigeon_spawns', [
    'nomansland:lavender_field',
    '#c:is_old_growth',
    '#c:is_stony_shores'
  ])
  event.add('envelope:spawns_passenger_pigeons', '#c:is_old_growth')

  // Fauna and Orchestra
  event.add('faunaandorchestra:spawns_quirky_frog', '#c:is_dark_forest')

  // Friends and Foes
  event.add('friendsandfoes:collections/snowy', '#c:is_snowy')
  event.add('friendsandfoes:collections/taigas', '#minecraft:is_taiga')
  event.add('friendsandfoes:has_moobloom/buttercup', [
    '#c:is_flower_forest',
    'nomansland:lavender_field'
  ])
  event.add('friendsandfoes:has_structure/beekeeper_hut', 'nomansland:lavender_field')
  event.add('friendsandfoes:has_buttercup_patch', '#c:is_flower_forest')
  event.add('friendsandfoes:has_crab', 'nomansland:tropical_beach')
  event.add('friendsandfoes:has_desert_mauler', '#c:is_desert')
  event.add('friendsandfoes:has_penguin', '#c:is_stony_shores')

  // Fix Grim Kingdoms NML tags - some of the "nml:biome" tag entries have outdated biomes anyway,
  // but the converted "nomansland:biome" tag entry won't break the tag (ty LMFT)
  const grimKingdomsTagToFix = [
    'grimkingdoms:blackridge_watch',
    'grimkingdoms:blackridge_watch_taiga',
    'grimkingdoms:blackwater',
    'grimkingdoms:bramblepath',
    'grimkingdoms:camp1',
    'grimkingdoms:camp2',
    'grimkingdoms:camp3',
    'grimkingdoms:chillhall_plains_refuge',
    'grimkingdoms:chill_hallmanor',
    'grimkingdoms:decrown_monolith',
    'grimkingdoms:decrown_monolith_taiga',
    'grimkingdoms:east_spur_tower',
    'grimkingdoms:eldermoor',
    'grimkingdoms:frostbloom_bastion',
    'grimkingdoms:frozen_onion_fort',
    'grimkingdoms:frozen_onion_fort_taiga',
    'grimkingdoms:glacierfall_keep',
    'grimkingdoms:glacierfall_keep_plains',
    'grimkingdoms:glimmervault_fortress',
    'grimkingdoms:glimmervault_fortress_plains',
    'grimkingdoms:gnome_tall_tower',
    'grimkingdoms:gnome_tower',
    'grimkingdoms:gnomish_hut',
    'grimkingdoms:grain_sack_fort',
    'grimkingdoms:grain_sack_hold',
    'grimkingdoms:grain_sack_keep',
    'grimkingdoms:high_spur_tower',
    'grimkingdoms:long_pine_cabin',
    'grimkingdoms:meadow_flower_ruin',
    'grimkingdoms:meadow_ruin',
    'grimkingdoms:mill_stone',
    'grimkingdoms:nordic_cabin1',
    'grimkingdoms:nordic_cabin2',
    'grimkingdoms:nordic_cabin3',
    'grimkingdoms:nordic_cabin4',
    'grimkingdoms:north_spur_tower',
    'grimkingdoms:old_timber_watch',
    'grimkingdoms:pine_cabin',
    'grimkingdoms:river_bend_watch',
    'grimkingdoms:sandfell_outpost',
    'grimkingdoms:secluded_cabin',
    'grimkingdoms:shardspire_castle',
    'grimkingdoms:ship2',
    'grimkingdoms:ship3',
    'grimkingdoms:ship4',
    'grimkingdoms:ship5',
    'grimkingdoms:ship6',
    'grimkingdoms:ship7',
    'grimkingdoms:ship8',
    'grimkingdoms:ship9',
    'grimkingdoms:ship10',
    'grimkingdoms:ship11',
    'grimkingdoms:ship12',    
    'grimkingdoms:shipwreck1',
    'grimkingdoms:silentgale_citadel',
    'grimkingdoms:silentgale_citadel_plains',
    'grimkingdoms:slate_needle',
    'grimkingdoms:slate_thin_needle',
    'grimkingdoms:snowgrave_citadel',
    'grimkingdoms:south_spur_tower',
    'grimkingdoms:spruce_needle',
    'grimkingdoms:spruce_thin_needle',
    'grimkingdoms:stonyfell_outpost',
    'grimkingdoms:stonyfell_outpost_plains',
    'grimkingdoms:thatch_outpost',
    'grimkingdoms:thatch_roof',
    'grimkingdoms:tor_tower',
    'grimkingdoms:travelers_lodge',
    'grimkingdoms:weathered_colosseum',
    'grimkingdoms:west_spur_tower',
    'grimkingdoms:whitewarden_keep',
    'grimkingdoms:winterhold_citadel',
    'grimkingdoms:winterhold_citadel_taiga',
    'grimkingdoms:zweiberg',
    'grimkingdoms:zweiberg_plains',
    'grimkingdoms:zweiberg_taiga'
  ]
  grimKingdomsTagToFix.forEach(tagId => {
    event.get(tagId).entries.forEach(e => {
      // Change all the "nml:biome" tag entries to "nomansland:biome"
      const match = String(e.entry()).match(/^(#?)nml:([^?]+)/)
      if (match) 
        event.add(tagId, `${match[1]}nomansland:${match[2]}`)
    })
  })

  // Haunted Harvest
  event.add('hauntedharvest:has_abandoned_farm', '#c:is_plains')

  // Immersive Pillagers
  event.add('immersive_pillagers:boat', '#c:is_swamp')
  event.add('immersive_pillagers:camel', [
    '#minecraft:is_badlands',
    '#c:is_desert',
    '#minecraft:is_savanna'
  ])
  event.add('immersive_pillagers:ground', [
    'minecraft:dappled_forest',
    'nomansland:autumnal_forest',
    'nomansland:boreal_forest',
    'nomansland:maple_forest',
    '#nomansland:old_growth_forest',
    '#c:is_plains'
  ])
  event.add('immersive_pillagers:horse', [
    'nomansland:lavender_field',
    '#c:is_plains',
  ])
  event.add('immersive_pillagers:undead', [
    '#c:is_dark_forest',
    '#c:is_swamp'
  ])
  event.add('immersive_pillagers:has_structure/camp', [
    'minecraft:dappled_forest',
    'nomansland:autumnal_forest',
    'nomansland:boreal_forest',
    'nomansland:maple_forest',
    '#nomansland:old_growth_forest',
    'nomansland:lavender_field',
    '#c:is_plains'
  ])
  event.add('immersive_pillagers:has_structure/desert_lab', '#c:is_desert')
  event.add('immersive_pillagers:has_structure/lab', [
    '#c:is_dark_forest',
    '#c:is_old_growth'
  ])
  event.add('immersive_pillagers:has_structure/remains', [
    'nomansland:lavender_field',
    '#c:is_plains'
  ])
  event.add('immersive_pillagers:has_structure/remains_desert', '#c:is_desert')
  event.add('immersive_pillagers:has_structure/snow_lab', [
    'nomansland:frozen_woods',
    'nomansland:maple_grove'
  ])

  // [Let's Do] Lili's Pottery
  event.add('lilis_pottery:has_black_clay', '#c:is_swamp')
  event.add('lilis_pottery:has_blue_clay', 'nomansland:dark_taiga')
  event.add('lilis_pottery:has_red_clay', '#minecraft:is_badlands')
  event.add('lilis_pottery:has_white_clay', [
    'nomansland:frozen_shore',
    'nomansland:frozen_woods'
  ])
  event.add('lilis_pottery:has_yellow_clay', '#minecraft:is_savanna')
  event.add('lilis_pottery:is_swamp', '#c:is_swamp')

  // mozaik
  event.add('mozaik:has_desert_mosaic', '#c:is_desert')
  event.add('mozaik:has_river_mosaic', [
    'nomansland:blackwater_river',
    'nomansland:desert_river',
    'nomansland:lush_river'
  ])
  event.add('mozaik:has_snowy_taiga_mosaic', 'nomansland:frozen_woods')

  // Cult of Azazel
  event.add('netherman:overworld_land', [
    '#c:is_desert',
    '#c:is_snowy',
    '#c:is_swamp',
    '#c:is_plains'
  ])

  // Dungeons & Taverns
  event.add('nova_structures:illager_hideout', [
    '#c:is_desert',
    '#c:is_cave',
    '#c:is_snowy',
    '#c:is_plains'
  ])
  event.add('nova_structures:collections/any_taiga', '#minecraft:is_taiga')
  event.add('nova_structures:collections/birch_forests', '#c:is_birch_forest')
  event.add('nova_structures:collections/caves', '#c:is_cave')
  event.add('nova_structures:collections/deserts', '#c:is_desert')
  event.add('nova_structures:collections/floral', '#c:is_floral')
  event.add('nova_structures:collections/icy', '#c:is_icy')
  event.add('nova_structures:illager_camps', [
    '#c:is_desert',
    '#c:is_cave',
    '#c:is_snowy',
    '#c:is_plains'
  ])
  event.add('nova_structures:collections/meadows', 'nomansland:lavender_field')
  event.add('nova_structures:collections/nether_crimson_forests', 'netherdescent:crimson_gardens')
  event.add('nova_structures:collections/nether_souls', 'netherexp:black_ice_glaciers')
  event.add('nova_structures:collections/oak_structure_biomes', [
    '#minecraft:is_forest',
    '#c:is_plains'
  ])
  event.add('nova_structures:collections/outer_end', outerEndBiomes)
  event.add('nova_structures:collections/plains', '#c:is_plains')
  event.add('nova_structures:collections/regular_forests', [
    'nomansland:boreal_forest',
    '#nomansland:old_growth_forest'
  ])
  event.add('nova_structures:collections/snowy_forests', [
    'nomansland:frozen_woods',
    'nomansland:maple_grove'
  ])
  event.add('nova_structures:collections/snowy_structures', [
    'nomansland:frozen_woods',
    'nomansland:maple_grove'
  ])
  event.add('nova_structures:collections/spooky_forests', [
    '#c:is_dead',
    'minecraft:pale_garden'
  ])
  event.add('nova_structures:collections/stony_shores', '#c:is_stony_shores')
  event.add('nova_structures:collections/stronghold_related_ruins_biomes', [
    '#c:is_dead',
    '#c:is_plains',
    '#c:is_spooky',
    '#c:is_cave',
    'nomansland:maple_grove'
  ])
  event.add('nova_structures:collections/swamps', '#c:is_swamp')

  // Piglin Proliferation
  event.add('piglinproliferation:generates_traveler_camp_gathering', 'netherdescent:crimson_gardens')
  event.add('piglinproliferation:generates_traveler_soul_camp', 'netherexp:black_ice_glaciers')

  // Edit Some More Blocks natural block generation
  event.add('somemoreblocks:generates/big_lily_pad', [
    'nomansland:bayou',
    'nomansland:lush_river',
    'nomansland:blackwater_river',
    'nomansland:bog'
  ])
  event.add('somemoreblocks:generates/brown_mushroom_colony', [
    '#nomansland:old_growth_forest',
    'nomansland:bog',
    'nomansland:dark_swamp'
  ])
  event.removeAll('somemoreblocks:generates/clover')
  // event.add('somemoreblocks:generates/clover', [
  //   'minecraft:dappled_forest',
  //   "#nomansland:old_growth_forest",
  //   "nomansland:autumnal_forest",
	//   "nomansland:boreal_forest",
  //   "nomansland:maple_forest",
  //   "nomansland:maple_grove",
	//   "thaumaturge:magical_forest",
  //   "nomansland:lavender_field",
  //   "neapolitan:strawberry_fields",
  //   "nomansland:prairie"
  // ])
  event.add('somemoreblocks:generates/crimson_fungus_colony', 'netherdescent:crimson_gardens')
  event.add('somemoreblocks:generates/large_snow_fern', 'nomansland:frozen_woods')
  event.add('somemoreblocks:generates/nether_clover', 'netherdescent:crimson_gardens')
  event.add('somemoreblocks:generates/red_mushroom_colony', [
    "#nomansland:old_growth_forest",
    'nomansland:bog',
    'nomansland:dark_swamp'
  ])
  event.add('somemoreblocks:generates/small_lily_pads', [
    'nomansland:bayou',
    'nomansland:lush_river',
    'nomansland:blackwater_river',
    'nomansland:bog'
  ])
  event.removeAll('somemoreblocks:generates/snow_grass')

  // Spelunkery
  event.add('spelunkery:has_desert_noise', '#c:is_desert')
  event.add('spelunkery:has_dirt_noise', [
    '#nomansland:caves',
    '#minecraft:is_jungle',
    '#minecraft:is_forest',
    '#c:is_swamp',
    '#c:is_plains',
    '#minecraft:is_savanna',
    'nomansland:dark_taiga'
  ])
  event.add('spelunkery:has_ice_noise', '#c:is_icy')
  event.add('spelunkery:has_stone_noise', [
    '#nomansland:caves',
    '#minecraft:is_badlands',
    '#minecraft:is_jungle',
    '#minecraft:is_beach',
    '#minecraft:is_forest',
    '#c:is_snowy',
    '#c:is_swamp',
    '#c:is_plains',
    '#minecraft:is_savanna',
    '#minecraft:is_taiga',
    '#minecraft:is_windswept'
  ])
  event.add('spelunkery:has_swamp_noise', '#c:is_swamp')

  // Starcatcher
  event.add('starcatcher:is_cold_lake', [
    "nomansland:frozen_shore",
    "nomansland:frozen_woods",
	  "nomansland:maple_grove"
  ])
  event.add('starcatcher:is_cold_river', "nomansland:frozen_shore")
  event.add('starcatcher:is_crimson_forest', "netherdescent:crimson_gardens")
  event.add('starcatcher:is_dark_forest', "#c:is_dark_forest")
  event.add('starcatcher:is_soul_sand_valley', "netherexp:black_ice_glaciers")

  // Supplementaries
  event.add('supplementaries:has_barnacles', '#c:is_stony_shores')

  // Upgrade Aquatic
  event.add('upgrade_aquatic:has_feature/ammonite_ore', '#c:is_stony_shores')
  event.removeAll('upgrade_aquatic:has_feature/beachgrass')
  event.add('upgrade_aquatic:has_feature/flowering_rush', 'nomansland:lush_river')
  event.add('upgrade_aquatic:has_feature/searocket', 'nomansland:tropical_beach')
  event.add('upgrade_aquatic:has_spawn/squid', [
    'nomansland:blackwater_river',
    'nomansland:bog'
  ])

  // Variants & Ventures
  event.add('variantsandventures:collections/deserts', '#c:is_desert')
  event.add('variantsandventures:collections/frozen', [
    "nomansland:frozen_shore",
	  "nomansland:frozen_woods"
  ])
  event.add('variantsandventures:collections/jungles', '#minecraft:is_jungle')
  event.add('variantsandventures:collections/snowy', '#c:is_snowy')
  event.add('variantsandventures:collections/snowy_forest', [
    "nomansland:frozen_woods",
	  "nomansland:maple_grove"
  ])
  event.add('variantsandventures:collections/snowy_plains', '#c:is_snowy_plains')
  event.add('variantsandventures:collections/swamps', '#c:is_swamp')
  
  // [Let's Do] Vinery
  event.add('vinery:spawns_cherry_tree', '#c:is_plains')
  event.add('vinery:spawns_grape', [
    '#c:is_plains',
    "nomansland:blackwater_river",
	  "nomansland:bog",
	  "nomansland:dark_swamp"
  ])

  // YUNG's Extras
  event.add('yungsextras:has_structure/desert_decorations', '#c:is_desert')
  event.add('yungsextras:has_structure/swamp_structures', '#c:is_swamp')
  event.add('yungsextras:has_structure/vanilla_desert_well', '#c:is_desert')

  // Hopo's Better Mineshafts
  event.add('zhopo:has_structure/acacia_mineshaft', '#minecraft:is_savanna')
  event.add('zhopo:has_structure/bamboo_mineshaft', '#minecraft:is_jungle')
  event.add('zhopo:has_structure/birch_mineshaft', 'minecraft:old_growth_birch_forest')
  event.add('zhopo:has_structure/dark_oak_mineshaft', '#c:is_dark_forest')
  event.add('zhopo:has_structure/jungle_mineshaft', '#minecraft:is_jungle')
  event.add('zhopo:has_structure/mangrove_mineshaft', '#c:is_swamp')
  event.add('zhopo:has_structure/mud_mineshaft', [
    '#c:is_desert',
    '#c:is_swamp'
  ])
  event.add('zhopo:has_structure/oak_mineshaft', '#c:is_plains')
  event.add('zhopo:has_structure/piglin_ruin', 'netherdescent:crimson_gardens')
  event.add('zhopo:has_structure/portal_ruined', 'nomansland:lavender_field')
  event.add('zhopo:has_structure/spruce_mineshaft', '#minecraft:is_taiga')
  event.add('zhopo:has_structure/stone_mineshaft', 'nomansland:lavender_field')




  // EVERYTHING BELOW THIS POINT IS CURRENTLY DISABLED - IT WILL COME BACK IN A FUTURE UPDATE
  // // Ice maze on Glacio
  // //event.add("aquamirae:ice_maze", "ad_astra:glacio_ice_peaks") //<M-R>

  // // Prevent Ad Astra oil well from spawning
  // //event.removeAll("ad_astra:has_structure/oil_well") //<M-R>


  // // -----------------
  // // CUSTOM BIOME TAGS
  // // -----------------

  // // Create new birch forest biome tag
  // event.add('perpendicular:is_birch_forest', [
  //   /* //<M-R>
  //   'biomeswevegone:aspen_boreal',
  //   'biomeswevegone:howling_peaks',
  //   'biomeswevegone:overgrowth_woodlands',
  //   'biomeswevegone:temperate_grove',
  //   */
  //   'minecraft:birch_forest',
	//   'minecraft:old_growth_birch_forest'
  // ])
  
  // // Create new meadow biome tag
  // event.add('perpendicular:is_meadow', [
  //   /* //<M-R>
  //   'biomeswevegone:allium_shrubland',
  //   'biomeswevegone:coconino_meadow',
  //   'biomeswevegone:rose_fields',
  //   */
  //   'minecraft:meadow',
  //   'neapolitan:strawberry_fields'
  // ])
  
  // // Create new tag to actually properly place BWG snowy biomes in a #snowy tag
  // event.add('perpendicular:is_snowy', [
  //   '#c:is_snowy',
  //   /* //<M-R>
  //   'biomeswevegone:eroded_borealis',
  //   'biomeswevegone:frosted_coniferous_forest',
  //   'biomeswevegone:frosted_taiga',
  //   'biomeswevegone:howling_peaks'
  //   */
  // ])

  // // Create new tag to actually properly place BWG taiga biomes in a #taiga tag
  // event.add('perpendicular:is_taiga', [
  //   '#minecraft:is_taiga',
  //   /*
  //   'biomeswevegone:black_forest',
  //   'biomeswevegone:canadian_shield',
  //   'biomeswevegone:cika_woods',
  //   'biomeswevegone:coniferous_forest',
  //   'biomeswevegone:dacite_ridges',
  //   'biomeswevegone:frosted_coniferous_forest',
  //   'biomeswevegone:frosted_taiga',
  //   'biomeswevegone:maple_taiga'
  //   */
  // ])

  // // Create new River Redux biome tag
  
  // event.add('perpendicular:river_redux_biomes', [
  //   /* //<M-R>
  //   'riverredux:gravelly_river',
  //   'riverredux:sandy_river',
  //   'riverredux:tropical_river'
  //   */
  // ])


  // // ---------------------
  // // FEATURES BIOME COMPAT
  // // ---------------------
  // // Add pink and white clovers from Buzzier Bees to BWG biomes
  // /* //<M-R>
  // event.add('buzzier_bees:has_feature/pink_clover', 'biomeswevegone:temperate_grove')
  // event.add('buzzier_bees:has_feature/white_clover', [
  //   'biomeswevegone:orchard',
  //   'biomeswevegone:temperate_grove'
  // ])
  // */

  // // Add BWG biomes to Friends & Foes feature placement
  // let flowerbiomes = [
  //   /*
  //   'biomeswevegone:allium_shrubland',
  //   'biomeswevegone:amaranth_grassland',
  //   'biomeswevegone:orchard',
  //   'biomeswevegone:sakura_grove'
  //   */
  // ]
  // event.add('friendsandfoes:has_buttercup_patch', flowerbiomes)

  // // Fix Quark fallen log tags
  // event.add('quark:has_fallen_dark_oak', 'minecraft:dark_forest')
  // event.add('quark:has_fallen_mangrove', 'minecraft:mangrove_swamp')

  // // Add more BWG biomes to Some More Blocks feature placement
  // event.add('somemoreblocks:generates_tiny_cactus', '#c:is_desert')
  // event.add('somemoreblocks:generates_small_lily_pads', [
  //     /*
  //     'biomeswevegone:bayou',
  //     'biomeswevegone:crag_gardens',
  //     'biomeswevegone:cypress_swamplands',
  //     'biomeswevegone:fragment_jungle',
  //     'biomeswevegone:tropical_rainforest',
  //     'biomeswevegone:white_mangrove_marshes'
  //     */
  // ])
  

  // // Stop Some More Blocks tiny cactuses from spawning in forests
  // event.remove('somemoreblocks:generates_tiny_cactus', '#minecraft:is_forest')

  // // Add BWG biomes to Spelunkery feature placement

  // event.add('spelunkery:has_desert_noise', '#c:is_desert')
  // event.add('spelunkery:has_end_noise', '#nullscape:all_nullscape_biomes')
  // event.add('spelunkery:has_stone_noise', [
  //     '#ars_nouveau:archwood_biome',
  //     '#autumnity:has_structure/maple_hut',
  //     '#biomeswevegone:overworld',
  //     'neapolitan:strawberry_fields', 
  //     '#perpendicular:river_redux_biomes'
  // ])
  // event.add('spelunkery:has_swamp_noise', '#c:is_swamp')


  // // Add BWG biomes to Twigs feature placement
  // event.add('twigs:spawns_pebble', [
  //     '#c:is_plains',
  //     '#c:is_swamp',
  //     '#perpendicular:is_meadow'
  // ])
  // //event.add('twigs:spawns_sea_shell', 'biomeswevegone:rainbow_beach') //<M-R>
  // event.add('twigs:spawns_twig', '#c:is_swamp')

  // // Add extra biomes to Upgrade Aquatic feature placements
  // event.add('upgrade_aquatic:has_feature/beachgrass', '#perpendicular:river_redux_biomes')
  // event.add('upgrade_aquatic:has_feature/driftwood_river', '#perpendicular:river_redux_biomes')
  // event.add('upgrade_aquatic:has_feature/flowering_rush', '#perpendicular:river_redux_biomes')
  // event.add('upgrade_aquatic:has_feature/pickerelweed', '#perpendicular:river_redux_biomes')
  // event.add('upgrade_aquatic:has_feature/river_tree', '#perpendicular:river_redux_biomes')
  

  // // -----------------
  // // MOBS BIOME COMPAT
  // // -----------------
  // // Add extra biome tags to Backported Wolves spawns
  // /* //<M-R>
  // event.add('backported_wolves:spawns_rusty_wolf', '#minecraft:is_jungle')
  // event.add('backported_wolves:spawns_spotted_wolf', '#minecraft:is_savanna')
  // event.add('backported_wolves:spawns_striped_wolf', '#minecraft:is_badlands')
  // // POSSIBLE TO DO WOODS WOLF MINUS GROVE?
  // // event.add('backported_wolves:spawns_woods_wolf', '#minecraft:is_forest')
  // */

  // // Add all caves to Creeper Overhaul #is_cave tag
  // event.add('creeperoverhaul:is_cave', '#c:is_cave')


  // // Make Enderman Overhaul enderman spawn in more biomes
  // event.add('endermanoverhaul:cave_spawns', '#c:is_cave')
  // event.add('endermanoverhaul:flower_field_spawns', [
  //   //'#biomeswevegone:floral', //<M-R>
  //   'neapolitan:strawberry_fields'
  // ])

  // // Add BWG flower biomes to Friends & Foes mob spawns
  // event.add('friendsandfoes:has_moobloom/allium', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/azure_bluet', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/blue_orchid', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/buttercup', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/cornflower', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/dandelion', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/lilac', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/lily_of_the_valley', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/orange_tulip', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/oxeye_daisy', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/peony', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/pink_tulip', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/poppy', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/red_tulip', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/rose_bush', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/sunflower', flowerbiomes)
  // event.add('friendsandfoes:has_moobloom/white_tulip', flowerbiomes)

  // event.add('friendsandfoes:has_crab', [
  //   /* //<M-R>
  //   'biomeswevegone:rainbow_beach',
  //   'biomeswevegone:white_mangrove_marshes'
  //   */
  // ])

  // // Prevent Friends and Foes iceologer from spawning naturally
  // event.removeAll('friendsandfoes:has_iceologer')

  // // Add BWG biomes to Hamsters mod hamsters spawns
  // //event.add('hamsters:has_hamster', '#perpendicular:is_meadow') //<M-R>

  // // Add BWG biomes to Let's Do Meadow buffalo spawns
  // //event.add('meadow:spawns_buffalo', '#perpendicular:is_taiga') //<M-R>

  // // Prevent Naturalist dragonfly from spawning naturally
  // //event.removeAll('naturalist:has_dragonfly') //<M-R>

  // // Add BWG biomes to Unusual Prehistory mob spawns
  // /* //<M-R>
  // event.add('unusualprehistory:is_megatherium_biome', '#minecraft:is_savanna')
  // event.add('unusualprehistory:is_paracer_biome', '#minecraft:is_savanna')
  // event.add('unusualprehistory:is_petrified_wood_forest_biome', [
  //     '#minecraft:is_badlands',
  //     '#c:is_desert'
  // ])
  // */

  // // event.add('unusualprehistory:is_tar_biome', [
  // //     '#forge:is_desert',
  // //     '#forge:is_plains',
  // //     '#minecraft:is_savanna',
  // //     '#forge:is_swamp'
  // // ])
  // //event.add('unusualprehistory:is_veloci_biome', '#c:is_desert') //<M-R>

  // // Add extra biomes to Upgrade Aquatic mob spawns
  // event.add('upgrade_aquatic:has_spawn/pike', '#perpendicular:river_redux_biomes')
  // event.add('upgrade_aquatic:has_spawn/squid', '#c:is_swamp')


  // // ----------------------
  // // STRUCTURE BIOME COMPAT
  // // ----------------------

  // // Allow Better Archaeology structures to spawn in modded biomes
  // event.add('betterarcheology:collections/badlands', '#minecraft:is_badlands')
  // event.add('betterarcheology:collections/birch_forests', '#perpendicular:is_birch_forest')
  // event.add('betterarcheology:collections/deserts', '#biomeswevegone:desert')
  // event.add('betterarcheology:collections/forests', [
  //   '#minecraft:is_forest',
  //   //'biomeswevegone:temperate_grove' //<M-R>
  // ])
  // event.add('betterarcheology:collections/jungles', '#minecraft:is_jungle')
  // event.add('betterarcheology:collections/meadows', '#perpendicular:is_meadow')
  // event.add('betterarcheology:collections/oceans', '#minecraft:is_ocean')
  // event.add('betterarcheology:collections/plains', '#c:is_plains')
  // event.add('betterarcheology:collections/taigas', '#perpendicular:is_taiga')

  // // Fix Beautify structure biome tags
  // event.add('beautify:has_structure/botanist_house_desert_biomes', '#c:is_desert')
  // event.add('beautify:has_structure/botanist_house_plains_biomes', '#c:is_plains')
  // event.add('beautify:has_structure/botanist_house_savanna_biomes', '#minecraft:is_savanna')
  // event.add('beautify:has_structure/botanist_house_snowy_biomes', '#perpendicular:is_snowy')
  // event.add('beautify:has_structure/botanist_house_taiga_biomes', '#perpendicular:is_taiga')

  // // INVESTIGATE THIS
  // // Remove Beautify botanist house from spawning bc the botanist villager bed ai is wacked
  // event.removeAll('beautify:has_structure/botanist_house_desert_biomes')
  // event.removeAll('beautify:has_structure/botanist_house_plains_biomes')
  // event.removeAll('beautify:has_structure/botanist_house_savanna_biomes')
  // event.removeAll('beautify:has_structure/botanist_house_snowy_biomes')
  // event.removeAll('beautify:has_structure/botanist_house_taiga_biomes')

  // // Add some BWG biomes to YUNG's better dungeons
  // /*
  // event.add('betterdungeons:has_structure/skeleton_dungeon', '#biomeswevegone:icy')
  // event.add('betterdungeons:has_structure/small_dungeon', '#biomeswevegone:icy')
  // event.add('betterdungeons:has_structure/spider_dungeon', '#biomeswevegone:icy')
  // event.add('betterdungeons:has_structure/zombie_dungeon', '#biomeswevegone:icy')
  // */

  // // Add some biomes to YUNG's better mineshafts
  // /* //<M-R>
  // event.add('bettermineshafts:has_structure/better_mineshaft_acacia', '#biomeswevegone:savanna')
  // event.add('bettermineshafts:has_structure/better_mineshaft_ice', '#biomeswevegone:icy')
  // event.add('bettermineshafts:has_structure/better_mineshaft_oak', '#c:is_plains')
  // event.add('bettermineshafts:has_structure/better_mineshaft_overgrown', 'biomeswevegone:tropical_rainforest')
  // event.remove('bettermineshafts:has_structure/better_mineshaft_spruce', 'biomeswevegone:frosted_taiga')
  // event.add('bettermineshafts:has_structure/better_mineshaft_spruce', [
  //     'biomeswevegone:black_forest',
  //     'biomeswevegone:canadian_shield',
  //     'biomeswevegone:cika_woods',
  //     'biomeswevegone:dacite_ridges'
  // ])
  // event.add('bettermineshafts:has_structure/better_mineshaft_spruce_snowy', [
  //     'biomeswevegone:frosted_coniferous_forest',
  //     'biomeswevegone:frosted_taiga'
  // ])
  // */

  // // Add more biomes to Let's Do Blooming Nature structures
  // /* //<M-R>
  // event.add('bloomingnature:has_structure/jungle', '#minecraft:is_jungle')
  // event.add('bloomingnature:has_structure/swamp', '#c:is_swamp')
  // event.add('bloomingnature:has_structure/taiga', '#perpendicular:is_taiga')
  // event.add('bloomingnature:has_structure/temperate', [
  //     '#c:is_plains',
  //     '#perpendicular:is_taiga'
  // ])
  // */

  // // Add more biomes to Bosses of Mass Destruction structures
  // /* //<M-R>
  // event.add('bosses_of_mass_destruction:collections/cold', '#c:is_cold/overworld')
  // event.add('bosses_of_mass_destruction:collections/in_end', '#nullscape:all_nullscape_biomes')
  // */

  // // Add more biomes to Dimensional Doors structures
  // event.add('dimdoors:enclosed_endstone_gateway', '#minecraft:is_end')
  // event.add('dimdoors:enclosed_gateway', [
  //     '#c:is_coniferous',
  //     '#c:is_plains',
  //     '#minecraft:is_beach',
  //     '#minecraft:is_forest',
  //     '#minecraft:is_hill',
  //     '#minecraft:is_mountain',
  //     '#minecraft:is_savanna',
  //     '#minecraft:is_taiga',
  // ])
  // event.add('dimdoors:enclosed_mud_gateway', '#c:is_swamp')
  // event.add('dimdoors:enclosed_prismarine_gateway', '#minecraft:is_ocean')
  // event.add('dimdoors:enclosed_quartz_gateway', '#perpendicular:is_snowy')
  // event.add('dimdoors:enclosed_red_sandstone_gateway', '#minecraft:is_badlands')
  // event.add('dimdoors:enclosed_sandstone_gateway', '#c:is_desert')

  // // Add more biomes to Friends & foes structures
  // /* //<M-R>
  // event.add('friendsandfoes:has_structure/beekeeper_hut', [
  //   'biomeswevegone:coconino_meadow',
  //   'biomeswevegone:rose_fields'
  // ])
  // event.add('friendsandfoes:collections/snowy', '#perpendicular:is_snowy')
  // event.add('friendsandfoes:collections/taigas', '#perpendicular:is_taiga')
  // */

  // // Add more biomes to Integrated Villages structures
  // /*//<M-R>
  // event.add('integrated_villages:collections/any_taiga', '#perpendicular:is_taiga')
  // event.add('integrated_villages:collections/floral', [
  //   '#biomeswevegone:floral',
  //   'neapolitan:strawberry_fields'
  // ])
  // event.add('integrated_villages:collections/mangroves', 'biomeswevegone:white_mangrove_marshes')
  // event.add('integrated_villages:collections/plains', '#c:is_plains')
  // event.add('integrated_villages:collections/regular_forests', [
  //   "biomeswevegone:aspen_boreal",
  //   "biomeswevegone:black_forest",
  //   "biomeswevegone:canadian_shield",
  //   "biomeswevegone:cika_woods",
  //   "biomeswevegone:coniferous_forest",
  //   "biomeswevegone:dacite_ridges",
  //   "biomeswevegone:ebony_woods",
  //   "biomeswevegone:orchard",
  //   "biomeswevegone:redwood_thicket",
  //   "biomeswevegone:sakura_grove",
  //   "biomeswevegone:zelkova_forest"
  // ])
  // event.add('integrated_villages:collections/snowy_forests', [
  //   'biomeswevegone:frosted_coniferous_forest',
  //   'biomeswevegone:frosted_taiga',
  //   'biomeswevegone:howling_peaks'
  // ])
  // event.add('integrated_villages:collections/taigas', [ // they're talking about warm taigas here
  //   'biomeswevegone:black_forest',
  //   'biomeswevegone:canadian_shield',
  //   'biomeswevegone:cika_woods',
  //   'biomeswevegone:coniferous_forest',
  //   'biomeswevegone:dacite_ridges',
  //   'biomeswevegone:maple_taiga'
  // ])
  // event.add('integrated_villages:collections/warm_beaches', 'biomeswevegone:rainbow_beach')
  // */

  // // Add more biomes to Iron's Spells & Spellbooks structures
  // /* //<M-R>
  // event.add('irons_spellbooks:has_structure/catacombs', '#minecraft:is_savanna')
  // event.add('irons_spellbooks:has_structure/mountain_tower', [
  //   'biomeswevegone:frosted_coniferous_forest',
  //   'biomeswevegone:frosted_taiga',
  //   'biomeswevegone:howling_peaks',
  // ])
  // event.add('irons_spellbooks:has_structure/catacombs', [
  //   '#c:is_desert',
  //   '#c:is_plains',
  //   '#c:is_swamp',
  //   '#minecraft:is_savanna'
  // ])
  // */

  // // Add more biomes to Minecraft structures
  // event.add('minecraft:has_structure/mineshaft', [
  //   '#c:is_desert',
  //   '#c:is_plains',
  //   '#c:is_swamp',
  //   '#minecraft:is_savanna'
  // ])
  // event.add('minecraft:has_structure/ruined_portal_desert', '#c:is_desert')
  // event.add('minecraft:has_structure/ruined_portal_swamp', '#c:is_swamp')
  // event.add('minecraft:has_structure/stronghold', [
  //     '#ars_nouveau:archwood_biome',
  //     //'#autumnity:has_structure/maple_hut', //<M-R>
  //     //'#biomeswevegone:overworld', //<M-R>
  //     '#c:is_cave', 
  //     'neapolitan:strawberry_fields',
  //     '#perpendicular:river_redux_biomes'
  // ])

  // // Add more biomes to Dungeons and Taverns (NovaStructures) structures
  // event.add('nova_structures:illager_hideout', [
  //   '#c:is_cave',
  //   '#c:is_desert',
  //   '#c:is_plains'
  // ])
  // event.add('nova_structures:collections/any_taiga', '#perpendicular:is_taiga')  
  // event.add('nova_structures:collections/birch_forests', '#perpendicular:is_birch_forest')
  // //event.add('nova_structures:collections/cherry_forests', 'biomeswevegone:sakura_grove') //<M-R>
  // event.add('nova_structures:collections/floral', [
  //   //'#biomeswevegone:floral', //<M-R>
  //   'neapolitan:strawberry_fields'
  // ])
  // event.add('nova_structures:collections/giant_taigas', [ // they're talking about warm taigas here + redwood thicket
  //   /* //<M-R>
  //   'biomeswevegone:cika_woods',
  //   'biomeswevegone:coniferous_forest',
  //   'biomeswevegone:dacite_ridges',
  //   'biomeswevegone:redwood_thicket'
  //   */
  // ])
  // event.add('nova_structures:collections/giant_trees', [
  //   /* //<M-R>
  //   'biomeswevegone:cika_woods',
  //   'biomeswevegone:coniferous_forest',
  //   'biomeswevegone:crag_gardens',
  //   'biomeswevegone:dacite_ridges',
  //   'biomeswevegone:ebony_woods',
  //   'biomeswevegone:jacaranda_jungle',
  //   'biomeswevegone:orchard',
  //   'biomeswevegone:redwood_thicket',
  //   'biomeswevegone:sakura_grove',
  //   'biomeswevegone:tropical_rainforest'
  //   */
  // ])
  // event.add('nova_structures:collections/illager_camps', [
  //   '#c:is_cave',
  //   '#c:is_desert',
  //   '#c:is_plains',
  // ])

  // //event.add('nova_structures:collections/mangroves', 'biomeswevegone:white_mangrove_marshes') //<M-R>
  // event.add('nova_structures:collections/meadows', '#perpendicular:is_meadow')
  // event.add('nova_structures:collections/plains', '#c:is_plains')
  // event.add('nova_structures:collections/regular_forests', [
  //   /* //<M-R>
  //   "biomeswevegone:aspen_boreal",
  //   "biomeswevegone:black_forest",
  //   "biomeswevegone:canadian_shield",
  //   "biomeswevegone:cika_woods",
  //   "biomeswevegone:coniferous_forest",
  //   "biomeswevegone:dacite_ridges",
  //   "biomeswevegone:ebony_woods",
  //   "biomeswevegone:orchard",
  //   "biomeswevegone:redwood_thicket",
  //   "biomeswevegone:sakura_grove",
  //   "biomeswevegone:zelkova_forest"
  //   */
  // ])
  // //event.add('nova_structures:collections/rocky_mountains', 'biomeswevegone:canadian_shield') //<M-R>
  // event.add('nova_structures:collections/snowy_forests', [
  //   /* //<M-R>
  //   'biomeswevegone:frosted_coniferous_forest',
  //   'biomeswevegone:frosted_taiga',
  //   'biomeswevegone:howling_peaks'
  //   */
  // ])
  // event.add('nova_structures:collections/snowy_structures', [
  //   /* //<M-R>
  //   'biomeswevegone:frosted_coniferous_forest',
  //   'biomeswevegone:frosted_taiga',
  //   'biomeswevegone:howling_peaks'
  //   */
  // ])
  // event.add('nova_structures:collections/spooky_forests', [
  //   /* //<M-R>
  //   'biomeswevegone:ebony_woods',
  //   'biomeswevegone:forgotten_forest',
  //   'biomeswevegone:overgrowth_woodlands',
  //   'biomeswevegone:weeping_witch_forest',
  //   */
  // ])
  // event.add('nova_structures:collections/taiga', [ // they're talking about warm taigas here
  //   /* //<M-R>
  //   'biomeswevegone:black_forest',
  //   'biomeswevegone:canadian_shield',
  //   'biomeswevegone:cika_woods',
  //   'biomeswevegone:coniferous_forest',
  //   'biomeswevegone:dacite_ridges',
  //   'biomeswevegone:maple_taiga'
  //   */
  // ])

  // // Add more biomes to It Takes a Pillage structures
  // event.add('takesapillage:has_structure/pillager_structure', [
  //   /* //<M-R>
  //   'biomeswevegone:allium_shrubland',
  //   'biomeswevegone:amaranth_grassland',
  //   'biomeswevegone:araucaria_savanna',
  //   'biomeswevegone:baobab_savanna',
  //   'biomeswevegone:crimson_tundra',
  //   'biomeswevegone:coconino_meadow',
  //   'biomeswevegone:firecracker_chaparral',
  //   'biomeswevegone:prairie',
  //   'biomeswevegone:rose_fields'
  //   */
  // ])

  // // Add more biomes to Tinkers' Construct structures
  // //event.add('tconstruct:islands/enderslime', '#nullscape:all_nullscape_biomes') //<M-R>

});