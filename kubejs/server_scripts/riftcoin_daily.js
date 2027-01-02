// Server-local calendar days. Iron is the pack's silver-equivalent denomination.
const RiftDate = Java.loadClass('java.time.LocalDate')
const RiftBank = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.bank.BankAPI')
const RiftAccount = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.bank.reference.builtin.PlayerBankReference')
const RiftValue = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.value.builtin.CoinValue')
const riftIron = [0, 1, 2, 4, 6, 8, 0]

function riftAttendance(today, last, streak, missed) {
    if (today <= last) return null
    // Epoch day zero was Thursday. Only count absences after the first visit.
    const monday = today - (today + 3) % 7
    if (last < monday) {
        streak = 0
        missed = 0
    } else {
        missed += today - last - 1
        if (missed > 2) {
            streak = 0
            missed = 0
        }
    }
    streak++
    return { streak: streak, missed: missed, gold: streak === 7 ? 2 : 1, iron: riftIron[streak - 1] }
}

function riftAmount(reward) {
    let value = RiftValue.fromItemOrValue(Item.of('lightmanscurrency:coin_gold').getItem(), reward.gold, 0)
    if (value.isEmpty()) throw new Error('Gold Riftcoin missing from currency chain')
    if (reward.iron) {
        const bonus = RiftValue.fromItemOrValue(Item.of('lightmanscurrency:coin_iron').getItem(), reward.iron, 0)
        if (bonus.isEmpty()) throw new Error('Iron Riftcoin missing from currency chain')
        value = value.addValue(bonus)
    }
    return value
}

function riftSummary(reward) {
    return reward.gold + ' Gold Riftcoin' + (reward.gold === 1 ? '' : 's') +
        (reward.iron ? ' + ' + reward.iron + ' Iron Riftcoin' + (reward.iron === 1 ? '' : 's') : '') +
        ' | Weekly streak: ' + reward.streak + '/7'
}

function riftDaily(player, today) {
    if (player.isFake()) return
    const data = player.server.persistentData
    const key = 'perpendicular_daily_' + player.getStringUuid()
    const previous = data.getCompound(key)
    const reward = riftAttendance(today, previous.getInt('day'), previous.getInt('streak'), previous.getInt('missed'))
    if (!reward) return
    const account = RiftAccount.of(player.getUuid()).get()
    if (!account || !RiftBank.getApi().BankDepositFromServer(account, riftAmount(reward), false)) {
        console.warn('Riftcoin deposit pending for ' + player.getStringUuid())
        return
    }
    previous.putInt('day', today)
    previous.putInt('streak', reward.streak)
    previous.putInt('missed', reward.missed)
    data.put(key, previous)
    player.tell(Text.gold('Daily bank deposit: ' + riftSummary(reward)))
}

PlayerEvents.loggedIn(event => riftDaily(event.player, RiftDate.now().toEpochDay()))

// Recheck online players every 30 seconds, including after /reload or a failed deposit.
ServerEvents.tick(event => {
    if (event.server.getTickCount() % 600 !== 0) return
    const today = RiftDate.now().toEpochDay()
    event.server.getPlayerList().getPlayers().forEach(player => riftDaily(player, today))
})

// Operator preview exercises the real calendar calculation and LC value construction.
ServerEvents.commandRegistry(event => {
    event.register(event.commands.literal('riftweek').requires(source => source.hasPermission(2)).executes(ctx => {
        const player = ctx.getSource().getPlayerOrException()
        const now = RiftDate.now()
        const monday = now.toEpochDay() - now.getDayOfWeek().getValue() + 1
        player.tell(Text.of('Preview only | Server date ' + now + ' | No deposits'))
        let last = 0
        let state = { streak: 0, missed: 0 }
        // Full week, duplicate Sunday, Monday reset, two absences, then a third.
        const offsets = [0, 1, 2, 3, 4, 5, 6, 6, 7, 10, 12]
        for (let i = 0; i < offsets.length; i++) {
            const day = monday + offsets[i]
            const reward = riftAttendance(day, last, state.streak, state.missed)
            if (reward) {
                if (riftAmount(reward).isEmpty()) throw new Error('Empty Riftcoin value')
                last = day
                state = reward
            }
            player.tell(Text.of(String(RiftDate.ofEpochDay(day)) + ' | ' + (reward ? riftSummary(reward) : 'Already paid')))
        }
        return 1
    }))
})
