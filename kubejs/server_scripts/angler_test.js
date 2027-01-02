// OP-only. Fires real catch criteria, including vanilla advancement listeners.
// Each row: species, base rarity, ticks, perfect, percentile, golden, streak.
ServerEvents.commandRegistry(event => {
    const triggers = Java.loadClass('com.wdiscute.starcatcher.registry.SCCriterionTriggers')
    const rarity = Java.loadClass('com.wdiscute.starcatcher.fish.Rarity')
    const location = Java.loadClass('net.minecraft.resources.ResourceLocation')
    const samples = {
        perfect: ["sea_bass","COMMON",120,true,50,false,1],
        quick: ["sea_bass","COMMON",60,false,50,false,0],
        streak_5: ["sea_bass","COMMON",120,true,50,false,5],
        rare_perfect: ["mothfish","RARE",120,true,50,false,0],
        epic_perfect: ["sculkfish","EPIC",240,true,50,false,0],
        streak_10: ["sea_bass","COMMON",120,true,50,false,10],
        legendary_perfect: ["aurora","LEGENDARY",240,true,50,false,0],
        quick_perfect_epic: ["sculkfish","EPIC",160,true,50,false,0],
        trophy: ["sea_bass","COMMON",240,false,2.5,false,0],
        record: ["sea_bass","COMMON",240,false,0.5,false,0],
        trophy_rare: ["mothfish","RARE",240,false,2.5,false,0],
        trophy_epic: ["sculkfish","EPIC",240,false,2.5,false,0],
        trophy_legendary: ["aurora","LEGENDARY",240,false,5,false,0],
        golden: ["sea_bass","COMMON",120,false,50,true,0],
        golden_perfect: ["sea_bass","COMMON",120,true,50,true,0],
        sea_bass: ["sea_bass","COMMON",240,false,50,false,0],
        blossomfish: ["blossomfish","COMMON",240,false,50,false,0],
        frostjaw_trout: ["frostjaw_trout","COMMON",240,false,50,false,0],
        embergill: ["embergill","COMMON",240,false,50,false,0],
        chorus_minnow: ["chorus_minnow","UNCOMMON",240,false,50,false,0],
        mothfish: ["mothfish","RARE",240,false,50,false,0],
        glowing_dark: ["glowing_dark","RARE",240,false,50,false,0],
        aurora: ["aurora","LEGENDARY",240,false,50,false,0]
    }
    const root = event.commands.literal('anglertest').requires(source => source.hasPermission(2))
    Object.keys(samples).forEach(key => {
        root.then(event.commands.literal(key).executes(ctx => {
            const player = ctx.getSource().getPlayerOrException()
            const row = samples[key]
            const count = key === 'perfect' ? 3 : 1
            for (let i = 0; i < count; i++) {
                triggers.FISH.get().trigger(player, location.parse('starcatcher:' + row[0]),
                    rarity.valueOf(row[1]), row[2], row[3], row[4], row[5], false, row[6])
            }
            player.tell(Text.gold('Simulated catch: ' + key + ' x' + count))
            return count
        }))
    })
    event.register(root)
})
