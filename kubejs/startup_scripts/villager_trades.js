const TradeEvent = Java.loadClass('net.neoforged.neoforge.event.village.VillagerTradesEvent')
const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const RandomSource = Java.loadClass('net.minecraft.util.RandomSource')

// Disable PNC trades fpr removed PCB components
NativeEvents.onEvent('LOWEST', TradeEvent, event => {
  const profession = Registries.VILLAGER_PROFESSION.getKey(event.getType())
  if (String(profession) !== 'pneumaticcraft:mechanic') return

  const random = RandomSource.create()
  event.getTrades().get(2).removeIf(listing => {
    const offer = listing.getOffer(null, random)
    if (offer == null) return false

    const item = String(Registries.ITEM.getKey(offer.getResult().getItem()))
    return item === 'pneumaticcraft:transistor' || item === 'pneumaticcraft:capacitor'
  })
})