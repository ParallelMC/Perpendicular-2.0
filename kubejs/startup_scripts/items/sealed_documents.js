// [loot table, research criterion, display name suffix]
global.illagerDocuments = [
    ['camp_reinforced', 'military', 'Military'],
    ['remains_research', 'death', 'Death'],
    ['lab_reinforced', 'experimentation', 'Experimentation'],
    ['desert_lab_reinforced', 'undeath', 'Undeath'],
    ['snow_lab_reinforced', 'totem', 'Totem']
]

StartupEvents.registry('item', event => {
    global.illagerDocuments.forEach(doc => {
        event.create('kubejs:sealed_document_' + doc[1])
            .displayName('Sealed Illager Document (' + doc[2] + ')')
            .texture('immersive_pillagers:item/research_note')
            .color(0, 0xE49A83)
            .maxStackSize(1)
    })
})
