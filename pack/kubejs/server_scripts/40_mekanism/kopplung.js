// ============================================================
// Mekanism an Create koppeln
// Ort:  kubejs/server_scripts/40_mekanism/kopplung.js
// Neu laden im Spiel: /reload
// Die Original-Rezepte werden in 99_removals.js entfernt.
//
// Idee: Drei Engstellen umbauen, an denen fast jede Mekanism-
// Maschine hängt -> ganz Mekanism braucht ab jetzt Create-Messing.
// ============================================================

ServerEvents.recipes(event => {

  // --- 1) Metallurgic Infuser (erste Mekanism-Maschine) -------
  // Original:  I#I / ROR / I#I   (Redstone an den Seiten)
  // Neu:       Redstone ersetzt durch 2x Precision Mechanism
  event.shaped('mekanism:metallurgic_infuser', [
    'I#I',
    'POP',
    'I#I'
  ], {
    I: '#c:ingots/iron',
    '#': 'minecraft:furnace',
    O: '#c:ingots/osmium',
    P: 'create:precision_mechanism'
  }).id('kubejs:mekanism/metallurgic_infuser')

  // --- 2) Steel Casing (Gehäuse fast aller Maschinen) ---------
  // Original:  SGS / GOG / SGS
  // Neu:       oben Brass Casing, Mitte Precision Mechanism
  // Tipp: Lässt sich im Create Mechanical Crafter automatisieren.
  event.shaped('mekanism:steel_casing', [
    'SBS',
    'GPG',
    'SGS'
  ], {
    S: '#c:ingots/steel',
    B: 'create:brass_casing',
    G: '#c:glass_blocks/cheap',
    P: 'create:precision_mechanism'
  }).id('kubejs:mekanism/steel_casing')

  // --- 3) Basic Control Circuit auf dem Fließband -------------
  // Original:  Metallurgic Infuser, Osmium + 20 Redstone
  // Neu:       Osmium -> Redstone aufsetzen -> Electron Tube
  //            aufsetzen -> pressen  (gleiches Muster wie AE2)
  // WICHTIG: In Create-Schritten (deploying, filling ...) keine
  // Tag-Texte wie '#c:dusts/redstone' verwenden – KubeJS hält die
  // dort für Flüssigkeits-Tags. Entweder Item-IDs nehmen oder
  // Ingredient.of('#tag') schreiben.
  const zw = 'kubejs:incomplete_basic_control_circuit'
  event.recipes.create.sequenced_assembly(
    ['mekanism:basic_control_circuit'],
    Ingredient.of('#c:ingots/osmium'),
    [
      event.recipes.create.deploying(zw, [zw, 'minecraft:redstone']),
      event.recipes.create.deploying(zw, [zw, 'create:electron_tube']),
      event.recipes.create.pressing(zw, zw)
    ]
  ).transitionalItem(zw).loops(1)
    .id('kubejs:mekanism/basic_control_circuit')

  // --- 4) Höhere Control Circuits auf dem Fließband -----------
  // Original:  Crafting (2x Legierung + Schaltkreis der Stufe davor)
  //            bzw. Metallurgic Infuser ("infused_..."-Varianten)
  // Neu:       Schaltkreis der Stufe davor -> Legierung aufsetzen
  //            -> Create-Bauteil aufsetzen -> pressen, 2 Durchläufe
  //            => kostet wie im Original 2 Legierungen, dazu 2 Create-Teile
  // Hilfsfunktion: eine Stufe des Schaltkreises
  //   ergebnis   = neuer Schaltkreis
  //   vorstufe   = Schaltkreis der Stufe davor (Eingang)
  //   legierung  = Mekanism-Legierung dieser Stufe
  //   bauteil    = Create-Bauteil dieser Stufe
  //   zwischen   = Zwischenprodukt aus startup_scripts/items.js
  const schaltkreis = (ergebnis, vorstufe, legierung, bauteil, zwischen) => {
    event.recipes.create.sequenced_assembly(
      [ergebnis],
      vorstufe,
      [
        event.recipes.create.deploying(zwischen, [zwischen, legierung]),
        event.recipes.create.deploying(zwischen, [zwischen, bauteil]),
        event.recipes.create.pressing(zwischen, zwischen)
      ]
    ).transitionalItem(zwischen).loops(2)
      .id('kubejs:mekanism/' + ergebnis.split(':')[1])
  }

  schaltkreis('mekanism:advanced_control_circuit', 'mekanism:basic_control_circuit',
              'mekanism:alloy_infused',    'create:polished_rose_quartz',
              'kubejs:incomplete_advanced_control_circuit')
  schaltkreis('mekanism:elite_control_circuit',    'mekanism:advanced_control_circuit',
              'mekanism:alloy_reinforced', 'create:electron_tube',
              'kubejs:incomplete_elite_control_circuit')
  schaltkreis('mekanism:ultimate_control_circuit', 'mekanism:elite_control_circuit',
              'mekanism:alloy_atomic',     'create:precision_mechanism',
              'kubejs:incomplete_ultimate_control_circuit')
})
