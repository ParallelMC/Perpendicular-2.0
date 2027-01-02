ItemEvents.modifyTooltips(event => {
    event.modify('bountiful:decree', tooltip => tooltip.dynamic('perpendicular_angler'))
    global.illagerDocuments.forEach(doc => {
        event.add('kubejs:sealed_document_' + doc[1], Text.gold('Right-click to open with a Rusty Key.'))
    })

    // Eccentric tome compat
    event.add('#perpendicular:tomes', Text.gray('Compatible with the Eccentric Tome.'))

    // Morph-o-tool compat
    event.add('#perpendicular:morph_tools', Text.gray('Compatible with the Morphing Tool.'))

    // Structure locators
    event.add('#perpendicular:structure_locators', Text.gold('Used to locate a structure.'))

    // Disabled items
    event.add('#perpendicular:removed', Text.red('This item has been removed.\nReport to the modpack developers how you obtained this!'))
})

ItemEvents.dynamicTooltips('perpendicular_angler', event => {
    const Decree = Java.loadClass('io.ejekta.bountiful.components.DecreeStack')
    if (!new Decree(event.item).getIds().contains('angler')) return
    event.lines.add(Text.gold('Standing orders • Always offers guaranteed rewards for Starcatcher fish'))
    event.lines.add(Text.gray('Install this decree, then sneak-right-click the board'))
    event.lines.add(Text.gray('with a caught fish in your main hand to sell one.'))
    event.lines.add(Text.gray('Bank deposit per fish in copper Riftcoins:'))
    event.lines.add(Text.aqua('Common: 1 • Uncommon: 2 • Rare: 4 • Epic: 8 • Legendary: 15'))
    event.lines.add(Text.gray('Golden fish excluded. Higher rewards for named orders.'))
})
