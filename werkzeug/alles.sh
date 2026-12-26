#!/bin/zsh
# Rendert alle Szenen neu (rund drei Minuten)
cd "${0:A:h}"; date +%H:%M:%S
node rendern.mjs 90 640 seitenlage hdm > m1.txt 2>&1 &
node rendern.mjs 90 640 hdmfalsch beatmung krampf krampfhilfe > m2.txt 2>&1 &
( node rendern.mjs 90 480 ruecken oberbauch gesicht; node rendern.mjs 90 640 atmung ) > m3.txt 2>&1 &
( node rendern.mjs 200 960 flach decke knie ok30 schock klapp sitz seite atemkontrolle ansprechen aed tourniquet; node rendern.mjs 180 460 koerper neun-v neun-h f-kopf-rumpf f-arml-beinl f-armr-arml; node rendern.mjs 180 720 schmerzort gruss jubel ) > m4.txt 2>&1 &
( export SEITE=augen.html; node rendern.mjs 200 800 auge-eng auge-weit auge-aniso haut bronchien gift; node rendern.mjs 90 640 licht stecker ) > m5.txt 2>&1 &
wait; date +%H:%M:%S; cat m1.txt m2.txt m3.txt m4.txt m5.txt
