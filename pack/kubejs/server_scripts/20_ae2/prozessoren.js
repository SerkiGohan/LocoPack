// ============================================================
// AE2-Prozessoren über Create Sequenced Assembly
// Ort:  kubejs/server_scripts/20_ae2/prozessoren.js
// Neu laden im Spiel: /reload
// Die alten Inscriber-Rezepte werden in 99_removals.js entfernt.
// ============================================================

ServerEvents.recipes(event => {

  // Hilfsfunktion: baut einen Prozessor auf dem Fließband
  //   ergebnis   = fertiger Prozessor
  //   schaltung  = gedruckte Schaltung (kommt weiter aus dem Inscriber)
  //   zwischen   = Zwischenprodukt aus startup_scripts/items.js
  // Ablauf: Schaltung -> Deployer setzt Silizium auf -> Deployer
  //         setzt Redstone auf -> Presse drückt alles zusammen
  const prozessor = (ergebnis, schaltung, zwischen) => {
    event.recipes.create.sequenced_assembly(
      [ergebnis],
      schaltung,
      [
        event.recipes.create.deploying(zwischen, [zwischen, 'ae2:printed_silicon']),
        event.recipes.create.deploying(zwischen, [zwischen, 'minecraft:redstone']),
        event.recipes.create.pressing(zwischen, zwischen)
      ]
    ).transitionalItem(zwischen).loops(1)   // loops = wie oft der Ablauf wiederholt wird
  }

  prozessor('ae2:logic_processor',       'ae2:printed_logic_processor',       'kubejs:incomplete_logic_processor')
  prozessor('ae2:calculation_processor', 'ae2:printed_calculation_processor', 'kubejs:incomplete_calculation_processor')
  prozessor('ae2:engineering_processor', 'ae2:printed_engineering_processor', 'kubejs:incomplete_engineering_processor')
})
