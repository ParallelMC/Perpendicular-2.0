// priority: 0

KuEvents.playerStarterItems(event => {
    event.addItems(
        Item.of('eccentrictome:tome', global.ECCENTRIC_TOME_DATA),
        Item.of('netherman:azazel_guide_book'),
        Item.of('farmersdelight:apple_pie_slice', 16)
    );
});
