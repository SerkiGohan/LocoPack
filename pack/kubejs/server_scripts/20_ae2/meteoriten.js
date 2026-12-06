// ============================================================
// AE2-Meteoriten: abschalten und durch Create ersetzen
// Ort:  kubejs/server_scripts/20_ae2/meteoriten.js
// Neu laden: /reload für die Rezepte; die Weltgenerierung gilt erst
//            für NEUE Chunks (bereits erzeugte Meteoriten bleiben).
//
// Idee: Die Meteoriten sind vor langer Zeit eingeschlagen und liegen
// tief vergraben -> Sky Stone gibt es nur noch über die seltene
// "Meteoritengestein"-Ader (50_ressourcen/adern.js), und die
// Inscriber-Pressen werden im Create Mechanical Crafter gebaut.
// ============================================================

// --- 1) Keine Meteoriten mehr an der Oberfläche ----------------
// AE2 lässt Meteoriten nur in Biomen mit dem Tag ae2:has_meteorites
// entstehen. Wir leeren den Tag -> keine neuen Meteoriten/Krater.
ServerEvents.tags('worldgen/biome', event => {
  event.removeAll('ae2:has_meteorites')
})

// --- 2) Pressen im Mechanical Crafter -------------------------
ServerEvents.recipes(event => {

  // Hilfsfunktion: eine Inscriber-Presse
  //   presse   = welche Presse entsteht
  //   material = was in die Mitte kommt (bestimmt die Art der Presse)
  // Muster:  S S S      S = Sky-Stone-Block
  //          S M S      M = Material
  //          S P S      P = Precision Mechanism
  const presse = (ergebnis, material) => {
    event.recipes.create.mechanical_crafting(ergebnis, [
      'SSS',
      'SMS',
      'SPS'
    ], {
      S: 'ae2:sky_stone_block',
      M: material,
      P: 'create:precision_mechanism'
    }).id('kubejs:ae2/' + ergebnis.split(':')[1])
  }

  presse('ae2:logic_processor_press',       'minecraft:gold_ingot')
  presse('ae2:calculation_processor_press', 'ae2:certus_quartz_crystal')
  presse('ae2:engineering_processor_press', 'minecraft:diamond')
  presse('ae2:silicon_press',               'ae2:silicon')

  // Kopien einer vorhandenen Presse gehen weiterhin im Inscriber
  // (Presse + Eisenblock) – das lassen wir bewusst unverändert.
})
