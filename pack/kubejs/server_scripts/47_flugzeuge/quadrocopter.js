// ============================================================
// Immersive Aircraft: nur der Quadrocopter, gekoppelt an Powah
// Ort:  kubejs/server_scripts/47_flugzeuge/quadrocopter.js
// Neu laden im Spiel: /reload
// Ersetzt Iron Jetpacks (früher 47_jetpacks/spulen.js).
//
// Kette: Create -> Crafts & Additions (Kondensator) -> Powah
//        (Energized Steel) -> Flugmotor -> Quadrocopter
//
// Alle anderen Flugzeuge sind NICHT herstellbar (Bahn und Luftschiffe
// von Aeronautics sollen der Hauptverkehr bleiben). Ausgeblendet werden
// sie in client_scripts/jei_ausblenden.js.
// Upgrades und Waffen bleiben – der Quadrocopter hat je einen Platz dafür.
// ============================================================

// Auch in client_scripts/jei_ausblenden.js – beide gleich halten.
const FLUGZEUGE_GESPERRT = [
  'immersive_aircraft:biplane',
  'immersive_aircraft:airship',
  'immersive_aircraft:cargo_airship',
  'immersive_aircraft:gyrodyne',
  'immersive_aircraft:warship',
  'immersive_aircraft:bamboo_hopper',
  'immersive_aircraft:sail'          // nur für die gesperrten Flugzeuge
]

ServerEvents.recipes(event => {

  FLUGZEUGE_GESPERRT.forEach(id => event.remove({ output: id }))

  // --- Flugmotor ---------------------------------------------------
  // Original:  " C " / "PFP" / "CIC"  (Bruchstein, Kolben, Hochofen, Kessel)
  // Neu:       Bruchstein -> Energized Steel, oben Kondensator von C&A
  event.remove({ id: 'immersive_aircraft:engine' })
  event.shaped('immersive_aircraft:engine', [
    'SKS',
    'PFP',
    'SBS'
  ], {
    S: 'powah:steel_energized',
    K: 'createaddition:capacitor',
    P: 'minecraft:piston',
    F: 'minecraft:blast_furnace',
    B: 'immersive_aircraft:boiler'
  }).id('kubejs:flugzeuge/engine')

  // --- Propeller ---------------------------------------------------
  // Original: 5 Eisenbarren.  Neu: 5 Messingbarren
  event.remove({ id: 'immersive_aircraft:propeller' })
  event.shaped('immersive_aircraft:propeller', [
    'II ',
    ' I ',
    ' II'
  ], {
    I: '#c:ingots/brass'
  }).id('kubejs:flugzeuge/propeller')

  // Der Quadrocopter selbst bleibt beim Original:
  // 4 Propeller + 4 Bambus + Flugmotor
})
