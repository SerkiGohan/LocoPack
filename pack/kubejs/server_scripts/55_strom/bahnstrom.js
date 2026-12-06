// Create: Electro Energetics – Kopplung an Create und Mekanism
//
//   früh   : Leitungen, Isolatoren, Lichtmaschine, Transformator  -> Originalrezepte
//   mittel : Elektromotoren (alle 16 Farben)                       -> Messinggehäuse statt Andesit-Block
//   spät   : Bahnstrom (Stromabnehmer, Ausleger, Schleifschuh)     -> Mekanism-Stahl + Präzisionsmechanismus
//   spät   : FE-Converter (Brücke zu Mekanism/AE2/Powah)           -> Stahlgehäuse
//
// Die Diesel-Lok bleibt damit die frühe Lok, die E-Lok ist das Upgrade.

const MOTOR_FARBEN = [
  'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
  'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'
]

ServerEvents.recipes(event => {
  // --- Mittel: Elektromotoren -------------------------------------------------
  MOTOR_FARBEN.forEach(farbe => {
    event.replaceInput(
      { id: `electroenergetics:crafting/${farbe}_electric_motor` },
      'create:andesite_alloy_block',
      'create:brass_casing'
    )
  })

  // --- Spät: Bahnstrom ---------------------------------------------------------
  event.remove({ id: 'electroenergetics:crafting/pantograph' })
  event.shaped('electroenergetics:pantograph', [
    ' KK',
    'CAS',
    'CC '
  ], {
    K: 'minecraft:dried_kelp',
    C: 'electroenergetics:connector',
    A: '#c:ingots/steel',
    S: 'create:precision_mechanism'
  }).id('kubejs:strom/pantograph')

  event.remove({ id: 'electroenergetics:crafting/rail_contact_shoe' })
  event.shaped('electroenergetics:rail_contact_shoe', [
    'CKA',
    'ASA'
  ], {
    K: 'minecraft:dried_kelp',
    C: 'electroenergetics:connector',
    A: '#c:ingots/steel',
    S: 'create:precision_mechanism'
  }).id('kubejs:strom/rail_contact_shoe')

  // Ausleger braucht man entlang der ganzen Strecke -> 8 statt 4 pro Rezept
  event.remove({ id: 'electroenergetics:crafting/catenary_holder' })
  event.shaped('8x electroenergetics:catenary_holder', [
    'III',
    ' N ',
    'III'
  ], {
    I: '#c:ingots/steel',
    N: '#c:nuggets/iron'
  }).id('kubejs:strom/catenary_holder')

  // --- Spät: FE-Converter ------------------------------------------------------
  event.remove({ id: 'electroenergetics:crafting/converter' })
  event.shaped('electroenergetics:converter', [
    'C C',
    'WAW',
    ' C '
  ], {
    C: 'electroenergetics:connector',
    W: 'electroenergetics:wire_spool',
    A: 'mekanism:steel_casing'
  }).id('kubejs:strom/converter')
})
