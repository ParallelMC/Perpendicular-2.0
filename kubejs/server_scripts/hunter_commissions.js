// Tracks grouped common hostile mob kill commissions for the Hunter decree.
// Single-mob Hunter commissions use Bountiful's native "entity" objective type.
var HunterBountyStack = Java.loadClass('io.ejekta.bountiful.components.BountyStack')

var HUNTER_GROUPS = {
    'hunter_objs.group_undead': function(id) {
        return id === 'minecraft:zombie' || id === 'minecraft:husk' || id === 'minecraft:drowned' ||
               id === 'minecraft:zombie_villager' || id === 'thaumaturge:brainy_zombie' ||
               id === 'thaumaturge:brainy_husk' || id === 'thaumaturge:brainy_drowned'
    },
    'hunter_objs.group_skeletons': function(id) {
        return id === 'minecraft:skeleton' || id === 'minecraft:stray' || id === 'minecraft:bogged' ||
               id === 'quark:forgotten'
    },
    'hunter_objs.group_spiders': function(id) {
        return id === 'minecraft:spider' || id === 'minecraft:cave_spider' || id === 'neapolitan:plantain_spider'
    },
    'hunter_objs.group_creepers': function(id) {
        return id === 'minecraft:creeper' || id.startsWith('creeperoverhaul:')
    },
    'hunter_objs.group_endermen': function(id) {
        return id === 'minecraft:enderman' || (id.startsWith('endermanoverhaul:') && id.endsWith('_enderman'))
    },
    'hunter_objs.group_slimes': function(id) {
        return id === 'minecraft:slime' || id === 'minecraft:magma_cube' ||
               id === 'aether:blue_swet' || id === 'aether:golden_swet'
    },
    'hunter_objs.group_raiders': function(id) {
        return id === 'minecraft:pillager' || id === 'minecraft:vindicator' || id === 'minecraft:evoker' ||
               id === 'takesapillage:archer' || id === 'takesapillage:skirmisher' || id === 'takesapillage:legioner'
    },
    'hunter_objs.group_nether_beasts': function(id) {
        return id === 'minecraft:hoglin' || id === 'minecraft:piglin' || id === 'minecraft:piglin_brute' ||
               id === 'minecraft:ghast' || id === 'minecraft:zoglin'
    }
}

var HUNTER_GROUP_IDS = Object.keys(HUNTER_GROUPS)

EntityEvents.death(event => {
    var source = event.source
    if (!source) return
    var player = source.player
    if (!player || player.isFake() || player.level.isClientSide()) return
    var entityId = String(event.entity.type)

    var matched = []
    for (var g = 0; g < HUNTER_GROUP_IDS.length; g++) {
        var gid = HUNTER_GROUP_IDS[g]
        if (HUNTER_GROUPS[gid](entityId)) matched.push(gid)
    }
    if (matched.length === 0) return

    var inventory = player.getInventory()
    var changed = false
    for (var m = 0; m < matched.length; m++) {
        var entryId = matched[m]
        for (var slot = 0; slot < inventory.getContainerSize(); slot++) {
            var stack = inventory.getItem(slot)
            if (stack.isEmpty() || String(stack.id) !== 'bountiful:bounty') continue
            var bounty = new HunterBountyStack(stack)
            var objectives = bounty.getObjs()
            for (var i = 0; i < objectives.size(); i++) {
                var entry = objectives.get(i)
                if (String(entry.getId()) !== entryId || String(entry.getContent()) !== 'minecraft:impossible') continue
                if (bounty.progressOf(entry) >= entry.getAmount()) continue
                if (bounty.getInfo().timeLeftTicks(player.level) <= 0) continue
                bounty.advance(entry)
                bounty.checkForCompletionAndAlert(player)
                changed = true
            }
        }
    }
    if (changed) {
        inventory.setChanged()
        player.containerMenu.broadcastChanges()
    }
})
