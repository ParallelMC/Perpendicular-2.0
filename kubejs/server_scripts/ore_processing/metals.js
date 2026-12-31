// priority: 5
// Material key -> preferred namespace. Wolfram and demonite have different item stems.
const perpProcessingMetals = {
    iron: 'minecraft', gold: 'minecraft', copper: 'minecraft', zinc: 'create',
    tin: 'caverns_and_chasms', silver: 'caverns_and_chasms', lead: 'tfmg',
    lithium: 'tfmg', nickel: 'oritech', platinum: 'oritech', bismuth: 'etcetera',
    palladium: 'galosphere', pendorite: 'netherdescent', starmetal: 'astralsorcery',
    tungsten: 'subterrous', hellforged: 'neovitae'
}

function perpCrushedMetal(m) {
    return m === 'platinum' ? 'createpropulsion:crushed_raw_platinum' : Item.exists('create:crushed_raw_' + m) ? 'create:crushed_raw_' + m :
        (m === 'lithium' ? 'tfmg:crushed_raw_lithium' : 'jaopca:create_crushed.' + m)
}

// Keep the literal atomic-forge output in sync with the duplicate cleanup.
function perpPreferredMetalDust(m, fallback) {
    const neo = 'neovitae:' + m + '_dust'
    const ja = 'jaopca:dusts.' + m
    const candidates = ['iron', 'gold', 'copper', 'zinc', 'tin', 'nickel', 'platinum', 'hellforged'].includes(m) ?
        [neo, fallback, ja] : m === 'palladium' ? ['galosphere:palladium_dust', ja, neo, fallback] : [ja, neo, fallback]
    return candidates.find(id => id && Item.exists(id)) || fallback
}

function perpLegacyClumps(m) {
    return ['oritech:' + m + '_clump', 'jaopca:oritech_clumps.' + m].filter(id => Item.exists(id))
}

ServerEvents.tags('item', event => {
    // Keep vanilla/common tags intact for smelting and non-processing uses.
    event.add('perpendicular:full_gold_ores', [
        'minecraft:gold_ore', 'minecraft:deepslate_gold_ore', 'spectrum:blackslag_gold_ore',
        'spelunkery:granite_gold_ore', 'spelunkery:diorite_gold_ore',
        'spelunkery:andesite_gold_ore', 'spelunkery:tuff_gold_ore'
    ].filter(id => Item.exists(id)))
    event.add('perpendicular:nether_gold_ores', ['minecraft:nether_gold_ore', 'netherdescent:blue_nether_gold_ore'])
    Object.keys(perpProcessingMetals).forEach(m => {
        const crushed = perpCrushedMetal(m)
        if (!Item.exists(crushed)) return
        const legacy = perpLegacyClumps(m)
        event.add('c:clumps/' + m, crushed)
        event.add('c:clumps', crushed)
        if (legacy.length) {
            event.remove('c:clumps/' + m, legacy)
            event.remove('c:clumps', legacy)
            event.add('perpendicular:legacy_clumps', legacy)
        }
    })
})

ServerEvents.recipes(event => {
    const metals = perpProcessingMetals
    const byproducts = {
        iron: {id: 'minecraft:redstone', chance: 0.75},
        copper: {id: 'minecraft:clay_ball', chance: 0.5},
        gold: {id: 'minecraft:quartz', chance: 0.5},
        zinc: {id: 'minecraft:gunpowder', chance: 0.25}
    }
    function stack(id, count) { return {id: id, count: count} }
    function remove(id) { event.remove({id: id}) }
    function original(id) {
        let result = null
        event.forEachRecipe({id: id}, r => {
            result = JSON.parse(String(r.originalJson || r.json))
        })
        return result
    }

    Object.keys(metals).forEach(m => {
        const vanilla = metals[m] === 'minecraft'
        const nativeCR = vanilla || m === 'tin'
        const nativeOri = metals[m] === 'oritech'
        const stem = m === 'tungsten' ? 'wolfram' : m
        const base = metals[m] + ':'
        const ingot = m === 'hellforged' ? 'neovitae:ingot_hellforged' : base + stem + '_ingot'
        const raw = m === 'hellforged' ? 'neovitae:raw_demonite' : base + 'raw_' + stem
        const rawTag = {tag: 'c:raw_materials/' + m}
        const oreTag = {tag: m === 'gold' ? 'perpendicular:full_gold_ores' : 'c:ores/' + m}
        const perOre = m === 'copper' ? 6 : 2
        const crushed = perpCrushedMetal(m)
        const washed = 'jaopca:washed_ores.' + m
        const legacyClumps = perpLegacyClumps(m)
        const gem = vanilla || nativeOri ? 'oritech:' + m + '_gem' : 'jaopca:oritech_gems.' + m
        const nuggetId = m === 'copper' ? 'create:copper_nugget' : base + stem + '_nugget'
        const nugget = Item.exists(nuggetId) ? nuggetId : 'jaopca:nuggets.' + m
        function ja(step) { return 'jaopca:' + step + '.' + m }
        function add(path, data) { event.custom(data).id('perpendicular:processing/' + m + '/' + path) }
        function replace(id, path, data) { remove(id); add(path, data) }

        // Do not remove a working route if a mod update changes a registry name.
        const missing = [ingot, raw, crushed, washed, gem].filter(id => !Item.exists(id))
        if (missing.length) {
            console.warn('[Ore processing] Skipping ' + m + ', missing ' + missing.join(', '))
            return
        }

        // One crushed piece has the same recovery budget as one raw piece.
        // Leave Nether gold and specialty ores with their own drop rules.
        function crush(path, input, stone, ticks) {
            const results = [stack(crushed, perOre), {id: 'create:experience_nugget', count: m === 'gold' ? 2 : 1, chance: 0.75}]
            if (stone) results.push({id: stone, chance: 0.125})
            add('crushing/' + path, {type: 'create:crushing', ingredients: [input], processing_time: ticks, results: results})
        }
        // Rhino mishandles const/let declarations inside repeated conditional blocks.
        // Use function-scoped var for locals declared inside these branches.
        if (vanilla || m === 'zinc') {
            remove('create:crushing/' + m + '_ore')
            remove('create:crushing/deepslate_' + m + '_ore')
            crush('stone', {item: base + m + '_ore'}, 'minecraft:cobblestone', 250)
            crush('deepslate', {item: base + 'deepslate_' + m + '_ore'}, 'minecraft:cobbled_deepslate', 350)
            if (vanilla) {
                remove('spectrum:mod_integration/create/crushing/ores/blackslag_' + m + '_ore')
                crush('blackslag', {item: 'spectrum:blackslag_' + m + '_ore'}, 'spectrum:cobbled_blackslag', 425)
            }
            var stoneVariantHosts = ['granite', 'diorite', 'andesite', 'tuff']
            stoneVariantHosts.forEach(host => {
                const id = 'spelunkery:' + host + '_' + m + '_ore'
                if (Item.exists(id)) crush(host, {item: id}, 'minecraft:' + host, 300)
            })
        } else {
            remove('create:crushing/' + m + '_ore')
            remove('create:crushing/deepslate_' + m + '_ore')
            var otherHosts = ['default', 'deepslate', 'netherrack', 'end_stone']
            otherHosts.forEach(host => remove(ja('create.' + host + '_ore_to_crushed')))
            if (['lead', 'nickel', 'lithium'].includes(m)) {
                remove('tfmg:crushing/' + m + '_ore')
                remove('tfmg:crushing/deepslate_' + m + '_ore')
            }
            crush('ore', oreTag, null, 350)
        }
        // Consolidate the overlapping Create Propulsion, TFMG and JAOPCA recipes.
        if (m === 'lithium' || m === 'platinum') {
            var provider = m === 'lithium' ? 'tfmg' : 'createpropulsion'
            remove(provider + ':crushing/' + m + '_ore')
            remove(provider + ':crushing/deepslate_' + m + '_ore')
            remove(provider + ':splashing/crushed_raw_' + m)
            remove(ja('create.raw_material_to_crushed'))
            remove(ja('create.raw_storage_block_to_crushed'))
            var rawForms = ['', '_block']
            rawForms.forEach(suffix => {
                remove(provider + ':crushing/raw_' + m + suffix)
                remove('create:crushing/raw_' + m + suffix)
                const quantity = suffix ? 9 : 1
                const input = suffix ? {tag: 'c:storage_blocks/raw_' + m} : rawTag
                add('crushing/raw' + suffix, {type: 'create:crushing', ingredients: [input],
                    processing_time: 400, results: [stack(crushed, quantity),
                        {id: 'create:experience_nugget', count: quantity, chance: 0.75}]})
            })
        }
        const washedResults = [stack(washed, 2)]
        if (m === 'platinum') washedResults.push({id: 'minecraft:gold_nugget', chance: 0.5}, {id: 'create:experience_nugget', count: 4, chance: 0.5})
        if (byproducts[m]) washedResults.push(byproducts[m])
        remove(ja('create.crushed_to_nugget'))
        replace('create:splashing/crushed_raw_' + m, 'wash', {
            type: 'create:splashing', ingredients: [{item: crushed}], results: washedResults
        })
        remove(ja('dndesires.crushed_to_ingot'))
        replace('dndesires:seething/crushed_raw_' + m, 'seethe_direct', {
            type: 'dndesires:seething', ingredients: [{item: crushed}], results: [stack(ingot, 2)]
        })
        add('seethe_washed', {type: 'dndesires:seething', ingredients: [{item: washed}],
            results: m === 'zinc' ? [stack(ingot, 2)] : [stack(ingot, 1), {id: ingot, chance: 0.5}]})
        const furnaces = ['smelting', 'blasting']
        furnaces.forEach(method => add(method + '_washed', {
            type: 'minecraft:' + method, ingredient: {item: washed}, result: stack(ingot, 1),
            experience: 0.1, cookingtime: method === 'smelting' ? 200 : 100
        }))

        // Spectrum's existing pure-metal recipes use this gate. Ordinary dust
        // and ingots must not get bonus recipes: they can be ground and recycled.
        const pureGate = 'spectrum:lategame/collect_pure_resource'
        function hearth(path, input, count, extra) {
            const outputs = [stack(ingot, count)]
            if (extra) outputs.push({id: ingot, chance: extra})
            add('cinderhearth/' + path, {
                type: 'spectrum:cinderhearth', ingredient: input, results: outputs,
                experience: 0.5, time: 200, required_advancement: pureGate
            })
        }
        hearth('ore', oreTag, perOre * 2)
        hearth('raw', rawTag, 2)
        hearth('crushed', {item: crushed}, 3)
        hearth('washed', {item: washed}, 2)
        hearth('crystal', {item: gem}, 1, 0.5)

        // Spectrum's Create integration already handles vanilla ores and zinc.
        if (!vanilla && m !== 'zinc') {
            add('anvil/ore', {
                type: 'spectrum:anvil_crushing', ingredient: [oreTag],
                crushedItemsPerPointOfDamage: 0.75, result: stack(crushed, 1),
                experience: 0.5, particleEffectIdentifier: 'enchanted_hit',
                soundEventIdentifier: 'block.metal.break'
            })
        }

        // Preserve the registered molten fluid and the native per-material slag rules.
        const blastId = nativeCR ? 'crossroads:ind_blast_furnace/clump_' + m : ja('crossroads.clump_to_molten')
        const blast = original(blastId)
        function melt(path, item, amount, slag) {
            add(path, {type: 'crossroads:cr_blast_furnace', ingredient: {item: item},
                output: {id: blast.output.id, amount: amount}, slag: slag})
        }
        if (blast && blast.output && blast.output.id) {
            if (nativeCR) {
                var blastForms = ['gravel_', 'clump_']
                blastForms.forEach(form => {
                    furnaces.forEach(op => remove('crossroads:' + op + '/' + form + m))
                    remove('crossroads:ind_blast_furnace/' + form + m)
                })
                remove('crossroads:ore_cleanser/gravel_' + m)
                remove('crossroads:stamp_mill/raw_' + m)
                remove('crossroads:ore_cleanser/raw_' + m)
            } else {
                var obsolete = ['raw_material_to_grit', 'raw_material_to_clump', 'grit_to_clump',
                    'grit_to_molten', 'clump_to_molten', 'grit_to_nugget', 'clump_to_nugget',
                    'grit_to_nugget_blasting', 'clump_to_nugget_blasting']
                obsolete.forEach(step => remove(ja('crossroads.' + step)))
            }
            add('stamp', {type: 'crossroads:stamp_mill', ingredient: rawTag, output: stack(crushed, 1)})
            add('cleanse_raw', {type: 'crossroads:ore_cleanser', ingredient: rawTag, output: stack(gem, 2)})
            // Clumps now ARE crushed metal. Never output more of the input.
            add('cleanse_crushed', {type: 'crossroads:ore_cleanser', ingredient: {item: crushed}, output: stack(washed, 2)})
            melt('blast_crushed', crushed, 270, 2)
        } else console.warn('[Ore processing] Missing molten output for ' + m)

        // Dry separation keeps the original secondary metal. Water supplements
        // the gem with nuggets. Acid yields two gems and recoverable slurry.
        const generated = !vanilla && !nativeOri
        // Rebuild recipes from the original JSON so output counts and byproducts
        // survive the item replacement, including JAOPCA's generated variants.
        function unifiedOriginal(id, path) {
            const data = original(id)
            if (!data) return
            let json = JSON.stringify(data)
            legacyClumps.forEach(old => {
                json = json.split('"' + old + '"').join('"' + crushed + '"')
            })
            if (json !== JSON.stringify(data)) replace(id, 'unified/' + path, JSON.parse(json))
        }
        unifiedOriginal('oritech:grinder/raw/' + m, 'native_grinder_raw')
        unifiedOriginal('oritech:refinery/rawsheol/' + m, 'native_refinery_raw')
        unifiedOriginal('oritech:' + m + '_clump', 'native_small_clumps')
        unifiedOriginal(ja('oritech.raw_material_to_clump'), 'grinder_raw')
        unifiedOriginal(ja('oritech.ore_to_clump'), 'grinder_ore')
        unifiedOriginal(ja('oritech.ore_to_clump_refinery'), 'refinery_ore')
        unifiedOriginal(ja('oritech.small_clump_to_clump'), 'small_clumps')
        unifiedOriginal(ja('oritech.clump_to_gem_dry'), 'dry')
        if (generated) {
            var refineryId = ja('oritech.raw_material_to_clump_refinery')
            var refinery = original(refineryId)
            if (refinery && refinery.results && refinery.results[0]) {
                refinery.results[0] = stack(crushed, 2)
                replace(refineryId, 'refinery', refinery)
            } else console.warn('[Ore processing] Missing refinery for ' + m)
        }
        function separate(acid) {
            const id = generated ? ja('oritech.clump_to_gem_' + (acid ? 'acid' : 'wet')) :
                'oritech:centrifuge/fluid/' + (acid ? 'clumpacid/' : 'clump/') + m
            const data = original(id)
            if (!data || !data.fluidInput || !data.ingredients) {
                console.warn('[Ore processing] Missing fluid recipe ' + id)
                return
            }
            data.ingredients = [{item: crushed}]
            data.results = [stack(gem, acid ? 2 : 1)]
            if (!acid) {
                if (Item.exists(nugget)) data.results.push(stack(nugget, 6))
                else if (Item.exists('jaopca:tiny_dusts.' + m)) data.results.push(stack('jaopca:tiny_dusts.' + m, 6))
                else console.warn('[Ore processing] Missing water bonus for ' + m)
            }
            replace(id, acid ? 'acid' : 'water', data)
        }
        separate(false)
        separate(true)

        // Foundry: 2 gems -> 3 ingots. Atomic Forge: 2 gems + fluxite -> 4/5 dust.
        const atomicId = generated ? ja('oritech.gem_to_dust') : 'oritech:atomicforge/dust/' + m
        const atomic = original(atomicId)
        if (atomic && atomic.results && atomic.results[0]) {
            atomic.ingredients = [{item: gem}, {item: gem}, {item: 'oritech:fluxite'}]
            atomic.results[0].count = nativeOri ? 5 : 4
            var dust = perpPreferredMetalDust(m, atomic.results[0].id)
            if (dust) atomic.results[0] = stack(dust, atomic.results[0].count)
            replace(atomicId, 'atomic', atomic)
        } else console.warn('[Ore processing] Missing atomic forge recipe ' + m)

        // Raw bonus ores could be fed back through every multiplier. Give a
        // third of an ingot in small dust instead. Keep platinum's fluxite.
        const bonusDust = {iron: 'nickel', copper: 'gold', gold: 'copper', nickel: 'platinum'}
        if (bonusDust[m] || m === 'zinc') {
            var outputs = [stack(raw, perOre)]
            if (bonusDust[m]) outputs.push(stack('oritech:small_' + bonusDust[m] + '_dust', 3))
            replace('oritech:grinder/ore/' + m, 'grinder_ore', {
                type: 'oritech:grinder', ingredients: [oreTag], results: outputs, time: 40
            })
        }
        if (m === 'zinc' || m === 'copper' || m === 'gold') {
            replace('oritech:pulverizer/ore/' + m, 'pulverizer_ore', {
                type: 'oritech:pulverizer', ingredients: [oreTag], results: [stack(raw, perOre)], time: 100
            })
        }

        if (m === 'gold') {
            var netherGold = {tag: 'perpendicular:nether_gold_ores'}
            var nuggets = stack('minecraft:gold_nugget', 18)
            // Create already has a matching vanilla Nether gold recipe.
            add('crushing/blue_nether', {type: 'create:crushing', processing_time: 350,
                ingredients: [{item: 'netherdescent:blue_nether_gold_ore'}],
                results: [nuggets, {id: 'create:experience_nugget', chance: 0.75},
                    {id: 'netherdescent:blue_netherrack', chance: 0.125}]})
            add('nether_grinder', {type: 'oritech:grinder', ingredients: [netherGold], results: [nuggets], time: 40})
            add('nether_pulverizer', {type: 'oritech:pulverizer', ingredients: [netherGold], results: [nuggets], time: 100})
            add('nether_sag', {type: 'enderio:sag_milling', bonus: 'none', energy: 2400,
                input: netherGold, outputs: [{item: nuggets}]})
            replace('crossroads:mill/ore_gold', 'mill', {type: 'crossroads:mill', input: oreTag,
                output: [stack(raw, 2), stack('minecraft:sand', 1)]})
            add('nether_mill', {type: 'crossroads:mill', input: netherGold, output: [nuggets]})
            replace('spectrum:mod_integration/create/anvil_crushing/gold_ore_crushing', 'anvil/ore', {
                type: 'spectrum:anvil_crushing', ingredient: [oreTag], result: stack(crushed, 1),
                crushedItemsPerPointOfDamage: 0.75, experience: 0.5,
                particleEffectIdentifier: 'enchanted_hit', soundEventIdentifier: 'block.metal.break'})
            add('anvil/nether', {type: 'spectrum:anvil_crushing', ingredient: [netherGold],
                result: stack('minecraft:gold_nugget', 9), crushedItemsPerPointOfDamage: 0.75,
                experience: 0.5, particleEffectIdentifier: 'enchanted_hit', soundEventIdentifier: 'block.metal.break'})
            add('cinderhearth/nether', {type: 'spectrum:cinderhearth', ingredient: netherGold,
                results: [nuggets], time: 200, experience: 0.5, required_advancement: pureGate})
        }

        // Apply grinding balls only on the final pass. Carry over secondary dusts.
        const sag = 'enderio:sag_milling/'
        const rawSag = original(sag + 'raw_' + m) || original(ja('enderio.raw_material_to_dust'))
        const dustOutputs = [{item: {tag: 'c:dusts/' + m, count: 2}}]
        if (rawSag && rawSag.outputs && rawSag.outputs.length > 2) dustOutputs.push(rawSag.outputs[2])
        remove(ja('enderio.ore_to_raw_material'))
        remove(ja('enderio.raw_material_to_dust'))
        replace(sag + m + '_ore', 'sag_ore', {
            type: 'enderio:sag_milling', bonus: 'none', energy: 2400, input: oreTag,
            outputs: [{item: stack(raw, perOre)}, {item: stack('minecraft:cobblestone', 1), chance: 0.15}]
        })
        replace(sag + 'raw_' + m, 'sag_raw', {
            type: 'enderio:sag_milling', energy: 2400, input: rawTag, outputs: dustOutputs
        })

        // Three fragments represent one shared crushed metal, not two.
        const neoMetal = m === 'hellforged' ? 'demonite' : m
        const fragment = vanilla || m === 'hellforged' ? 'neovitae:' + neoMetal + '_fragment' : 'jaopca:neovitae_fragments.' + m
        const gravel = vanilla || m === 'hellforged' ? 'neovitae:' + neoMetal + '_gravel' : 'jaopca:neovitae_gravels.' + m
        if (Item.exists(fragment) && Item.exists(gravel)) {
            var piece = {item: fragment}
            add('fragment_batch', {type: 'minecraft:crafting_shapeless',
                ingredients: [piece, piece, piece], result: stack(crushed, 1)})
            if (vanilla) {
                var cutting = {tag: 'neovitae:athanor_tool/cutting_fluids'}
                add('fragment_raw', {type: 'neovitae:athanor', tool: cutting, inputs: [rawTag],
                    guaranteed_outputs: [stack(fragment, 3)]})
                add('resonate', {type: 'neovitae:athanor', tool: {tag: 'neovitae:athanor_tool/resonator'},
                    inputs: [piece], guaranteed_outputs: [stack(gravel, 1)],
                    chance_outputs: [{chance: 0.5, item: stack('neovitae:corrupted_tiny_dust', 1)}]})
                add('gravel_dust', {type: 'neovitae:athanor', tool: cutting, inputs: [{item: gravel}],
                    guaranteed_outputs: [stack('neovitae:' + m + '_dust', 1)]})
            }
            // Remove the native and generated 1:2 alternatives for this line.
            remove(ja('neovitae.fragment_to_gravel_corrupted'))
            event.remove({type: 'neovitae:alchemytable', input: fragment, output: gravel})
            var corruptDust = {item: 'neovitae:corrupted_dust'}
            add('corrupted', {type: 'neovitae:alchemytable', input: [piece, piece, corruptDust, corruptDust],
                output: stack(gravel, 3), syphon: 400, ticks: 100, upgradeLevel: 3})
        } else console.warn('[Ore processing] Missing NeoVitae forms for ' + m)

        // Pay aspects a second time to extract three ingots instead of smelting for two.
        const nativeCluster = 'thaumaturge:cluster_' + m
        const cluster = vanilla ? nativeCluster : 'jaopca:thaumaturge_clusters.' + m
        if (Item.exists(cluster)) {
            hearth('cluster', {item: cluster}, 3)
            add('purify_cluster', {
                type: 'thaumaturge:crucible', catalyst: {item: cluster},
                research: {entry: 'thaumaturge:metal_purification'},
                aspects: [{aspect: 'thaumaturge:metallum', amount: 10}, {aspect: 'thaumaturge:ordo', amount: 10}],
                result: stack(ingot, 3)
            })
        }

        // Catch remaining compatible recipe outputs without rewriting broad
        // ingredient tags. No migration recipes: the pack is unreleased.
        legacyClumps.forEach(old => {
            event.replaceOutput({output: old}, old, crushed)
        })
    })
})
