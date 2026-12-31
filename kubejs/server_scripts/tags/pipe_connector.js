// Pipe Connector uses separate block-recognition and item-placement tags.
// Only opt in ordinary, directly placeable transport blocks here.
const perpendicularPipeConnectorPipes = [
    // ComputerCraft wired network and additional Super Factory Manager cables.
    'computercraft:cable',
    'sfm:tough_cable', 'sfm:tough_fancy_cable',
    'sfm:tunnelled_cable', 'sfm:tunnelled_fancy_cable',

    // Crossroads: fluid, alchemy and heat networks.
    'crossroads:fluid_tube', 'crossroads:redstone_fluid_tube',
    'crossroads:alch_tube', 'crossroads:crystal_alch_tube',
    'crossroads:reds_alch_tube', 'crossroads:crystal_reds_alch_tube',
    'crossroads:heated_tube', 'crossroads:crystal_heated_tube',
    'crossroads:heat_cable_ceramic', 'crossroads:heat_cable_densus',
    'crossroads:heat_cable_dirt', 'crossroads:heat_cable_ice',
    'crossroads:heat_cable_obsidian', 'crossroads:heat_cable_slime',
    'crossroads:heat_cable_wool',
    'crossroads:redstone_heat_cable_ceramic', 'crossroads:redstone_heat_cable_densus',
    'crossroads:redstone_heat_cable_dirt', 'crossroads:redstone_heat_cable_ice',
    'crossroads:redstone_heat_cable_obsidian', 'crossroads:redstone_heat_cable_slime',
    'crossroads:redstone_heat_cable_wool',

    // Create add-ons: standard freely connecting fluid pipes and FE cables.
    'tfmg:aluminum_pipe', 'tfmg:brass_pipe', 'tfmg:cast_iron_pipe',
    'tfmg:plastic_pipe', 'tfmg:steel_pipe',
    'createpropulsion:platinum_pipe', 'createpropulsion:cable',
    'copycats:copycat_fluid_pipe',

    // Oritech's duct-style variants (normal/framed pipes are already supported).
    'oritech:energy_pipe_duct_block', 'oritech:fluid_pipe_duct_block',
    'oritech:item_pipe_duct_block', 'oritech:superconductor_duct_block',

    // Essentia and routing networks.
    'thaumaturge:tube', 'neovitae:routing_conduit'
];

ServerEvents.tags('block', event => {
    const registered = new Set();
    event.getElementIds().forEach(id => registered.add(String(id)));
    const valid = perpendicularPipeConnectorPipes.filter(id => registered.has(id));
    if (valid.length) event.add('pipe_connector:pipe_block', valid);
});

ServerEvents.tags('item', event => {
    const registered = new Set();
    event.getElementIds().forEach(id => registered.add(String(id)));
    const valid = perpendicularPipeConnectorPipes.filter(id => registered.has(id));
    if (valid.length) event.add('pipe_connector:placeable_items', valid);
});

// Do not opt in multipart conduits (Ender IO), special-placement Hypertube
// connections, block-only encased/glass variants, filter/pump endpoints,
// machine structure components or directional pipes that cannot turn corners.
