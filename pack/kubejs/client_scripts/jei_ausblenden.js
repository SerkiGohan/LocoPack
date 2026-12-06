// ============================================================
// Items komplett aus JEI ausblenden (inkl. ihrer Rezepte)
// Ort:  kubejs/client_scripts/jei_ausblenden.js
// Neu laden: F3 + T (Ressourcen neu laden) oder Neustart
// ============================================================

RecipeViewerEvents.removeEntriesCompletely('item', event => {
  // Circuit Slicer – ersetzt durch Deployer + Presse
  event.remove('extendedae:circuit_cutter')

  // Meteoriten-Kompass – es gibt keine Oberflächen-Meteoriten mehr
  // (siehe server_scripts/20_ae2/meteoriten.js)
  event.remove('ae2:meteorite_compass')

  // Immersive Aircraft: nur der Quadrocopter ist herstellbar
  // (siehe server_scripts/47_flugzeuge/quadrocopter.js – Liste gleich halten)
  event.remove('immersive_aircraft:biplane')
  event.remove('immersive_aircraft:airship')
  event.remove('immersive_aircraft:cargo_airship')
  event.remove('immersive_aircraft:gyrodyne')
  event.remove('immersive_aircraft:warship')
  event.remove('immersive_aircraft:bamboo_hopper')
  event.remove('immersive_aircraft:sail')
})
