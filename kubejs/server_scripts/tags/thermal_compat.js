// Shared heat/cold compatibility. PNC temperatures are in Kelvin.
// Rows: block, temperature, resistance, capacity, decay target.
const thermalCompat = {
    fire: [
        ['minecraft:soul_fire', 1700, 750, 1000, 'minecraft:air'],
        ['architects_palette:nether_brass_fire', 1500, 1250, 1000, 'minecraft:air'],
        ['caverns_and_chasms:cupric_fire', 1700, 1000, 1000, 'minecraft:air'],
        ['decorative_blocks:bonfire', 1700, 1500, 1000, 'minecraft:air'],
        ['decorative_blocks:soul_bonfire', 1700, 1000, 1000, 'minecraft:air'],
        ['dungeonsdelight:living_fire', 1700, 1000, 1000, 'minecraft:air'],
        ['netherexp:treacherous_fire', 1700, 750, 1000, 'minecraft:air'],
        ['spectrum:primordial_fire', 1700, 750, 1000, 'minecraft:air'],
        ['tfmg:blue_fire', 1700, 1000, 1000, 'minecraft:air'],
        ['tfmg:green_fire', 1700, 1000, 1000, 'minecraft:air'],
        ['tfmg:lithium_fire', 1700, 1000, 1000, 'minecraft:air']
    ],
    // These only exchange heat while lit; they extinguish like vanilla campfires.
    lit: [
        ['aether_beyond_parity:ambrosium_campfire', 1700, 5000, 10000],
        ['caverns_and_chasms:cupric_campfire', 1700, 5000, 10000],
        ['caverns_and_chasms:brazier', 1700, 1500, 7500],
        ['caverns_and_chasms:cupric_brazier', 1700, 1500, 7500],
        ['caverns_and_chasms:ender_brazier', 1700, 1500, 7500],
        ['caverns_and_chasms:soul_brazier', 1700, 1000, 7500],
        ['dungeonsdelight:living_campfire', 1700, 5000, 10000],
        ['netherexp:treacherous_campfire', 1700, 2500, 10000],
        ['netherexp:treacherous_brazier', 1700, 1000, 7500],
        ['netherdescent:pendorite_campfire', 1700, 5000, 10000],
        ['spectrum:primordial_campfire', 1700, 2500, 10000],
        ['spectrum:primordial_brazier', 1700, 1000, 7500],
        ['supplementaries:fire_pit', 1700, 5000, 7500],
        ['dawnoftimebuilder:irori_fireplace', 1500, 5000, 7500],
        ['dawnoftimebuilder:fireplace', 1500, 5000, 7500],
        ['dawnoftimebuilder:limestone_fireplace', 1500, 5000, 7500],
        ['dawnoftimebuilder:stone_bricks_fireplace', 1500, 5000, 7500],
        ['piglinproliferation:stone_fire_ring', 1700, 5000, 10000],
        ['piglinproliferation:stone_soul_fire_ring', 1700, 2500, 10000],
        ['piglinproliferation:deepslate_fire_ring', 1700, 5000, 10000],
        ['piglinproliferation:deepslate_soul_fire_ring', 1700, 2500, 10000],
        ['piglinproliferation:netherrack_fire_ring', 1700, 5000, 10000],
        ['piglinproliferation:netherrack_soul_fire_ring', 1700, 2500, 10000],
        ['piglinproliferation:blackstone_fire_ring', 1700, 5000, 10000],
        ['piglinproliferation:blackstone_soul_fire_ring', 1700, 2500, 10000],
        ['piglinproliferation:end_stone_fire_ring', 1700, 5000, 10000],
        ['piglinproliferation:end_stone_soul_fire_ring', 1700, 2500, 10000]
    ],
    hot: [
        ['minecraft:lava_cauldron', 1300, 750, 7500, 'minecraft:cauldron'],
        ['netherexp:soul_magma_block', 1300, 500, 10000, 'minecraft:soul_soil'],
        ['darkerdepths:magma_pad', 1000, 1000, 2500, 'minecraft:air'],
        ['darkerdepths:scorched_remains_block', 550, 2000, 3000, 'darkerdepths:darkslate'],
        ['rubinated_nether:molten_ruby_block', 1200, 750, 7500, 'rubinated_nether:ruby_block'],
        ['architects_palette:molten_nether_bricks', 900, 1000, 5000, 'minecraft:nether_bricks'],
        ['supplementaries:blaze_rod', 773, 2000, 2500, 'minecraft:air'],
        ['spectrum:wet_lava_sponge', 1000, 1000, 5000, 'spectrum:lava_sponge'],
        ['spectrum:blazing_crystal', 773, 2000, 3000, 'minecraft:air']
    ],
    ice: [
        ['minecraft:frosted_ice', 263, 500, 2000, 'minecraft:water'],
        ['aether:frosted_ice', 263, 500, 2000, 'minecraft:water'],
        ['aether:icestone', 243, 500, 5000, 'aether:holystone'],
        ['netherexp:black_ice', 243, 300, 7500, 'minecraft:ice'],
        ['netherexp:grooved_black_ice', 243, 300, 7500, 'minecraft:ice'],
        ['netherexp:thin_black_ice', 253, 500, 1000, 'minecraft:water[level=1]'],
        ['netherexp:soul_permafrost', 253, 750, 4000, 'minecraft:soul_soil'],
        ['oreganized:grooved_ice', 263, 500, 5000, 'minecraft:water'],
        ['oreganized:grooved_packed_ice', 253, 250, 7500, 'oreganized:grooved_ice'],
        ['oreganized:grooved_blue_ice', 233, 200, 10000, 'oreganized:grooved_packed_ice'],
        ['rubinated_nether:dry_ice', 213, 250, 10000, 'minecraft:blue_ice'],
        ['architects_palette:chiseled_packed_ice', 253, 250, 7500, 'minecraft:ice'],
        ['architects_palette:packed_ice_pillar', 253, 250, 7500, 'minecraft:ice'],
        ['architects_palette:polished_packed_ice', 253, 250, 7500, 'minecraft:ice'],
        ['somemoreblocks:cracked_ice_bricks', 263, 500, 5000, 'minecraft:water'],
        ['somemoreblocks:cracked_ice_tiles', 263, 500, 5000, 'minecraft:water'],
        ['somemoreblocks:ice_bricks', 263, 500, 5000, 'minecraft:water'],
        ['somemoreblocks:ice_pillar', 263, 500, 5000, 'minecraft:water'],
        ['somemoreblocks:ice_tiles', 263, 500, 5000, 'minecraft:water'],
        ['somemoreblocks:polished_ice', 263, 500, 5000, 'minecraft:water'],
        ['quark:permafrost_bricks', 223, 750, 4000, 'minecraft:cobblestone'],
        ['spectrum:frostbite_crystal', 233, 1000, 2500, 'minecraft:air']
    ],
    snow: [
        ['minecraft:powder_snow', 268, 500, 1500, 'minecraft:snow'],
        ['minecraft:powder_snow_cauldron', 268, 750, 1500, 'minecraft:cauldron'],
        ['architects_palette:coarse_snow', 268, 500, 2000, 'minecraft:snow'],
        ['somemoreblocks:packed_snow', 263, 500, 3000, 'minecraft:snow_block'],
        ['somemoreblocks:cracked_snow_bricks', 268, 500, 2000, 'minecraft:snow'],
        ['somemoreblocks:cracked_snow_tiles', 268, 500, 2000, 'minecraft:snow'],
        ['somemoreblocks:polished_snow', 268, 500, 2000, 'minecraft:snow'],
        ['somemoreblocks:snow_bricks', 268, 500, 2000, 'minecraft:snow'],
        ['somemoreblocks:snow_pillar', 268, 500, 2000, 'minecraft:snow'],
        ['somemoreblocks:snow_tiles', 268, 500, 2000, 'minecraft:snow']
    ],
    // Placeable fluid BLOCK IDs, not fluid registry IDs. Only override fluids which still have NeoForge's default 300 K temperature.
    // Rows: block, temperature, resistance, capacity, cold decay, hot decay.
    fluids: [
        ['oritech:still_sheol_fire_block', 1600, 250, 7500, 'minecraft:obsidian', 'minecraft:air'],
        ['oritech:still_molten_adamant_block', 1500, 300, 7500, 'minecraft:obsidian', 'minecraft:air'],
        ['oritech:still_molten_biosteel_block', 1400, 300, 7500, 'minecraft:basalt', 'minecraft:air'],
        ['oritech:still_molten_duratium_block', 1500, 300, 7500, 'minecraft:obsidian', 'minecraft:air'],
        ['oritech:still_molten_energite_block', 1500, 300, 7500, 'minecraft:obsidian', 'minecraft:air'],
        ['oritech:still_molten_fluxite_block', 1400, 300, 7500, 'minecraft:basalt', 'minecraft:air'],
        ['oritech:still_steam_block', 373, 250, 2500, 'minecraft:water', 'minecraft:air'],
        ['crossroads:steam', 373, 250, 2500, 'minecraft:water', 'minecraft:air'],
        ['tfmg:molten_steel', 1800, 300, 7500, 'minecraft:obsidian', 'minecraft:air'],
        ['tfmg:liquid_silicon', 1700, 300, 7500, 'minecraft:stone', 'minecraft:air'],
        ['tfmg:molten_slag', 1450, 300, 7500, 'tfmg:slag_block', 'minecraft:air'],
        ['tfmg:molten_plastic', 450, 300, 5000, 'tfmg:plastic_block', 'minecraft:air'],
        ['tfmg:cooling_fluid', 278, 300, 5000, 'minecraft:ice', 'minecraft:air'],
        ['oreganized:molten_lead', 650, 250, 7500, 'minecraft:stone', 'minecraft:air'],
        ['the_beyond:gellid_void_block', 233, 250, 7500, 'minecraft:ice', 'minecraft:air'],
        ['create_confectionery:hot_chocolate', 333, 500, 2500, 'minecraft:air', 'minecraft:air'],
        ['farmersrespite:hot_cocoa', 333, 500, 2500, 'minecraft:air', 'minecraft:air'],
        ['farmersrespite:hot_cocoa_with_milk', 333, 500, 2500, 'minecraft:air', 'minecraft:air'],
        ['farmersrespite:hot_cocoa_with_sugar', 333, 500, 2500, 'minecraft:air', 'minecraft:air'],
        ['dndesires:chocolate_milkshake', 278, 500, 2500, 'minecraft:ice', 'minecraft:air'],
        ['dndesires:glowberry_milkshake', 278, 500, 2500, 'minecraft:ice', 'minecraft:air'],
        ['dndesires:pumpkin_milkshake', 278, 500, 2500, 'minecraft:ice', 'minecraft:air'],
        ['dndesires:strawberry_milkshake', 278, 500, 2500, 'minecraft:ice', 'minecraft:air'],
        ['dndesires:vanilla_milkshake', 278, 500, 2500, 'minecraft:ice', 'minecraft:air']
    ]
};

ServerEvents.tags('block', event => {
    const registered = new Set();
    event.getElementIds().forEach(id => registered.add(String(id)));
    const add = (tag, ids) => {
        const valid = ids.filter(id => registered.has(id));
        if (valid.length) event.add(tag, valid);
    };

    // The FD heat tags are also inherited by Create's boilers, No Man's Land, Oreganized and Amendments.
    const flames = thermalCompat.fire.map(row => row[0]);
    const lit = thermalCompat.lit.map(row => row[0]);
    const braziers = [
        'rubinated_nether:lava_lamp',
        'spectrum:primordial_brazier',
        'dawnoftimebuilder:limestone_fireplace',
        'dawnoftimebuilder:stone_bricks_fireplace',
        'supplementaries:blaze_rod'
    ];
    const hotRock = [
        'netherexp:soul_magma_block', 'darkerdepths:magma_pad',
        'rubinated_nether:molten_ruby_block', 'architects_palette:molten_nether_bricks'
    ];
    add('farmersdelight:tray_heat_sources', flames.concat(braziers));
    add('farmersdelight:heat_sources', hotRock.concat(['spectrum:wet_lava_sponge', 'spectrum:blazing_crystal']));

    // Additional consumers with independent, narrower heat tags.
    const ordinaryFire = flames.filter(id => !id.startsWith('spectrum:') && !id.startsWith('dungeonsdelight:'));
    const campfires = lit.filter(id => /campfire|fire_ring/.test(id) && !id.startsWith('spectrum:') && !id.startsWith('dungeonsdelight:'));
    const soul = ordinaryFire.concat(campfires, ['decorative_blocks:soul_brazier', 'caverns_and_chasms:soul_brazier'])
        .filter(id => /soul_/.test(id) && id !== 'minecraft:soul_fire');
    add('darkerdepths:low_heat', ordinaryFire.concat(campfires).filter(id => !/soul_|treacherous/.test(id)));
    add('darkerdepths:medium_heat', ordinaryFire.concat(campfires).filter(id => /soul_|treacherous/.test(id)));
    add('darkerdepths:high_heat', hotRock);
    add('galosphere:pink_salt_heated_blocks', soul);
    add('oreganized:heat_level/fire', ordinaryFire.concat(campfires, braziers.filter(id => id.endsWith('brazier'))));
    add('oreganized:heat_level/lava', hotRock);
    add('spelunkery:can_boil_water', ordinaryFire.concat(campfires));
    add('thaumaturge:crucible_heat_sources', ordinaryFire.concat(campfires, hotRock));

    // B&C deliberately does not accept snow; Dragon's Plus already does.
    const ice = thermalCompat.ice.map(row => row[0]).filter(id => id !== 'spectrum:frostbite_crystal');
    ice.push('quark:permafrost');
    // Decorative ice still chills, but partial blocks only count for passive freezing; no destructive PNC recipe that would yield a full block.
    const partialIce = [
        'aether:icestone_slab', 'aether:icestone_stairs', 'aether:icestone_wall',
        'architects_palette:polished_packed_ice_slab', 'architects_palette:polished_packed_ice_stairs',
        'architects_palette:polished_packed_ice_wall', 'architects_palette:polished_packed_ice_vertical_slab'
    ];
    const partialSnow = [];
    ['ice_brick', 'ice_tile', 'polished_ice'].forEach(base => {
        ['slab', 'stairs', 'wall'].forEach(shape => {
            partialIce.push('somemoreblocks:' + base + '_' + shape);
        });
    });
    ['packed_snow', 'polished_snow', 'snow_brick', 'snow_tile'].forEach(base => {
        ['slab', 'stairs', 'wall'].forEach(shape => {
            partialSnow.push('somemoreblocks:' + base + '_' + shape);
        });
    });
    add('brewinandchewin:freeze_sources', ice.filter(id => id !== 'minecraft:frosted_ice' && id !== 'netherexp:thin_black_ice'));
    add('create_dragons_plus:passive_block_freezers', ice.concat(partialIce, partialSnow,
        thermalCompat.snow.map(row => row[0]).filter(id => id !== 'minecraft:powder_snow_cauldron')));
});

ServerEvents.recipes(event => {
    const registered = new Set();
    Block.getTypeList().forEach(id => registered.add(String(id)));
    const add = (row, cold, lit) => {
        const block = row[0];
        const temperature = row[1];
        const thermalResistance = row[2];
        const heatCapacity = row[3];
        const target = row[4];
        const decay = lit ? block + '[lit=false]' : target;
        if (!registered.has(block) || !registered.has(decay.split('[')[0])) return;
        const state = Block.getBlock(block).defaultBlockState();
        // Never register an unconditional hot block entity (machines, fuel containers, etc.). Lit campfires are the vanilla-style exception.
        if (!cold && !lit && state.hasBlockEntity()) return;
        if (lit) {
            let hasLit = false;
            state.getProperties().forEach(property => {
                if (String(property.getName()) === 'lit') hasLit = true;
            });
            if (!hasLit) return;
        }

        // Use the installed heat_properties schema's JSON form: transforms and predicates are "ignore" components, so preserve their raw objects.
        const recipe = {
            type: 'pneumaticcraft:heat_properties',
            block: block,
            temperature: temperature,
            thermalResistance: thermalResistance,
            heatCapacity: heatCapacity,
            transforms: cold ? { hot: decay } : { cold: decay }
        };
        if (lit) recipe.predicates = { lit: 'true' };
        event.custom(recipe).id('perpendicular:heat_properties/' + block.replace(':', '/'));
    };
    thermalCompat.fire.concat(thermalCompat.hot).forEach(row => add(row, false, false));
    thermalCompat.lit.forEach(row => add(row, false, true));
    thermalCompat.ice.concat(thermalCompat.snow).forEach(row => add(row, true, false));

    // PNC automatically registers one default entry per liquid block, but skips blocks with a custom heat_properties recipe.
    // Preserve all correctly configured native fluid temperatures and the general automatic defaults.
    thermalCompat.fluids.forEach(row => {
        const block = row[0];
        if (!registered.has(block) || !registered.has(row[4]) || !registered.has(row[5])) return;
        const state = Block.getBlock(block).defaultBlockState();
        const fluid = state.getFluidState();
        if (fluid.isEmpty() || state.hasBlockEntity()) return;
        if (fluid.getType().getFluidType().getTemperature() !== 300) return;

        event.custom({
            type: 'pneumaticcraft:heat_properties',
            block: block,
            temperature: row[1],
            thermalResistance: row[2],
            heatCapacity: row[3],
            transforms: {
                cold: row[4],
                hot: row[5],
                // Never solidify flowing liquid into extra material blocks.
                cold_flowing: 'minecraft:air',
                hot_flowing: 'minecraft:air'
            }
        }).id('perpendicular:heat_properties/' + block.replace(':', '/'));
    });
});
