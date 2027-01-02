BlockEvents.modification(event => {
    event.modify('netherman:samsonit_key', block => {
        block.setDestroySpeed(-1)
        block.setExplosionResistance(3600000)
    })
})