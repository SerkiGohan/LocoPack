// ============================================================
// Papier aus Holzspänen (Ersatz für das Mekanism-Rezept)
// Ort:  kubejs/server_scripts/50_ressourcen/papier.js
// Neu laden im Spiel: /reload
//
// Mekanism hatte "3x #c:dusts/wood in einer Reihe -> 6 Papier"
// (mekanism:paper). Seit Mekanism raus ist (2026-12-09), fehlt es.
// Create: Diesel Generators trägt seine Wood Chips in denselben Tag
// c:dusts/wood ein -> hier dasselbe Rezept wie im Original.
// ============================================================

ServerEvents.recipes(event => {

  // 3 Wood Chips nebeneinander -> 6 Papier
  event.shaped('6x minecraft:paper', [
    'AAA'
  ], {
    A: '#c:dusts/wood'
  }).id('kubejs:ressourcen/papier_aus_holzspaenen')
})
