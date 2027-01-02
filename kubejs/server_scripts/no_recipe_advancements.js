// Prevent Dramatic Doors from injecting dynamic recipe advancements directly into
// ServerAdvancementManager.apply (which bypasses pack.mcmeta resource filters).
if (Platform.isLoaded('dramaticdoors')) {
    Java.loadClass('com.fizzware.dramaticdoors.neoforge.compat.DDCompatAdvancement').RECIPE_ADVANCEMENTS.clear()
}

// Prevent Platform / Vanilla Backport's DynamicRecipeManager from injecting dynamic
// recipe advancements into ServerAdvancementManager (runs after DynamicRecipeManager.generate
// at RecipeManager.apply HEAD, and before ServerAdvancementManager.apply).
if (Platform.isLoaded('platform')) {
    ServerEvents.recipes(() => {
        Java.loadClass('com.blackgear.platform.common.v2.recipe.DynamicRecipeManager').getAdvancements().clear()
    })
}

// Disable silent recipe-unlock advancements that mods placed outside advancement/recipes/,
// avoiding both unnecessary listeners and missing-parent warnings for minecraft:recipes/root.
const misplacedRecipeAdvancements = [
    'beautify:blinds',
    'beautify:bookstack',
    'beautify:botanist_workbench',
    'beautify:candelabras',
    'beautify:frames',
    'beautify:hanging_pot',
    'beautify:iron_blinds',
    'beautify:lamps',
    'beautify:lamp_jar',
    'beautify:rope',
    'beautify:trellis',
    'friendsandfoes:misc/yellow_dye_from_buttercup',
    'galosphere:misc/faith_armor_trim_smithing_template_smithing_trim',
    'immersive_aircraft:misc/aircraftery',
    'immersive_furniture:misc/furniture_crafter',
    'immersive_furniture:misc/mallet',
    'immersive_paintings:misc/graffiti',
    'immersive_paintings:misc/glow_graffiti',
    'immersive_paintings:misc/painting',
    'immersive_paintings:misc/glow_painting',
    'moresnifferflowers:cropressed_beetroot_from_cropressing',
    'moresnifferflowers:cropressed_carrot_from_cropressing',
    'moresnifferflowers:cropressed_nether_wart_from_cropressing',
    'moresnifferflowers:cropressed_potato_from_cropressing',
    'moresnifferflowers:cropressed_wheat_from_cropressing',
]

ServerEvents.generateData('last', event => {
    const disabled = { 'neoforge:conditions': [{ type: 'neoforge:false' }] }
    misplacedRecipeAdvancements.forEach(id => {
        const [namespace, path] = id.split(':')
        event.json(`${namespace}:advancement/${path}`, disabled)
    })
})
