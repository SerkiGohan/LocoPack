// Create Crafts & Additions: nur noch Teilelieferant.
// Strom erzeugen, leiten und speichern macht Electro Energetics.
//
// BLEIBT: Walzwerk, Drähte/Stangen, Kondensator, Elektrum, Digital Adapter (CC),
//         Stroh-Lohenbrenner, Bioethanol, Stacheldraht, Deko
//         (Der Kondensator steckt in unseren Powah- und Flugmotor-Rezepten!)
//
// Diese Liste ist auch in client_scripts/jei_strom.js – beide gleich halten.

const CCA_AUSGEBLENDET = [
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
  // Spulen: nur noch Zutat der ausgeblendeten Maschinen oben (früher auch Jetpack-Spulen)
  'createaddition:spool',
  'createaddition:copper_spool',
  'createaddition:gold_spool',
  'createaddition:electrum_spool',
  'createaddition:festive_spool'
]

ServerEvents.recipes(event => {
  CCA_AUSGEBLENDET.forEach(id => event.remove({ output: id }))
})
