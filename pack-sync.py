#!/usr/bin/env python3
"""
LocoPack: Prism-Instanz -> packwiz-Pack (Ordner pack/).

    ./pack-sync.py                 Instanz LocoPack-E7
    INST=LocoPack-E7-Test ./pack-sync.py

Mods:
  1. Gibt es die Datei (gleicher Hash) auf Modrinth -> Download von Modrinth.
  2. Sonst Prism-Metadaten (mods/.index) -> Download über CurseForge.
  3. Sonst `packwiz curseforge detect`, und was dann noch übrig ist,
     wird als Datei mit ausgeliefert (liegt dann im GitHub-Repo).
Configs, KubeJS, defaultconfigs und das LocoPack-Photon kommen mit.
Persönliche Client-Einstellungen werden nur beim ersten Installieren
mitgegeben (preserve) und danach nie überschrieben.
"""
import fnmatch
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PACK = ROOT / "pack"
INST = Path.home() / ".local/share/PrismLauncher/instances" / os.environ.get("INST", "LocoPack-E7")
MC = INST / "minecraft"
UA = {"User-Agent": "locopack-pack-sync/1.0", "Content-Type": "application/json"}
os.environ["PATH"] = f"{Path.home()}/go/bin:" + os.environ["PATH"]

# Reine Client-Mods (wie in locopack-server/paket-bauen.sh)
CLIENT_ONLY = [
    "sodium-*", "reeses-sodium-options-*", "sodiumdynamiclights-*", "create-dyn-light-*",
    "iris-*", "voxy-0.*", "advanced-xray-*", "better_modlist-*", "Controlling-*",
    "MouseTweaks-*", "Searchables-*",
]

# Jars ohne Download-Quelle, die nicht in ein öffentliches Repo dürfen
# (All Rights Reserved bzw. interner Build). Fehlen bei den Freunden einfach.
#   OpenSignals-*: interner 1.21.1-Build, darf nie weitergegeben werden.
NO_REDISTRIBUTE = ["voxy-0.*", "OpenSignals-*"]

# Ordner/Dateien, die überhaupt synchronisiert werden (relativ zu minecraft/)
SYNC_DIRS = ["config", "kubejs", "defaultconfigs"]
SYNC_FILES = ["shaderpacks/photon_v1.4_LocoPack.zip"]

# Nie mitliefern (PC-spezifisch, Caches, Backups)
EXCLUDE = [
    "*/.gitignore", "*.bak", "*.vorher", "*.old", "*.log", "*.lock",
    "kubejs/probe/*", "kubejs/cache/*",
    "config/sodium-options.json", "config/sodium-fingerprint.json",
    "config/iris.properties", "config/voxy-config.json", "config/voxyworldgenv2.json",
    "config/loconautics-seen-hints.txt", "config/xaero/*", "config/xaerohud.txt",
    "config/xaeropatreon.txt", "config/xray/*", "config/spark/*", "config/chunky/*",
    "config/quark_emotes/*", "config/voicechat/voicechat-client.properties",
    "config/voicechat/username-cache.json", "config/voicechat/player-volumes.properties",
    "config/jei/world/*",  # JEI-Lesezeichen/Suchverlauf je Welt/Server (enthält Server-Adressen)
    "config/createthrusters/*", "config/gadgetsngizmos/*",  # Gizmos: Lua-Arbeitsbereiche, Tutorials je Welt/Spieler (UUIDs)
]

# Nur beim ersten Installieren, danach gehören sie dem Spieler
PRESERVE = [
    "*-client.toml", "*client*.toml", "*-client.snbt", "*client*.json", "*client*.properties",
    "config/MouseTweaks.cfg", "config/jei/*", "config/jade/*", "config/fabric/*",
    "config/vss-client-config.yaml", "config/ftbquests/client*", "kubejs/config/client.json",
    "shaderpacks/*.txt",
]


def match(path, patterns):
    return any(fnmatch.fnmatch(path, p) for p in patterns)


def sha(path, algo):
    h = hashlib.new(algo)
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def api(url, body=None):
    data = json.dumps(body).encode() if body is not None else None
    with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=UA), timeout=60) as r:
        return json.load(r)


def q(s):
    return json.dumps(s, ensure_ascii=False)  # TOML-kompatibler String


def packwiz(*args):
    r = subprocess.run(["packwiz", *args], cwd=PACK, stdin=subprocess.DEVNULL,
                       capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"packwiz {' '.join(args)} fehlgeschlagen:\n{r.stdout}{r.stderr}")
    return r.stdout


def versions():
    comps = json.loads((INST / "mmc-pack.json").read_text())["components"]
    v = {c["uid"]: c["version"] for c in comps}
    return v["net.minecraft"], v["net.neoforged"]


def init_pack():
    mc, neo = versions()
    if not (PACK / "pack.toml").exists():
        PACK.mkdir(exist_ok=True)
        packwiz("init", "--name", "LocoPack", "--author", "Serkan", "--version", "0",
                "--mc-version", mc, "--modloader", "neoforge", "--neoforge-version", neo, "-r")
    t = (PACK / "pack.toml").read_text()
    t = re.sub(r'(?m)^minecraft = .*$', f'minecraft = {q(mc)}', t)
    t = re.sub(r'(?m)^neoforge = .*$', f'neoforge = {q(neo)}', t)
    (PACK / "pack.toml").write_text(t)
    (PACK / ".packwizignore").write_text("README.md\n")


def side_of(filename, mr_project=None):
    if match(filename, CLIENT_ONLY):
        return "client"
    if mr_project:
        c, s = mr_project.get("client_side"), mr_project.get("server_side")
        if s == "unsupported" and c != "unsupported":
            return "client"
    return "both"


def sync_mods():
    mods = PACK / "mods"
    shutil.rmtree(mods, ignore_errors=True)
    mods.mkdir()
    jars = sorted(p for p in (MC / "mods").glob("*.jar"))
    by_sha1 = {sha(p, "sha1"): p for p in jars}

    mr = api("https://api.modrinth.com/v2/version_files",
             {"hashes": list(by_sha1), "algorithm": "sha1"})
    pids = sorted({v["project_id"] for v in mr.values()})
    projects = {}
    for i in range(0, len(pids), 100):
        ids = json.dumps(pids[i:i + 100])
        for p in api("https://api.modrinth.com/v2/projects?ids=" + urllib.parse.quote(ids)):
            projects[p["id"]] = p

    prism = {}
    for t in (MC / "mods/.index").glob("*.pw.toml"):
        m = re.search(r"(?m)^filename = '(.*)'$", t.read_text())
        if m:
            prism[m.group(1)] = t

    stats = {"modrinth": 0, "curseforge": 0, "datei": [], "weggelassen": []}
    used = set()
    for h1, jar in by_sha1.items():
        if h1 in mr:
            v = mr[h1]
            proj = projects[v["project_id"]]
            f = next(f for f in v["files"] if f["hashes"]["sha1"] == h1)
            slug = proj["slug"]
            if slug in used:
                slug = f"{slug}-{v['id']}"
            used.add(slug)
            (mods / f"{slug}.pw.toml").write_text(
                f"name = {q(proj['title'])}\nfilename = {q(jar.name)}\n"
                f"side = {q(side_of(jar.name, proj))}\n\n[download]\n"
                f"url = {q(f['url'])}\nhash-format = \"sha512\"\nhash = {q(f['hashes']['sha512'])}\n\n"
                f"[update.modrinth]\nmod-id = {q(v['project_id'])}\nversion = {q(v['id'])}\n")
            stats["modrinth"] += 1
        elif jar.name in prism:
            t = prism[jar.name].read_text()
            t = re.sub(r"(?ms)^x-prismlauncher-[\w-]+ = \[.*?\]\n", "", t)
            t = re.sub(r"(?m)^x-prismlauncher-.*\n", "", t)
            t = re.sub(r"(?m)^url = ''\n", "", t)  # Prism: leere URL bricht den Installer
            t = re.sub(r"(?m)^side = .*$", f"side = {q(side_of(jar.name))}", t)
            (mods / prism[jar.name].name).write_text(t)
            stats["curseforge"] += 1
        elif match(jar.name, NO_REDISTRIBUTE):
            stats["weggelassen"].append(jar.name)
        else:
            shutil.copy2(jar, mods / jar.name)
            stats["datei"].append(jar.name)

    if stats["datei"]:
        packwiz("refresh")
        out = packwiz("curseforge", "detect")
        for name in list(stats["datei"]):
            if not (mods / name).exists():  # von detect durch .pw.toml ersetzt
                stats["datei"].remove(name)
                stats["curseforge"] += 1
        if "Found" in out:
            print(out.strip())
    return stats


def sync_files():
    for d in SYNC_DIRS:
        shutil.rmtree(PACK / d, ignore_errors=True)
    shutil.rmtree(PACK / "shaderpacks", ignore_errors=True)
    n = 0
    for d in SYNC_DIRS:
        for p in sorted((MC / d).rglob("*")):
            rel = p.relative_to(MC).as_posix()
            if p.is_file() and not match(rel, EXCLUDE):
                (PACK / rel).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(p, PACK / rel)
                n += 1
    for rel in SYNC_FILES:
        for p in MC.glob(rel):
            (PACK / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, PACK / p.relative_to(MC))
            n += 1
    return n


def finish_index():
    """preserve-Markierung setzen und Hash in pack.toml nachziehen."""
    idx = PACK / "index.toml"
    blocks = re.split(r"(?m)^(?=\[\[files\]\])", idx.read_text())
    out = []
    for b in blocks:
        m = re.search(r'(?m)^file = "(.*)"$', b)
        if m and "metafile = true" not in b and match(m.group(1), PRESERVE):
            if "preserve" not in b:
                b = b.rstrip("\n") + "\npreserve = true\n\n"
        out.append(b)
    idx.write_text("".join(out))
    t = (PACK / "pack.toml").read_text()
    t = re.sub(r'(?m)^hash = ".*"$', f'hash = "{sha(idx, "sha256")}"', t, count=1)
    (PACK / "pack.toml").write_text(t)


def index_hash():
    p = PACK / "pack.toml"
    m = p.exists() and re.search(r'(?m)^hash = "(.*)"$', p.read_text())
    return m.group(1) if m else None


def set_version():
    ver = datetime.now().strftime("%Y.%m.%d-%H%M")
    t = (PACK / "pack.toml").read_text()
    (PACK / "pack.toml").write_text(re.sub(r'(?m)^version = .*$', f'version = "{ver}"', t))
    return ver


def main():
    if not (MC / "mods").is_dir():
        sys.exit(f"Instanz nicht gefunden: {MC}")
    old = index_hash()
    init_pack()
    stats = sync_mods()
    nfiles = sync_files()
    packwiz("refresh")
    finish_index()
    ver = set_version() if index_hash() != old else None

    print(f"Instanz:     {INST.name}")
    print(f"Mods:        {stats['modrinth']} Modrinth, {stats['curseforge']} CurseForge, "
          f"{len(stats['datei'])} als Datei")
    for n in stats["datei"]:
        print(f"               - {n}")
    for n in stats["weggelassen"]:
        print(f"  weggelassen (darf nicht ins Repo): {n}")
    print(f"Dateien:     {nfiles} (config, kubejs, defaultconfigs, Shader)")
    print(f"Pack-Version: {ver or 'unverändert'}")


if __name__ == "__main__":
    main()
