// ============================================================
// Rohöl nur in der Wüsten-Region
// Ort:  kubejs/server_scripts/50_ressourcen/oel.js
// Gilt für NEUE Chunks (Ölvorkommen werden pro Chunk festgelegt).
//
// Zwei Ölquellen im Pack:
//  1) Create Ore Excavation: unendliche Rohöl-Quelle in der Wüsten-Region
//     (steht in adern.js)
//  2) Create Diesel Generators: Pumpjacks auf Öl-Chunks (endliche Vorräte)
//     -> hier sperren wir alle anderen Regionen für Pumpjack-Öl.
// Ergebnis: Öl gibt es nur in Wüste / Badlands / Savanne -> Tankzüge!
// ============================================================

ServerEvents.tags('worldgen/biome', event => {
  // Diesel Generators: Biome in diesem Tag bekommen KEIN Öl
  event.add('createdieselgenerators:deny_oil_biomes', [
    '#kubejs:regionen/berge',
    '#kubejs:regionen/meer',
    '#kubejs:regionen/wald',
    '#kubejs:regionen/sakura',
    '#kubejs:regionen/schnee',
    '#kubejs:regionen/dschungel'
  ])
})
