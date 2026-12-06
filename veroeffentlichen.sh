#!/usr/bin/env bash
# Instanz -> pack/ -> GitHub. Danach bekommen die Freunde das Update beim nächsten Spielstart.
#   ./veroeffentlichen.sh                   mit automatischer Commit-Nachricht
#   ./veroeffentlichen.sh "Neue Rezepte"    mit eigener Nachricht
#   INST=LocoPack-E7-Test ./veroeffentlichen.sh
set -euo pipefail
cd "$(dirname "$0")"

./pack-sync.py

# Jede Pack-Datei muss ins Repo, sonst bricht der Installer bei den Freunden mit 404 ab
ign=$(git ls-files --others --ignored --exclude-standard -- pack)
[ -z "$ign" ] || { echo "ABBRUCH: Diese Dateien würde git ignorieren:"; echo "$ign"; exit 1; }

if git diff --quiet -- pack && [ -z "$(git ls-files --others --exclude-standard -- pack)" ]; then
  echo "Nichts geändert – nichts zu veröffentlichen."
  exit 0
fi

echo
echo "Änderungen:"
git add -A pack
git diff --cached --stat -- pack | tail -25
echo

ver=$(sed -n 's/^version = "\(.*\)"/\1/p' pack/pack.toml)
msg="Pack ${ver}${1:+: $1}"
read -rp "Als \"$msg\" veröffentlichen? [j/N] " ok
[[ "$ok" == [jJyY]* ]] || { git reset -q -- pack; echo "Abgebrochen."; exit 1; }

git commit -qm "$msg"
git push -q
echo "Veröffentlicht: $msg"
echo "(GitHub braucht bis zu 5 Minuten, bis die neue Version überall ankommt.)"
