// Each hidden advancement owns the Starcatcher predicate for one pool entry.
// Bountiful uses minecraft:impossible so its inventory-wide listener cannot
// independently award the same catch to every copy.
var AnglerBountyStack = Java.loadClass('io.ejekta.bountiful.components.BountyStack')
var ANGLER_ADV_PREFIX = 'perpendicular:angler/'
var cachedAnglerHolders = null

function getAnglerHolders(server) {
    if (cachedAnglerHolders !== null) return cachedAnglerHolders
    var list = []
    server.getAdvancements().getAllAdvancements().forEach(holder => {
        var id = String(holder.id())
        if (id.startsWith(ANGLER_ADV_PREFIX)) {
            list.push({ holder: holder, entryId: 'angler_skill_objs.' + id.substring(ANGLER_ADV_PREFIX.length) })
        }
    })
    cachedAnglerHolders = list
    return list
}

function creditAnglerCommission(player, entryId) {
    var inventory = player.getInventory()
    var best = null
    for (var slot = 0; slot < inventory.getContainerSize(); slot++) {
        var stack = inventory.getItem(slot)
        if (stack.isEmpty() || String(stack.id) !== 'bountiful:bounty') continue
        var bounty = new AnglerBountyStack(stack)
        var objectives = bounty.getObjs()
        for (var i = 0; i < objectives.size(); i++) {
            var entry = objectives.get(i)
            if (String(entry.getId()) !== entryId || String(entry.getContent()) !== 'minecraft:impossible') continue
            var progress = bounty.progressOf(entry)
            if (progress >= entry.getAmount()) continue
            var remaining = bounty.getInfo().timeLeftTicks(player.level)
            if (remaining <= 0) continue
            // Finish partially completed orders first. Inventory order breaks exact ties.
            if (!best || progress > best.progress || (progress === best.progress && remaining < best.remaining)) {
                best = { bounty: bounty, entry: entry, progress: progress, remaining: remaining }
            }
        }
    }
    if (!best) return
    best.bounty.advance(best.entry)
    inventory.setChanged()
    player.containerMenu.broadcastChanges()
    best.bounty.checkForCompletionAndAlert(player)
}

// Hidden advancements without a display block don't fire AdvancementEarnEvent in NeoForge,
// so poll each online player's hidden angler advancement progress on server tick and re-arm immediately.
ServerEvents.tick(event => {
    var server = event.server
    var holders = getAnglerHolders(server)
    if (holders.length === 0) return
    server.getPlayerList().getPlayers().forEach(player => {
        if (!player || player.isFake()) return
        var advs = player.getAdvancements()
        for (var i = 0; i < holders.length; i++) {
            var item = holders[i]
            if (advs.getOrStartProgress(item.holder).isDone()) {
                advs.revoke(item.holder, 'caught')
                creditAnglerCommission(player, item.entryId)
            }
        }
    })
})
