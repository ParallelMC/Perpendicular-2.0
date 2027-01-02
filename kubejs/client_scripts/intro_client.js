// The server asks "tell me when you can see"; answer once the loading screen has been gone for a second.
// Used so the arrival effect at the start of the intro isn't played to a loading screen.
let introWaiting = false
let introSeen = 0

NetworkEvents.dataReceived('intro_wait', event => {
    introWaiting = true
    introSeen = 0
})

ClientEvents.tick(event => {
    if (!introWaiting) return
    if (!Client.player || Client.screen) { introSeen = 0; return }
    if (++introSeen < 20) return
    introWaiting = false
    Client.player.sendData('intro_ready', {})
})

// After the PC is turned on: tell the server once the book has been closed.
let introBookOpen = false

NetworkEvents.dataReceived('intro_linked', event => {
    introBookOpen = true
})

ClientEvents.tick(event => {
    if (!introBookOpen || !Client.player || Client.screen) return
    introBookOpen = false
    Client.player.sendData('intro_closed', {})
})
