// Operator-only diagnostic for component-bearing Bountiful rewards.
// Bountiful's item preview silently falls back to a stick on a codec error.
ServerEvents.commandRegistry(event => {
    event.register(event.commands.literal('checkbrewerrewards')
        .requires(source => source.hasPermission(2))
        .executes(ctx => {
            var source = ctx.getSource()
            try {
                var bountyContent = Java.loadClass('io.ejekta.bountiful.content.BountifulContent').INSTANCE
                var ItemStackClass = Java.loadClass('net.minecraft.world.item.ItemStack')
                var RegistryOpsClass = Java.loadClass('net.minecraft.resources.RegistryOps')
                var JsonOpsClass = Java.loadClass('com.mojang.serialization.JsonOps')
                var JsonParser = Java.loadClass('com.google.gson.JsonParser')
                var pool = bountyContent.getPoolMap().get('brewer_beverage_rews')
                if (pool == null) {
                    source.sendFailure(Text.of('Brewer beverage reward pool is not loaded.'))
                    return 0
                }
                var ops = RegistryOpsClass.create(JsonOpsClass.INSTANCE, source.getServer().registryAccess())
                var checked = 0
                var failed = 0
                var entries = pool.getItems()
                for (var idx = 0; idx < entries.size(); idx++) {
                    var entry = entries.get(idx)
                    var components = entry.getComponents()
                    if (components == null) continue
                    for (var amount = entry.getAmount().getMin(); amount <= entry.getAmount().getMax(); amount++) {
                        checked++
                        var json = JsonParser.parseString('{"id":' + JSON.stringify(String(entry.getContent())) +
                            ',"count":' + amount + ',"components":' + String(components) + '}')
                        var result = ItemStackClass.CODEC.parse(ops, json)
                        if (result.error().isPresent()) {
                            failed++
                            var message = '[Brewer reward] ' + entry.getId() + ' x' + amount + ': ' + result.error().get().message()
                            console.warn(message)
                            source.sendFailure(Text.of(message))
                        }
                    }
                }
                var summary = '[Brewer reward] ' + (checked - failed) + '/' + checked + ' item stacks decoded successfully.'
                console.info(summary)
                source.sendSystemMessage(Text.of(summary))
                return failed === 0 ? 1 : 0
            } catch (error) {
                var message = '[Brewer reward] Diagnostic failed: ' + error
                console.warn(message)
                source.sendFailure(Text.of(message))
                return 0
            }
        }))
})
