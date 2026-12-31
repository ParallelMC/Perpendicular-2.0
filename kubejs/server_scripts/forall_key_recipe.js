// Quest book (kept) + Supplementaries key (used up) = ∀ Key
ServerEvents.recipes(event => {
    event.shapeless('prep:forall_key', ['ftbquests:book', 'supplementaries:key']).keepIngredient('ftbquests:book')
})
