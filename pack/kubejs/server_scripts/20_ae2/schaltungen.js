// ============================================================
// Gedruckte AE2-Schaltungen über Create-Deployer
// Ort:  kubejs/server_scripts/20_ae2/schaltungen.js
// Neu laden im Spiel: /reload
//
// Aufbau in der Welt: Material liegt auf Depot/Förderband,
// ein Deployer hält die passende AE2-Presse und drückt sie drauf.
// Die Presse wird dabei NICHT verbraucht (.keepHeldItem()).
// Die alten Wege (Inscriber, Circuit Slicer) stehen in 99_removals.js.
// ============================================================

ServerEvents.recipes(event => {

  // Hilfsfunktion: ein Material + gehaltene Presse -> 1 gedruckte Schaltung
  //   ergebnis = gedruckte Schaltung
  //   material = was auf dem Depot/Band liegt
  //   presse   = was der Deployer in der Hand hält
  const drucken = (ergebnis, material, presse) => {
    event.recipes.create.deploying(ergebnis, [material, presse]).keepHeldItem()
  }

  drucken('ae2:printed_logic_processor',       'minecraft:gold_ingot',        'ae2:logic_processor_press')
  drucken('ae2:printed_calculation_processor', 'ae2:certus_quartz_crystal',   'ae2:calculation_processor_press')
  drucken('ae2:printed_engineering_processor', 'minecraft:diamond',           'ae2:engineering_processor_press')
  drucken('ae2:printed_silicon',               'ae2:silicon',                 'ae2:silicon_press')
})
