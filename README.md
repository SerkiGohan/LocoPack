# LocoPack Synchronizer

Das LocoPack als [packwiz](https://packwiz.infra.link)-Pack. Freunde installieren es einmal
(`ANLEITUNG-FREUNDE.md`), danach holt Prism bei jedem Start automatisch die Änderungen.

| Datei | Aufgabe |
|---|---|
| `pack-sync.py` | Prism-Instanz `LocoPack-E7` → `pack/` (Mods von Modrinth/CurseForge, Configs, KubeJS, Shader) |
| `veroeffentlichen.sh` | `pack-sync.py` + Commit + Push zu GitHub |
| `instanz-bauen.sh` | baut `LocoPack-Sync.zip` (Prism-Instanz mit Pre-Launch-Updater) für Freunde |
| `pack/` | das packwiz-Pack, wird komplett von `pack-sync.py` erzeugt (nicht von Hand ändern) |

## Ablauf

1. In Prism an `LocoPack-E7` arbeiten (Mods, KubeJS, Configs), testen.
2. `./veroeffentlichen.sh "Kurze Beschreibung"`
3. Freunde starten neu → Update.
4. Eigener Server (Proxmox CT 100) holt das Pack bei jedem Start/Aufwecken selbst
   (`/opt/locopack/server-tools/pack-update.sh`, Log `logs/pack-update.log`, nur `side = server/both`).
   Server-Extras außerhalb des Packs (BlueMap, Baum-Mods) bleiben dabei unangetastet.
   Der Server des Freundes läuft weiter über `~/locopack-server/paket-bauen.sh`.

Nach dem Veröffentlichen liefert GitHub bis zu ~10 Minuten teils noch alte Dateien aus.
Startet ein Freund genau dann, kann der Installer mit „index file hash is invalid“ abbrechen –
einfach ein paar Minuten später nochmal starten.

## Regeln in `pack-sync.py`

- `CLIENT_ONLY`: Mods mit `side = "client"` (gleiche Liste wie `paket-bauen.sh`).
- `NO_REDISTRIBUTE`: Jars ohne Download-Quelle und ohne Weitergabe-Erlaubnis → nicht im Pack (Voxy).
- `EXCLUDE`: Dateien, die nie mitkommen (PC-spezifisch, Caches, Backups).
- `PRESERVE`: Dateien, die nur beim ersten Installieren kommen und danach dem Spieler gehören
  (Client-Configs, Shader-Einstellungen).
- Mods ohne Modrinth/CurseForge-Quelle (z.B. `locopacktweaks`) liegen als Jar in `pack/mods/`.
- CurseForge-Mods, die automatische Downloads sperren (High Seas), muss jeder Freund einmal
  von Hand laden – der Installer sagt wo.

## Lokal testen (ohne GitHub)

    (cd pack && ~/go/bin/packwiz serve --port 8089)
    # in einem leeren Ordner:
    java -jar packwiz-installer-bootstrap.jar -g -s client http://localhost:8089/pack.toml
