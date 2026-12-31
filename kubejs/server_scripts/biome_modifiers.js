ServerEvents.registry('neoforge:biome_modifier', event => {
	// Remove forest noise from forests, we don't need even more trees there
	event.create('nomansland:add_biome_trees/trees_forest_noise', 'none')

	// Remove flowerbeds from WWOO's windswept forest/hills/gravelly hills
	event.create('nomansland:add_flower_patches/flowerbed_white_and_violet', 'add_features')
		.biomes([
			'minecraft:cherry_grove',
    		'minecraft:meadow'
		])
        .step('vegetal_decoration')
        .features('nomansland:flower_patches/flowerbed_white_and_violet')


	// Remove flowers from WWOO's windswept forest/hills/gravelly hills
	event.create('nomansland:add_flower_patches/flowers_windswept', 'none')

	// Prevent NML from adding more brown mushrooms to dark forests (WWOO already covers this)
	// DISABLED: NML ends up removing the regular minecraft:brown_mushroom_normal and replacing it with a different configuration
	// event.create('nomansland:add_brown_mushroom_old_growth', 'none')

	// Prevent NML from adding more sugar cane and waterlilies to cherry groves (WWOO already covers this)
	event.create('nomansland:add_patch_sugar_cane', 'none')
	event.create('nomansland:add_patch_waterlily', 'none')

	// Disable NML from changing various biome-related colors of all of the vanilla biomes (leave that to WWOO)
	// TODO: DOUBLE CHECK THAT WWOO AFFECTS ALL OF THESE BIOMES; SOME OF THESE MAY END UP NEEDING TO STAY
	const OVERWORLD_BIOMES = [
    'badlands', 'bamboo_jungle', 'beach', 'birch_forest', 'cherry_grove',
    'cold_ocean', 'dark_forest', 'deep_cold_ocean', 'deep_dark', 'deep_frozen_ocean',
    'deep_lukewarm_ocean', 'deep_ocean', 'desert', 'dripstone_caves', 'eroded_badlands',
    'flower_forest', 'forest', 'frozen_ocean', 'frozen_peaks', 'frozen_river',
    'grove', 'ice_spikes', 'jagged_peaks', 'jungle', 'lukewarm_ocean',
    'lush_caves', 'mangrove_swamp', 'meadow', 'mushroom_fields', 'ocean',
    'old_growth_birch_forest', 'old_growth_pine_taiga', 'old_growth_spruce_taiga', 'plains', 'river',
    'savanna', 'savanna_plateau', 'snowy_beach', 'snowy_plains', 'snowy_slopes',
    'snowy_taiga', 'sparse_jungle', 'stony_peaks', 'stony_shore', 'sunflower_plains',
    'swamp', 'taiga', 'warm_ocean', 'windswept_forest', 'windswept_gravelly_hills',
    'windswept_hills', 'windswept_savanna', 'wooded_badlands'
	]

	OVERWORLD_BIOMES.forEach(biome => {
		event.create(`nomansland:${biome}/change_color`, 'none')
	}
	)

	// Prevent NML from removing certain features in certain biomes
	// Some biomes are omitted from this list because WWOO already removes the features NML is trying to remove
	event.create('nomansland:cold_ocean/remove_features', 'none')
	// event.create('nomansland:dark_forest/remove_features', 'none')
	event.create('nomansland:deep_cold_ocean/remove_features', 'none')
	event.create('nomansland:deep_frozen_ocean/remove_features', 'none')
	event.create('nomansland:deep_lukewarm_ocean/remove_features', 'none')
	event.create('nomansland:deep_ocean/remove_features', 'none')
	event.create('nomansland:frozen_ocean/remove_features', 'none')
	event.create('nomansland:grove/remove_features', 'none')
	event.create('nomansland:ice_spikes/remove_features', 'none')
	event.create('nomansland:lukewarm_ocean/remove_features', 'none')
	event.create('nomansland:mushroom_fields/remove_features', 'none')
	event.create('nomansland:ocean/remove_features', 'none')
	event.create('nomansland:old_growth_pine_taiga/remove_features', 'none')
	event.create('nomansland:old_growth_spruce_taiga/remove_features', 'none')
	event.create('nomansland:savanna_plateau/remove_features', 'none')
	event.create('nomansland:snowy_beach/remove_features', 'none')
	event.create('nomansland:stony_shore/remove_features', 'none')
	event.create('nomansland:swamp/remove_features', 'none')
	event.create('nomansland:warm_ocean/remove_features', 'none')

	// Remove some Some More Blocks features
	event.create('somemoreblocks:patch_cattail', 'none') // Patches out reeds too
	event.create('somemoreblocks:patch_cattail_swamp', 'none')
})