#!/usr/bin/env bash
# Baut LocoPack-Sync.zip: eine fast leere Prism-Instanz für Freunde.
# Beim ersten Start lädt packwiz-installer alles herunter, danach nur noch Änderungen.
set -euo pipefail
cd "$(dirname "$0")"

REPO=${REPO:-SerkiGohan/LocoPack}
URL="https://raw.githubusercontent.com/$REPO/main/pack/pack.toml"
MC=$(sed -n 's/^minecraft = "\(.*\)"/\1/p' pack/pack.toml)
NEO=$(sed -n 's/^neoforge = "\(.*\)"/\1/p' pack/pack.toml)
BOOT=https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest/download/packwiz-installer-bootstrap.jar

out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
d="$out/LocoPack"
mkdir -p "$d/minecraft"
curl -fsSL -o "$d/minecraft/packwiz-installer-bootstrap.jar" "$BOOT"

cat > "$d/instance.cfg" <<EOF
InstanceType=OneSix
name=LocoPack
iconKey=default
OverrideCommands=true
PreLaunchCommand="\$INST_JAVA" -jar packwiz-installer-bootstrap.jar $URL
OverrideMemory=true
MinMemAlloc=4096
MaxMemAlloc=8192
EOF

cat > "$d/mmc-pack.json" <<EOF
{
    "components": [
        { "important": true, "uid": "net.minecraft", "version": "$MC" },
        { "uid": "net.neoforged", "version": "$NEO" }
    ],
    "formatVersion": 1
}
EOF

rm -f LocoPack-Sync.zip
python3 -I -m zipfile -c LocoPack-Sync.zip "$d"
echo "Fertig: $(pwd)/LocoPack-Sync.zip  (Pack-URL: $URL)"
