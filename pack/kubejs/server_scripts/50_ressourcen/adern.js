// ============================================================
// Biomgebundene Ressourcen mit Create Ore Excavation
// Ort:  kubejs/server_scripts/50_ressourcen/adern.js
// Neu laden im Spiel: /reload  (neue Adern am besten in neuer Welt testen)
//
// Prinzip (Variante 1): Normale Erze gibt es überall in der Welt.
// UNENDLICHE Adern für Bohrmaschinen gibt es nur in passenden Regionen.
// -> Rohstoffe müssen per Zug/Luftschiff zwischen Regionen transportiert werden.
//
// Aufbau:
//   Teil 1: Regionen als eigene Biom-Tags   (kubejs:regionen/...)
//   Teil 2: Standard-Adern von Ore Excavation entfernen (Wasser bleibt)
//   Teil 3: Eigene Adern + Bohrrezepte, sortiert nach Region
// ============================================================


// ---------- Teil 1: Regionen ---------------------------------
// Jede Region ist ein Biom-Tag, der andere Tags/Biome zusammenfasst.
// Neue Biome (z. B. aus Terralith) landen automatisch drin, solange
// sie die Standard-Tags tragen.
ServerEvents.tags('worldgen/biome', event => {
  event.add('kubejs:regionen/berge',     ['#minecraft:is_mountain', '#minecraft:is_hill', '#minecraft:is_taiga'])
  event.add('kubejs:regionen/wueste',    ['#c:is_desert', '#minecraft:is_badlands', '#minecraft:is_savanna'])
  event.add('kubejs:regionen/meer',      ['#minecraft:is_ocean', '#minecraft:is_beach', '#minecraft:is_river'])
  event.add('kubejs:regionen/wald',      ['#minecraft:is_forest', '#c:is_plains'])
  event.add('kubejs:regionen/sakura',    ['minecraft:cherry_grove', '#c:is_flower_forest'])
  event.add('kubejs:regionen/schnee',    ['#c:is_snowy'])
  event.add('kubejs:regionen/dschungel', ['#minecraft:is_jungle', '#c:is_swamp'])
  event.add('kubejs:regionen/nether',    ['#minecraft:is_nether'])
  event.add('kubejs:regionen/oberwelt',  ['#minecraft:is_overworld'])
})


ServerEvents.recipes(event => {

  // ---------- Teil 2: Standard-Adern entfernen -----------------
  // Wasser bleibt überall verfügbar, alles andere ersetzen wir.
  event.remove({ type: 'createoreexcavation:vein',       not: { id: 'createoreexcavation:ore_vein_type/water' } })
  event.remove({ type: 'createoreexcavation:extracting', not: { id: 'createoreexcavation:extractor/water' } })
  event.remove({ type: 'createoreexcavation:drilling' })


  // ---------- Häufigkeit ---------------------------------------
  // spacing    = Rastergröße in Chunks: pro Raster-Feld höchstens EINE Ader
  //              dieses Typs (kleiner = häufiger)
  // separation = Mindestabstand in Chunks, muss KLEINER als spacing sein
  // Zum Vergleich: Ore-Excavation-Standard ist 128 / 8 (sehr selten).
  // Hier einfach die Zahlen ändern und /reload – gilt für alle Adern der Stufe.
  const HAEUFIGKEIT = {
    haeufig: { spacing: 16, separation: 4 },
    normal:  { spacing: 24, separation: 6 },
    selten:  { spacing: 48, separation: 12 }
  }


  // ---------- Hilfsfunktionen ----------------------------------
  // Aus dem Namen eine feste Zufallszahl (salt) machen, damit jede Ader
  // ihr eigenes Verteilungsmuster in der Welt hat.
  const salt = text => {
    let h = 7
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0
    return Math.abs(h)
  }

  // Eine Ader registrieren (wo sie vorkommt, wie häufig, wie ergiebig)
  //   name   = kurzer Name, wird Teil der ID (kubejs:adern/vein_<name>)
  //   titel  = Anzeigename im Ore Vein Finder
  //   region = Name aus Teil 1 (berge, wueste, ...)
  //   icon   = Item, das im Vein Finder angezeigt wird
  //   stufe  = 'haeufig' | 'normal' | 'selten'  (siehe HAEUFIGKEIT oben)
  const ader = (name, titel, region, icon, stufe) => {
    const h = HAEUFIGKEIT[stufe]
    event.custom({
      type: 'createoreexcavation:vein',
      name: JSON.stringify({ text: titel }),
      icon: { id: icon, count: 1 },
      biomeWhitelist: 'kubejs:regionen/' + region,
      placement: { salt: salt(name), separation: h.separation, spacing: h.spacing },
      amountMultiplierMin: 10.0,
      amountMultiplierMax: 30.0,
      finite: 'default',
      priority: 0
    }).id('kubejs:adern/vein_' + name)
  }

  // Feste Ader: Ader + Bohrrezept (Drilling Machine)
  //   ticks  = Zeit pro Abbau (600 Ticks = 30 Sekunden)
  //   stress = benötigte Rotationskraft
  const erz = (name, titel, region, stufe, ausgabe, ticks, stress) => {
    ader(name, titel, region, ausgabe, stufe)
    event.custom({
      type: 'createoreexcavation:drilling',
      drill: { tag: 'createoreexcavation:drills' },
      output: [{ id: ausgabe }],
      priority: 0,
      stress: stress,
      ticks: ticks,
      veinId: 'kubejs:adern/vein_' + name
    }).id('kubejs:adern/drilling_' + name)
  }

  // Flüssige Ader: Ader + Extraktionsrezept (Fluid Extractor)
  //   menge = mB pro Vorgang
  const fluessig = (name, titel, region, stufe, fluid, eimer, menge, ticks, stress) => {
    ader(name, titel, region, eimer, stufe)
    event.custom({
      type: 'createoreexcavation:extracting',
      drill: { tag: 'createoreexcavation:drills' },
      output: { id: fluid, amount: menge },
      priority: 0,
      stress: stress,
      ticks: ticks,
      veinId: 'kubejs:adern/vein_' + name
    }).id('kubejs:adern/extracting_' + name)
  }


  // ---------- Teil 3: Adern nach Region ------------------------
  //      name         Anzeigename               Region       Häufigkeit Ausgabe                        Ticks  Stress

  // Berge / Taiga
  erz('iron',          'Eisen-Ader',             'berge',     'haeufig', 'minecraft:raw_iron',           600,  256)
  erz('coal',          'Kohle-Ader',             'berge',     'haeufig', 'minecraft:coal',               400,  256)
  erz('osmium',        'Osmium-Ader',            'berge',     'normal',  'mekanism:raw_osmium',          600,  256)

  // Wüste / Badlands / Savanne
  erz('gold',          'Gold-Ader',              'wueste',    'normal',  'minecraft:raw_gold',           800,  256)
  erz('copper',        'Kupfer-Ader',            'wueste',    'haeufig', 'minecraft:raw_copper',         500,  256)
  erz('uranium',       'Uran-Ader',              'wueste',    'selten',  'mekanism:raw_uranium',        1000,  512)
  fluessig('oil',      'Rohöl-Quelle',           'wueste',    'normal',  'createdieselgenerators:crude_oil',
                                                                         'createdieselgenerators:crude_oil_bucket', 500, 40, 512)

  // Ozean / Strand / Fluss
  erz('tin',           'Zinn-Ader',              'meer',      'normal',  'mekanism:raw_tin',             600,  256)
  erz('lead',          'Blei-Ader',              'meer',      'normal',  'mekanism:raw_lead',            600,  256)
  erz('lapis',         'Lapis-Ader',             'meer',      'normal',  'minecraft:lapis_lazuli',       600,  256)

  // Wald / Ebene  (Zink früh und häufig, weil Messing früh gebraucht wird)
  erz('zinc',          'Zink-Ader',              'wald',      'haeufig', 'create:raw_zinc',              500,  256)

  // Sakura / Blumenwald
  erz('certus',        'Certus-Quarz-Ader',      'sakura',    'normal',  'ae2:certus_quartz_crystal',    800,  512)

  // Schnee / Eis
  erz('diamond',       'Diamant-Ader',           'schnee',    'selten',  'minecraft:diamond',           1600, 1024)
  erz('fluorite',      'Fluorit-Ader',           'schnee',    'normal',  'mekanism:fluorite_gem',        800,  512)
  erz('emerald',       'Smaragd-Ader',           'schnee',    'selten',  'minecraft:emerald',           1600, 1024)

  // Dschungel / Sumpf
  erz('redstone',      'Redstone-Ader',          'dschungel', 'haeufig', 'minecraft:redstone',           400,  256)
  erz('uraninite',     'Uraninit-Ader',          'dschungel', 'selten',  'powah:uraninite',             1000,  512)

  // Nether
  erz('quartz',        'Netherquarz-Ader',       'nether',    'normal',  'minecraft:quartz',             400,  256)
  erz('glowstone',     'Glowstone-Ader',         'nether',    'normal',  'minecraft:glowstone_dust',     400,  256)
  erz('debris',        'Antiker-Schutt-Ader',    'nether',    'selten',  'minecraft:ancient_debris',    3200, 2048)

  // Überall in der Oberwelt: vergrabene Meteoriten (ersetzt die AE2-Meteoriten,
  // siehe 20_ae2/meteoriten.js)
  erz('skystone',      'Meteoritengestein',      'oberwelt',  'selten',  'ae2:sky_stone_block',         1600, 1024)
})
