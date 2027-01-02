// priority: 75

// Remove recipes for items used as Bountiful rewards
ServerEvents.recipes(event => {
    event.remove({ output: [

    // Plushies: 
    'plushie_buddies:fabric',
    'plushie_buddies:sewing_needle',
    'plushie_buddies:stuffing',
    'plushie_buddies:thread',
    
    // Winemaker clothing is reserved for Brewer bounties and the wandering winemaker.
    'vinery:straw_hat',
    'vinery:winemaker_apron',
    'vinery:winemaker_leggings',
    'vinery:winemaker_boots',
    ] });
});

// Disable all sewing machine recipes; plushies are bounty rewards only.
ServerEvents.recipes(event => {
    event.remove({ type: 'plushie_buddies:workbench' })
});
