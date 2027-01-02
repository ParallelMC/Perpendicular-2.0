// Neo Vitae supplies a hardcoded three-minute stack in its creative tab.
// Replace it before EMI indexes the tab or players take a copy for testing.
NativeEvents.onEvent('LOWEST', Java.loadClass('net.neoforged.neoforge.event.BuildCreativeModeTabContentsEvent'), event => {
    if (String(event.getTabKey().location().getNamespace()) !== 'neovitae') return
    var flask = Java.loadClass('com.breakinblocks.neovitae.common.item.potion.ItemAlchemyFlask')
    var flight = Java.loadClass('com.breakinblocks.neovitae.common.effect.NVMobEffects').FLIGHT.getDelegate()
    var visibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility').PARENT_AND_SEARCH_TABS
    var entries = event.getParentEntries().iterator()
    while (entries.hasNext()) {
        var stack = entries.next()
        if (String(stack.id) !== 'neovitae:alchemy_flask') continue
        var effects = flask.getFlaskEffects(stack)
        if (effects.size() !== 1 || !effects.hasEffect(flight)) continue
        if (effects.getHolder(flight).get().baseDuration() === 1200) break
        var corrected = stack.copy()
        flask.setFlaskEffects(corrected, effects.withReplacedEffect(0, effects.getHolder(flight).get().withBaseDuration(1200)))
        // insertAfter has one signature and preserves the original tab position.
        event.insertAfter(stack, corrected, visibility)
        event.remove(stack, visibility)
        break
    }
})
