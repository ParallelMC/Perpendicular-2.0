const RewindBrewingEvent = Java.loadClass('net.neoforged.neoforge.event.brewing.RegisterBrewingRecipesEvent')
const RewindBrewingRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const RewindBrewingRegistryKeys = Java.loadClass('net.minecraft.core.registries.Registries')
const RewindBrewingResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
const RewindBrewingResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

// Run after Caverns & Chasms has registered its native brewing recipes.
NativeEvents.onEvent('LOWEST', RewindBrewingEvent, event => {
    const id = name => RewindBrewingResourceLocation.parse(name)
    const potion = name => RewindBrewingRegistries.POTION.getHolderOrThrow(
        RewindBrewingResourceKey.create(RewindBrewingRegistryKeys.POTION, id(name))
    )
    const item = name => RewindBrewingRegistries.ITEM.get(id(name))
    const builder = event.getBuilder()
    const awkward = id('minecraft:awkward')
    const rewind = id('caverns_and_chasms:rewind')
    const pearl = item('caverns_and_chasms:bejeweled_pearl').getDefaultInstance()

    // Puzzles Lib exposes Builder.potionMixes via its access transformer.
    // Leave Rewind + redstone -> Long Rewind and all container mixes intact.
    const removed = builder.potionMixes.removeIf(mix =>
        mix.from().is(awkward) && mix.to().is(rewind) && mix.ingredient().test(pearl)
    )
    if (!removed) console.warn('Original Bejeweled Pearl Rewind brewing recipe not found')

    builder.addMix(potion('minecraft:awkward'), item('crossroads:ingot_copshowium'), potion('caverns_and_chasms:rewind'))
})
