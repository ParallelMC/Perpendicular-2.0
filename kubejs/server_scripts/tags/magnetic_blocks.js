// Run after storage-block/ore unification.
// priority: -10
ServerEvents.tags('block', event => {
    const tag = 'the_beyond:metal_blocks';
    const registered = new Set();
    event.getElementIds().forEach(id => registered.add(String(id)));
    const existing = new Set();
    event.get(tag).getObjectIds().forEach(id => existing.add(String(id)));
    const additions = new Set();
    // Avoid creating empty convention tags when a material has no ore/raw form.
    const availableTags = new Set();
    try {
        event.tags.keySet().forEach(id => availableTags.add(String(id)));
    } catch (ignored) {
        // Older wrappers may not expose the tag map. getObjectIds is safe for
        // empty tags, so fall back to the ordinary tag lookup.
    }
    const add = id => {
        if (registered.has(id) && !existing.has(id)) additions.add(id);
    };
    const select = selectors => {
        selectors.forEach(selector => {
            if (selector instanceof RegExp) {
                registered.forEach(id => { if (selector.test(id)) add(id); });
            } else if (selector.startsWith('#')) {
                const source = selector.slice(1);
                if (!availableTags.size || availableTags.has(source)) {
                    event.get(source).getObjectIds().forEach(id => add(String(id)));
                }
            } else {
                add(selector);
            }
        });
    };

    // The Beyond already includes iron, gold, copper and their ores.
    // Extend that convention to metal ores, raw metal, and refined alloys.
    // Do not use the generic c:storage_blocks or c:ores tags (gems, food, etc.).
    const metals = [
        'iron', 'gold', 'copper', 'netherite', 'netherite_scrap',
        'aluminum', 'aluminium', 'bismuth', 'chromium', 'iridium', 'lead',
        'lithium', 'manganese', 'mercury', 'mithril', 'nickel', 'osmium',
        'palladium', 'platinum', 'silver', 'tin', 'titanium', 'tungsten',
        'wolfram', 'uranium', 'zinc', 'zirconium', 'brass', 'bronze',
        'cast_iron', 'compressed_iron', 'constantan', 'electrum', 'invar',
        'steel', 'dark_steel', 'end_steel', 'shadow_steel', 'nether_brass',
        'andesite_alloy', 'conductive_alloy', 'energetic_alloy', 'pulsating_alloy',
        'redstone_alloy', 'vibrant_alloy', 'soularium', 'enderium', 'lumium',
        'signalum', 'adamant', 'biosteel', 'duratium', 'hellforged', 'necromium',
        'pendorite', 'prismarine_alloy', 'quantum_alloy', 'sky_bronze', 'sky_osmium',
        'sky_steel', 'starmetal', 'thaumium', 'void_metal', 'blutonium'
    ];
    metals.forEach(metal => {
        select(['#c:storage_blocks/' + metal, '#c:storage_blocks/raw_' + metal, '#c:ores/' + metal]);
        // JAOPCA may generate material blocks after the mod's datapack is built.
        add('jaopca:storage_blocks.' + metal);
        add('jaopca:storage_blocks.raw_' + metal);
    });
    select(['#c:storage_blocks/all_copper', '#c:waxed_copper_blocks', '#minecraft:rails']);

    // Vanilla / backport. Copper and gold are intentionally magnet-compatible.
    select([
        'minecraft:iron_door', 'minecraft:iron_trapdoor', 'minecraft:chain',
        'minecraft:anvil', 'minecraft:chipped_anvil', 'minecraft:damaged_anvil',
        'minecraft:hopper', 'minecraft:blast_furnace', 'minecraft:bell',
        'minecraft:lantern', 'minecraft:soul_lantern', 'minecraft:brewing_stand',
        'minecraft:water_cauldron', 'minecraft:lava_cauldron',
        'minecraft:powder_snow_cauldron', 'minecraft:spawner',
        'minecraft:heavy_weighted_pressure_plate', 'minecraft:light_weighted_pressure_plate',
        'minecraft:lightning_rod', 'minecraft:iron_chain',
        /^minecraft:(?:waxed_)?(?:(?:exposed|weathered|oxidized)_)?(?:copper(?:_|$)|cut_copper(?:_|$)|chiseled_copper(?:_|$)|lightning_rod$)/
    ]);

    // Metal construction blocks with an explicit material in their names.
    // Require a metal-building shape, not just a colour, metal ingredient or name.
    const material = new RegExp('(?:^|[_/.])(?:' + metals.concat(['golden', 'metal', 'metallic', 'locometal', 'wrought_iron']).join('|') + ')(?:$|[_/.])');
    const form = /(?:^|_)(?:blocks?|bricks?|tiles?|cut|chiseled|polished|plates?|plating|plated|panels?|pillars?|columns?|bars?|chains?|sheets?|slabs?|stairs?|walls?|doors?|trapdoors?|gates?|fences?|grates?|lattices?|frames?|trusses?|girders?|beams?|scaffolding|ladders?|casings?|roofs?|rods?|rails?|buttons?|lanterns?|bulbs?|lamps?|chests?|shutters?|sconces?|chimneys?|balusters?|nubs?|handles?|bolts?|boilers?|pipes?|valves?|pumps?|tanks?|cogwheels?|flywheels?|gearboxes|gearbox|funnels?|tunnels?|chimes?|ingots?|pressure_plate|backtank|frontlight|floor|blinds|portcullis)(?:$|[_/.])/;
    const unsuitable = /(?:^|[_/:.])(?:copycat|fabric|canvas|velvet|table_cloth|plushie|flower|sapling|leaves|planks|wood|log|grass|fern|crop|seeds?|berries|apple|carrot|honey|fruit|food|nest|cake|stout|mushroom|painting|glass|pane|liquid|molten|fire|wall_torch|torch|campfire|dust|placeholder|invisible|fake|faux)(?:$|[_/.])/;
    registered.forEach(id => {
        const path = id.slice(id.indexOf(':') + 1);
        if (material.test(path) && form.test(path) && !unsuitable.test(path)) add(id);
    });

    // Explicitly metallic decoration families (including dye/oxidation variants).
    select([
        /^railways:(?!.*(?:invisible|copycat|phantom)).*(?:locometal|bogey|headstock|coupler|track_switch|track_|_track$)/,
        'railways:generic_crossing', 'railways:link_and_pin', 'railways:conductor_vent',
        'railways:portable_fuel_interface', 'railways:fuel_tank',
        /^dndecor:.*(?:dark_metal_block|dark_metal_plating|sheet_metal|stone_metal|large_metal_girder|industrial_cogwheel|flywheel|container|large_fan)$/,
        /^tfmg:(?:rebar_(?:block|floor|pile|pillar|stairs|wall)|(?:rusted_)?blast_furnace_reinforcement(?:_wall)?|laminated_magnetic_alloy_block|metal_smokestack|factory_floor)$/,
        /^spectrum:(?:pure_(?:iron|gold|copper|zinc|netherite_scrap)_block|bismuth_block)$/,
        /^zetter:frame\/(?:iron|gold)\//,
        /^neovitae:dungeon_metal(?:_[a-z]+)?$/,
        'neovitae:hellforged_sanguine_casing', 'neovitae:alternator',
        'architects_palette:sheet_metal_block', 'architects_palette:sheet_metal_wall',
        'architects_palette:nether_brass_torch', 'architects_palette:nether_brass_wall_torch',
        'amendments:architects_palette/wall_nether_brass',
        'cataclysm:ancient_metal_block',
        'nomansland:ancient_bronze_bell', 'galosphere:glow_berries_palladium_lattice',
        'subterrous:wolfram_block', 'subterrous:wolfram_rod',
        'the_beyond:ferrojelly_block', 'the_beyond:gauss_vent',
        'thaumaturge:metal_brass', 'thaumaturge:metal_thaumium', 'thaumaturge:metal_void',
        'thaumaturge:candle_holder_brass', 'thaumaturge:candle_holder_thaumium', 'thaumaturge:candle_holder_void',
        'caverns_and_chasms:bejeweled_anvil', 'cataclysm:mechanical_fusion_anvil',
        'decorative_blocks:chain', 'quark:grate', 'quark:magnet',
        'dungeonsdelight:stained_scrap_chain', 'dungeonsdelight:stained_scrap_grate',
        'dungeonsdelight:rotten_spawner', 'supplementaries:cage',
        'supplementaries:cannon', 'supplementaries:safe',
        'farmersdelight:cooking_pot', 'farmersdelight:skillet', 'farmersdelight:stove',
        'essentials:sorting_hopper', 'essentials:speed_hopper', 'essentials:wither_cannon',
        'spectrum:ender_hopper', 'extendedae:machine_frame',
        'starcatcher:trophy_copper', 'starcatcher:trophy_gold', 'starcatcher:trophy_iron',
        /^(?:amendments|create_dragons_plus|netherexp|moresnifferflowers|neapolitan|nomansland|oreganized|spectrum|etcetera):.*_cauldron$/,
        'oreganized:cauldron'
    ]);

    // Metal-bodied machinery and structural mechanical components. Avoid
    // adding an entire tech mod namespace, which also contains stone, food,
    // glass, cosmetic blocks, fluids, and temporary/multiblock placeholders.
    select([
        /^create:(?:industrial_iron_(?:block|window|window_pane)|ornate_iron_window(?:_pane)?|metal_(?:bracket|girder|girder_encased_shaft)|fluid_(?:tank|pipe|valve)|smart_fluid_pipe|mechanical_pump|creative_fluid_tank|creative_motor|steam_engine|steam_whistle|steam_whistle_extension|mechanical_(?:press|drill|mixer|saw|harvester|plough|bearing|piston|arm)|encased_fan|fan|flywheel|chute|smart_chute|hopper|cart_assembler|chain_conveyor|controller_rail|track|track_station|track_signal|track_observer|track_switch|basin|blaze_burner|lit_blaze_burner|whistle|portable_fluid_interface|wrench|(?:[a-z_]+_)?valve_handle)$/,
        /^create_connected:(?:brake|brass_gearbox|brass_chute|centrifugal_clutch|freewheel_clutch|overstress_clutch|fluid_vessel|creative_fluid_vessel|large_crank_wheel|crank_wheel)$/,
        /^createaddition:(?:accumulator|alternator|barbed_wire|copper_wire_casing|electric_motor|electric_pump|rolling_mill|servo_motor|liquid_blaze_burner|modular_accumulator|portable_energy_interface|tesla_coil|creative_energy)$/,
        /^createpropulsion:(?:.*platinum_(?:casing|pipe|fluid_tank|fluid_vessel)|cable_hub|hydropump|.*thruster|.*burner|stirling_engine|reaction_wheel|.*tilt_adapter)$/,
        /^aeronautics:(?:adjustable_burner|propeller_bearing|gyroscopic_propeller_bearing|smart_propeller|mounted_potato_cannon|steam_vent)$/,
        /^simulated:(?:.*_handle|.*_portable_engine|docking_connector|paired_docking_connector|redstone_magnet|spring|torsion_spring|rope_winch|swivel_bearing|auger_cog|auger_shaft)$/,
        /^aeroworks:(?:gyroscope|mechanical_servo|stepper_servo)$/,
        /^tracks:(?:track_mount|suspension_track|track_drive_wheel)$/,
        /^dndesires:(?:industrial_casing|industrial_fan|hydraulic_press|smart_hopper|gold_mixer|powered_flywheel|stirling_engine|creative_gear_motor|spud_sentry|omni_gearbox|.*bore_block)$/,
        /^tfmg:(?:.*(?:_casing|_casing_door|_plated_door|_engine|_motor|_transformer|_cable_hub|_smokestack|_encased_shaft|_encased_cogwheel|_encased_large_cogwheel)|accumulator|air_intake|compressor|casting_basin|electric_pump|electric_post|electrode_holder|engine_gearbox|exhaust|flarestack|generator|industrial_mixer|industrial_pipe|large_coil|machine_input|polarizer|pumpjack_.*|large_pumpjack_.*|rotor|stator|transformer|winding_machine|heavy_machinery_casing|blast_furnace_hatch|blast_furnace_output)$/,
        /^oritech:(?:accelerator_(?:controller|motor|ring|sensor)|.*_generator_block|.*_plating_(?:block|slab|stairs|pressure_plate)|(?:assembler|atomic_forge|centrifuge|charger|cooler|deep_drill|destroyer|drone_port|foundry|fragment_forge|laser_arm|powered_furnace|pulverizer|pump|refinery|refinery_module|steam_engine|machine_frame|large_storage|small_storage|small_tank|metal_beam|metal_girder|power_pole|spawner_cage|spawner_controller)_block|(?:framed_)?(?:energy|fluid|item)_pipe(?:_connection|_duct_block)?|(?:framed_)?superconductor(?:_connection|_duct_block)?|machine_(?:.*_addon|extender)|reactor_(?:wall|controller|rod|double_rod|quad_rod|heat_pipe|absorber_port|fuel_port|energy_port|redstone_port|reflector|condenser|vent)|hangar_door|tech_door|tech_button|steam_boiler_addon|resource_node_(?:iron|gold|copper|nickel|platinum|uranium))$/,
        /^pneumaticcraft:(?:.*compressor|.*pressure_tube|.*pressure_chamber_(?:wall|valve|interface)|assembly_.*|.*_hopper|.*_tank|.*_chest|air_cannon|charging_station|drill_pipe|drone_interface|elevator_(?:base|caller|frame)|gas_lift|heat_pipe|heat_sink|pneumatic_(?:door|door_base|dynamo|generator)|refinery(?:_output)?|sentry_turret|thermopneumatic_processing_plant|tube_junction|vacuum_pump|vortex_tube)$/,
        /^enderio:(?:.*_alloy_block|.*_capacitor_bank|.*_chassis|.*_photovoltaic_module|alloy_smelter|conduit|crafter|drain|farming_station|impulse_hopper|painting_machine|powered_spawner|pressurized_fluid_tank|fluid_tank|sag_mill|slice_and_splice|soul_binder|soul_chain|soul_engine|stirling_generator|vacuum_chest|vat|wired_charger|wireless_charger(?:_antenna(?:_advanced)?)?)$/,
        /^crossroads:(?:rotary_drill(?:_gold)?|rotary_pump|dynamo|lodestone_dynamo|lodestone_turbine|tesla_coil(?:_top_[a-z]+)?|steam_boiler|steam_turbine|stirling_engine|heating_crucible|stamp_mill(?:_top)?|radiator|cooling_coil|fluid_tank|fluid_tube|reagent_pump|wind_turbine|voltus_generator|block_copshowium)$/,
        /^ae2:(?:drive|controller|charger|inscriber|io_port|cell_workbench|pattern_provider|molecular_assembler|energy_acceptor|crafting_unit|crafting_accelerator|[0-9]+k_crafting_storage|quantum_ring|matrix_frame)$/,
        /^thaumaturge:(?:arcane_door|arcane_pressure_plate|alembic|arcane_bore|crucible|item_grate|activator_rail|smelter_thaumium|condenser_lattice(?:_dirty)?)$/
    ]);

    // Never add a fluid or a variable-material copycat merely by its name.
    const result = [];
    additions.forEach(id => {
        const path = id.slice(id.indexOf(':') + 1);
        if (id === 'tfmg:brick_smokestack' || id === 'tfmg:concrete_smokestack' ||
            /^oritech:carbon_plating_/.test(id)) return;
        if (!/(?:^|_)(?:copycat|invisible|placeholder)(?:_|$)/.test(path) &&
            !/(?:^|_)(?:molten|liquid)(?:_|$)/.test(path)) result.push(id);
    });
    if (result.length) event.add(tag, result);
});
