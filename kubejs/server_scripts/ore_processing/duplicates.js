// priority: -100
// Prefer the existing processing lines. Neo Vitae's generated entries remain
// registered so its generative-material system is unaffected.
function perpProcessingDuplicates() {
    const groups = []
    function group(tag, ids) {
        const present = ids.filter(id => Item.exists(id))
        if (present.length > 1) groups.push({tag: tag, keep: present[0], old: present.slice(1)})
    }
    const metals = ['iron', 'gold', 'copper', 'zinc', 'tin', 'silver', 'lead', 'lithium',
        'nickel', 'platinum', 'bismuth', 'palladium', 'pendorite', 'starmetal', 'tungsten', 'hellforged']
    const neoPreferred = ['iron', 'gold', 'copper', 'zinc', 'tin', 'nickel', 'platinum', 'lapis', 'uranium']
    const dusts = metals.concat(['diamond', 'emerald', 'lapis', 'quartz', 'uranium', 'coal', 'ruby', 'spinel', 'turquoise', 'eudialyte', 'zircon', 'manganese', 'shaka'])
    dusts.forEach(m => {
        const neo = 'neovitae:' + m + '_dust'
        const ja = 'jaopca:dusts.' + m
        const native = {
            iron: ['enderio:powdered_iron', 'oritech:iron_dust', 'crossroads:dust_iron'],
            gold: ['enderio:powdered_gold', 'oritech:gold_dust', 'crossroads:dust_gold'],
            copper: ['enderio:powdered_copper', 'oritech:copper_dust', 'crossroads:dust_copper', 'createbb:crushed_copper'],
            zinc: ['createbb:crushed_zinc'],
            tin: ['enderio:powdered_tin', 'crossroads:dust_tin'],
            nickel: ['oritech:nickel_dust'], platinum: ['oritech:platinum_dust'],
            palladium: ['galosphere:palladium_dust'],
            diamond: ['appflux:diamond_dust', 'createaddition:diamond_grit'],
            emerald: ['appflux:emerald_dust'], lapis: ['enderio:powdered_lapis_lazuli'],
            quartz: ['enderio:powdered_quartz', 'oritech:quartz_dust'],
            coal: ['enderio:powdered_coal', 'oritech:coal_dust'],
            uranium: ['oritech:uranium_dust']
        }[m] || []
        // Preserve established AU choices; starmetal and other JAOPCA-only metals
        // use the dust from their custom processing line.
        const ordered = neoPreferred.includes(m) || m === 'hellforged' ?
            [neo].concat(native, [ja]) : native.concat([ja, neo])
        group('c:dusts/' + m, ordered)
    })

    // Crushed raw metals must use the same item as the main metal script.
    metals.forEach(m => {
        const keep = m === 'platinum' ? 'createpropulsion:crushed_raw_platinum' :
            Item.exists('create:crushed_raw_' + m) ? 'create:crushed_raw_' + m :
            m === 'lithium' ? 'tfmg:crushed_raw_lithium' : 'jaopca:create_crushed.' + m
        if (!Item.exists(keep)) return
        const alternatives = ['create:crushed_raw_' + m, 'jaopca:create_crushed.' + m,
            'createpropulsion:crushed_raw_' + m, 'tfmg:crushed_raw_' + m]
            .filter(id => id !== keep)
        group('c:clumps/' + m, [keep].concat(alternatives))
    })

    // These native Thaumaturge clusters duplicate JAOPCA's cluster for the
    // same metal. Keep whichever is used in the custom line.
    ;['tin', 'silver', 'lead'].forEach(m => {
        group('thaumaturge:clusters/' + m, ['jaopca:thaumaturge_clusters.' + m, 'thaumaturge:cluster_' + m])
    })
    return groups
}

function perpRetiredNeoForms() {
    // Native fragments/gravel for these metals duplicate the existing JAOPCA
    // stages. The gem lines no longer use fragments or gravel at all.
    const metals = ['zinc', 'tin', 'silver', 'lead', 'lithium', 'nickel', 'platinum',
        'bismuth', 'palladium', 'pendorite', 'starmetal', 'tungsten']
    const gems = ['diamond', 'emerald', 'lapis', 'quartz', 'amber', 'ruby', 'spinel',
        'turquoise', 'azurite', 'eudialyte', 'zircon']
    const entries = []
    metals.forEach(m => {
        if (!Item.exists('jaopca:neovitae_fragments.' + m) ||
            !Item.exists('jaopca:neovitae_gravels.' + m)) return
        entries.push({material: m, forms: ['fragment', 'gravel']})
    })
    gems.forEach(m => entries.push({material: m, forms: m === 'amber' ?
        ['fragment', 'gravel', 'dust'] : ['fragment', 'gravel']}))
    return entries
}

ServerEvents.tags('item', event => {
    // Spectrum powder is produced at 2 per amethyst shard. It is not the
    // same processing unit as Neo Vitae's smeltable dust.
    if (Item.exists('neovitae:amethyst_dust') && Item.exists('spectrum:amethyst_powder')) {
        event.remove('c:dusts/amethyst', 'neovitae:amethyst_dust')
    }
    perpProcessingDuplicates().forEach(g => {
        event.add(g.tag, g.keep)
        event.remove(g.tag, g.old)
        if (g.tag.startsWith('c:dusts/')) {
            event.add('c:dusts', g.keep)
            event.remove('c:dusts', g.old)
        }
        if (g.tag.startsWith('c:clumps/')) {
            event.remove('c:clumps', g.old)
            event.add('create:crushed_raw_materials', g.keep)
            event.remove('create:crushed_raw_materials', g.old)
        }
        if (g.tag.startsWith('thaumaturge:clusters/')) {
            event.add('thaumaturge:clusters', g.keep)
            event.remove('thaumaturge:clusters', g.old)
        }
        event.add('perpendicular:legacy_processing', g.old)
    })
    perpRetiredNeoForms().forEach(e => {
        e.forms.forEach(form => {
            const id = 'neovitae:' + e.material + '_' + form
            if (!Item.exists(id)) return
            event.removeAllTagsFrom(id)
            event.add('perpendicular:legacy_processing', id)
        })
    })
})

ServerEvents.recipes(event => {
    const retired = {}
    const aliases = {}
    perpRetiredNeoForms().forEach(e => {
        const m = e.material
        e.forms.forEach(form => {
            const id = 'neovitae:' + m + '_' + form
            if (Item.exists(id)) retired[id] = true
        })
        // Do not redirect the obsolete parallel multiplier into the canonical
        // processing stages. Those stages already have their own recipes.
        ;['cutting_fluids/fragments_from_raw_', 'cutting_fluids/fragments_from_ore_',
            'resonator/gravels_', 'cutting_fluids/dusts_from_gravel_'].forEach(path =>
            event.remove({id: 'neovitae:athanor/' + path + m}))
    })
    perpProcessingDuplicates().forEach(g => g.old.forEach(old => { aliases[old] = g.keep }))

    // Use the actual JSON for exact item IDs, including mod-specific recipes
    // that do not have a KubeJS schema. Serialize previous scripts' changes
    // before rewriting so their balancing adjustments are retained.
    const ids = Object.keys(retired).concat(Object.keys(aliases))
    if (!ids.length) return
    const pattern = new RegExp('"(' + ids.map(id => id.replace(/\./g, '\\.')).join('|') + ')"', 'g')
    const changes = []
    event.forEachRecipe({}, r => {
        const original = String(r.originalJson || r.json)
        pattern.lastIndex = 0
        if (!pattern.test(original)) return
        r.serializeChanges()
        const current = String(r.json || r.originalJson)
        // Ender IO can grind finished coal/quartz into more than one dust.
        // Do not turn those dusts back into gems by inheriting Neo Vitae's
        // redundant smelting recipe (including the charcoal -> coal route).
        const data = JSON.parse(current)
        let remove = (data.type === 'minecraft:smelting' || data.type === 'minecraft:blasting') &&
            ((aliases['neovitae:coal_dust'] && current.includes('"neovitae:coal_dust"')) ||
             (aliases['neovitae:quartz_dust'] && current.includes('"neovitae:quartz_dust"')))
        pattern.lastIndex = 0
        const rewritten = current.replace(pattern, (match, id) => {
            if (retired[id]) { remove = true; return match }
            return '"' + aliases[id] + '"'
        })
        if (remove || current !== rewritten) changes.push({id: String(r.getId()), data: remove ? null : JSON.parse(rewritten)})
    })
    changes.forEach(change => {
        event.remove({id: change.id})
        if (change.data) event.custom(change.data).id(change.id)
    })
})