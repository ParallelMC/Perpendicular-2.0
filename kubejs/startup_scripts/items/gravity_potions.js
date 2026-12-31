const GravityPotionRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const GravityPotionRegistryKeys = Java.loadClass('net.minecraft.core.registries.Registries')
const GravityPotionResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
const GravityPotionResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const GravityPotionBrewingEvent = Java.loadClass('net.neoforged.neoforge.event.brewing.RegisterBrewingRecipesEvent')

// Levitation
StartupEvents.registry('potion', event => {
    const gravity = GravityPotionRegistries.MOB_EFFECT.getHolderOrThrow(
        GravityPotionResourceKey.create(GravityPotionRegistryKeys.MOB_EFFECT, GravityPotionResourceLocation.parse('neovitae:gravity'))
    )

    // Match Nether Descent's Levitation I and redstone-extended Levitation I
    event.create('kubejs:gravity').effect(gravity, 1800, 0)
    event.create('kubejs:long_gravity').effect(gravity, 4800, 0)
})

// Gravity
NativeEvents.onEvent(GravityPotionBrewingEvent, event => {
    const potion = id => GravityPotionRegistries.POTION.getHolderOrThrow(
        GravityPotionResourceKey.create(GravityPotionRegistryKeys.POTION, GravityPotionResourceLocation.parse(id))
    )
    const item = id => GravityPotionRegistries.ITEM.get(GravityPotionResourceLocation.parse(id))
    const builder = event.getBuilder()

    builder.addMix(potion('minecraft:awkward'), item('crossroads:solid_anti_densus'), potion('netherdescent:levitation'))
    builder.addMix(potion('minecraft:awkward'), item('crossroads:solid_densus'), potion('kubejs:gravity'))
    builder.addMix(potion('kubejs:gravity'), item('minecraft:redstone'), potion('kubejs:long_gravity'))
})
