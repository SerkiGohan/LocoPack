// ============================================================
// Gesteine ohne echtes Rezept -> herstellbar mit Create
// Ort:  kubejs/server_scripts/60_vanilla/steine.js
// Neu laden im Spiel: /reload
//
// Betrifft: Deepslate, Tuff, Kalzit, Basalt und die Create-Steine
// (Veridium, Crimsite, Asurine, Ochrum, Limestone).
// Bisher gab es die nur abgebaut. Alle Varianten (poliert, Ziegel,
// Fliesen ...) gehen danach wie gewohnt im Steinmetz.
//
// WICHTIG – Erzsteine: Veridium, Crimsite, Asurine und Ochrum geben im
// Brecher Erz. Damit sie nicht die Regionen-Adern (50_ressourcen/adern.js)
// umgehen, steckt in jedem Rezept MEHR Metall, als der Brecher im
// Durchschnitt zurückgibt (Rechnung jeweils dahinter, 1 Crushed ≈ 1 Barren).
// Merkregel: keine '#tag'-Texte in Create-Rezepten.
// ============================================================

ServerEvents.recipes(event => {

  const C = event.recipes.create
  const id = name => 'kubejs:steine/' + name
  const COBBLE = 'minecraft:cobblestone'
  const LAVA = n => Fluid.of('minecraft:lava', n)

  // ---------- Deepslate: Stein unter Hitze zusammenpressen ------------------
  // Presse über beheiztem Becken (Lohenbrenner)
  C.compacting('minecraft:cobbled_deepslate', [COBBLE, COBBLE]).heated().id(id('cobbled_deepslate'))
  C.compacting('minecraft:deepslate', ['minecraft:stone', 'minecraft:stone']).heated().id(id('deepslate'))

  // ---------- Kalzit: Stein + Knochenmehl ------------------------------------
  // Mühle macht aus Kalzit 1 Knochenmehl -> 2 rein, keine Vermehrung
  C.compacting('minecraft:calcite', [COBBLE, 'minecraft:bone_meal', 'minecraft:bone_meal']).id(id('calcite'))

  // ---------- Basalt: Netherrack + Seelenerde + Lava -------------------------
  C.mixing('2x minecraft:basalt', ['minecraft:netherrack', 'minecraft:soul_soil', LAVA(250)]).id(id('basalt'))

  // ---------- Tuff: Vulkanasche ---------------------------------------------
  // Brecher gibt je Tuff 10 % Gold/Kupfer/Zink/Eisen-Nugget
  // -> 4 Tuff = 0,4 Kupfer + 0,4 Zink zurück, 1 + 1 rein
  C.mixing('4x minecraft:tuff',
    [COBBLE, 'minecraft:gravel', 'create:copper_nugget', 'create:zinc_nugget', LAVA(100)]
  ).id(id('tuff'))

  // ---------- Create-Erzsteine: Bruchstein + zerkleinertes Erz + Lava ---------
  //   erzstein = Ergebnis, erz = Crushed Raw Ore, anzahl = Steine pro Erz
  const erzstein = (erzstein, erz, anzahl) => {
    const zutaten = []
    for (let i = 0; i < anzahl; i++) zutaten.push(COBBLE)
    zutaten.push(erz)
    zutaten.push(LAVA(100))
    C.mixing(anzahl + 'x ' + erzstein, zutaten).id(id(erzstein.split(':')[1]))
  }
  // Veridium: 80 % Crushed + 80 % Nugget je Stein -> 1 Stein ≈ 0,89 zurück
  erzstein('create:veridium', 'create:crushed_raw_copper', 1)
  // Crimsite: 40 % + 40 % -> 2 Steine ≈ 0,89 zurück
  erzstein('create:crimsite', 'create:crushed_raw_iron', 2)
  // Asurine: 30 % + 30 % -> 2 Steine ≈ 0,67 zurück
  erzstein('create:asurine', 'create:crushed_raw_zinc', 2)
  // Ochrum: 20 % + 20 % -> 4 Steine ≈ 0,89 zurück
  erzstein('create:ochrum', 'create:crushed_raw_gold', 4)

  // ---------- Limestone: wie in der Welt aus Lava + Honig ---------------------
  // (Scoria gibt es schon im Ofen aus Seelensand, Scorchia daraus.)
  C.mixing('2x create:limestone', [COBBLE, Fluid.of('create:honey', 100), LAVA(100)]).id(id('limestone'))

  // ---------- Weitere Vanilla-Steine -----------------------------------------
  // Tropfsteinblock: Kalzit + Ton + Wasser (Mühle gibt nur 1 Ton zurück)
  C.mixing('minecraft:dripstone_block', ['minecraft:calcite', 'minecraft:clay_ball', Fluid.of('minecraft:water', 250)])
    .id(id('dripstone_block'))
  // Vergoldeter Schwarzstein: Brecher gibt 18 Goldnuggets (= 2 Barren) +
  // Erfahrungsnugget zurück -> 3 Barren rein, sonst wäre es eine XP-Quelle
  C.mixing('minecraft:gilded_blackstone',
    ['minecraft:blackstone', 'minecraft:gold_ingot', 'minecraft:gold_ingot', 'minecraft:gold_ingot']
  ).heated().id(id('gilded_blackstone'))

  // ---------- Quark: neue Steinarten ----------------------------------------
  // Presse über dem Becken: Bruchstein + Zutat aus der passenden Gegend
  C.compacting('2x quark:jasper',    [COBBLE, 'minecraft:red_sand']).id(id('quark/jasper'))      // Tafelberge
  C.compacting('2x quark:shale',     [COBBLE, 'minecraft:clay_ball']).id(id('quark/shale'))      // Tonschiefer
  C.compacting('2x quark:permafrost', [COBBLE, 'minecraft:packed_ice']).id(id('quark/permafrost')) // Frostgipfel
  C.compacting('2x quark:myalite',   ['minecraft:end_stone', 'minecraft:popped_chorus_fruit']).id(id('quark/myalite'))
  C.haunting('quark:dusky_myalite', 'quark:myalite').id(id('quark/dusky_myalite'))
  // Quarks Kalkstein und Create-Limestone ineinander umwandeln (Steinmetz/Säge)
  event.stonecutting('quark:limestone', 'create:limestone').id(id('quark/limestone_from_create'))
  event.stonecutting('create:limestone', 'quark:limestone').id(id('quark/create_limestone_from_quark'))

  // Quark-Korund: 2 Quarz + Farbstoff in Wasser, Kristallspitze aus der Säge
  const korund = (farbe, farbstoff) => {
    C.mixing('quark:' + farbe + '_corundum',
      ['minecraft:quartz', 'minecraft:quartz', farbstoff, Fluid.of('minecraft:water', 250)]
    ).id(id('quark/' + farbe + '_corundum'))
    C.cutting('quark:' + farbe + '_corundum_cluster', 'quark:' + farbe + '_corundum')
      .id(id('quark/' + farbe + '_corundum_cluster'))
  }
  korund('red',    'minecraft:red_dye')
  korund('orange', 'minecraft:orange_dye')
  korund('yellow', 'minecraft:yellow_dye')
  korund('green',  'minecraft:green_dye')
  korund('blue',   'minecraft:light_blue_dye')
  korund('indigo', 'minecraft:blue_dye')
  korund('violet', 'minecraft:purple_dye')
  korund('white',  'minecraft:white_dye')
  korund('black',  'minecraft:black_dye')

  // ---------- Twilight Forest: Natursteine ----------------------------------
  // Deadrock (Dornenland): Stein + Wither-Rose; verwittert durch Waschen
  C.mixing('2x twilightforest:deadrock', ['minecraft:stone', 'minecraft:stone', 'minecraft:wither_rose'])
    .id(id('tf/deadrock'))
  C.splashing('twilightforest:weathered_deadrock', 'twilightforest:deadrock').id(id('tf/weathered_deadrock'))
  // Trollsteinn (Trollhöhlen, leuchtet bei Licht): Stein + Leuchtstein + Grün
  C.mixing('twilightforest:trollsteinn', ['minecraft:stone', 'minecraft:glowstone_dust', 'minecraft:green_dye'])
    .id(id('tf/trollsteinn'))

  // (Supplementaries' Asche-Basalt ist nur ein Block ohne Item – entsteht
  //  in der Welt, wenn Basalt mit Asche bedeckt wird. Kein Rezept möglich.)
})
