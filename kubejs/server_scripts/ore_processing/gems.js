// priority: 5
// Keep inputs narrower than unification tags. In particular, c:ores/ruby
// includes rubinated blackstone, which is not a full ruby ore.
const perpGemLines = {
    diamond: {out: 'minecraft:diamond', rough: 'diamond', batch: 3},
    emerald: {out: 'minecraft:emerald', rough: 'emerald', batch: 3},
    lapis: {out: 'minecraft:lapis_lazuli', scale: 4, rough: 'lazurite', batch: 8},
    redstone: {out: 'minecraft:redstone', scale: 4, rough: 'cinnabar', batch: 4},
    coal: {out: 'minecraft:coal'},
    quartz: {out: 'minecraft:quartz', ores: ['minecraft:nether_quartz_ore',
        'netherdescent:blue_nether_quartz_ore', 'thaumaturge:ore_quartz', 'thaumaturge:deepslate_ore_quartz']},
    ruby: {out: 'rubinated_nether:ruby', ores: ['crossroads:ore_ruby', 'rubinated_nether:nether_ruby_ore',
        'netherexp:soul_ruby_ore', 'rubinated_nether:molten_ruby_ore']},
    spinel: {out: 'caverns_and_chasms:spinel', ores: ['caverns_and_chasms:spinel_ore', 'caverns_and_chasms:deepslate_spinel_ore']},
    turquoise: {out: 'caverns_and_chasms:turquoise', ores: ['caverns_and_chasms:turquoise_ore', 'caverns_and_chasms:deepslate_turquoise_ore']},
    azurite: {out: 'tropicraft:azurite_gem', ores: ['tropicraft:azurite_ore']},
    eudialyte: {out: 'tropicraft:eudialyte_gem', ores: ['tropicraft:eudialyte_ore']},
    zircon: {out: 'tropicraft:zircon_gem', ores: ['tropicraft:zircon_ore']},
    zanite: {out: 'aether:zanite_gemstone', ores: ['aether:zanite_ore'], aether: true},
    ambrosium: {out: 'aether:ambrosium_shard', ores: ['aether:ambrosium_ore'], aether: true}
}

ServerEvents.tags('item', event => {
    const raregemHosts = {diamond: 'smooth_basalt', emerald: 'andesite', redstone: 'calcite', lapis: 'sandstone'}
    Object.keys(perpGemLines).forEach(m => {
        const line = perpGemLines[m]
        const ores = line.ores || ['minecraft:' + m + '_ore', 'minecraft:deepslate_' + m + '_ore']
        // KubeJS Rhino can redeclare block-scoped bindings on repeated callbacks.
        const gemHosts = ['granite', 'diorite', 'andesite', 'tuff']
        if (!line.ores) {
            if (raregemHosts[m] && !gemHosts.includes(raregemHosts[m])) gemHosts.push(raregemHosts[m])
            gemHosts.forEach(h => ores.push('spelunkery:' + h + '_' + m + '_ore'))
        }
        const present = ores.filter(id => Item.exists(id))
        if (present.length) event.add('perpendicular:gem_ores/' + m, present)
    })
})

// Amber preserves incidental finds instead of entering a concentrate chain.
function perpAmberRecipes(event) {
    const ore = {tag: 'c:ores/amber'}
    function amber(n) { return {id: 'thaumaturge:amber', count: n} }
    function curiosity(chance) { return {id: 'thaumaturge:curio_preserved', count: 1, chance: chance} }
    function add(path, data) { event.custom(data).id('perpendicular:gems/amber/' + path) }

    // Keep Thaumaturge's native smelting and blasting (one amber each).
    const generated = ['create.default_ore_to_material', 'create.deepslate_ore_to_material',
        'create.netherrack_ore_to_material', 'create.end_stone_ore_to_material',
        'crossroads.ore_to_material', 'enderio.ore_to_material',
        'oritech.ore_to_material_grinder', 'oritech.ore_to_material_pulverizer',
        'neovitae.ore_to_fragment', 'neovitae.ore_to_dust',
        'neovitae.fragment_to_gravel_athanor', 'neovitae.fragment_to_gravel_corrupted',
        'neovitae.gravel_to_dust', 'thaumaturge.ore_to_cluster']
    generated.forEach(step => event.remove({id: 'jaopca:' + step + '.amber'}))

    add('millstone', {type: 'create:milling', ingredients: [ore],
        results: [amber(2), curiosity(0.05)], processing_time: 300})
    add('crush', {type: 'create:crushing', ingredients: [ore],
        results: [amber(3), curiosity(0.1)], processing_time: 350})
    add('mill', {type: 'crossroads:mill', input: ore, output: [amber(2)]})
    add('stamp', {type: 'crossroads:stamp_mill', ingredient: ore, output: amber(3)})
    add('sag', {type: 'enderio:sag_milling', input: ore, energy: 2400,
        outputs: [{item: amber(2)}, {item: {id: 'thaumaturge:curio_preserved', count: 1}, chance: 0.05}]})
    add('grind', {type: 'oritech:grinder', ingredients: [ore], results: [amber(2)], time: 40})
    add('pulverize', {type: 'oritech:pulverizer', ingredients: [ore], results: [amber(3)], time: 100})
    add('athanor', {type: 'neovitae:athanor', tool: {tag: 'neovitae:athanor_tool/cutting_fluids'},
        inputs: [ore], guaranteed_outputs: [amber(3)],
        chance_outputs: [{chance: 0.05, item: {id: 'thaumaturge:curio_preserved', count: 1}}]})
    add('hearth_ore', {type: 'spectrum:cinderhearth', ingredient: ore,
        results: [amber(3), curiosity(0.1)], experience: 0.5, time: 200,
        required_advancement: 'spectrum:lategame/collect_pure_resource'})
    add('anvil', {type: 'spectrum:anvil_crushing', ingredient: [ore], crushedItemsPerPointOfDamage: 0.75,
        experience: 0.5, result: amber(2), particleEffectIdentifier: 'enchanted_hit',
        soundEventIdentifier: 'block.metal.break'})
}

ServerEvents.recipes(event => {
    perpAmberRecipes(event)
    Object.keys(perpGemLines).forEach(m => {
        const line = perpGemLines[m]
        const scale = line.scale || 1
        const id = line.aether ? 'kubejs:' + m + '_concentrate' : 'jaopca:gem_concentrates.' + m
        if (!Item.exists(id) || !Item.exists(line.out)) {
            console.warn('[Gem processing] Missing ' + id + ' or ' + line.out)
            return
        }
        const ore = {tag: 'perpendicular:gem_ores/' + m}
        const concentrate = {item: id}
        const portion = {id: id, count: 1}
        function gems(n) { return {id: line.out, count: n * scale} }
        function add(path, data) { event.custom(data).id('perpendicular:gems/' + m + '/' + path) }
        function remove(key) { event.remove({id: key}) }
        const generated = ['create.default_ore_to_material', 'create.deepslate_ore_to_material',
            'create.netherrack_ore_to_material', 'create.end_stone_ore_to_material',
            'crossroads.ore_to_material', 'enderio.ore_to_material',
            'oritech.ore_to_material_grinder', 'oritech.ore_to_material_pulverizer',
            'neovitae.ore_to_fragment']
        generated.forEach(step => remove('jaopca:' + step + '.' + m))
        // These six JAOPCA fragment lines have no other fragment source.
        if (['ruby', 'spinel', 'turquoise', 'azurite', 'eudialyte', 'zircon'].includes(m)) {
            remove('jaopca:neovitae.fragment_to_gravel_athanor.' + m)
            remove('jaopca:neovitae.fragment_to_gravel_corrupted.' + m)
            remove('jaopca:neovitae.gravel_to_dust.' + m)
        }
        // JAOPCA's secondary ruby dust route uses the broad block tag as well.
        if (m === 'ruby') remove('jaopca:neovitae.ore_to_dust.ruby')
        if (!line.ores) {
            remove('create:crushing/' + m + '_ore')
            remove('create:crushing/deepslate_' + m + '_ore')
        }
        if (m === 'quartz') remove('create:crushing/nether_quartz_ore')
        remove('crossroads:mill/ore_' + m)
        remove('enderio:sag_milling/' + m + '_ore')
        remove('oritech:grinder/' + m + 'ore')
        remove('oritech:pulverizer/' + m + 'ore')

        // The Millstone is the direct route. Wheels expose the shared intermediate.
        const direct = scale === 1 ? [gems(2), {id: line.out, chance: 0.5}] : [gems(2.5)]
        add('millstone', {type: 'create:milling', ingredients: [ore], results: direct, processing_time: 300})
        add('crush', {type: 'create:crushing', ingredients: [ore], processing_time: 350,
            results: [portion, {id: 'create:experience_nugget', chance: 0.75}]})
        add('wash', {type: 'create:splashing', ingredients: [concentrate],
            results: [gems(3), {id: m === 'quartz' || m === 'ruby' ? 'minecraft:soul_sand' : 'minecraft:gravel', chance: 0.25}]})
        add('mill', {type: 'crossroads:mill', input: ore,
            output: [gems(2), {id: m === 'ruby' || m === 'quartz' ? 'minecraft:soul_sand' : 'minecraft:sand', count: 1}]})
        add('stamp', {type: 'crossroads:stamp_mill', ingredient: ore, output: portion})
        add('cleanse', {type: 'crossroads:ore_cleanser', ingredient: concentrate, output: gems(3)})

        // Retain useful secondary SAG outputs without multiplying another ore stage.
        const sag = [{item: gems(2)}]
        if (m === 'diamond') sag.push({item: {id: 'enderio:powdered_coal', count: 1}, chance: 0.1})
        if (m === 'coal') sag.push({item: {id: 'minecraft:diamond', count: 1}, chance: 0.005})
        sag.push({item: {id: 'minecraft:cobblestone', count: 1}, chance: 0.15})
        add('sag', {type: 'enderio:sag_milling', input: ore, energy: 2400, outputs: sag})

        add('pulverize', {type: 'oritech:pulverizer', ingredients: [ore], results: [gems(2)], time: 100})
        add('fragment', {type: 'oritech:grinder', ingredients: [ore], results: [portion], time: 40})
        add('dry', {type: 'oritech:centrifuge', ingredients: [concentrate],
            results: [gems(3), {id: 'minecraft:sand', count: 1}], time: 100})
        add('water', {type: 'oritech:centrifuge_fluid', fluidInput: {fluid: 'minecraft:water', amount: 1000},
            ingredients: [concentrate], results: [gems(3), {id: 'minecraft:clay_ball', count: 2}], time: 150})
        add('acid', {type: 'oritech:centrifuge_fluid', fluidInput: {fluid: 'oritech:still_sulfuric_acid', amount: 1000},
            fluidOutputs: [{amount: 250, fluid: 'oritech:still_mineral_slurry'}],
            ingredients: [concentrate], results: [gems(4)], time: 150})

        add('athanor', {type: 'neovitae:athanor', tool: {tag: 'neovitae:athanor_tool/cutting_fluids'},
            inputs: [ore], guaranteed_outputs: [portion]})
        add('resonate', {type: 'neovitae:athanor', tool: {tag: 'neovitae:athanor_tool/resonator'},
            inputs: [concentrate], guaranteed_outputs: [gems(3)],
            chance_outputs: [{chance: 0.5, item: {id: 'neovitae:corrupted_tiny_dust', count: 1}}]})
        const corruptDust = {item: 'neovitae:corrupted_dust'}
        add('alchemy', {type: 'neovitae:alchemytable', input: [concentrate, concentrate, corruptDust, corruptDust],
            output: gems(7), syphon: 400, ticks: 100, upgradeLevel: 3})
        // Keep quartz's native first purification and two-quartz smelting option.
        const catalyst = m === 'quartz' ? {item: 'thaumaturge:cluster_quartz'} : ore
        add('purify', {type: 'thaumaturge:crucible', catalyst: catalyst,
            aspects: [{amount: 5, aspect: 'thaumaturge:ordo'}, {amount: 5, aspect: 'thaumaturge:terra'}],
            research: {entry: 'thaumaturge:metal_purification'}, result: gems(3)})

        function hearth(path, input, n) {
            add(path, {type: 'spectrum:cinderhearth', ingredient: input, results: [gems(n)],
                experience: 0.5, time: 200, required_advancement: 'spectrum:lategame/collect_pure_resource'})
        }
        // Retain coal's rare diamond bonus, but ensure concentrating coal is
        // worthwhile. Leave native redstone and all Blackslag recipes alone.
        if (m === 'coal') {
            remove('spectrum:cinderhearth/vanilla_ores/coal')
            add('hearth_blackslag', {type: 'spectrum:cinderhearth', ingredient: {item: 'spectrum:blackslag_coal_ore'},
                results: [gems(4), {id: 'minecraft:diamond', chance: 0.02}], experience: 0.2, time: 100})
            add('hearth_ore', {type: 'spectrum:cinderhearth', ingredient: ore,
                results: [gems(3), {id: 'minecraft:diamond', chance: 0.02}], experience: 0.2, time: 100})
        } else if (m !== 'redstone') hearth('hearth_ore', ore, 3)
        hearth('hearth_concentrate', concentrate, 4)
        add('anvil', {type: 'spectrum:anvil_crushing', ingredient: [ore], crushedItemsPerPointOfDamage: 0.75,
            experience: 0.5, result: portion, particleEffectIdentifier: 'enchanted_hit',
            soundEventIdentifier: 'block.metal.break'})

        // Whole rough items only. No common gem, dust, or finished shard tags.
        const inputs = []
        if (line.rough) {
            for (var i = 0; i < line.batch; i++) inputs.push({item: 'spelunkery:rough_' + line.rough})
            add('hand_mined', {type: 'minecraft:crafting_shapeless', ingredients: inputs, result: portion})
        }
    })
})
