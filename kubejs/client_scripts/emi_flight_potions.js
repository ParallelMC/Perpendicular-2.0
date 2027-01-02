// Neo Vitae 1.1.55 hardcodes 3600 ticks for the existing effect in its
// synthetic EMI combination recipes. Rebuild only the Flight combinations
// from the synced recipes, using Neo Vitae's own recipe and flask classes.
RecipeViewerEvents.removeEntries('item', event => {
    if (!Platform.isLoaded('emi') || !Platform.isLoaded('neovitae')) return

    try {
        var FlightEmiRegistry = Java.loadClass('dev.emi.emi.registry.EmiRegistryImpl')
        var Predicate = Java.loadClass('java.util.function.Predicate')
        var flaskComponent = Java.loadClass('com.breakinblocks.neovitae.common.datacomponent.NVDataComponents').FLASK_EFFECTS.get()
        var Combination = Java.loadClass('com.breakinblocks.neovitae.compat.emi.recipe.FlaskCombinationEmiRecipe')
        var Flask = Java.loadClass('com.breakinblocks.neovitae.common.item.potion.ItemAlchemyFlask')
        var EffectHolder = Java.loadClass('com.breakinblocks.neovitae.common.datacomponent.EffectHolder')
        var FlaskEffects = Java.loadClass('com.breakinblocks.neovitae.common.datacomponent.FlaskEffects')
        var EffectRecipe = Java.loadClass('com.breakinblocks.neovitae.common.recipe.flask.FlaskEffectRecipe')
        var NVRecipes = Java.loadClass('com.breakinblocks.neovitae.common.recipe.NVRecipes')
        var NVItems = Java.loadClass('com.breakinblocks.neovitae.common.item.NVItems')
        var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

        var registry = new FlightEmiRegistry()
        var manager = registry.getRecipeManager()
        var baseRecipe = manager.byKey(ResourceLocation.parse('neovitae:flask/suspended_to_flight'))
        if (!baseRecipe.isPresent()) throw new Error('Missing Flight recipe')
        var outputEffects = baseRecipe.get().value().getOutputEffects()
        if (outputEffects.size() !== 1) return
        var flight = outputEffects.get(0).getFirst()
        var duration = Number(outputEffects.get(0).getSecond())
        if (duration !== 1200) throw new Error('Synced Flight duration was ' + duration + ' ticks')

        var effects = FlaskEffects.single(EffectHolder.create(flight, duration, 0))
        var baseFlask = NVItems.ALCHEMY_FLASK.get().getDefaultInstance()
        Flask.setFlaskEffects(baseFlask, effects)

        var replacements = []
        manager.getAllRecipesFor(NVRecipes.FLASK_TYPE.get()).forEach(holder => {
            var recipe = holder.value()
            if (!(recipe instanceof EffectRecipe) || recipe.getOutputEffect().is(flight)) return
            var output = recipe.getOutput(baseFlask, effects.effects())
            var recipeId = holder.id()
            var id = ResourceLocation.parse(`perpendicular:/flask_combination/flight/${recipeId.getNamespace()}/${recipeId.getPath()}`)
            replacements.push(new Combination(baseFlask, recipe.getInput(), output,
                recipe.getSyphon(), recipe.getTicks(), recipe.getMinimumTier(), id))
        })
        // Fail open if the recipe list isn't ready, rather than hiding recipes.
        if (replacements.length === 0) throw new Error('No combination recipes found')
        replacements.forEach(recipe => registry.addRecipe(recipe))

        // Register the typed predicate directly, as EmiRegistryImpl.removeRecipes does,
        // so Rhino cannot interpret the callback as a recipe ID.
        var keepRecipe = Predicate.not(recipe => {
            if (!(recipe instanceof Combination)) return false
            var recipeId = recipe.getId()
            if (recipeId == null || String(recipeId.getNamespace()) !== 'neovitae') return false
            var outputs = recipe.getOutputs()
            if (outputs.isEmpty()) return false
            var flaskEffects = outputs.get(0).get(flaskComponent)
            return flaskEffects != null && flaskEffects.hasEffect(flight)
        })
        Java.loadClass('dev.emi.emi.registry.EmiRecipes').invalidators.add(keepRecipe.negate())

        // The creative-tab startup script already supplies the corrected index stack.
        console.info('Updated Flight flask and ' + replacements.length + ' EMI combinations to 1200 ticks')
    } catch (error) {
        console.warn(`Could not correct Neo Vitae's EMI Flight examples: ${error}`)
    }
})
