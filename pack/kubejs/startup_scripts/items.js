// ============================================================
// Eigene Items (Startup-Skript)
// Ort:  kubejs/startup_scripts/items.js
// Achtung: Änderungen hier brauchen einen kompletten Neustart
//          des Spiels – /reload reicht NICHT.
// ============================================================

StartupEvents.registry('item', event => {

  // Hilfsfunktion: ein unfertiges Zwischenprodukt für Sequenced Assembly
  //   id      = Name des neuen Items (wird zu kubejs:<id>)
  //   name    = Anzeigename
  //   textur  = Textur des FERTIGEN Items – wir leihen sie uns aus
  // .color(0, ...) färbt die Textur grau ein, damit man unfertig und
  // fertig auseinanderhalten kann. Heller/dunkler: Farbwert ändern
  // (0xFFFFFF = unverändert, 0x606060 = sehr dunkel).
  const unfertig = (id, name, textur) => {
    event.create(id, 'create:sequenced_assembly')
      .displayName(name)
      .texture(textur)
      .color(0, 0x9A9A9A)
  }

  // --- AE2 (server_scripts/20_ae2/prozessoren.js) ---
  unfertig('incomplete_logic_processor',       'Unfertiger Logikprozessor',         'ae2:item/logic_processor')
  unfertig('incomplete_calculation_processor', 'Unfertiger Rechenprozessor',        'ae2:item/calculation_processor')
  unfertig('incomplete_engineering_processor', 'Unfertiger Konstruktionsprozessor', 'ae2:item/engineering_processor')

  // --- Mekanism (server_scripts/40_mekanism/kopplung.js) ---
  unfertig('incomplete_basic_control_circuit',    'Unfertiger Basis-Steuerschaltkreis',             'mekanism:item/basic_control_circuit')
  unfertig('incomplete_advanced_control_circuit', 'Unfertiger Fortgeschrittener Steuerschaltkreis', 'mekanism:item/advanced_control_circuit')
  unfertig('incomplete_elite_control_circuit',    'Unfertiger Elite-Steuerschaltkreis',             'mekanism:item/elite_control_circuit')
  unfertig('incomplete_ultimate_control_circuit', 'Unfertiger Ultimativer Steuerschaltkreis',       'mekanism:item/ultimate_control_circuit')
})
