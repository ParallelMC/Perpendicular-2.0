// priority: 5
// Hand-mined gems enter at finishing. Ore-block recipes remain independent.
// Spelunkery already supplies Create sandpaper and 9-shard assembly.
ServerEvents.recipes(event => {
    const gems = {
        diamond: 'minecraft:diamond',
        emerald: 'minecraft:emerald',
        lazurite: 'minecraft:lapis_lazuli',
        cinnabar: 'spelunkery:cinnabar'
    }

    Object.keys(gems).forEach(name => {
        const input = {item: 'spelunkery:rough_' + name}
        const output = {id: gems[name], count: 1}
        function polish(machine, data) {
            event.custom(data).id('perpendicular:polishing/' + machine + '/' + name)
        }

        polish('sanding', {
            type: 'dndesires:sanding', ingredients: [input], results: [output]
        })
        polish('mill', {type: 'crossroads:mill', input: input, output: [output]})
        polish('cleanser', {
            type: 'crossroads:ore_cleanser', ingredient: input, output: output
        })
        polish('sag', {
            type: 'enderio:sag_milling', bonus: 'none', energy: 2400,
            input: input, outputs: [{item: output}]
        })
        polish('grinder', {
            type: 'oritech:grinder', ingredients: [input], results: [output], time: 40
        })
        polish('centrifuge', {
            type: 'oritech:centrifuge_fluid', fluidInput: {fluid: 'minecraft:water'},
            ingredients: [input], results: [output], time: 100
        })
        polish('athanor', {
            type: 'neovitae:athanor', tool: {tag: 'neovitae:athanor_tool/cutting_fluids'},
            inputs: [input], guaranteed_outputs: [output]
        })
        polish('crucible', {
            type: 'thaumaturge:crucible', catalyst: input,
            research: {entry: 'thaumaturge:metal_purification'},
            aspects: [{aspect: 'thaumaturge:ordo', amount: 1}], result: output
        })
        // Spectrum already provides Liquid Crystal polishing for all four.
    })
})
