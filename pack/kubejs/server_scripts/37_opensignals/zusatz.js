// ============================================================
// OpenSignals: eigene Rezepte für Items, die schon im Original
// kein Rezept haben (Werkzeuge, Blöcke, Ausrüstung, Kleidung)
// Ort:  kubejs/server_scripts/37_opensignals/zusatz.js
// Neu laden im Spiel: /reload
// Die Original-Rezepte stehen in rezepte.js daneben.
// ============================================================

ServerEvents.recipes(event => {
  // Ohne OpenSignals (z. B. bei Freunden über das öffentliche Pack): nichts tun
  if (!Platform.isLoaded('opensignals')) return

  const os = n => 'opensignals:' + n
  const id = n => 'kubejs:opensignals/' + n

  // ---------- Werkzeuge ----------
  // Multi-Verlinker: zwei Verlinker + Elektronik
  event.shapeless(os('multilinkingtool'),
    [os('linkingtool'), os('linkingtool'), os('electricparts')]).id(id('multilinkingtool'))

  // Manipulator: Quarz / Elektronik / Stock
  event.shaped(os('manipulator'), ['Q', 'E', 'S'], {
    Q: 'minecraft:quartz', E: os('electricparts'), S: 'minecraft:stick'
  }).id(id('manipulator'))

  // Signalbrückenkonfigurator: Masten-Rahmen mit Elektronik
  event.shaped(os('signalbridgeitem'), ['PPP', 'PEP', 'P P'], {
    P: os('post'), E: os('electricparts')
  }).id(id('signalbridgeitem'))

  // ---------- Blöcke (gleiches Schema wie Stellwerk & Co.) ----------
  const rahmen = (ergebnis, mitte) =>
    event.shaped(os(ergebnis), ['IXI', 'XYX', 'IXI'], {
      I: os('electricparts'), X: 'minecraft:iron_block', Y: mitte
    }).id(id(ergebnis))

  rahmen('pathwayrequester', 'minecraft:stone_button')
  rahmen('trainnumberblock', '#minecraft:signs')

  // Verbindungsfähiger Mast: Mast + Kette
  event.shapeless(os('postconnectable'), [os('post'), 'minecraft:chain'])
    .id(id('postconnectable'))

  // ---------- Ausrüstung ----------
  // Handkellen: Farbe / Eisennugget / Stock
  event.shaped(os('conductortrowelgreen'), ['D', 'N', 'S'], {
    D: 'minecraft:green_dye', N: 'minecraft:iron_nugget', S: 'minecraft:stick'
  }).id(id('conductortrowelgreen'))
  event.shaped(os('conductortrowelred'), ['D', 'N', 'S'], {
    D: 'minecraft:red_dye', N: 'minecraft:iron_nugget', S: 'minecraft:stick'
  }).id(id('conductortrowelred'))

  // Warnflagge: rot-weiß an einem Stock
  event.shaped(os('warningflag'), ['RW', 'WR', 'S '], {
    R: 'minecraft:red_wool', W: 'minecraft:white_wool', S: 'minecraft:stick'
  }).id(id('warningflag'))

  // K- und L-Tafel: Signalblech + Farben
  event.shapeless(os('kboard'), [os('signalplate'), 'minecraft:white_dye', 'minecraft:black_dye'])
    .id(id('kboard'))
  event.shapeless(os('lboard'), [os('signalplate'), 'minecraft:yellow_dye', 'minecraft:black_dye'])
    .id(id('lboard'))

  // ---------- Kleidung ----------
  // Lederrüstungsteil + Farbe + eine Extra-Zutat. Die Extra-Zutat
  // verhindert, dass das Vanilla-Rüstungsfärben stattdessen greift.
  const teile = {
    head: 'leather_helmet', chestplate: 'leather_chestplate',
    pants: 'leather_leggings', shoes: 'leather_boots'
  }
  const sets = {
    reflective:     ['minecraft:orange_dye', 'minecraft:glowstone_dust'], // Rangierer (Warnorange, reflektierend)
    traindriver:    ['minecraft:black_dye',  'minecraft:coal'],           // Lokführer
    conductor:      ['minecraft:blue_dye',   'minecraft:paper'],          // Zugführer (Fahrkarten)
    dispatcher:     ['minecraft:blue_dye',   'minecraft:gold_nugget'],    // Fahrdienstleiter
    stationmanager: ['minecraft:blue_dye',   'minecraft:red_wool']        // Bahnhofsaufsicht (rote Mütze)
  }
  Object.keys(sets).forEach(set => {
    Object.keys(teile).forEach(teil => {
      event.shapeless(os(set + teil), ['minecraft:' + teile[teil]].concat(sets[set]))
        .id(id(set + teil))
    })
  })
})
