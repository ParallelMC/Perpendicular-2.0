const GlidingBrewingEvent = Java.loadClass('net.neoforged.neoforge.event.brewing.RegisterBrewingRecipesEvent')
const GlidingBrewingRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const GlidingBrewingRegistryKeys = Java.loadClass('net.minecraft.core.registries.Registries')
const GlidingBrewingResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
const GlidingBrewingResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

NativeEvents.onEvent('LOWEST', GlidingBrewingEvent, event => {
    const id = name => GlidingBrewingResourceLocation.parse(name)
    const potion = name => GlidingBrewingRegistries.POTION.getHolderOrThrow(
        GlidingBrewingResourceKey.create(GlidingBrewingRegistryKeys.POTION, id(name))
    )
    const item = name => GlidingBrewingRegistries.ITEM.get(id(name))
    const builder = event.getBuilder()
    const awkward = id('minecraft:awkward')
    const gliding = id('friendsandfoes:gliding')
    const oldFeather = item('friendsandfoes:penguin_feather').getDefaultInstance()

    // Replace only the base Gliding recipe, retaining redstone/glowstone upgrades.
    const removed = builder.potionMixes.removeIf(mix =>
        mix.from().is(awkward) && mix.to().is(gliding) && mix.ingredient().test(oldFeather)
    )
    if (!removed) console.warn('Original Penguin Feather Gliding brewing recipe not found')

    builder.addMix(potion('minecraft:awkward'), item('faunaandorchestra:penguin_feather'), potion('friendsandfoes:gliding'))
})
