// ============================================================
// Steam 'n' Rails: Locometal mit dem Gebläse färben
// Ort:  kubejs/server_scripts/35_railways/faerben.js
// Neu laden im Spiel: /reload
//
// Die Färbe-Katalysatoren von Create: Connected (und Farbflüssigkeit
// von Create: Dragons Plus vor dem Gebläse) nutzen Rezepte vom Typ
// "create_dragons_plus:coloring". Steam 'n' Rails färbt nur mit seiner
// eigenen Farbe im Mixer -> das Gebläse kannte Locometal nicht.
// Hier bekommt jede Locometal-Art für die 16 Vanilla-Farben ein
// Gebläse-Rezept (33 Arten x 16 = 528 Rezepte).
// Die Sonderfarben von Rails (Zinnober, Kiefergrün ...) gibt es nur als
// Rails-Farbe, dafür hat das Gebläse keinen Katalysator.
//
// Eingang ist jeweils die ganze Rails-Farbgruppe -> auch schon gefärbtes
// Locometal lässt sich umfärben, wie im Mixer.
// ============================================================

ServerEvents.recipes(event => {

  const FARBEN = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
    'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']

  // Rails-Farbgruppe (Tag railways:palettes/dye_groups/...) -> Ergebnis, {c} = Farbe
  const GRUPPEN = {
    boiler:                        '{c}_locometal_boiler',
    brass_wrapped_boiler:          '{c}_brass_wrapped_locometal_boiler',
    brass_wrapped_slashed:         '{c}_brass_wrapped_locometal',
    brass_wrapped_smokebox:        '{c}_wrapped_locometal_smokebox',   // heißt bei Rails wirklich so
    copper_wrapped_boiler:         '{c}_copper_wrapped_locometal_boiler',
    copper_wrapped_slashed:        '{c}_copper_wrapped_locometal',
    copper_wrapped_smokebox:       '{c}_copper_wrapped_locometal_smokebox',
    end_ladder:                    '{c}_locometal_end_ladder',
    flat_riveted:                  '{c}_flat_riveted_locometal',
    flat_slashed:                  '{c}_flat_slashed_locometal',
    flywheel:                      '{c}_locometal_flywheel',
    folding_door:                  '{c}_folding_locometal_door',
    four_pane_window:              '{c}_four_pane_locometal_window',
    hazard_stripes_chevron_black:  '{c}_hazard_stripes_chevron_on_black',
    hazard_stripes_chevron_white:  '{c}_hazard_stripes_chevron_on_white',
    hazard_stripes_diagonal_black: '{c}_hazard_stripes_diagonal_on_black',
    hazard_stripes_diagonal_white: '{c}_hazard_stripes_diagonal_on_white',
    hinged_door:                   '{c}_hinged_locometal_door',
    iron_wrapped_boiler:           '{c}_iron_wrapped_locometal_boiler',
    iron_wrapped_slashed:          '{c}_iron_wrapped_locometal',
    iron_wrapped_smokebox:         '{c}_iron_wrapped_locometal_smokebox',
    pillar:                        '{c}_locometal_pillar',
    plated:                        '{c}_plated_locometal',
    riveted:                       '{c}_riveted_locometal',
    round_pane_window:             '{c}_round_pane_locometal_window',
    rung_ladder:                   '{c}_locometal_rung_ladder',
    single_pane_window:            '{c}_single_pane_locometal_window',
    slashed:                       '{c}_slashed_locometal',
    sliding_door:                  '{c}_sliding_locometal_door',
    smokebox:                      '{c}_locometal_smokebox',
    trapdoor:                      '{c}_locometal_trapdoor',
    two_pane_window:               '{c}_two_pane_locometal_window',
    vent:                          '{c}_locometal_vent'
  }

  Object.keys(GRUPPEN).forEach(gruppe => {
    FARBEN.forEach(farbe => {
      const ergebnis = GRUPPEN[gruppe].replace('{c}', farbe)
      event.custom({
        type: 'create_dragons_plus:coloring',
        color: 'minecraft:' + farbe,
        ingredients: [{ tag: 'railways:palettes/dye_groups/' + gruppe }],
        results: [{ id: 'railways:' + ergebnis }]
      }).id('kubejs:railways/faerben/' + ergebnis)
    })
  })
})
