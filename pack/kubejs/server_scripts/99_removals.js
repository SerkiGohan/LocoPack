// ============================================================
// Alles, was aus Mods ENTFERNT wird – gesammelt an einer Stelle
// Ort:  kubejs/server_scripts/99_removals.js
// Neu laden im Spiel: /reload
// Zum Rückgängigmachen einer Zeile: "//" davor setzen.
// ============================================================

ServerEvents.recipes(event => {

  // --- AE2: fertige Prozessoren ----------------------------
  // Nur noch über Create Sequenced Assembly (20_ae2/prozessoren.js)
  event.remove({ id: 'ae2:inscriber/logic_processor' })
  event.remove({ id: 'ae2:inscriber/calculation_processor' })
  event.remove({ id: 'ae2:inscriber/engineering_processor' })

  // --- AE2: gedruckte Schaltungen ---------------------------
  // Nur noch über Deployer + Presse (20_ae2/schaltungen.js).
  // Der Inscriber bleibt für Pressen-Kopien u. Ä. erhalten.
  event.remove({ id: 'ae2:inscriber/logic_processor_print' })
  event.remove({ id: 'ae2:inscriber/calculation_processor_print' })
  event.remove({ id: 'ae2:inscriber/engineering_processor_print' })
  event.remove({ id: 'ae2:inscriber/silicon_print' })

  // --- ExtendedAE: Crystal Assembler ------------------------
  // Schlupfloch für Prozessoren schließen (inkl. Addon-Prozessoren,
  // falls später MEGA Cells o. Ä. dazukommt)
  event.remove({ id: 'extendedae:assembler/logic_processor' })
  event.remove({ id: 'extendedae:assembler/calculation_processor' })
  event.remove({ id: 'extendedae:assembler/engineering_processor' })
  event.remove({ id: 'extendedae:assembler/accumulation_processor' })
  event.remove({ id: 'extendedae:assembler/concurrent_processor' })
  event.remove({ id: 'extendedae:assembler/energy_processor' })

  // --- ExtendedAE: Circuit Slicer komplett raus -------------
  // Alle Slicer-Rezepte (Block -> 9 Schaltungen) ...
  event.remove({ type: 'extendedae:circuit_cutter' })
  // ... und der Bau des Slicers selbst (wird im Crystal Assembler gebaut)
  event.remove({ id: 'extendedae:assembler/circuit_cutter' })
  // Ausgeblendet wird er in client_scripts/jei_ausblenden.js

  // --- AE2: Meteoriten-Kompass (nutzlos ohne Oberflächen-Meteoriten)
  event.remove({ output: 'ae2:meteorite_compass' })

  // --- Mekanism: Engstellen (40_mekanism/kopplung.js) -------
  event.remove({ id: 'mekanism:metallurgic_infuser' })
  event.remove({ id: 'mekanism:steel_casing' })
  event.remove({ id: 'mekanism:control_circuit/basic' })
  // Höhere Schaltkreise: Crafting- und Infuser-Varianten
  event.remove({ id: 'mekanism:control_circuit/advanced' })
  event.remove({ id: 'mekanism:control_circuit/elite' })
  event.remove({ id: 'mekanism:control_circuit/ultimate' })
  event.remove({ id: 'mekanism:control_circuit/infused_advanced' })
  event.remove({ id: 'mekanism:control_circuit/infused_elite' })
  event.remove({ id: 'mekanism:control_circuit/infused_ultimate' })

  // --- Powah (45_powah/kopplung.js) --------------------------
  event.remove({ id: 'powah:crafting/dielectric_paste' })
  event.remove({ id: 'powah:crafting/dielectric_paste_2' })
  event.remove({ id: 'powah:crafting/energizing_orb' })
  event.remove({ id: 'powah:energizing/energized_steel' })

  // --- Immersive Aircraft ------------------------------------
  // Alles außer dem Quadrocopter steht in 47_flugzeuge/quadrocopter.js
  // (Liste FLUGZEUGE_GESPERRT), weil es dort auch erklärt wird.

})
