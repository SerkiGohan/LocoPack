// ============================================================
// Vanilla-Natur ohne Rezept -> herstellbar mit Create
// Ort:  kubejs/server_scripts/60_vanilla/natur.js
// Neu laden im Spiel: /reload
//
// Grundidee: "Knochenmehl im Becken". Was in der Welt mit Knochenmehl
// wächst, wächst hier im Mixer. Der Block, auf dem es wächst (Grasblock,
// Setzling, Nylium ...), kommt als Zutat rein und wieder mit raus.
// Ein Becken mit Setzling + Knochenmehl + Wasser ist also eine Baumfarm.
//
//   Mixer (Becken)   : Bäume, Blumen, Gras, Pilze, Wasserpflanzen
//   Deployer         : Knochenmehl auf kleine Pflanze -> große Pflanze
//   Mühle            : Blätter -> Setzling (wie Blätter abbauen)
//   Lüfter           : Heimsuchen (Seelenfeuer), Waschen (Wasser)
//
// Damit nichts ungewollt passiert: Mehrere Rezepte passen nur dann zum
// selben Becken, wenn eins eine Teilmenge des anderen ist. Create nimmt
// dann immer das mit den MEISTEN Zutaten (z. B. Tulpe vor Mohn).
// Merkregel: In Create-Rezepten keine '#tag'-Texte, sonst hält KubeJS
// sie für Flüssigkeits-Tags (siehe 40_mekanism/kopplung.js).
// ============================================================

ServerEvents.recipes(event => {

  const C = event.recipes.create
  const KM = 'minecraft:bone_meal'
  const WASSER = n => Fluid.of('minecraft:water', n)
  const LAVA = n => Fluid.of('minecraft:lava', n)
  const id = name => 'kubejs:natur/' + name

  // ---------- 1) Bäume im Becken ------------------------------------------
  // Setzling + 2 Knochenmehl + 250 mB Wasser
  //   -> Setzling zurück + 3 Stämme + 2 Blätter (+ Extras)
  const baum = (name, setzling, ausgaben) => {
    C.mixing([setzling].concat(ausgaben), [setzling, KM, KM, WASSER(250)]).id(id('baum/' + name))
  }
  baum('oak',      'minecraft:oak_sapling',      ['3x minecraft:oak_log',      '2x minecraft:oak_leaves'])
  baum('spruce',   'minecraft:spruce_sapling',   ['3x minecraft:spruce_log',   '2x minecraft:spruce_leaves'])
  baum('birch',    'minecraft:birch_sapling',    ['3x minecraft:birch_log',    '2x minecraft:birch_leaves'])
  baum('jungle',   'minecraft:jungle_sapling',   ['3x minecraft:jungle_log',   '2x minecraft:jungle_leaves'])
  baum('acacia',   'minecraft:acacia_sapling',   ['3x minecraft:acacia_log',   '2x minecraft:acacia_leaves'])
  baum('dark_oak', 'minecraft:dark_oak_sapling', ['3x minecraft:dark_oak_log', '2x minecraft:dark_oak_leaves'])
  baum('cherry',   'minecraft:cherry_sapling',   ['3x minecraft:cherry_log',   '2x minecraft:cherry_leaves'])
  baum('mangrove', 'minecraft:mangrove_propagule',
    ['3x minecraft:mangrove_log', '2x minecraft:mangrove_leaves', '2x minecraft:mangrove_roots'])
  // Azaleen-Bäume haben Eichenstämme und hängende Wurzeln
  baum('azalea', 'minecraft:azalea',
    ['3x minecraft:oak_log', '2x minecraft:azalea_leaves', CreateItem.of('minecraft:hanging_roots', 0.5)])
  baum('flowering_azalea', 'minecraft:flowering_azalea',
    ['3x minecraft:oak_log', '2x minecraft:flowering_azalea_leaves', CreateItem.of('minecraft:hanging_roots', 0.5)])

  // Nether-"Bäume": Pilz + 2 Knochenmehl + 100 mB Lava
  C.mixing(
    ['minecraft:crimson_fungus', '3x minecraft:crimson_stem', '2x minecraft:nether_wart_block',
     CreateItem.of('minecraft:shroomlight', 0.2)],
    ['minecraft:crimson_fungus', KM, KM, LAVA(100)]
  ).id(id('baum/crimson'))
  C.mixing(
    ['minecraft:warped_fungus', '3x minecraft:warped_stem', '2x minecraft:warped_wart_block',
     CreateItem.of('minecraft:shroomlight', 0.2)],
    ['minecraft:warped_fungus', KM, KM, LAVA(100)]
  ).id(id('baum/warped'))

  // Riesenpilze: Pilz + 2 Knochenmehl + Wasser -> Pilzblöcke + Stiel
  C.mixing(
    ['minecraft:brown_mushroom', '3x minecraft:brown_mushroom_block', 'minecraft:mushroom_stem'],
    ['minecraft:brown_mushroom', KM, KM, WASSER(250)]
  ).id(id('baum/brown_mushroom'))
  C.mixing(
    ['minecraft:red_mushroom', '3x minecraft:red_mushroom_block', 'minecraft:mushroom_stem'],
    ['minecraft:red_mushroom', KM, KM, WASSER(250)]
  ).id(id('baum/red_mushroom'))

  // ---------- 2) Setzlinge aus Blättern (Mühle) ---------------------------
  // Wie Blätter abbauen: 10 % Setzling, 20 % Stock
  const setzling = (blatt, ergebnis) => {
    C.milling([CreateItem.of(ergebnis, 0.1), CreateItem.of('minecraft:stick', 0.2)], blatt)
      .id(id('setzling/' + ergebnis.split(':')[1]))
  }
  setzling('minecraft:oak_leaves',              'minecraft:oak_sapling')
  setzling('minecraft:spruce_leaves',           'minecraft:spruce_sapling')
  setzling('minecraft:birch_leaves',            'minecraft:birch_sapling')
  setzling('minecraft:jungle_leaves',           'minecraft:jungle_sapling')
  setzling('minecraft:acacia_leaves',           'minecraft:acacia_sapling')
  setzling('minecraft:dark_oak_leaves',         'minecraft:dark_oak_sapling')
  setzling('minecraft:cherry_leaves',           'minecraft:cherry_sapling')
  setzling('minecraft:mangrove_leaves',         'minecraft:mangrove_propagule')
  setzling('minecraft:azalea_leaves',           'minecraft:azalea')
  setzling('minecraft:flowering_azalea_leaves', 'minecraft:flowering_azalea')

  // Erste Azalee ohne Lush Cave: Eichensetzling auf Moos
  C.mixing('minecraft:azalea', ['minecraft:oak_sapling', 'minecraft:moss_block', KM]).id(id('azalea'))
  C.mixing('minecraft:flowering_azalea', ['minecraft:azalea', 'minecraft:pink_dye', KM]).id(id('flowering_azalea'))

  // ---------- 3) Gras, Farn, Blumen auf dem Grasblock ---------------------
  const GB = 'minecraft:grass_block'
  C.mixing([GB, '3x minecraft:short_grass'], [GB, KM]).id(id('short_grass'))
  C.mixing(['minecraft:podzol', '2x minecraft:fern'], ['minecraft:podzol', KM]).id(id('fern'))

  // Blume = Grasblock + Knochenmehl + Farbstoff(e)
  const blume = (ergebnis, farben) => {
    C.mixing([GB, ergebnis], [GB, KM].concat(farben)).id(id('blume/' + ergebnis.split(':')[1]))
  }
  blume('minecraft:dandelion',          ['minecraft:yellow_dye'])
  blume('minecraft:poppy',              ['minecraft:red_dye'])
  blume('minecraft:blue_orchid',        ['minecraft:light_blue_dye'])
  blume('minecraft:allium',             ['minecraft:magenta_dye'])
  blume('minecraft:azure_bluet',        ['minecraft:light_gray_dye'])
  blume('minecraft:cornflower',         ['minecraft:blue_dye'])
  blume('minecraft:lily_of_the_valley', ['minecraft:white_dye'])
  // Gänseblümchen: weiß-grau mit gelber Mitte
  blume('minecraft:oxeye_daisy',        ['minecraft:light_gray_dye', 'minecraft:yellow_dye'])
  // Tulpen: Farbe + grüner Farbstoff (der Stängel)
  blume('minecraft:red_tulip',          ['minecraft:red_dye',    'minecraft:green_dye'])
  blume('minecraft:orange_tulip',       ['minecraft:orange_dye', 'minecraft:green_dye'])
  blume('minecraft:white_tulip',        ['minecraft:white_dye',  'minecraft:green_dye'])
  blume('minecraft:pink_tulip',         ['minecraft:pink_dye',   'minecraft:green_dye'])
  // Blütenblätter: rosa + Kirschblätter, gibt 2
  C.mixing([GB, '2x minecraft:pink_petals'], [GB, KM, 'minecraft:pink_dye', 'minecraft:cherry_leaves'])
    .id(id('blume/pink_petals'))

  // Sporenblüte (Lush Cave): Moos + rosa + Leuchtbeeren
  C.mixing('minecraft:spore_blossom', ['minecraft:moss_block', 'minecraft:pink_dye', 'minecraft:glow_berries'])
    .id(id('spore_blossom'))

  // Schnüffler-Pflanzen: erst den Samen mischen, dann Knochenmehl (Deployer)
  C.mixing('minecraft:torchflower_seeds', ['minecraft:wheat_seeds', 'minecraft:orange_dye', 'minecraft:glowstone_dust'])
    .id(id('torchflower_seeds'))
  C.mixing('minecraft:pitcher_pod', ['minecraft:wheat_seeds', 'minecraft:cyan_dye', 'minecraft:purple_dye', 'minecraft:glowstone_dust'])
    .id(id('pitcher_pod'))

  // Wither-Rose: Mohn durch Seelenfeuer blasen (Lüfter + Seelenfeuer)
  C.haunting('minecraft:wither_rose', 'minecraft:poppy').id(id('wither_rose'))

  // ---------- 4) Deployer: Knochenmehl lässt Pflanzen wachsen --------------
  // Pflanze liegt auf Depot/Band, Deployer hält Knochenmehl.
  const wachsen = (von, zu) => {
    C.deploying(zu, [von, KM]).id(id('wachsen/' + zu.split(':')[1]))
  }
  wachsen('minecraft:short_grass',        'minecraft:tall_grass')
  wachsen('minecraft:fern',               'minecraft:large_fern')
  wachsen('minecraft:dandelion',          'minecraft:sunflower')
  wachsen('minecraft:allium',             'minecraft:lilac')
  wachsen('minecraft:poppy',              'minecraft:rose_bush')
  wachsen('minecraft:pink_tulip',         'minecraft:peony')
  wachsen('minecraft:small_dripleaf',     'minecraft:big_dripleaf')
  wachsen('minecraft:torchflower_seeds',  'minecraft:torchflower')
  wachsen('minecraft:pitcher_pod',        'minecraft:pitcher_plant')

  // ---------- 5) Wasser, Sumpf, Höhle -------------------------------------
  C.mixing(['minecraft:sand', '2x minecraft:seagrass'], ['minecraft:sand', KM, WASSER(250)]).id(id('seagrass'))
  C.mixing(['minecraft:sand', '2x minecraft:kelp'], ['minecraft:sand', KM, 'minecraft:seagrass', WASSER(250)]).id(id('kelp'))
  C.mixing(['minecraft:sand', 'minecraft:sea_pickle'], ['minecraft:sand', KM, 'minecraft:lime_dye', WASSER(250)]).id(id('sea_pickle'))
  C.mixing(['minecraft:mud', 'minecraft:lily_pad'], ['minecraft:mud', KM, WASSER(250)]).id(id('lily_pad'))
  C.mixing(['minecraft:clay', 'minecraft:small_dripleaf'], ['minecraft:clay', KM, WASSER(250)]).id(id('small_dripleaf'))
  C.mixing('minecraft:moss_block', ['minecraft:dirt', 'minecraft:green_dye', KM, WASSER(250)]).id(id('moss_block'))
  C.mixing(['minecraft:jungle_leaves', '2x minecraft:vine'], ['minecraft:jungle_leaves', KM]).id(id('vine'))
  C.mixing('2x minecraft:glow_lichen', ['minecraft:vine', 'minecraft:glowstone_dust']).id(id('glow_lichen'))

  // Kürbis: Kerne + Knochenmehl + Wasser, die Kerne bleiben (wie der Stängel)
  C.mixing(['minecraft:pumpkin_seeds', 'minecraft:pumpkin'], ['minecraft:pumpkin_seeds', KM, WASSER(250)]).id(id('pumpkin'))

  // Chorus: Chorusblüte auf Endstein
  C.mixing(['minecraft:chorus_flower', 'minecraft:end_stone', '2x minecraft:chorus_plant'],
    ['minecraft:chorus_flower', 'minecraft:end_stone', KM]).id(id('chorus_plant'))

  // ---------- 6) Nether-Bewuchs --------------------------------------------
  C.mixing(['minecraft:crimson_nylium', '2x minecraft:crimson_roots'], ['minecraft:crimson_nylium', KM]).id(id('crimson_roots'))
  C.mixing(['minecraft:warped_nylium', '2x minecraft:warped_roots', '2x minecraft:nether_sprouts'], ['minecraft:warped_nylium', KM])
    .id(id('warped_roots'))
  C.mixing(['minecraft:nether_wart_block', '3x minecraft:weeping_vines'], ['minecraft:nether_wart_block', KM, KM, LAVA(100)])
    .id(id('weeping_vines'))
  C.mixing(['minecraft:warped_wart_block', '3x minecraft:twisting_vines'], ['minecraft:warped_wart_block', KM, KM, LAVA(100)])
    .id(id('twisting_vines'))

  // ---------- 7) Froschlichter (beheizt) ----------------------------------
  // Frösche fressen Magmawürfel -> Magmacreme + Leuchtstein + Farbe
  const froschlicht = (ergebnis, farbe) => {
    C.mixing(ergebnis, ['minecraft:magma_cream', 'minecraft:glowstone_dust', farbe]).heated()
      .id(id(ergebnis.split(':')[1]))
  }
  froschlicht('minecraft:ochre_froglight',       'minecraft:yellow_dye')
  froschlicht('minecraft:verdant_froglight',     'minecraft:lime_dye')
  froschlicht('minecraft:pearlescent_froglight', 'minecraft:purple_dye')

  // ---------- 8) Amethyst-Knospen in Wasser wachsen lassen -----------------
  // Insgesamt 9 Scherben für einen Haufen. Der Brecher gibt höchstens 8
  // zurück, also keine Vermehrung.
  const S = 'minecraft:amethyst_shard'
  C.mixing('minecraft:small_amethyst_bud',  [S, S, WASSER(250)]).id(id('amethyst/small'))
  C.mixing('minecraft:medium_amethyst_bud', ['minecraft:small_amethyst_bud', S, S, WASSER(250)]).id(id('amethyst/medium'))
  C.mixing('minecraft:large_amethyst_bud',  ['minecraft:medium_amethyst_bud', S, S, WASSER(250)]).id(id('amethyst/large'))
  C.mixing('minecraft:amethyst_cluster',    ['minecraft:large_amethyst_bud', S, S, S, WASSER(250)]).id(id('amethyst/cluster'))

  // ---------- 9) Sculk mit flüssiger Erfahrung (Enchantment Industry) -------
  const XP = n => Fluid.of('create_enchantment_industry:experience', n)
  C.mixing('2x minecraft:sculk', ['minecraft:cobbled_deepslate', 'minecraft:black_dye', XP(100)]).id(id('sculk/sculk'))
  C.cutting('3x minecraft:sculk_vein', 'minecraft:sculk').id(id('sculk/vein'))
  C.mixing('minecraft:sculk_sensor', ['minecraft:sculk', 'minecraft:sculk', 'minecraft:redstone', 'minecraft:redstone', XP(250)])
    .id(id('sculk/sensor'))
  C.mixing('minecraft:sculk_shrieker', ['minecraft:sculk', 'minecraft:sculk', 'minecraft:bone_block', XP(250)])
    .id(id('sculk/shrieker'))
  C.mixing('minecraft:sculk_catalyst', ['minecraft:sculk', 'minecraft:sculk', 'minecraft:bone_block', 'minecraft:bone_block', XP(500)])
    .heated().id(id('sculk/catalyst'))
})
