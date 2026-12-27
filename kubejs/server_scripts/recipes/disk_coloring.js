// priority: 10

const RECIPE_PREFIX = 'perpendicular:crafting/'
const DiskDyedItemColor = Java.loadClass('net.minecraft.world.item.component.DyedItemColor')
const diskColorComponent = Java.loadClass('net.minecraft.core.component.DataComponents').DYED_COLOR

function increaseDiskChannel(rgb, shift) {
    const channel = (rgb >> shift) & 0xFF
    return (rgb & ~(0xFF << shift)) | (Math.min(channel + 9, 255) << shift)
}

const diskDyes = {
    red: { preview: 0xFF0000, recolor: rgb => increaseDiskChannel(rgb, 16) },
    green: { preview: 0x00FF00, recolor: rgb => increaseDiskChannel(rgb, 8) },
    blue: { preview: 0x0000FF, recolor: rgb => increaseDiskChannel(rgb, 0) },
    white: { preview: 0xFFFFFF, recolor: () => 0xFFFFFF },
    black: { preview: 0x000000, recolor: () => 0x000000 }
}

const rgbDiskDyes = {
    'minecraft:red_dye': diskDyes.red,
    'minecraft:green_dye': diskDyes.green,
    'minecraft:blue_dye': diskDyes.blue
}

ServerEvents.recipes(event => {

    function diskRecipe(name, dyes, previewColor, modifier) {
        const recipeId = `${RECIPE_PREFIX}disk_dye_${name}`
        // Display the declared result in EMI
        const preview = Item.of('computercraft:disk', 1, {
            'minecraft:dyed_color': { rgb: previewColor, show_in_tooltip: true }
        })
        event.shapeless(preview, ['computercraft:disk', 'advancedperipherals:computer_tool'].concat(dyes))
            .id(recipeId)
            .keepIngredient('advancedperipherals:computer_tool')
            .modifyResult(modifier || recipeId)
    }

    Object.keys(diskDyes).forEach(dye => {
        diskRecipe(dye, [`minecraft:${dye}_dye`], diskDyes[dye].preview)
    })

    const rgbIngredient = Ingredient.of(Object.keys(rgbDiskDyes))
    const dyes = [rgbIngredient]
    for (let count = 2; count <= 7; count++) {
        dyes.push(rgbIngredient)
        // Example result for 1 red dye 6 blue dyes on a black disk
        diskRecipe(`rgb_${count}`, dyes, 0x090000 | (count - 1) * 9, 'perpendicular:mix_disk_dyes')
    }
})

function recolorDisk(event, recolor) {
    const disk = event.grid.find('computercraft:disk').copyWithCount(1)
    const current = DiskDyedItemColor.getOrDefault(disk, 0)
    disk.set(diskColorComponent, new DiskDyedItemColor(recolor(current), true))
    event.success(disk)
}

Object.keys(diskDyes).forEach(dye => {
    ServerEvents.modifyRecipeResult(`${RECIPE_PREFIX}disk_dye_${dye}`, event => {
        recolorDisk(event, diskDyes[dye].recolor)
    })
})

ServerEvents.modifyRecipeResult('perpendicular:mix_disk_dyes', event => {
    recolorDisk(event, rgb => {
        // Make sure each occupied slot consumes one dye
        let dye
        for (let slot = 0; slot < event.grid.size(); slot++) {
            dye = rgbDiskDyes[event.grid.getItem(slot).id]
            if (dye) rgb = dye.recolor(rgb)
        }
        return rgb
    })
})
