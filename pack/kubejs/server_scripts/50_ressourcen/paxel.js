// ============================================================
// Stahl-Paxel: Rezept und Tags
// Ort:  kubejs/server_scripts/50_ressourcen/paxel.js
// Das Item selbst steht in startup_scripts/paxel.js.
// ============================================================

ServerEvents.recipes(event => {
  // Eisen-Paxel mit 4 Stahlbarren (Create Nuclear) aufwerten
  event.shaped('kubejs:steel_paxel', [
    ' S ',
    'SPS',
    ' S '
  ], {
    S: '#c:ingots/steel',
    P: 'simplest_paxels:iron_paxel'
  }).id('kubejs:paxel/steel_paxel')
})

ServerEvents.tags('item', event => {
  // Gleicher Tag wie die Paxels von Simplest Paxels. Darüber bekommt der Paxel
  // auch die Verzauberungen (Effizienz, Glück, Haltbarkeit ...)
  event.add('forge:paxels', 'kubejs:steel_paxel')
})
