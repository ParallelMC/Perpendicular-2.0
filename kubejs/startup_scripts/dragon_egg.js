const DragonEggLeaveEvent = Java.loadClass('net.neoforged.neoforge.event.entity.EntityLeaveLevelEvent')
const DragonEggEnderDragon = Java.loadClass('net.minecraft.world.entity.boss.enderdragon.EnderDragon')
const DragonEggBlocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
const DragonEggBlockPos = Java.loadClass('net.minecraft.core.BlockPos')
const DragonEggHeightmap = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')

function placeDragonEggAtPortal(endLevel) {
    if (endLevel.isClientSide() || String(endLevel.dimension) !== 'minecraft:the_end') return

    // An existing egg sits above the bedrock and prevents a second placement.
    const pos = endLevel.getHeightmapPos(DragonEggHeightmap.MOTION_BLOCKING, DragonEggBlockPos.ZERO)
    const target = endLevel.getBlock(pos)
    if (target.down.id !== 'minecraft:bedrock' || target.id !== 'minecraft:air') return
    target.set(DragonEggBlocks.DRAGON_EGG)
}

// The dragon leaves the level after its death animation and the exit portal rebuild.
NativeEvents.onEvent(DragonEggLeaveEvent, event => {
    const dragon = event.getEntity()
    if (!(dragon instanceof DragonEggEnderDragon) || String(dragon.getRemovalReason()) !== 'KILLED') return

    // A summoned dragon may have no fight ID. Check the portal itself in either case.
    try {
        placeDragonEggAtPortal(event.getLevel())
    } catch (error) {
        // Never interrupt entity removal if the egg cannot be placed.
        console.error('Failed to place the dragon egg: ' + error)
    }
})
