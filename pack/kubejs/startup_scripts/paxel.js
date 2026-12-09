// ============================================================
// Stahl-Paxel (Ersatz für die Mekanism-Paxels)
// Ort:  kubejs/startup_scripts/paxel.js
// Achtung: Änderungen hier brauchen einen kompletten Neustart.
//
// Benutzt die Paxel-Klasse von Simplest Paxels -> kann alles, was
// die anderen Paxels können (Spitzhacke + Axt + Schaufel, Entrinden,
// Trampelpfad). Nur die Werkzeugstufe "Stahl" kommt von uns.
// Rezept: server_scripts/50_ressourcen/paxel.js
// Textur: umgefärbte Eisen-Paxel-Textur von Simplest Paxels (MIT).
// ============================================================

const PaxelItem      = Java.loadClass('net.teamsolar.simple_paxels.item.custom.PaxelItem')
const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
const Tiers          = Java.loadClass('net.minecraft.world.item.Tiers')
const ItemProperties = Java.loadClass('net.minecraft.world.item.Item$Properties')

// Zum Vergleich:  Eisen  250 Nutzungen, Tempo 6, Schaden +2, Verzauberbarkeit 14
//                 Diamant 1561 Nutzungen, Tempo 8, Schaden +3, Verzauberbarkeit 10
const STAHL = new MutableToolTier(Tiers.IRON)
STAHL.setUses(800)
STAHL.setSpeed(7.0)
STAHL.setAttackDamageBonus(2.5)
STAHL.setEnchantmentValue(12)
STAHL.setRepairIngredient(Ingredient.of('#c:ingots/steel'))
// Abbaustufe wie Eisen (Diamant ja, Obsidian/Netherit nein)
STAHL.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_iron_tool')

StartupEvents.registry('item', event => {
  // Haltbarkeit 1,5x wie bei den anderen Paxels (Eisen-Paxel: 375)
  //   6.5 = Angriffsschaden, -3.1 = Angriffstempo (wie Simplest Paxels)
  event.createCustom('steel_paxel', () =>
    new PaxelItem(STAHL, 6.5, -3.1, new ItemProperties().durability(1200)))
})
