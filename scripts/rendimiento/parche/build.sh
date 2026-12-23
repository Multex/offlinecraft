#!/bin/bash
# Compila ../offlinecraft-lite-1.0.0.jar. Uso: build.sh <carpeta de PrismLauncher> (necesita un JDK 17)
set -e
P=$(realpath "$1"); cd "$(dirname "$0")"; L=$P/libraries; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
CP="$L/net/minecraft/client/1.20.1-20230612.114412/client-1.20.1-20230612.114412-srg.jar"
CP="$CP:$L/net/minecraftforge/forge/1.20.1-47.4.28/forge-1.20.1-47.4.28-universal.jar"
CP="$CP:$(ls "$L"/org/spongepowered/mixin/*/mixin-*.jar | tail -1):$(ls "$P/instances/Offlinecraft 2026/minecraft/mods/"irons_spellbooks-*.jar)"
javac --release 17 -proc:none -cp "$CP" -d "$T" $(find src -name '*.java')
# fecha fija: el mismo código da siempre el mismo jar
jar --create --file ../offlinecraft-lite-1.0.0.jar --manifest MANIFEST.MF --date 2026-01-01T00:00:00Z -C "$T" . -C res .
