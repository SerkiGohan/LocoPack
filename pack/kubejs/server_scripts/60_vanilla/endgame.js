// ============================================================
// Vanilla Boss-/Endgame-Items ohne Rezept -> spät über Mekanism
// Ort:  kubejs/server_scripts/60_vanilla/endgame.js
// Neu laden im Spiel: /reload
//
// Der normale Weg (Boss besiegen, Struktur plündern) bleibt der
// günstige. Diese Rezepte sind ein teures Backup für Spieler, die
// Antimaterie herstellen können (SPS).
// Zum Vergleich, was Mekanism selbst verlangt (Antimaterie in mB):
//   Echoscherbe 2 · Phantomhaut 3 · Drachenei 4 · Herz des Meeres 5
//
// Mekanism hat kein KubeJS-Addon im Pack -> event.custom() im
// JSON-Format von Mekanism (wie bei Powah in 45_powah/kopplung.js).
// ============================================================

ServerEvents.recipes(event => {

  // Hilfsfunktion: Antiprotonischer Nukleosynthetisierer
  //   ergebnis   = was rauskommt
  //   eingang    = Item-ID, das verwandelt wird
  //   anzahl     = wie viele davon
  //   antimaterie= mB Antimaterie
  //   dauer      = Ticks (20 = 1 Sekunde)
  const nukleo = (ergebnis, eingang, anzahl, antimaterie, dauer) => {
    event.custom({
      type: 'mekanism:nucleosynthesizing',
      item_input: { count: anzahl, item: eingang },
      chemical_input: { amount: antimaterie, chemical: 'mekanism:antimatter' },
      output: { count: 1, id: ergebnis },
      duration: dauer,
      per_tick_usage: false
    }).id('kubejs:endgame/' + ergebnis.split(':')[1])
  }

  // Netherstern: drei Wither-Skelett-Schädel, wie beim Beschwören des Withers
  nukleo('minecraft:nether_star', 'minecraft:wither_skeleton_skull', 3, 8, 2000)
  // Elytra: vier Phantomhäute
  nukleo('minecraft:elytra',      'minecraft:phantom_membrane',      4, 8, 2000)
  // Drachenkopf: aus dem Drachenei (das macht Mekanism selbst aus einem Ei)
  nukleo('minecraft:dragon_head', 'minecraft:dragon_egg',            1, 6, 1500)
  // Heavy Core: ein Block raffiniertes Obsidian, extrem verdichtet
  nukleo('minecraft:heavy_core',  'mekanism:block_refined_obsidian', 1, 6, 1500)

  // Totem der Unsterblichkeit: Druck-Reaktionskammer
  //   Goldblock + 1000 mB flüssige Erfahrung + 500 mB Sauerstoff
  event.custom({
    type: 'mekanism:reaction',
    item_input: { count: 1, item: 'minecraft:gold_block' },
    fluid_input: { amount: 1000, fluid: 'create_enchantment_industry:experience' },
    chemical_input: { amount: 500, chemical: 'mekanism:oxygen' },
    item_output: { count: 1, id: 'minecraft:totem_of_undying' },
    duration: 600
  }).id('kubejs:endgame/totem_of_undying')

  // Monster-Spawner: Mechanical Crafter (Create)
  // Leer – den Mob legt man wie in Vanilla mit einem Spawn-Ei fest
  // (Spawn-Eier: 60_vanilla/spawn_eier.js).
  //   B = Eisengitter, R = raffiniertes Obsidian, N = Netherstern
  event.recipes.create.mechanical_crafting('minecraft:spawner', [
    'BRB',
    'RNR',
    'BRB'
  ], {
    B: 'minecraft:iron_bars',
    R: 'mekanism:ingot_refined_obsidian',
    N: 'minecraft:nether_star'
  }).id('kubejs:endgame/spawner')
})
