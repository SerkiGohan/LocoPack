// ============================================================
// Vanilla-Endgame-Items ohne Rezept
// Ort:  kubejs/server_scripts/60_vanilla/endgame.js
// Neu laden im Spiel: /reload
//
// Früher gab es hier Mekanism-Rezepte (Antimaterie für Netherstern,
// Elytra, Drachenkopf, Heavy Core; Totem aus der Reaktionskammer).
// Mekanism ist raus -> diese Items gibt es wieder nur auf dem
// normalen Weg (Boss besiegen, Struktur plündern, Mobs).
// ============================================================

ServerEvents.recipes(event => {

  // Monster-Spawner: Mechanical Crafter (Create)
  // Leer – den Mob legt man wie in Vanilla mit einem Spawn-Ei fest
  // (Spawn-Eier: 60_vanilla/spawn_eier.js).
  //   B = Eisengitter, S = Sturdy Sheet (gepresstes Obsidian-Pulver),
  //   N = Netherstern
  event.recipes.create.mechanical_crafting('minecraft:spawner', [
    'BSB',
    'SNS',
    'BSB'
  ], {
    B: 'minecraft:iron_bars',
    S: 'create:sturdy_sheet',
    N: 'minecraft:nether_star'
  }).id('kubejs:endgame/spawner')
})
