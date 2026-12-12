// ============================================================
// OpenSignals: Original-Rezepte nachgereicht
// Ort:  kubejs/server_scripts/37_opensignals/rezepte.js
// Neu laden im Spiel: /reload
//
// Der interne 1.21.1-Build (OpenSignals-1.21.1-3.8.4-b1) liefert seine
// Rezepte noch unter data/opensignals/recipes/ (alter 1.20-Ordner) und im
// alten Format ("result": {"item": ...}). Minecraft 1.21 liest nur noch
// data/<mod>/recipe/ -> alle Rezepte fehlen. Hier 1:1 nachgebaut,
// gleiche IDs wie im Jar. Wenn ein neuer Build das behebt: Datei löschen.
// ============================================================

ServerEvents.recipes(event => {
  // Ohne OpenSignals (z. B. bei Freunden über das öffentliche Pack): nichts tun
  if (!Platform.isLoaded('opensignals')) return

  const os = n => 'opensignals:' + n

  const rahmen = (ergebnis, mitte) =>
    event.shaped(os(ergebnis), ['IXI', 'XYX', 'IXI'], {
      I: os('electricparts'), X: 'minecraft:iron_block', Y: mitte
    }).id(os(ergebnis))

  event.shaped(os('electricparts'), ['YYY', 'XZX', 'WWW'], {
    Y: 'minecraft:redstone', X: 'minecraft:comparator',
    Z: 'minecraft:repeater', W: 'minecraft:stone'
  }).id(os('electricparts'))

  event.shaped(os('lamps'), ['XYX', 'YYY', 'XYX'], {
    Y: 'minecraft:redstone', X: 'minecraft:redstone_lamp'
  }).id(os('lamps'))

  rahmen('combiredstoneinput', 'minecraft:redstone_block')
  rahmen('hvsignalcontroller', 'minecraft:lever')
  rahmen('redstonein',         'minecraft:redstone')
  rahmen('redstoneout',        'minecraft:redstone_torch')
  rahmen('signalbox',          os('lamps'))

  event.shaped(os('linkingtool'), ['I', 'i'], {
    I: 'minecraft:quartz', i: 'minecraft:lever'
  }).id(os('linkingtool'))

  event.shaped(os('post'), ['X', 'X', 'X'], {
    X: 'minecraft:iron_ingot'
  }).id(os('post'))

  event.shaped(os('signalplate'), ['X', 'X'], {
    X: 'minecraft:iron_block'
  }).id(os('signalplate'))

  event.shaped(os('signalshield'), ['X', 'Y', 'Z'], {
    X: os('electricparts'), Y: os('lamps'), Z: 'minecraft:iron_block'
  }).id(os('signalshield'))

  event.shaped(os('placementtool'), ['I', 'i', 'X'], {
    I: os('signalshield'), i: os('signalplate'), X: os('post')
  }).id(os('placementtool'))

  event.shaped(os('signplacementtool'), ['i', 'X'], {
    i: os('signalplate'), X: os('post')
  }).id(os('signplacementtool'))
})
