// Amounts in copper at the pack's 10:1 exchange rates. An override replaces
// the default (including large rewards). Set an ID to 0 to exclude it.
const riftAdvRates = { task: 5, goal: 50, challenge: 100 }
const riftAdvOverrides = {
    'aether:aether_sleep': 5,
    'aether:bronze_dungeon': 100,
    'aether:gold_dungeon': 200,
    'aether:gravitite_armor': 20,
    'aether:hammer_loot': 5,
    'aether:obsidian_armor': 20,
    'aether:phoenix_armor': 20,
    'aether:silver_dungeon': 150,
    'aether:valkyrie_hoe': 10,
    'aether:valkyrie_loot': 20,
    'appliedhistory:obtain_lunatic_dormant': 5,
    'aquamirae:adventure/obtain_all_abyssal_armor': 5,
    'aquamirae:adventure/obtain_all_abyssal_weapons': 5,
    'aquamirae:adventure/obtain_all_salvager_armor': 5,
    'aquamirae:adventure/obtain_all_terrible_armor': 5,
    'aquamirae:adventure/obtain_all_terrible_weapons': 20,
    'aquamirae:adventure/obtain_frozen_key': 5,
    'aquamirae:adventure/obtain_rune_of_the_storm': 5,
    'aquamirae:adventure/obtain_ship_graveyard_echo': 5,
    'aquamirae:adventure/obtain_tidepiercer': 5,
    'arts_and_crafts:adventure/collect_all_chalk_sticks': 5,
    'betterarcheology:all_fossils_found': 30,
    'betterarcheology:unidentified_artifact': 5,
    'bosses_of_mass_destruction:adventure/night_lich_defeat': 150,
    'bosses_of_mass_destruction:adventure/void_blossom_defeat': 100,
    'bosses_of_mass_destruction:end/obsidilith_defeat': 150,
    'bosses_of_mass_destruction:nether/gauntlet_defeat': 100,
    'brewinandchewin:main/cook_fiery_fondue': 5,
    'buzzier_bees:adventure/four_leaf_clover': 5,
    'cataclysm:kill_all_bosses': 500,
    'cataclysm:kill_ender_golem': 100,
    'cataclysm:kill_ender_guardian': 200,
    'cataclysm:kill_harbinger': 200,
    'cataclysm:kill_ignis': 250,
    'cataclysm:kill_leviathan': 250,
    'cataclysm:kill_maledictus': 250,
    'cataclysm:kill_monstrosity': 150,
    'cataclysm:kill_remnant': 200,
    'cataclysm:kill_revenant': 100,
    'cataclysm:kill_scylla': 200,
    'caverns_and_chasms:adventure/open_large_storage_duct': 5,
    'caverns_and_chasms:adventure/ricochet_bullseye': 200,
    'caverns_and_chasms:husbandry/kill_guardian_with_rat': 200,
    'caverns_and_chasms:husbandry/obtain_ancient_hoes': 5,
    'caverns_and_chasms:nether/necromium_armor': 5,
    'create:long_travel': 10,
    'create:steam_engine_maxed': 150,
    'create_enchantment_industry:lightning_catalysis': 5,
    'createbb:p2/obtain_blue_meth': 5,
    'crossroads:progress/alignment/all_colors': 200,
    'crossroads:progress/path/alchemy': 10,
    'crossroads:progress/path/alchemy_complete': 250,
    'crossroads:progress/path/can_unlock_path': 5,
    'crossroads:progress/path/technomancy': 10,
    'crossroads:progress/path/technomancy_complete': 250,
    'crossroads:progress/path/witchcraft': 10,
    'crossroads:progress/path/witchcraft_complete': 250,
    'dawnoftimebuilder:general_kenoblocki': 5,
    'dawnoftimebuilder:master_of_time': 20,
    'dungeonsdelight:main/all_dungeonsdelight_foods': 300,
    'dungeonsdelight:main/all_knife_mob_drops': 20,
    'dungeonsdelight:main/get_candied_sucker': 5,
    'dungeonsdelight:main/get_netherite_cleaver': 5,
    'dungeonsdelight:main/get_stained_scrap': 5,
    'dungeonsdelight:main/place_monster_pot': 5,
    'dungeonsdelight:main/use_rancid_reduction': 5,
    'exposure:adventure/wildlife_archivist': 300,
    'farmersdelight:main/get_rich_soil': 5,
    'farmersdelight:main/master_chef': 200,
    'farmersdelight:main/obtain_netherite_knife': 5,
    'farmersdelight:main/place_cooking_pot': 5,
    'faunaandorchestra:colorful_tint': 5,
    'faunaandorchestra:fruit_of_life': 5,
    'faunaandorchestra:help_termite_queen': 5,
    'faunaandorchestra:kill_composer': 150,
    'faunaandorchestra:macaw_feather': 5,
    'faunaandorchestra:petals_of_death': 5,
    'faunaandorchestra:root': 0,
    'faunaandorchestra:resurrection_song': 5,
    'faunaandorchestra:wear_costume': 5,
    'friendsandfoes:adventure/the_magicians': 200,
    'friendsandfoes:nether/obtain_wildfire_crown': 5,
    'icys-better-horses:gotta_tame_em_all': 300,
    'lightmanscurrency:currency/ancient_coin': 0,
    'lightmanscurrency:currency/banker_trade': 5,
    'lightmanscurrency:currency/cashier_trade': 5,
    'lightmanscurrency:currency/events/chocolate_coins': 5,
    'lilis_pottery:main/get_all_black_pottery': 20,
    'lilis_pottery:main/get_all_blue_pottery': 20,
    'lilis_pottery:main/get_all_red_pottery': 20,
    'lilis_pottery:main/get_all_white_pottery': 20,
    'lilis_pottery:main/get_all_yellow_pottery': 20,
    'lilis_pottery:main/get_everything': 20,
    'lilis_pottery:main/place_kiln': 5,
    'lilis_pottery:main/place_pottery_table': 5,
    'lootr:100loot': 5,
    'lootr:archaeologist': 5,
    'lootr:emergency_escape_hatch': 5,
    'lootr:social': 5,
    'minecraft:adventure/adventuring_time': 300,
    'minecraft:adventure/arbalistic': 200,
    'minecraft:adventure/grates': 5,
    'minecraft:adventure/kill_all_mobs': 300,
    'minecraft:end/dragon_breath': 5,
    'minecraft:end/dragon_egg': 5,
    'minecraft:end/elytra': 5,
    'minecraft:end/kill_dragon': 100,
    'minecraft:husbandry/balanced_diet': 200,
    'minecraft:husbandry/bred_all_animals': 400,
    'minecraft:husbandry/froglights': 5,
    'minecraft:husbandry/obtain_netherite_hoe': 5,
    'minecraft:husbandry/redstone_froglights': 5,
    'minecraft:nether/all_effects': 300,
    'minecraft:nether/all_potions': 200,
    'minecraft:nether/fast_travel': 5,
    'minecraft:nether/netherite_armor': 5,
    'minecraft:nether/obtain_cut_netherite': 5,
    'minecraft:nether/uneasy_alliance': 200,
    'minecraft:oritech/ai': 5,
    'minecraft:oritech/augmenter': 5,
    'minecraft:oritech/drill': 5,
    'minecraft:oritech/exo_boots': 5,
    'minecraft:oritech/exo_chest': 5,
    'minecraft:oritech/exo_helmet': 5,
    'minecraft:oritech/exo_legs': 5,
    'minecraft:oritech/fluxite': 5,
    'minecraft:oritech/gold_gem': 5,
    'minecraft:oritech/overenchanted': 5,
    'minecraft:oritech/plastic': 5,
    'minecraft:oritech/promethium': 5,
    'minecraft:oritech/resource_node': 5,
    'minecraft:oritech/ultimate_core': 5,
    'minecraft:oritech/unholy': 5,
    'morevillagers:all_workstations_get': 20,
    'neovitae:neovitae/arcane_scribe': 5,
    'neovitae:neovitae/archmage_blood_orb': 5,
    'neovitae:neovitae/blood_sweat_and_tears': 5,
    'neovitae:neovitae/hellforged_ingot': 5,
    'neovitae:neovitae/master_blood_orb': 5,
    'neovitae:neovitae/master_of_ceremonies': 300,
    'neovitae:neovitae/master_ritual_stone': 5,
    'neovitae:neovitae/sentient_armor': 5,
    'neovitae:neovitae/sentient_sword': 5,
    'neovitae:neovitae/spiritus_gem_grand': 5,
    'neovitae:neovitae/spiritus_gem_greater': 5,
    'neovitae:neovitae/tabula_aetherea': 5,
    'neovitae:neovitae/tabula_spiritus': 5,
    'neovitae:neovitae/transcendent_blood_orb': 5,
    'neovitae:neovitae/vas_maleficum': 5,
    'netherdescent:embur_bog/boat_ride_on_embur_gel': 5,
    'netherdescent:embur_bog/place_flower_near_hornet': 5,
    'netherdescent:wailing_garth/float_cow_from_wailing_gills': 10,
    'netherdescent:wailing_garth/float_from_wailing_gills': 5,
    'netherdescent:wailing_garth/step_on_wailing_bulb_blossom': 5,
    'netherexp:nether/overkill': 10,
    'netherexp:nether/soul_sand_valley/froghorn': 5,
    'netherexp:nether/soul_sand_valley/lorekeeper': 5,
    'netherexp:nether/soul_sand_valley/the_nether_is_full': 5,
    'netherman:azazel': 5,
    'netherman:kill_azazel': 5,
    'nomansland:main/collect_ancient_tools': 5,
    'nova_structures:adventure/kill_all_minibosses': 250,
    'nova_structures:adventure/kill_breeze_boss': 50,
    'nova_structures:adventure/kill_cave_spider_boss': 50,
    'nova_structures:adventure/kill_guardian_boss': 50,
    'nova_structures:end/kill_phantom_boss': 50,
    'oreganized:story/electrum_gear': 5,
    'pneumaticcraft:assembly_controller': 5,
    'pneumaticcraft:biodiesel': 5,
    'pneumaticcraft:drill_bit_netherite': 5,
    'pneumaticcraft:flight': 10,
    'pneumaticcraft:jackhammer': 5,
    'pneumaticcraft:plastic': 5,
    'pneumaticcraft:printed_circuit_board': 5,
    'pneumaticcraft:program_drone': 20,
    'pneumaticcraft:refinery': 5,
    'postit:custom/inventory_of_notes': 5,
    'quark:content/get_all_blossom_saplings': 20,
    'quark:content/get_all_corundum': 20,
    'quark:content/get_forgotten_hat': 5,
    'quark:content/tatami_gaeshi': 5,
    'quark:content/wear_full_rainbow': 10,
    'rusticdelight:main/all_bell_peppers': 20,
    'rusticdelight:main/bell_pepper_medley': 5,
    'rusticdelight:main/rice_roll_royale': 5,
    'rusticdelight:main/special_coffee': 5,
    'spectrum:collect_all_shooting_star_variants': 20,
    'spectrum:endgame/finish_progression': 500,
    'spectrum:fill_bottomless_bundle_for_real_this_time': 20,
    'spectrum:lategame/carry_too_many_low_gravity_blocks': 10,
    'spectrum:lategame/collect_aether_graced_nectar_gloves': 20,
    'spectrum:lategame/collect_aether_vestiges': 5,
    'spectrum:lategame/collect_all_legendary_weapons': 30,
    'spectrum:lategame/collect_grayscale_pigments': 20,
    'spectrum:lategame/collect_moonstone': 20,
    'spectrum:lategame/survive_fatal_slumber': 300,
    'spectrum:midgame/carry_too_many_heavy_gravity_blocks': 10,
    'spectrum:midgame/collect_all_mob_heads': 30,
    'spectrum:midgame/fill_knowledge_gem': 20,
    'spectrum:midgame/fill_knowledge_gem_for_real_this_time': 20,
    'spectrum:midgame/have_half_a_heart_with_divinity': 500,
    'spelunkery:spelunkery/every_ore': 30,
    'spelunkery:spelunkery/magnetic_compass': 5,
    'spelunkery:spelunkery/raw_nuggets': 5,
    'starcatcher:catch_every_biome': 200,
    'starcatcher:obtain_older_angler_trophy': 5,
    'starcatcher:perfect_streak_10': 150,
    'starcatcher:quick_perfect_epic_catch': 150,
    'subterrous:obtain_ametrine': 5,
    'subterrous:open_ledger_with_many_nodes': 10,
    'subterrous:throw_throwing_pick_at_entity_which_then_mines_a_block': 200,
    'the_beyond:the_beyond/discover_all_projection': 300,
    'the_beyond:the_beyond/so_below': 10,
    'upgrade_aquatic:adventure/collect_all_pike': 20,
    'upgrade_aquatic:adventure/kill_great_thrasher': 150,
    'vinery:main/budding_grapes': 5,
    'vinery:main/grape_picker': 20,
    'vinery:main/juice_it_up': 5,
    'vinery:main/nectar_of_life': 5,
    'vinery:main/the_first_press': 5,
    'vinery:main/vineyard_visionary': 5,
    'vinery:main/wine_somelier': 30,
}

function riftAdvReward(holder) {
    const id = String(holder.id())
    if (/:recipes?\//.test(id)) return null
    const advancement = holder.value()
    if (!advancement.parent().isPresent() || !advancement.display().isPresent()) return null
    const display = advancement.display().get()
    // A displayed advancement can opt out of the vanilla toast and still pay.
    const frame = String(display.getType().name()).toLowerCase()
    const override = riftAdvOverrides[id]
    const copper = override === undefined ? riftAdvRates[frame] : override
    if (!(copper > 0 && copper <= 2147483647 && Math.floor(copper) === copper)) return null
    return { id: id, frame: frame, copper: copper, title: display.getTitle() }
}

// Keep the title translatable and show the actual award, including overrides.
function riftAdvToast(player, reward) {
    const parts = []
    const gold = Math.floor(reward.copper / 100)
    const iron = Math.floor(reward.copper / 10) % 10
    const copper = reward.copper % 10
    if (gold) parts.push(gold + ' Gold')
    if (iron) parts.push(iron + ' Iron')
    if (copper) parts.push(copper + ' Copper')
    const label = gold + iron + copper === 1 ? ' Riftcoin' : ' Riftcoins'
    player.notify(reward.title, Text.gold('+' + parts.join(' + ') + label + ' deposited'))
}

function riftAdvPay(player, reward, quiet) {
    const data = player.server.persistentData
    const key = 'perpendicular_advancements_' + player.getStringUuid()
    const paid = data.getCompound(key)
    if (paid.contains(reward.id)) return
    const api = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.bank.BankAPI')
    const account = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.bank.reference.builtin.PlayerBankReference').of(player.getUuid()).get()
    const coins = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.value.builtin.CoinValue')
    const value = coins.fromItemOrValue(Item.of('lightmanscurrency:coin_copper').getItem(), reward.copper, 0)
    if (!account || value.isEmpty() || !api.getApi().BankDepositFromServer(account, value, false)) {
        console.warn('Riftcoin deposit failed for ' + player.getStringUuid() + ' / ' + reward.id)
        return
    }
    paid.putInt(reward.id, reward.copper)
    data.put(key, paid)
    if (!quiet) riftAdvToast(player, reward)
    return true
}

PlayerEvents.advancement(event => {
    if (!event.advancement || event.player.isFake()) return
    const reward = riftAdvReward(event.advancement.holder())
    if (reward) riftAdvPay(event.player, reward)
})

/*
// Recover only previously excluded silent advancements for the invoking player.
ServerEvents.commandRegistry(event => {
    event.register(event.commands.literal('riftclaimmissed').requires(source => source.hasPermission(2)).executes(ctx => {
        const source = ctx.getSource()
        const player = source.getPlayerOrException()
        const progress = player.getAdvancements()
        let count = 0
        let copper = 0
        source.getServer().getAdvancements().getAllAdvancements().forEach(holder => {
            const reward = riftAdvReward(holder)
            if (!reward || holder.value().display().get().shouldShowToast()) return
            if (!progress.getOrStartProgress(holder).isDone()) return
            if (riftAdvPay(player, reward, true)) {
                count++
                copper += reward.copper
            }
        })
        player.tell(Text.gold('Previously missed advancements paid: ' + count + ' | ' + copper + ' Copper Riftcoins'))
        return count
    }))
})
*/

// Read-only audit of loaded advancements, including datapack changes.
ServerEvents.commandRegistry(event => {
    event.register(event.commands.literal('riftadvancements').requires(source => source.hasPermission(2)).executes(ctx => {
        const source = ctx.getSource()
        const totals = { task: [0, 0], goal: [0, 0], challenge: [0, 0], total: [0, 0] }
        source.getServer().getAdvancements().getAllAdvancements().forEach(holder => {
            const reward = riftAdvReward(holder)
            if (!reward) return
            totals[reward.frame][0]++
            totals[reward.frame][1] += reward.copper
            totals.total[0]++
            totals.total[1] += reward.copper
        })
        Object.keys(totals).forEach(frame => {
            const row = totals[frame]
            source.sendSystemMessage(Text.of(frame + ': ' + row[0] + ' advancements worth ' + (row[1] / 100) + ' Gold Riftcoins'))
        })
        return 1
    }))
})
