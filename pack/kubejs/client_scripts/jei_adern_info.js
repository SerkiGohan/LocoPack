// ============================================================
// JEI-Infotexte: Wo gibt es welche unendliche Ader?
// Ort:  kubejs/client_scripts/jei_adern_info.js
// Neu laden: Neustart (oder F3 + T)
//
// In JEI ein Item anklicken (z. B. Rohes Osmium) -> Reiter "Information"
//
// WICHTIG: Diese Tabelle ist eine Kopie der Verteilung aus
// server_scripts/50_ressourcen/adern.js. Wenn du dort eine Ader
// verschiebst, hier die gleiche Zeile mit anpassen.
// ============================================================

// Region -> Beschreibung, wie sie im Infotext erscheint
const REGIONEN = {
  berge:     'Berge, Hügel, Taiga',
  wueste:    'Wüste, Badlands, Savanne',
  meer:      'Ozean, Strand, Fluss',
  wald:      'Wald, Ebene',
  sakura:    'Kirschhain, Blumenwald',
  schnee:    'Verschneite Biome',
  dschungel: 'Dschungel, Sumpf',
  nether:    'Nether',
  oberwelt:  'Überall in der Oberwelt (vergrabene Meteoriten)'
}

// Häufigkeit -> verständlicher Text
const HAEUFIG_TEXT = {
  haeufig: 'häufig',
  normal:  'normal',
  selten:  'selten'
}

// Item -> [Region, Häufigkeit]   (gleiche Reihenfolge wie in adern.js)
const ADERN = {
  'minecraft:raw_iron':          ['berge',     'haeufig'],
  'minecraft:coal':              ['berge',     'haeufig'],
  'mekanism:raw_osmium':         ['berge',     'normal'],

  'minecraft:raw_gold':          ['wueste',    'normal'],
  'minecraft:raw_copper':        ['wueste',    'haeufig'],
  'mekanism:raw_uranium':        ['wueste',    'selten'],

  'mekanism:raw_tin':            ['meer',      'normal'],
  'mekanism:raw_lead':           ['meer',      'normal'],
  'minecraft:lapis_lazuli':      ['meer',      'normal'],

  'create:raw_zinc':             ['wald',      'haeufig'],

  'ae2:certus_quartz_crystal':   ['sakura',    'normal'],

  'minecraft:diamond':           ['schnee',    'selten'],
  'mekanism:fluorite_gem':       ['schnee',    'normal'],
  'minecraft:emerald':           ['schnee',    'selten'],

  'minecraft:redstone':          ['dschungel', 'haeufig'],
  'powah:uraninite':             ['dschungel', 'selten'],

  'minecraft:quartz':            ['nether',    'normal'],
  'minecraft:glowstone_dust':    ['nether',    'normal'],
  'minecraft:ancient_debris':    ['nether',    'selten'],

  'ae2:sky_stone_block':         ['oberwelt',  'selten']
}

// Flüssigkeiten -> [Region, Häufigkeit]
const QUELLEN = {
  'createdieselgenerators:crude_oil': ['wueste', 'normal']
}

// Hilfsfunktion: baut die Textzeilen für einen Eintrag
const infoText = (region, haeufigkeit, maschine) => [
  'Unendliche Ader (Create Ore Excavation)',
  'Region: ' + REGIONEN[region],
  'Häufigkeit: ' + HAEUFIG_TEXT[haeufigkeit],
  'Abbau mit: ' + maschine,
  'Tipp: Ore Vein Finder zum Aufspüren, Nature\'s Compass zum Finden des Bioms.'
]

RecipeViewerEvents.addInformation('item', event => {
  Object.keys(ADERN).forEach(item => {
    const eintrag = ADERN[item]          // [Region, Häufigkeit]
    event.add(item, infoText(eintrag[0], eintrag[1], 'Drilling Machine'))
  })
})

RecipeViewerEvents.addInformation('fluid', event => {
  Object.keys(QUELLEN).forEach(fluid => {
    const eintrag = QUELLEN[fluid]       // [Region, Häufigkeit]
    event.add(fluid, infoText(eintrag[0], eintrag[1], 'Fluid Extractor'))
  })
})
