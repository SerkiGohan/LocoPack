// Ausgeblendete Crafts-&-Additions-Teile auch aus JEI entfernen.
// Gleiche Liste wie server_scripts/55_strom/crafts_additions.js

const CCA_AUSGEBLENDET_JEI = [
  'createaddition:electric_motor',
  'createaddition:servo_motor',
  'createaddition:alternator',
  'createaddition:electric_pump',
  'createaddition:modular_accumulator',
  'createaddition:portable_energy_interface',
  'createaddition:connector',
  'createaddition:small_light_connector',
  'createaddition:large_connector',
  'createaddition:redstone_relay',
  'createaddition:tesla_coil',
  'createaddition:creative_energy',
  // Spulen: nur noch Zutat der ausgeblendeten Maschinen oben (früher auch Jetpack-Spulen)
  'createaddition:spool',
  'createaddition:copper_spool',
  'createaddition:gold_spool',
  'createaddition:electrum_spool',
  'createaddition:festive_spool'
]

RecipeViewerEvents.removeEntriesCompletely('item', event => {
  CCA_AUSGEBLENDET_JEI.forEach(id => event.remove(id))
})
