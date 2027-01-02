// Standing orders are separate from rotating bounties. Only the held fish is sold.
var anglerRates = [
    ['common', 1], ['uncommon', 2], ['rare', 4], ['epic', 8], ['legendary', 15]
]
var AnglerDecree = Java.loadClass('io.ejekta.bountiful.components.DecreeStack')
var AnglerCatch = Java.loadClass('com.wdiscute.starcatcher.registry.SCDataComponents')

function anglerBoardActive(board) {
    if (!board) return false
    var slots = board.fullInventoryCopy().getDecreeSrc()
    for (var i = 0; i < slots.getContainerSize(); i++) {
        var stack = slots.getItem(i)
        if (!stack.isEmpty() && new AnglerDecree(stack).getIds().contains('angler')) return true
    }
    return false
}

BlockEvents.rightClicked('bountiful:bountyboard', event => {
    var player = event.player
    if (player.level.isClientSide() || !player.isShiftKeyDown() || String(event.hand).toUpperCase() !== 'MAIN_HAND' || player.isFake()) return
    var fish = player.getMainHandItem()
    if (fish.isEmpty() || !String(fish.id).startsWith('starcatcher:')) return
    var copper = 0
    for (var i = 0; i < anglerRates.length; i++) {
        var rate = anglerRates[i]
        if (fish.hasTag('starcatcher:' + rate[0] + '_starcaught_fishes')) {
            copper = rate[1]
            break
        }
    }
    if (!copper || !anglerBoardActive(event.block.entity)) return
    var info = AnglerCatch.get(fish, AnglerCatch.CAUGHT_FISH_INFO)
    if (!info || info.golden()) {
        player.displayClientMessage(Text.yellow('Angler buys ordinary fish with catch data only.'), true)
        event.cancel()
        return
    }
    var bank = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.bank.BankAPI')
    var accounts = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.bank.reference.builtin.PlayerBankReference')
    var coins = Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.value.builtin.CoinValue')
    var account = accounts.of(player.getUuid()).get()
    var value = coins.fromItemOrValue(Item.of('lightmanscurrency:coin_copper').getItem(), copper, 0)
    if (!account || value.isEmpty() || !bank.getApi().BankDepositFromServer(account, value, false)) {
        player.tell(Text.red('Angler deposit failed. You kept your fish.'))
        event.cancel()
        return
    }
    fish.shrink(1)
    var amount = copper === 1 ? '1 copper Riftcoin' : copper + ' copper Riftcoins'
    player.displayClientMessage(Text.gold('Angler bank deposit: ' + amount), true)
    event.cancel()
})
