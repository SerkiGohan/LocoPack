// ============================================================
// Spawn-Eier über Create (überhitzter Mixer)
// Ort:  kubejs/server_scripts/60_vanilla/spawn_eier.js
// Neu laden im Spiel: /reload
//
// Rezept:  Ei + typische Drops des Mobs + 250 mB flüssige Erfahrung
//          im Becken über einem ÜBERHITZTEN Lohenbrenner (Blaze Cake)
//
// Bewusst NICHT dabei (Bosse ohne Kampf / Weltzerstörer):
//   Enderdrache, Wither, Warden, Großer Wächter
//
// Wenn sich zwei Rezepte überschneiden (z. B. Zombie = Fleisch,
// Wüstenzombie = Fleisch + Sand), nimmt Create das mit den meisten
// Zutaten. Den Mixer also immer nur mit EINER Sorte befüllen.
// ============================================================

ServerEvents.recipes(event => {

  const XP = Fluid.of('create_enchantment_industry:experience', 250)

  // Mob -> Zutaten (zusätzlich zum Ei)
  const EIER = {
    allay:             ['minecraft:amethyst_shard', 'minecraft:light_blue_dye'],
    armadillo:         ['minecraft:armadillo_scute'],
    axolotl:           ['minecraft:tropical_fish', 'minecraft:pink_dye'],
    bat:               ['minecraft:phantom_membrane', 'minecraft:black_dye'],
    bee:               ['minecraft:honeycomb'],
    blaze:             ['minecraft:blaze_rod'],
    bogged:            ['minecraft:bone', 'minecraft:red_mushroom'],
    breeze:            ['minecraft:breeze_rod'],
    camel:             ['minecraft:cactus', 'minecraft:sand'],
    cat:               ['minecraft:cod', 'minecraft:string'],
    cave_spider:       ['minecraft:spider_eye', 'minecraft:fermented_spider_eye'],
    chicken:           ['minecraft:feather'],
    cod:               ['minecraft:cod'],
    cow:               ['minecraft:leather', 'minecraft:beef'],
    creeper:           ['minecraft:gunpowder'],
    dolphin:           ['minecraft:cod', 'minecraft:kelp'],
    donkey:            ['minecraft:leather', 'minecraft:chest'],
    drowned:           ['minecraft:rotten_flesh', 'minecraft:copper_ingot'],
    enderman:          ['minecraft:ender_pearl'],
    endermite:         ['minecraft:ender_pearl', 'minecraft:end_stone'],
    evoker:            ['minecraft:emerald', 'minecraft:book'],
    fox:               ['minecraft:sweet_berries'],
    frog:              ['minecraft:slime_ball', 'minecraft:lily_pad'],
    ghast:             ['minecraft:ghast_tear'],
    glow_squid:        ['minecraft:glow_ink_sac'],
    goat:              ['minecraft:leather', 'minecraft:wheat'],
    guardian:          ['minecraft:prismarine_shard', 'minecraft:prismarine_crystals'],
    hoglin:            ['minecraft:porkchop', 'minecraft:crimson_fungus'],
    horse:             ['minecraft:leather', 'minecraft:golden_carrot'],
    husk:              ['minecraft:rotten_flesh', 'minecraft:sand'],
    iron_golem:        ['minecraft:iron_block', 'minecraft:poppy'],
    llama:             ['minecraft:leather', 'minecraft:white_wool'],
    magma_cube:        ['minecraft:magma_cream'],
    mooshroom:         ['minecraft:leather', 'minecraft:beef', 'minecraft:red_mushroom'],
    mule:              ['minecraft:leather', 'minecraft:chest', 'minecraft:golden_carrot'],
    ocelot:            ['minecraft:cod', 'minecraft:cocoa_beans'],
    panda:             ['minecraft:bamboo'],
    parrot:            ['minecraft:feather', 'minecraft:melon_seeds'],
    phantom:           ['minecraft:phantom_membrane'],
    pig:               ['minecraft:porkchop'],
    piglin:            ['minecraft:gold_ingot'],
    piglin_brute:      ['minecraft:gold_ingot', 'minecraft:golden_axe'],
    pillager:          ['minecraft:crossbow'],
    polar_bear:        ['minecraft:salmon', 'minecraft:snow_block'],
    pufferfish:        ['minecraft:pufferfish'],
    rabbit:            ['minecraft:rabbit_hide'],
    ravager:           ['minecraft:leather', 'minecraft:iron_block'],
    salmon:            ['minecraft:salmon'],
    sheep:             ['minecraft:white_wool', 'minecraft:mutton'],
    shulker:           ['minecraft:shulker_shell'],
    silverfish:        ['minecraft:infested_stone'],
    skeleton:          ['minecraft:bone', 'minecraft:arrow'],
    skeleton_horse:    ['minecraft:bone', 'minecraft:leather'],
    slime:             ['minecraft:slime_ball'],
    sniffer:           ['minecraft:torchflower_seeds', 'minecraft:pitcher_pod'],
    snow_golem:        ['minecraft:snow_block', 'minecraft:carved_pumpkin'],
    spider:            ['minecraft:spider_eye', 'minecraft:string'],
    squid:             ['minecraft:ink_sac'],
    stray:             ['minecraft:bone', 'minecraft:packed_ice'],
    strider:           ['minecraft:warped_fungus', 'minecraft:magma_cream'],
    tadpole:           ['minecraft:slime_ball', 'minecraft:seagrass'],
    trader_llama:      ['minecraft:leather', 'minecraft:white_wool', 'minecraft:emerald'],
    tropical_fish:     ['minecraft:tropical_fish'],
    turtle:            ['minecraft:turtle_scute', 'minecraft:seagrass'],
    vex:               ['minecraft:iron_sword', 'minecraft:phantom_membrane'],
    villager:          ['minecraft:emerald', 'minecraft:bread'],
    vindicator:        ['minecraft:iron_axe'],
    wandering_trader:  ['minecraft:emerald', 'minecraft:leather'],
    witch:             ['minecraft:glass_bottle', 'minecraft:glowstone_dust'],
    wither_skeleton:   ['minecraft:bone', 'minecraft:coal'],
    wolf:              ['minecraft:bone', 'minecraft:beef'],
    zoglin:            ['minecraft:porkchop', 'minecraft:rotten_flesh'],
    zombie:            ['minecraft:rotten_flesh'],
    zombie_horse:      ['minecraft:rotten_flesh', 'minecraft:leather'],
    zombie_villager:   ['minecraft:rotten_flesh', 'minecraft:emerald'],
    zombified_piglin:  ['minecraft:rotten_flesh', 'minecraft:gold_nugget']
  }

  Object.keys(EIER).forEach(mob => {
    event.recipes.create.mixing(
      `minecraft:${mob}_spawn_egg`,
      ['minecraft:egg'].concat(EIER[mob], [XP])
    ).superheated().id(`kubejs:spawn_ei/${mob}`)
  })
})
