// Photographer commissions handler:
// 1. Polls hidden perpendicular:photographer/* advancements (Exposure frame_exposed predicates).
// 2. Evaluates ExposureEvents.frameAdded for commissions requiring non-living entities,
//    multi-player / non-selfie checks, weather, or modded data components.
// Enforces a 1-hour per-player cooldown per commission ID on duplicate completions.
var PhotoBountyStack = Java.loadClass('io.ejekta.bountiful.components.BountyStack')
var PhotoStarcatcherComponents = Java.loadClass('com.wdiscute.starcatcher.registry.SCDataComponents')
var PhotoClipContext = Java.loadClass('net.minecraft.world.level.ClipContext')
var PhotoClipBlock = Java.loadClass('net.minecraft.world.level.ClipContext$Block')
var PhotoClipFluid = Java.loadClass('net.minecraft.world.level.ClipContext$Fluid')
var PhotoHitType = Java.loadClass('net.minecraft.world.phys.HitResult$Type')
var PHOTO_ADV_PREFIX = 'perpendicular:photographer/'
var PHOTO_COOLDOWN_KEY = 'perpendicular_photo_cooldowns'
var PHOTO_COOLDOWN_MS = 60 * 60 * 1000
var cachedPhotoHolders = null

function getPhotoHolders(server) {
    if (cachedPhotoHolders !== null) return cachedPhotoHolders
    var list = []
    server.getAdvancements().getAllAdvancements().forEach(holder => {
        var id = String(holder.id())
        if (id.startsWith(PHOTO_ADV_PREFIX)) {
            list.push({ holder: holder, entryId: 'photographer_objs.' + id.substring(PHOTO_ADV_PREFIX.length) })
        }
    })
    cachedPhotoHolders = list
    return list
}

function formatPhotoCooldown(remainingMs) {
    var totalSecs = Math.ceil(remainingMs / 1000)
    var mins = Math.floor(totalSecs / 60)
    var secs = totalSecs % 60
    if (mins > 0) return mins + 'm ' + secs + 's'
    return secs + 's'
}

function creditPhotoCommission(player, entryId) {
    var inventory = player.getInventory()
    var best = null
    for (var slot = 0; slot < inventory.getContainerSize(); slot++) {
        var stack = inventory.getItem(slot)
        if (stack.isEmpty() || String(stack.id) !== 'bountiful:bounty') continue
        var bounty = new PhotoBountyStack(stack)
        var objectives = bounty.getObjs()
        for (var i = 0; i < objectives.size(); i++) {
            var entry = objectives.get(i)
            if (String(entry.getId()) !== entryId || String(entry.getContent()) !== 'minecraft:impossible') continue
            var progress = bounty.progressOf(entry)
            if (progress >= entry.getAmount()) continue
            var remaining = bounty.getInfo().timeLeftTicks(player.level)
            if (remaining <= 0) continue
            if (!best || progress > best.progress || (progress === best.progress && remaining < best.remaining)) {
                best = { bounty: bounty, entry: entry, progress: progress, remaining: remaining }
            }
        }
    }
    if (!best) return

    var now = Date.now()
    var data = player.persistentData
    var cooldowns = data.getCompound(PHOTO_COOLDOWN_KEY)
    if (cooldowns.contains(entryId)) {
        var expiresAt = cooldowns.getLong(entryId)
        if (now < expiresAt) {
            player.displayClientMessage(Text.yellow('Photo commission on cooldown: ' + formatPhotoCooldown(expiresAt - now) + ' remaining'), true)
            return
        }
    }

    best.bounty.advance(best.entry)
    if (best.progress + 1 >= best.entry.getAmount()) {
        cooldowns.putLong(entryId, now + PHOTO_COOLDOWN_MS)
        data.put(PHOTO_COOLDOWN_KEY, cooldowns)
    }
    inventory.setChanged()
    player.containerMenu.broadcastChanges()
    best.bounty.checkForCompletionAndAlert(player)
}

function photoHasEffect(living, effectId) {
    var effects = living.getActiveEffects()
    for (var i = 0; i < effects.size(); i++) {
        var eff = effects.get(i)
        var key = eff.getEffect().unwrapKey()
        if (key.isPresent() && String(key.get().location()) === effectId) return true
    }
    return false
}

function photoIsDippedInChocolate(entity) {
    var level = entity.level
    var pos = entity.blockPosition()
    var b1 = String(level.getBlock(pos).id)
    var b2 = String(level.getBlock(pos.above()).id)
    return b1 === 'create:chocolate' || b2 === 'create:chocolate'
}

function photoHasNonLivingInView(player, typeId, maxDist, minDot, checkLos, extraCheck) {
    var level = player.level
    var eye = player.getEyePosition()
    var look = player.getLookAngle().normalize()
    var box = player.getBoundingBox().inflate(maxDist)
    var nearby = level.getEntities(player, box)
    for (var i = 0; i < nearby.size(); i++) {
        var e = nearby.get(i)
        if (String(e.type) !== typeId) continue
        if (extraCheck && !extraCheck(e)) continue
        var target = e.getBoundingBox().getCenter()
        var diff = target.subtract(eye)
        var dist = diff.length()
        if (dist > maxDist || dist < 0.1) continue
        var dot = diff.normalize().dot(look)
        if (dot < minDot) continue
        if (checkLos) {
            var hit = level.clip(new PhotoClipContext(eye, target, PhotoClipBlock.COLLIDER, PhotoClipFluid.NONE, player))
            if (hit.getType() !== PhotoHitType.MISS) continue
        }
        return true
    }
    return false
}

function photoPositionsContainBlock(level, positions, blockId) {
    for (var i = 0; i < positions.size(); i++) {
        if (String(level.getBlock(positions.get(i)).id) === blockId) return true
    }
    return false
}

function photoIsOnIce(entity) {
    var level = entity.level
    var below = entity.blockPosition().below()
    var b = String(level.getBlock(below).id)
    var at = String(level.getBlock(entity.blockPosition()).id)
    return b === 'minecraft:ice' || b === 'minecraft:packed_ice' || b === 'minecraft:blue_ice' ||
           at === 'minecraft:ice' || at === 'minecraft:packed_ice' || at === 'minecraft:blue_ice'
}

function photoIsBoatVehicle(vehicle) {
    if (!vehicle) return false
    var id = String(vehicle.type)
    return id.indexOf('boat') >= 0
}

function photoIsMountVehicle(vehicle) {
    if (!vehicle) return false
    var id = String(vehicle.type)
    return id === 'minecraft:horse' || id === 'minecraft:donkey' || id === 'minecraft:mule' ||
           id === 'minecraft:skeleton_horse' || id === 'minecraft:zombie_horse' ||
           id === 'minecraft:camel' || id === 'minecraft:strider' || id === 'aether:moa'
}

function photoHoldingGoldenFish(p) {
    var hands = [p.getMainHandItem(), p.getOffHandItem()]
    for (var i = 0; i < hands.length; i++) {
        var stack = hands[i]
        if (stack.isEmpty() || !String(stack.id).startsWith('starcatcher:')) continue
        var info = PhotoStarcatcherComponents.get(stack, PhotoStarcatcherComponents.CAUGHT_FISH_INFO)
        if (info && info.golden()) return true
    }
    return false
}

function photoHoldingFishingRod(p) {
    var hands = [p.getMainHandItem(), p.getOffHandItem()]
    for (var i = 0; i < hands.length; i++) {
        var stack = hands[i]
        if (stack.isEmpty()) continue
        var id = String(stack.id)
        if (id === 'minecraft:fishing_rod' || id.indexOf('starcatcher:') === 0 && id.indexOf('rod') >= 0) return true
    }
    return false
}

ExposureEvents.frameAdded(event => {
    var holder = event.getCameraHolderEntity()
    if (!holder || !holder.isPlayer() || holder.isFake()) return
    var player = holder
    var level = player.level
    var frame = event.getFrame()
    var extra = frame.extraData()
    var entities = event.getEntitiesInFrame()
    var positions = event.getPositionsInFrame()

    var isSelfie = extra.getBoolean('selfie')
    var isFlash = extra.getBoolean('flash')
    var isColor = String(frame.type().getSerializedName()) === 'color'
    var isBW = String(frame.type().getSerializedName()) === 'black_and_white'
    var dim = String(level.dimension)
    var dayTime = Number(level.dayTime % 24000)
    var px = player.x
    var py = player.y
    var pz = player.z

    // Collect distinct players in frame (include photographer if selfie)
    var distinctPlayers = []
    var seenUuids = {}
    var otherPlayers = []
    var selfUuid = String(player.uuid)
    if (isSelfie) {
        seenUuids[selfUuid] = true
        distinctPlayers.push(player)
    }
    for (var i = 0; i < entities.size(); i++) {
        var ent = entities.get(i)
        if (ent.isPlayer() && !ent.isFake()) {
            var uid = String(ent.uuid)
            if (!seenUuids[uid]) {
                seenUuids[uid] = true
                distinctPlayers.push(ent)
            }
            if (uid !== selfUuid) {
                otherPlayers.push(ent)
            }
        }
    }

    // --- COMMON JS COMMISSIONS ---
    if (isColor) {
        for (var i = 0; i < entities.size(); i++) {
            var ent = entities.get(i)
            var t = String(ent.type)
            if ((t === 'minecraft:cow' || t === 'minecraft:pig' || t === 'minecraft:sheep' || t === 'minecraft:fox') && ent.isBaby()) {
                creditPhotoCommission(player, 'photographer_objs.baby_animal_color')
                break
            }
        }
    }

    if (isSelfie && dim === 'minecraft:overworld' && Math.abs(px) <= 100 && Math.abs(pz) <= 100) {
        creditPhotoCommission(player, 'photographer_objs.selfie_spawn')
    }

    if (isSelfie && isBW && level.isRaining()) {
        creditPhotoCommission(player, 'photographer_objs.selfie_rain_bw')
    }

    for (var i = 0; i < entities.size(); i++) {
        var t = String(entities.get(i).type)
        if (t === 'friendsandfoes:copper_golem' || t === 'caverns_and_chasms:copper_golem') {
            creditPhotoCommission(player, 'photographer_objs.copper_golem')
            break
        }
    }

    if (isColor && dayTime >= 13000 && dayTime <= 23000 && photoHasNonLivingInView(player, 'minecraft:firework_rocket', 64, 0.55, false, null)) {
        creditPhotoCommission(player, 'photographer_objs.firework_night_color')
    }

    // --- UNCOMMON JS COMMISSIONS ---
    for (var i = 0; i < entities.size(); i++) {
        var t = String(entities.get(i).type)
        if (t === 'crittersandcompanions:red_panda' || t === 'faunaandorchestra:red_panda') {
            creditPhotoCommission(player, 'photographer_objs.pet_red_panda')
            break
        }
    }

    if (isSelfie && photoIsDippedInChocolate(player)) {
        creditPhotoCommission(player, 'photographer_objs.selfie_chocolate')
    }

    if (isSelfie) {
        var head = player.headArmorItem
        if (!head.isEmpty() && String(head.id) === 'minecraft:carved_pumpkin' && String(head.getComponents()).indexOf('binding_curse') >= 0) {
            creditPhotoCommission(player, 'photographer_objs.selfie_cursed_pumpkin')
        }
    }

    if (isSelfie && photoHasEffect(player, 'brewinandchewin:tipsy') && photoPositionsContainBlock(level, positions, 'brewinandchewin:keg')) {
        creditPhotoCommission(player, 'photographer_objs.selfie_tipsy_keg')
    }

    if (!isSelfie && otherPlayers.length > 0) {
        var hasWaterInFrame = photoPositionsContainBlock(level, positions, 'minecraft:water')
        for (var i = 0; i < otherPlayers.length; i++) {
            var op = otherPlayers[i]
            if (op.isSleeping()) creditPhotoCommission(player, 'photographer_objs.other_player_sleeping')
            if (hasWaterInFrame && photoHoldingFishingRod(op)) creditPhotoCommission(player, 'photographer_objs.other_player_fishing')
            if (photoIsDippedInChocolate(op)) creditPhotoCommission(player, 'photographer_objs.other_player_chocolate')
            if (photoHasEffect(op, 'minecraft:levitation')) creditPhotoCommission(player, 'photographer_objs.other_player_levitation')
            if (photoHoldingGoldenFish(op)) creditPhotoCommission(player, 'photographer_objs.other_player_golden_fish')
            var veh = op.getVehicle()
            if (veh && String(veh.type).startsWith('immersive_aircraft:')) creditPhotoCommission(player, 'photographer_objs.other_player_aircraft')
            if (dim === 'minecraft:overworld' && op.isOnFire()) creditPhotoCommission(player, 'photographer_objs.other_player_on_fire')
        }
    }

    if (photoHasNonLivingInView(player, 'minecraft:tnt', 32, 0.65, true, null)) {
        creditPhotoCommission(player, 'photographer_objs.primed_tnt')
    }

    if (photoHasNonLivingInView(player, 'minecraft:ender_pearl', 48, 0.55, false, null)) {
        creditPhotoCommission(player, 'photographer_objs.thrown_ender_pearl')
    }

    if (photoHasNonLivingInView(player, 'minecraft:falling_block', 32, 0.6, true, function(e) {
        return String(e.getBlockState()).indexOf('anvil') >= 0
    })) {
        creditPhotoCommission(player, 'photographer_objs.falling_anvil')
    }

    for (var i = 0; i < entities.size(); i++) {
        var t = String(entities.get(i).type)
        if (t.startsWith('pneumaticcraft:') && t.indexOf('drone') >= 0) {
            creditPhotoCommission(player, 'photographer_objs.pneumatic_drone')
            break
        }
    }

    if (photoPositionsContainBlock(level, positions, 'computercraft:turtle_normal') ||
        photoPositionsContainBlock(level, positions, 'computercraft:turtle_advanced')) {
        creditPhotoCommission(player, 'photographer_objs.cc_turtle')
    }

    // --- RARE JS COMMISSIONS ---
    for (var i = 0; i < entities.size(); i++) {
        var ent = entities.get(i)
        if (String(ent.type) === 'minecraft:creeper' && (ent.isIgnited() || ent.getSwellDir() > 0)) {
            creditPhotoCommission(player, 'photographer_objs.ignited_creeper')
            break
        }
    }

    if (distinctPlayers.length >= 2) {
        var boatOnIceCount = 0
        var tipsyCount = 0
        var mountedCount = 0
        for (var i = 0; i < distinctPlayers.length; i++) {
            var dp = distinctPlayers[i]
            var v = dp.getVehicle()
            if (photoIsBoatVehicle(v) && photoIsOnIce(v)) boatOnIceCount++
            if (photoHasEffect(dp, 'brewinandchewin:tipsy')) tipsyCount++
            if (photoIsMountVehicle(v)) mountedCount++
        }
        if (boatOnIceCount >= 2) creditPhotoCommission(player, 'photographer_objs.group_ice_boat_race')
        if (tipsyCount >= 2) creditPhotoCommission(player, 'photographer_objs.group_tavern_toast')
        if (mountedCount >= 2) creditPhotoCommission(player, 'photographer_objs.group_mounted_pair')
    }

    if (distinctPlayers.length >= 3) {
        creditPhotoCommission(player, 'photographer_objs.group_squad_three')
    }

    if (isSelfie && dim === 'minecraft:overworld' && py >= 250) {
        creditPhotoCommission(player, 'photographer_objs.selfie_world_height')
    }

    if (isSelfie && isFlash && dim === 'minecraft:overworld' && py <= -50) {
        creditPhotoCommission(player, 'photographer_objs.selfie_bedrock_depth')
    }

    // --- EPIC JS COMMISSIONS ---
    if (dim === 'minecraft:the_nether' && photoHasNonLivingInView(player, 'minecraft:fireball', 64, 0.55, false, null)) {
        creditPhotoCommission(player, 'photographer_objs.ghast_fireball_timing')
    }

    if (level.isThundering() && photoHasNonLivingInView(player, 'minecraft:lightning_bolt', 96, 0.35, false, null)) {
        creditPhotoCommission(player, 'photographer_objs.lightning_bolt_timing')
    }

    if (isSelfie && player.isFallFlying()) {
        creditPhotoCommission(player, 'photographer_objs.selfie_elytra_glide')
    }

    if (isSelfie && dim === 'minecraft:the_end' && Math.abs(px) <= 100 && Math.abs(pz) <= 100) {
        creditPhotoCommission(player, 'photographer_objs.selfie_end_origin')
    }

    // --- LEGENDARY JS COMMISSIONS ---
    if (isSelfie && py >= 120 && photoHasEffect(player, 'minecraft:levitation')) {
        creditPhotoCommission(player, 'photographer_objs.selfie_levitation_high')
    }
})

// Hidden advancements without a display block don't fire AdvancementEarnEvent in NeoForge,
// so poll each online player's hidden photographer advancement progress on server tick.
ServerEvents.tick(event => {
    var server = event.server
    var holders = getPhotoHolders(server)
    if (holders.length === 0) return
    server.getPlayerList().getPlayers().forEach(player => {
        if (!player || player.isFake()) return
        var advs = player.getAdvancements()
        for (var i = 0; i < holders.length; i++) {
            var item = holders[i]
            if (advs.getOrStartProgress(item.holder).isDone()) {
                advs.revoke(item.holder, 'taken')
                creditPhotoCommission(player, item.entryId)
            }
        }
    })
})
