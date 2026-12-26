#!/bin/zsh
# Macht aus den gerenderten Einzelbildern in out2/ die Dateien für media/3d/.
# Sehr schwache Schatten fallen weg, und Schatten laufen zum Bildrand hin weich aus, damit keine Bildkante sichtbar wird.
# Aufruf: zsh kodiere.sh [name …]   ohne Namen: alles
setopt null_glob extended_glob
cd "${0:A:h}"; mkdir -p fertig; W=/opt/homebrew/bin/cwebp; NUR=($@)
FILME=(seitenlage hdm hdmfalsch beatmung krampf krampfhilfe atmung ruecken oberbauch gesicht licht stecker)
STAND=(flach knie ok30 schock klapp sitz seite atemkontrolle ansprechen aed tourniquet koerper neun-v neun-h f-kopf-rumpf f-arml-beinl f-armr-arml schmerzort auge-eng auge-weit auge-aniso haut bronchien decke gift)
MOTIV=(gruss jubel grund leben innere trauma umwelt wort ueben faelle pruefung)
will() { [[ $#NUR -eq 0 || ${NUR[(Ie)$1]} -gt 0 ]]; }
R="r='r(X,Y)':g='g(X,Y)':b='b(X,Y)'"
S="format=rgba,geq=${R}:a='if(lt(alpha(X,Y),150),max(0,(alpha(X,Y)-13)*1.054)*min(1,min(min(X,W-1-X)/(W*.09),(H-1-Y)/(H*.05))),alpha(X,Y))'"
rand() { echo "format=rgba,geq=${R}:a='max(0,(alpha(X,Y)-13)*1.054)*min(1,min(min(X,W-1-X)/(W*$1),min(Y,H-1-Y)/(H*$2)))'"; }
film() { local f=(out2/${1}_[0-9][0-9].png); ffmpeg -v error -y -i out2/${1}_%02d.png -vf "$S,tile=1x$#f" -frames:v 1 film_$1.png && $W -quiet -q 66 -alpha_q 90 -m 6 film_$1.png -o fertig/film-$1.webp; }
still() { ffmpeg -v error -y -i out2/${1}_00.png -vf "$2" still_$1.png && $W -quiet -q 80 -alpha_q 92 -m 6 still_$1.png -o fertig/$1.webp; }
for s in $FILME; do will $s && [ -e out2/${s}_01.png ] && film $s & done; wait
for f in $STAND; do will $f && [ -e out2/${f}_00.png ] && still $f "$S" & done; wait
for f in $MOTIV; do will $f && [ -e out2/${f}_00.png ] && still $f "$(rand $([[ $f = (gruss|jubel) ]] && echo .10 .06 || echo .05 .05))" & done; wait
