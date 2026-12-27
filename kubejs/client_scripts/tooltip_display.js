ItemEvents.modifyTooltips(event => {
    // Eccentric tome compat
    event.add('#perpendicular:tomes', Text.gray('Compatible with the Eccentric Tome.'))

    // Morph-o-tool compat
    event.add('#perpendicular:morph_tools', Text.gray('Compatible with the Morphing Tool.'))

    // Structure locators
    event.add('#perpendicular:structure_locators', Text.gold('Used to locate a structure.'))

    // Disabled items
    event.add('#perpendicular:removed', Text.red('This item has been removed.\nReport to the modpack developers how you obtained this!'))
})