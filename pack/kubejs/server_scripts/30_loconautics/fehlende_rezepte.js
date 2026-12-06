// ============================================================
// Loconautics: Rezepte, die durch experimentelle Schalter fehlen
// Ort:  kubejs/server_scripts/30_loconautics/fehlende_rezepte.js
// Neu laden im Spiel: /reload
//
// Fehler in Loconautics 0.1.3BETA: Das Rezept der Industrial Iron Rod
// hängt am Experimentier-Schalter "industrialFluids" (bei uns AUS,
// config/loconautics-experimental.toml). Die Stange wird aber auch für
// normale Teile gebraucht -> ohne sie gibt es kein Locomotive Valve,
// kein Steel Cable und keine Valve Gear (Boilerworks).
// Hier dasselbe Rezept wie im Original, nur ohne Bedingung.
//
// Wenn eine spätere Loconautics-Version das behebt: Datei löschen.
// Wird industrialFluids eingeschaltet, gibt es das Rezept doppelt –
// unschädlich, aber dann kann die Datei ebenfalls weg.
// ============================================================

ServerEvents.recipes(event => {

  // 3 Industrial Iron Sheets untereinander -> 6 Industrial Iron Rods
  event.shaped('6x loconautics:industrial_iron_rod', [
    'A',
    'A',
    'A'
  ], {
    A: 'loconautics:industrial_iron_sheet'
  }).id('kubejs:loconautics/industrial_iron_rod')
})
