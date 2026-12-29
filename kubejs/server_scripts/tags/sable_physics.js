// priority: 0
// Sable block properties

ServerEvents.tags('block', event => {
    // Vanilla Backport adds these blocks under minecraft:, not its own namespace.
    const backport = /^minecraft:(?:(?:stripped_)?(?:pale_oak|poplar)_.*|(?:orange|red|yellow)_poplar_leaves|[a-z_]+_shelf|(?:waxed_)?(?:exposed_|weathered_|oxidized_)?copper_(?:bars|chain|chest|golem_statue|lantern|torch|wall_torch)|(?:waxed_(?:(?:exposed|weathered|oxidized)_)?|(?:exposed|weathered|oxidized)_)lightning_rod|[a-z_]+_(?:concrete|wool)_(?:slab|stairs)|(?:chiseled_|polished_)?(?:cinnabar|sulfur)(?:_.*)?|potent_sulfur|(?:chiseled_)?resin_(?:block|bricks?|brick_slab|brick_stairs|brick_wall|clump)|pale_(?:hanging_moss|moss_block|moss_carpet)|(?:potted_)?(?:open|closed)_eyeblossom|potted_(?:pale_oak|poplar)_sapling|bush|cactus_flower|creaking_heart|dried_ghast|firefly_bush|leaf_litter|red_shrub|shelf_mushroom|short_dry_grass|tall_dry_grass|straw_bed|wildflowers)$/;
    const ids = [];
    event.getElementIds().forEach(id => {
        const name = String(id);
        // Ignore already covered mods and vanilla blocks, except the backport.
        if (backport.test(name) || !/^(minecraft|copycats|aeronautics|simulated|aeroworks|simulatedcoasters|create_enchantment_industry):/.test(name)) ids.push(name);
    });
    const registered = new Set(ids);
    const members = tag => {
        const result = new Set();
        event.get(tag).getObjectIds().forEach(id => result.add(String(id)));
        return result;
    };

    const groups = {
        mass: ['weightless', 'super_light', 'light', 'normal', 'heavy', 'super_heavy', 'pistons'],
        volume: ['quarter_volume', 'half_volume'],
        friction: ['slippery', 'frictive', 'half_slippery', 'super_sticky', 'negative_friction'],
        bounce: ['bouncy', 'super_bouncy', 'perfect_bouncy'],
        lift: ['end_stones', 'float_025', 'float_05', 'float_1', 'float_4', 'float_6', 'float_8', 'float_24', 'float_32']
    };
    const claimed = {};
    Object.keys(groups).forEach(group => {
        claimed[group] = new Set();
        groups[group].forEach(tag => members('sable:' + tag).forEach(id => claimed[group].add(id)));
    });

    // Special datapack definitions which are not represented by Sable tags
    ['#spectrum:unbreakable', 'create:flywheel'].forEach(selector => {
        if (selector.startsWith('#')) members(selector.slice(1)).forEach(id => claimed.mass.add(id));
        else claimed.mass.add(selector);
    });
    members('aeronautics:levitite').forEach(id => claimed.lift.add(id));
    members('aeronautics:airtight').forEach(id => claimed.lift.add(id));
    ['aether:enchanted_gravitite', 'aether:chromatic_aercloud', 'quark:gravisand',
        'create_dragons_plus:levitite_fragile_fluid_tank'].forEach(id => claimed.lift.add(id));

    // Selectors can be actual block IDs, source block tags, or narrowly scoped registry-ID patterns (for colored / wood-type variants and Every Compat).
    // Expand source tags to registered blocks before filtering; this also handles optional/disabled blocks without adding missing required tag entries.
    const select = selectors => {
        const result = new Set();
        selectors.forEach(selector => {
            if (selector instanceof RegExp) {
                ids.forEach(id => { if (selector.test(id)) result.add(id); });
            } else if (selector.startsWith('#')) {
                members(selector.slice(1)).forEach(id => { if (registered.has(id)) result.add(id); });
            } else if (registered.has(selector)) {
                result.add(selector);
            }
        });
        return result;
    };
    const add = (tag, selectors, group, filter) => {
        const existing = members('sable:' + tag);
        const additions = [];
        select(selectors).forEach(id => {
            if (existing.has(id) || (group && claimed[group].has(id)) || (filter && !filter(id))) return;
            additions.push(id);
            if (group) claimed[group].add(id);
        });
        if (additions.length) event.add('sable:' + tag, additions);
    };

    // SURFACE PROPERTIES
    add('fragile', [
        '#the_beyond:brittle_metal_blocks', '#c:buds', '#c:clusters',
        '#spectrum:gemstone_buds', '#spectrum:gemstone_clusters',
        '#galosphere:crystal_clusters', '#minecraft:crops', '#minecraft:flowers',
        '#farmersdelight:wild_crops', '#dimdoors:minor_plants',
        /^(caverns_and_chasms):fragile_(stone|deepslate)(_|$)/,
        /^(arts_and_crafts|creeperoverhaul|crossroads|nomansland|quark|somemoreblocks):(?:.*_)?cactus(?:_block|_plant)?$/,
        /^(naturalist|friendsandfoes|faunaandorchestra|caverns_and_chasms):[a-z_]+_egg$/,
        /^(oreganized|somemoreblocks):(?:grooved_ice|(?:cracked_)?ice_(?:bricks|tiles)|ice_pillar|polished_ice)(?:_.*)?$/,
        'aether:frosted_ice', 'pneumaticcraft:fake_ice', 'ribbits:giant_lilypad',
        'tropicraft:bamboo_potted_cactus',
        'minecraft:dried_ghast', 'minecraft:sulfur_spike', 'minecraft:resin_clump',
        /^minecraft:(?:bush|firefly_bush|red_shrub|leaf_litter|pale_hanging_moss|pale_moss_carpet|shelf_mushroom|short_dry_grass|tall_dry_grass|wildflowers|cactus_flower|open_eyeblossom|closed_eyeblossom)$/,
        'etcetera:light_bulb', 'etcetera:tinted_light_bulb'
    ]);
    add('slippery', [
        '#minecraft:ice', '#netherexp:black_ices', '#rubinated_nether:coldest_ice',
        /^(oreganized|somemoreblocks):(?:grooved_(?:blue_|packed_)?ice|(?:cracked_)?ice_(?:bricks|tiles)|ice_pillar|polished_ice)(?:_.*)?$/,
        'aether:icestone', 'aether:frosted_ice', 'pneumaticcraft:fake_ice',
        'rubinated_nether:dry_ice', 'netherexp:grooved_black_ice'
    ], 'friction');
    add('frictive', [
        '#dndesires:asphalts', '#netherexp:soul_sands',
        'tfmg:asphalt', 'etcetera:rubber_block', 'etcetera:rubber_slab', 'etcetera:rubber_stairs',
        'buzzier_bees:clover_honey_block', 'netherman:crimson_honey_block',
        'netherdescent:embur_gel_block', 'subterrous:sparkgel_block',
        'quark:cactus_block', 'nomansland:barrel_cactus',
        /^(railways|dndecor):.*(?:grate|catwalk)(?:_.*)?$/
    ], 'friction');
    add('bouncy', [
        'etcetera:rubber_block', 'etcetera:rubber_slab', 'etcetera:rubber_stairs',
        'crittersandcompanions:sea_bunny_slime_block', 'the_beyond:ferrojelly_block',
        'netherdescent:embur_gel_block', 'subterrous:sparkgel_block'
    ], 'bounce');
    add('super_bouncy', ['aether:blue_aercloud'], 'bounce');

    // LIFT
    add('float_1', ['spectrum:hover_block', 'spectrum:paltaeria_floatblock'], 'lift');
    add('float_4', [/^spectrum:.*paltaeria.*ore$/, 'bosses_of_mass_destruction:levitation_block'
    ], 'lift');
    add('end_stones', [
        /^(architects_palette|cataclysm|quark|the_beyond|neovitae|somemoreblocks|spelunkery):(?:.*_)?end_stone(?:_.*)?$/
    ], 'lift', id => !/ore|portal|pressure_plate|button|door/.test(id) && !/_slab$/.test(id));

    // GEOMETRY
    // More slender non-full blocks
    const slender = [
        '#c:ropes', '#c:chains', '#c:lightning_rods', '#minecraft:all_signs',
        '#minecraft:buttons', '#minecraft:pressure_plates', '#minecraft:rails',
        '#minecraft:lanterns', '#minecraft:chains', '#minecraft:wooden_shelves',
        '#c:buds', '#c:clusters', '#farmersdelight:ropes', '#quark:posts',
        '#caverns_and_chasms:copper_chains', '#caverns_and_chasms:copper_rails',
        '#tfmg:industrial_pipe', '#pneumaticcraft:wall_lamps', '#pneumaticcraft:wall_lamps_inverted',
        '#spectrum:gemstone_chimes', '#spectrum:gemstone_buds', '#spectrum:gemstone_clusters',
        '#vinery:lattice', '#decorative_blocks:supports', '#decorative_blocks:chandeliers',
        '#c:food_display_plate', '#c:small_food_display_plate',
        /^minecraft:(?:[a-z_]+_shelf|(?:waxed_)?(?:exposed_|weathered_|oxidized_)?copper_(?:bars|chain|lantern|torch|wall_torch)|.*lightning_rod|resin_clump|sulfur_spike|pale_hanging_moss|pale_moss_carpet|leaf_litter|shelf_mushroom)$/,
        /^displaydelight:.*$/,
        /^(dramaticdoors|shutter):.*(?:door|shutter)$/,
        /^(charta|beautify|dawnoftimebuilder|immersive_furniture|vinery|lilis_pottery|tropicraft|spudaciousshops|everycomp):.*(?:_chair|_stool|_table|_shelf|_shutters?|_lattice|_railing|_curtain|_baluster|_chandelier|_flower_pot|_item_frame|_wine_glass|_beer_glass)$/,
        /^(chimes|nightlights):(?:.*chime.*|(?:fairy|hanging)_lights_.*)$/,
        /^(architects_palette|caverns_and_chasms|etcetera|oreganized|netherdescent|netherexp|rubinated_nether|subterrous|upgrade_aquatic|somemoreblocks|arts_and_crafts|quark|aether_beyond_parity):.*(?:_bars|_grate|_chain|_lattice|_railing|_icicle|_lantern|_torch|_rope)$/,
        /^(create|create_connected|createaddition|createpropulsion|createtransmission|create_extra_casing|dndecor|dndesires|tfmg|railways):.*(?:_catwalk|_scaffolding|_truss|_ladder|_bars|_connector|_cable_hub|_cable_relay|_grate|_wire|_fluid_valve)$/,
        /^(create|createpropulsion|tfmg):(?:fluid_pipe|glass_platinum_pipe|platinum_pipe|(?:glass_)?(?:aluminum|brass|cast_iron|plastic|steel)_pipe)$/,
        /^(railways|tracks):track_.*$/,
        /^(crossroads|oritech|pneumaticcraft):(?:.*(?:_heat_cable|_heat_cable_.*|_alch_tube|_fluid_tube)|(?:framed_|transparent_)?(?:energy|fluid|item)_pipe(?:_connection)?|(?:advanced_|reinforced_)?pressure_tube|heat_pipe|tube_junction|drill_pipe)$/,
        'computercraft:cable', 'enderio:conduit', 'ae2:cable_bus', 'quark:pipe',
        'quark:rope', 'createpropulsion:cable', 'crossroads:alch_tube',
        'crossroads:fluid_tube', 'crossroads:heated_tube', 'tfmg:cable_tube'
    ];
    const half = [
        '#minecraft:walls', '#quark:vertical_slabs', '#quark:hedges',
        '#decorative_blocks:beams', '#spectrum:noxwood_amphoras',
        /^(functionalstorage):(?:[a-z_]+_[124]|compact(?:ing|ing_framed)_drawer|simple_compacting_drawer|ender_drawer)$/,
        /^(charta|vinery|beautify|dawnoftimebuilder|immersive_furniture|tropicraft|spudaciousshops|everycomp):.*(?:_bench|_sofa|_couch|_cabinet|_drawer|_barrel|_beam|_pergola)$/,
        /^(arts_and_crafts|somemoreblocks|architects_palette|subterrous|spectrum|quark):.*(?:vertical_slab|_vertical_slab|_wall)$/,
        /^plushie_buddies:plushie_.*$/,
        'weaversparadise:player_plushie', 'naturalist:plush_bear',
        'minecraft:dried_ghast', 'minecraft:straw_bed',
        /^minecraft:(?:waxed_)?(?:exposed_|weathered_|oxidized_)?copper_golem_statue$/
    ];
    // TFMG has bespoke volume definitions for specific parts
    const customTfmg = id => /^tfmg:(aluminum_bars|aluminum_block|aluminum_cable_hub|aluminum_door|aluminum_scaffolding|engine_gearbox|industrial_aluminum_casing|industrial_pipe|large_engine|radial_engine|regular_engine|simple_large_engine|turbine_engine)$/.test(id);
    add('quarter_volume', slender, 'volume', id => !customTfmg(id));
    add('half_volume', half, 'volume', id => !customTfmg(id));

    // MASS
    // Existing Sable mass tags take precedence over these additions
    add('super_light', [
        '#minecraft:carpets', '#minecraft:wool_slabs', '#minecraft:wool_stairs',
        '#c:ropes', '#minecraft:all_signs', '#minecraft:buttons', '#minecraft:pressure_plates',
        '#minecraft:crops', '#minecraft:flowers', '#spectrum:gemstone_buds',
        '#spectrum:gemstone_clusters', '#farmersdelight:wild_crops',
        '#productivebees:canvas_beehives', '#productivebees:canvas_expansion_boxes',
        /^minecraft:(?:[a-z_]+_wool_(?:slab|stairs)|bush|firefly_bush|red_shrub|leaf_litter|pale_hanging_moss|pale_moss_carpet|pale_moss_block|shelf_mushroom|short_dry_grass|tall_dry_grass|wildflowers|cactus_flower|open_eyeblossom|closed_eyeblossom|straw_bed)$/,
        'quark:cloud', 'aether:aerogel', 'snuffles:snuffle_fluff', 'snuffles:frosty_fluff',
        'snuffles:snuffle_fluff_carpet', 'snuffles:frosty_fluff_carpet',
        'decorative_blocks:thatch', 'quark:thatch', 'nomansland:thatch',
        'neapolitan:frond_thatch', 'upgrade_aquatic:beachgrass_thatch',
        'tropicraft:thatch_bundle', 'weaversparadise:player_plushie',
        'naturalist:plush_bear', 'spectrum:resplendent_cushion', 'spudaciousshops:cushion',
        /^plushie_buddies:plushie_.*$/,
        /^(arts_and_crafts):(?:smooth_)?cork(?:_(?:slab|stairs|wall))?$/,
        /^(dawnoftimebuilder|nomansland|neapolitan|tropicraft|upgrade_aquatic|decorative_blocks|quark|somemoreblocks|arts_and_crafts):.*(?:thatch|cushion|canvas|wicker)(?:_(?:slab|stairs|carpet|edge|plate))?$/,
        /^(quark|mynethersdelight|farmersdelight|rusticdelight|neapolitan|supplementaries|dungeonsdelight):.*(?:_sack|_bag|_basket|_rug)$/,
    ].concat(slender), 'mass', id => !customTfmg(id) && !/^(railways|tracks):track_|^tfmg:(?:concrete_encased|heavy_)/.test(id));
    add('light', [
        '#c:bookshelves', '#c:barrels', '#architects_palette:boards',
        '#quark:vertical_planks', '#nomansland:trimmed_planks', '#quark:hollow_logs',
        '#spectrum:gemstone_chimes', '#spectrum:ink_storages',
        '#lootr:barrels', '#lootr:chests', '#supplementaries:fine_wood',
        '#pneumaticcraft:plastic_bricks', '#pneumaticcraft:smooth_plastic_bricks',
        'spectrum:paltaeria_floatblock', 'spectrum:lava_sponge', 'dimdoors:reality_sponge',
        /^dimdoors:(?:[a-z_]+_fabric|unravelled_fabric)$/,
        /^(railways|tracks):track_.*$/,
        /^(create|create_connected|create_extra_casing|createpropulsion|createtransmission|dndecor|dndesires):.*(?:_shaft|_cogwheel|_casing)$/,
        /^tfmg:(?:aluminum|industrial_encased)_.*(?:shaft|cogwheel)$/,
        /^railways:.*locometal_(?:vent|smokebox|boiler|window)$/,
        /^(functionalstorage):.*drawer$/,
        /^(aether|tropicraft|nomansland|neapolitan|abnormals_delight|farmersdelight|rusticdelight|farmersrespite|quark|productivebees|vinery|brewinandchewin):.*(?:_crate|_bale|_bundle|_beehive|_expansion_box)$/,
        /^(advancedperipherals|computercraft|cccbridge|ae2|advanced_ae|extendedae|megacells|appflux|essentials|sfm|exposure):.*(?:_monitor|_modem|_terminal|_sensor|_lever|_reader|_port|_interface|_antenna|_screen)$/,
        'computercraft:speaker', 'computercraft:disk_drive', 'ae2:crank',
        'createaddition:connector', 'createaddition:large_connector',
        'create_connected:cross_connector', 'create_connected:parallel_gearbox',
        'create_connected:brass_gearbox', 'create_connected:six_way_gearbox',
        'oritech:machine_frame_block', 'pneumaticcraft:elevator_frame',
        'minecraft:resin_block',
        'etcetera:rubber_block', 'oritech:plastic_block', 'tfmg:plastic_block'
    ].concat(half), 'mass', id => !customTfmg(id) && !/_wall$/.test(id) && !/^minecraft:.*copper_golem_statue$/.test(id) && !/ancient_fabric$|reinforced_platinum_casing$|heavy_machinery_casing$/.test(id));

    // Thick, stone-like masonry (not slabs, stairs or thin walls)
    const solid = id => !/(?:_slab|_stairs|_wall|_fence|_gate|_door|_trapdoor|_button|_pressure_plate|_pane|_carpet|_path|_plate|_edge|_vertical|_roof|_post|_railing|_pillar_base)$/.test(id);
    add('super_heavy', [
        '#pneumaticcraft:reinforced_stone', '#pneumaticcraft:reinforced_stone_bricks',
        'spectrum:stratine_floatblock', 'enderio:reinforced_obsidian_block',
        'tfmg:heavy_machinery_casing', 'tfmg:reinforced_fireproof_bricks',
        'oritech:reactor_controller', 'oritech:reactor_quad_rod',
        'createpropulsion:reinforced_platinum_casing',
        /^(architects_palette):heavy_.*$/,
        /^(spectrum):.*stratine.*ore$/
    ], 'mass', id => solid(id) && !customTfmg(id));
    add('heavy', [
        '#c:obsidians', '#c:marbles', '#c:concretes', '#c:concrete', '#minecraft:stone_bricks',
        '#c:ores', '#minecraft:base_stone_overworld', '#minecraft:base_stone_nether',
        /^minecraft:(?:(?:chiseled_|polished_)?(?:cinnabar|sulfur)(?:_bricks)?|potent_sulfur)$/,
        '#pneumaticcraft:compressed_stone', '#pneumaticcraft:compressed_stone_bricks',
        '#oritech:reactor_wall_blocks', '#tfmg:blast_furnace_wall', '#tfmg:reinforced_blast_furnace_wall',
        /^(architects_palette|arts_and_crafts|caverns_and_chasms|create|darkerdepths|dawnoftimebuilder|etcetera|galosphere|cataclysm|netherdescent|netherexp|nomansland|neovitae|oreganized|quark|rubinated_nether|somemoreblocks|spectrum|spelunkery|subterrous|thaumaturge|the_beyond|tropicraft|upgrade_aquatic):.*(?:stone_bricks|cobblestone_bricks|obsidian|basalt|blackstone|deepslate|limestone|marble|granite|diorite|andesite|tuff|siltstone|sandstone|rhyolite|schist|shale|dacite|gabbro|marlstone|quartzite|concrete|coralstone|calcite|dripstone|jasper|permafrost|myonite|sugilite|cylindrite|cassiterite|netherrack|nether_bricks|end_stone|holystone|blackslag)(?:_(?:bricks?|tiles?|pillar|block|polished|chiseled|pavement))?$/,
        /^(oritech|pneumaticcraft|tfmg|createaddition|createpropulsion|crossroads|dndesires|enderio):.*(?:_compressor|_generator(?:_block)?|_centrifuge(?:_block)?|_crusher|_turbine|_reactor|_engine|_motor|_accumulator|_capacitor_bank)$/,
        /^(ae2|advanced_ae|extendedae|megacells):.*(?:_energy_cell|_crafting_storage|_crafting_unit|_controller|_quantum_ring|_drive)$/,
        'ae2:controller', 'ae2:drive', 'ae2:energy_cell', 'ae2:inscriber',
        'pneumaticcraft:air_compressor', 'pneumaticcraft:pressure_chamber_wall',
        'oritech:machine_plating_block', 'tfmg:steel_casing', 'tfmg:cast_iron_frame',
        /^tfmg:(?:heavy_encased|steel_encased|concrete_encased)_.*$/,
        /^(dndecor|neovitae|spectrum):.*(?:dark_metal_plating|sanguine_casing|pyrite_plating)$/,
        /^railways:.*locometal(?:_pillar)?$/,
        'createaddition:accumulator', 'createaddition:modular_accumulator'
    ], 'mass', id => solid(id) && !customTfmg(id));
    // A pressure chamber wall is a full block, not a wall
    add('heavy', ['pneumaticcraft:pressure_chamber_wall'], 'mass');
});
