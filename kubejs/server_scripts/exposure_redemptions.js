// One ledger per world save, shared by every player and dimension.
// Byte 1 is a completed redemption. Byte 2 is a reversible operator test.
const exposureLedgerKey = 'perpendicular_exposure_redemptions_v1'

function exposurePrintId(stack) {
    const item = String(stack.id)
    if (stack.isEmpty() || (item !== 'exposure:photograph' && item !== 'exposure:aged_photograph')) return null
    const frame = stack.getItem().getFrame(stack)
    const identifier = frame.identifier()
    if (!identifier.isId() || identifier.isEmpty() || frame.isProjected()) return null
    const id = String(identifier.id())
    return id.trim().length ? id : null
}

// Call on the server thread after checking the commission and author.
// The callback must return true only after a successful synchronous payout.
// A thrown error leaves the claim locked in case payment already went through.
function redeemExposurePrint(server, stack, pay, testOnly) {
    const id = exposurePrintId(stack)
    if (!id || !server.isSameThread()) return false
    const data = server.persistentData
    if (data.contains(exposureLedgerKey) && !data.contains(exposureLedgerKey, 10)) return false
    const ledger = data.getCompound(exposureLedgerKey)
    if (ledger.contains(id)) return false
    ledger.putByte(id, testOnly === true ? 2 : 1)
    data.put(exposureLedgerKey, ledger)
    if (pay() === true) return true
    ledger.remove(id)
    return false
}

ServerEvents.commandRegistry(event => {
    const root = event.commands.literal('photorecord')
    function run(ctx, action) {
        const player = ctx.getSource().getPlayerOrException()
        const stack = player.getMainHandItem()
        const id = exposurePrintId(stack)
        if (!id) {
            player.tell(Text.red('Hold a single non-projected Exposure print with a saved frame ID.'))
            return 0
        }
        const server = player.server
        const data = server.persistentData
        if (data.contains(exposureLedgerKey) && !data.contains(exposureLedgerKey, 10)) {
            player.tell(Text.red('Photo ledger has an unexpected format. Redemption blocked.'))
            return 0
        }
        const ledger = data.getCompound(exposureLedgerKey)
        if (action === 'test') {
            if (!redeemExposurePrint(server, stack, () => true, true)) {
                player.tell(Text.red('Already recorded. Duplicate rejected.'))
                return 0
            }
            player.tell(Text.gold('Test redemption recorded. Use /photorecord undo to clear it.'))
        } else if (action === 'undo') {
            if (ledger.getByte(id) !== 2) {
                player.tell(Text.red('Only test redemptions can be cleared.'))
                return 0
            }
            ledger.remove(id)
            player.tell(Text.gold('Test redemption cleared.'))
        } else {
            const status = !ledger.contains(id) ? 'Unused' : ledger.getByte(id) === 2 ? 'Test redemption' : 'Redeemed'
            player.tell(Text.gold(status + ' | Exposure ID: ' + id))
        }
        return 1
    }
    root.executes(ctx => run(ctx, 'status'))
    root.then(event.commands.literal('test').requires(s => s.hasPermission(2)).executes(ctx => run(ctx, 'test')))
    root.then(event.commands.literal('undo').requires(s => s.hasPermission(2)).executes(ctx => run(ctx, 'undo')))
    event.register(root)
})
