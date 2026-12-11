#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): accounts of
# 1683-1684 (Sobieski's letters to the queen in the Polish and French
# editions, the English relations of the relief and Vaelckeren's diary of the
# siege, a German relation of 1683, Sobieski's letter of 13 September in
# German print); the 19th-century studies with orders of battle (the
# Kriegsarchiv's Das Kriegsjahr 1683, Klopp, Camesina, Renner, Toifel,
# Kluczycki, the Saxon study of 1831, Thürheim's Starhemberg,
# Hammer-Purgstall); Cantemir's Othman history (1756); drill and organisation for frontage (Montecuccoli, the
# Feldzüge des Prinzen Eugen vol. 1, Górski's Polish infantry and artillery);
# the Wien Geschichte Wiki and the Heeresgeschichtliches Museum; Wikipedia in
# English, German and Polish (plain text through the API, and wikitext).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# HTML to plain text beside it (same name, .txt), for grep and quoting.
src_text() { # src_text <file.html>
  [ -s "downloads/${1%.html}.txt" ] && [ -z "$REFETCH" ] && return 0
  python3 -I -c '
import sys, html, re
t = open(sys.argv[1], encoding="utf-8", errors="replace").read()
t = re.sub(r"(?s)<(script|style|nav|header|footer).*?</\1>", "", t)
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>|</td>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
IA=https://archive.org/download
ia() { # ia <file> <Internet Archive identifier>: the item's OCR text
  src "$1" "$IA/$2/$2_djvu.txt"
}
iaf() { # iaf <file> <identifier> <name in the item>: an item whose files are named otherwise
  src "$1" "$IA/$2/$3"
}

# Accounts of 1683-1684.
# Sobieski's letters to Marie-Casimire during the Vienna campaign: the Polish
# edition (Raczyński, 1823) and the French translation (Plater, 1827).
ia sobieski-listy-1823.txt listyjanaiiikro00kazigoog
ia sobieski-lettres-1827.txt lettreslareinem00johngoog
# Sobieski's letter "from the Grand Vizier's tent", 13 September, in German
# print of 1683 (Gdańsk library scan).
iaf sobieski-copia-1683.txt pbc.gda.pl.Nl_5_8_adl131 Nl_5_8_adl131_djvu.txt
# Ausführliche Relation von der Victoria der Christen (1683).
iaf relation-victoria-1683.txt pbc.gda.pl.Nl_7_8_adl57 Nl_7_8_adl57_djvu.txt
# English relations of 1683 (Early English Books) and Vaelckeren's diary of
# the siege in English (1684).
EEB=bim_early-english-books-1641-1700
ia eng-true-exact-relation-1683.txt ${EEB}_a-true-and-exact-relatio_1683_1
ia eng-true-exact-relation-1683-0.txt ${EEB}_a-true-and-exact-relatio_1683_0
ia eng-true-exact-relation-1683-b.txt ${EEB}_a-true-and-exact-relatio_1683
ia eng-particular-relation-1683.txt ${EEB}_particular-relation-of-t_1683
ia eng-brief-account-1683.txt ${EEB}_a-brief-account-from-sev_1683
ia vaelckeren-diary-1684.txt ${EEB}_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684

# 19th-century studies.
# Das Kriegsjahr 1683, k. k. Kriegs-Archiv (Wien 1883): the orders of battle
# and the battle (Toruń digital library scan on the Internet Archive).
iaf kriegsjahr-1683.txt kpbc.umk.pl.Gromadzenie_POPC_009_06_HD_011_230599 Gromadzenie_POPC_009_06_HD_011_djvu.txt
# Klopp, Das Jahr 1683 und der folgende grosse Türkenkrieg (1882).
ia klopp-1683.txt dasjahrundderfo00klopgoog
# Camesina, "Wiens Bedrängniss im Jahre 1683", Berichte und Mittheilungen des
# Alterthums-Vereines zu Wien vol. 8 (1865).
ia camesina-1865.txt berichteundmitt05wiengoog
# Renner, Wien im Jahre 1683 (1883); Toifel, Die Türken vor Wien (1883);
# Kluczycki, König Johann III. vor Wien (1883); the Saxon study of 1831;
# Thürheim, Feldmarschall Ernst Rüdiger Graf Starhemberg (1882).
ia renner-1883.txt wienimjahregesc00renngoog
ia toifel-1883.txt turkenvorwien00toif
ia kluczycki-1883.txt knigjohanniiivo00klucgoog
iaf antheil-sachsen-1831.txt kpbc.umk.pl.Gromadzenie_POPC_006_06_HD_010_220195 Gromadzenie_POPC_006_06_HD_010_djvu.txt
ia thuerheim-starhemberg-1882.txt feldmarschaller00thgoog
# Twardowski, Spis rycerstwa polskiego walczącego z Janem III. pod Wiedniem
# (Poznań 1883): Polish names, the line of battle after Hormayr and Ulich,
# and Jabłonowski's relation to the Sejm after Załuski.
iaf twardowski-spis-1883.txt spis-rycerstwa-polskiego-walczacego-z-janem-iii "Spis%20Rycerstwa%20Polskiego%20walcz%C4%85cego%20z%20Janem%20III_djvu.txt"
# Cantemir, The History of the Growth and Decay of the Othman Empire (English,
# 1734-35; this print 1756): the Ottoman side of the council and the battle.
ia cantemir-othman-1756.txt bim_eighteenth-century_the-history-of-the-growt_dimitrie-cantemir-voivo_1756
# Hammer-Purgstall, Geschichte des osmanischen Reiches, 2nd ed., vol. 3 (1835).
ia hammer-gor-3.txt 10786994bsb

# Drill and organisation, for frontage.
# Montecuccoli, Mémoires (French, 1712); Veltzé's edition of his writings,
# vol. 2 (1899).
ia montecuccoli-memoires-1712.txt mmoiresouprinci00montgoog
ia montecuccoli-veltze-2.txt ausgewaehltesch02veltgoog
# Feldzüge des Prinzen Eugen von Savoyen vol. 1 (1876): the Imperial army
# around 1700, its arms, formations and drill.
ia feldzuege-eugen-1.txt feldzgedesprinze01aust
# Górski, Historya piechoty polskiej (1893) and Historya artyleryi polskiej (1902).
ia gorski-piechota-1893.txt historyapiechot00grgoog
ia gorski-artylerya-1902.txt historyaartyler00grgoog
# Wrede, Geschichte der k. und k. Wehrmacht (1898): regiments raised by 1683.
ia wrede-wehrmacht-1.txt geschichtederkun00wred

# Wien Geschichte Wiki: the siege, the people, the militia, the bastions.
WGW=https://www.geschichtewiki.wien.gv.at
for p in "Zweite_Türkenbelagerung_(1683)" Türkenbelagerung Ernst_Rüdiger_Starhemberg Karl_V._Leopold_von_Lothringen Johann_Sobieski Kara_Mustafa "Marco_d'Aviano" Leopold_Karl_Kollonitsch Johann_Andreas_von_Liebenberg Bürgermiliz Kolschitzky-Denkmal Kolschitzky-Hof Löwelbastei Burgbastei; do
  f=$(echo "$p" | tr -d "()'.")
  q=$(echo "$p" | sed "s/(/%28/g; s/)/%29/g; s/'/%27/g")
  src "wgw-$f.html" "$WGW/$q"
  src_text "wgw-$f.html"
done
# Heeresgeschichtliches Museum: the hall from the Thirty Years' War to Eugene
# (closed for rebuilding; the page keeps its address with "-geschlossen"),
# and the hall of generals (statues of Starhemberg, Lorraine, Ludwig of Baden).
HGM=https://www.hgm.at/besuch/heeresgeschichtliches-museum/ausstellungen
src hgm-saal-i.html "$HGM/vom-dreissigjaehrigen-krieg-geschlossen"
src_text hgm-saal-i.html
src hgm-feldherrenhalle.html "$HGM/feldherrenhalle"
src_text hgm-feldherrenhalle.html

# Wikipedia (plain text through the API, and wikitext for references):
# English, German and Polish articles on the battle, the armies and the people.
wp() { # wp <lang> <title...>
  l=$1; shift
  for p in "$@"; do
    f=$(echo "$p" | tr -d "(),.'" | tr ':' '-')
    q=$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$p")
    if [ -s "downloads/wp$l-$f.json" ] && [ -s "downloads/wp$l-$f.wikitext" ] && [ -z "$REFETCH" ]; then continue; fi
    src "wp$l-$f.json" "https://$l.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$q"
    src "wp$l-$f.wikitext" "https://$l.wikipedia.org/w/index.php?title=$q&action=raw"
    sleep 6 # Wikipedia limits the request rate
  done
}
wp en Battle_of_Vienna Great_Turkish_War Polish_hussars Imperial_Army_of_the_Holy_Roman_Emperor Army_of_the_Holy_Roman_Empire "Military_of_the_Polish–Lithuanian_Commonwealth" John_III_Sobieski James_Louis_Sobieski Charles_V_of_Lorraine Maximilian_II_Emanuel John_George_III_of_Saxony Prince_Georg_Friedrich_of_Waldeck "Louis_William,_Margrave_of_Baden-Baden" Prince_Eugene_of_Savoy Prince_Louis_Julius_of_Savoy Ernst_Rüdiger_von_Starhemberg Stanisław_Jan_Jabłonowski Mikołaj_Hieronim_Sieniawski Hieronim_Augustyn_Lubomirski "Marco_d'Aviano" Kara_Mustafa_Pasha Şeytan_İbrahim_Paşa Murad_Giray Jerzy_Franciszek_Kulczycki Șerban_Cantacuzino George_Ducas Hermann_of_Baden-Baden Aeneas_de_Caprara Leopold_Karl_von_Kollonitsch
wp de Zweite_Wiener_Türkenbelagerung Schlacht_am_Kahlenberg Kaiserliche_Armee Reichsarmee Hussaria "Karl_V._(Lothringen)" "Georg_Friedrich_(Waldeck-Eisenberg)" Ernst_Rüdiger_Starhemberg Georg_Franz_Kolschitzky Johann_Andreas_von_Liebenberg Kara_Mustafa_Pascha Murad_Giray
wp pl Bitwa_pod_Wiedniem Husaria Pancerni Armia_koronna Jakub_Ludwik_Sobieski Stanisław_Jan_Jabłonowski Mikołaj_Hieronim_Sieniawski Hieronim_Augustyn_Lubomirski Jerzy_Franciszek_Kulczycki Kara_Mehmed_Pasza Kara_Mustafa
