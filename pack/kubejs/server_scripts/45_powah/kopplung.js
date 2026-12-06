// ============================================================
// Powah an Create koppeln
// Ort:  kubejs/server_scripts/45_powah/kopplung.js
// Neu laden im Spiel: /reload
// Die Original-Rezepte werden in 99_removals.js entfernt.
//
// Kette: Create -> Crafts & Additions (Strom) -> Powah -> (Quadrocopter, 47_flugzeuge)
// ============================================================

ServerEvents.recipes(event => {

  // Merkregel: In Create-Rezepten Tags immer als Ingredient.of('#tag')
  // schreiben, sonst hält KubeJS sie für Flüssigkeits-Tags.
  const KOHLE = Ingredient.of('#minecraft:coals')   // Kohle ODER Holzkohle

  // --- 1) Dielectric Paste nur noch im Create-Mixer -----------
  // Original A: 3 Kohle + 2 Ton + Lavaeimer  (Werkbank) -> 24 Paste
  // Neu A:      gleiche Zutaten, aber Lava als Flüssigkeit im Becken
  event.recipes.create.mixing(
    Item.of('powah:dielectric_paste', 24),
    [KOHLE, KOHLE, KOHLE, 'minecraft:clay_ball', 'minecraft:clay_ball',
     Fluid.of('minecraft:lava', 1000)]
  ).id('kubejs:powah/dielectric_paste_lava')

  // Original B: 2 Kohle + Ton + Lohenstaub (Werkbank) -> 16 Paste
  // Neu B:      gleiche Zutaten, aber beheizt (Blaze Burner unter dem Becken)
  event.recipes.create.mixing(
    Item.of('powah:dielectric_paste', 16),
    [KOHLE, KOHLE, 'minecraft:clay_ball', 'minecraft:blaze_powder']
  ).heated().id('kubejs:powah/dielectric_paste_blaze')

  // --- 2) Energizing Orb braucht einen C&A-Kondensator ---------
  // Original:  ggg / gcg / rrr
  // Neu:       der mittlere Stab unten wird zum Kondensator
  event.shaped('powah:energizing_orb', [
    'ggg',
    'gcg',
    'rKr'
  ], {
    g: '#c:glass_blocks',
    c: 'powah:dielectric_casing',
    r: 'powah:dielectric_rod_horizontal',
    K: 'createaddition:capacitor'
  }).id('kubejs:powah/energizing_orb')

  // --- 3) Energized Steel braucht zusätzlich Create-Messing ----
  // Original:  Orb, Eisen + Gold, 10.000 FE -> 2 Energized Steel
  // Neu:       Orb, Eisen + Gold + Messing, 15.000 FE -> 3 Energized Steel
  // Powah hat kein KubeJS-Addon, deshalb schreiben wir das Rezept
  // mit event.custom() direkt im JSON-Format von Powah.
  event.custom({
    type: 'powah:energizing',
    energy: 15000,
    ingredients: [
      { tag: 'c:ingots/iron' },
      { tag: 'c:ingots/gold' },
      { tag: 'c:ingots/brass' }
    ],
    result: { count: 3, id: 'powah:steel_energized' }
  }).id('kubejs:powah/energized_steel')
})
