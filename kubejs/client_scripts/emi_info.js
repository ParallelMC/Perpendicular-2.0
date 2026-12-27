// priority: 0

// Item information
RecipeViewerEvents.addInformation('item', event => {
    event.add('computercraft:disk', [
        'Use a Computer Tool to craft Floppy Disks with custom colors.',
        'Each dye red, green and blue adds 9 to its color channel, up to 255. Previews show example colors.',
        'White and black dyes reset the color.'
    ])

    event.add('morphtool:tool', [
        'A multitool that can hold wrench-like items from various mods.',
        'Craft the Morphing Tool with a supported item to combine them.',
        'Scroll while sneaking to manually swap between attachments,',
        'To remove an attachment, transform the Tool into the item you want to remove, then press sneak + drop.',
        'The Tool will swap attachments automatically to match the block you are looking at.',
        'If there are multiple attachments from a given mod, the first item you added will get priority.',
        'To keep an attachment from morphing back, hold the Tool in your offhand.'
    ])

    event.add('eccentrictome:tome', [
        'A tome that can hold guidebooks from various mods.',
        'Craft the Eccentric Tome with a supported item to combine them.',
        'Right click with the Tome to access the book selection screen.',
        'Sneak + right-click with the Tome to open the book that matches the block you are looking at.',
        'Left click on air to revert a book back into the Tome.',
        'To remove a book, transform the Tome into the item you want to remove, then press sneak + drop.'
    ])
})