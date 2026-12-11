#!/bin/sh
# --- The approach, the day and the hour (notes/chronology.md,
# notes/time-of-day.md): Sobieski's letters to Marysieńka (Polish, Raczyński's
# edition as transcribed on Polish Wikisource, the 1860 Helcel edition and the
# 1823 edition as Internet Archive OCR; Plater's French translation of 1827);
# Dalerac's memoirs (French 1699, English 1700); printed relations of 1683
# (English and German broadsheets); Camesina, "Wiens Bedrängniss im Jahre
# 1683" (1865); the Kriegsarchiv's Das Kriegsjahr 1683 (1883); Klopp (1882);
# Toifel (1883); Smolle (1883); Thürheim's Starhemberg (1882); Malden (1883);
# Hammer-Purgstall vol. 6 (1830, the Ottoman side); Wikipedia in English,
# German and Polish (plain text and wikitext); the Wien Geschichte Wiki.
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
t = re.sub(r"\sdata-mw=(\x27[^\x27]*\x27|\"[^\"]*\")", "", t)  # Wikisource keeps markup there
t = re.sub(r"<br\s*/?>|</p>|</div>|</h\d>|</li>|</tr>|</td>", "\n", t)
t = html.unescape(re.sub(r"<[^>]+>", "", t))
open(sys.argv[2], "w").write(re.sub(r"\n\s*\n+", "\n\n", t))' "downloads/$1" "downloads/${1%.html}.txt"
  echo "downloads/${1%.html}.txt"
}
IA=https://archive.org/download
ia() { # ia <file> <identifier> [<text file name in the item>]: Internet Archive OCR
  src "$1" "$IA/$2/${3:-$2_djvu.txt}"
}

# Sobieski to Marysieńka, the letters of the campaign of 1683, with the long
# one written "in the Vizier's tents" on the night of 12/13 September.
# Polish Wikisource transcribes the Lwów 1883 reprint of Raczyński's edition
# (Listy Jana Trzeciego Króla Polskiego, 1823), checked against the scans.
src sobieski-listy-wikisource.html "https://pl.wikisource.org/w/index.php?title=Listy_Jana_Trzeciego_Kr%C3%B3la_Polskiego/ca%C5%82o%C5%9B%C4%87&action=render"
src_text sobieski-listy-wikisource.html
# The same letters in the 1823 first edition (Raczyński; Łódź library scan,
# whose OCR is the better of the two copies on the Internet Archive) and in
# Helcel's fuller edition (Listy Jana Sobieskiego do żony, Kraków 1860).
ia sobieski-listy-1823-lodz.txt bc.wbp.lodz.pl.Listy_Jana_III_Krola_Polskiego_a_96549 Listy_Jana_III_Krola_Polskiego_a_djvu.txt
ia sobieski-listy-1860-helcel.txt listyjanasobiesk00johnuoft
# Plater's French translation: Lettres de Jean Sobieski à la reine
# Marie-Casimire pendant la campagne de Vienne (Paris, 1827). (The same file
# and name as fetch.d/forces.sh.)
ia sobieski-lettres-1827.txt lettreslareinem00johngoog
# The letter of 13 September in a German print of 1683, "Copia" (Gdańsk
# library scan; Fraktur OCR, poor). (As in fetch.d/forces.sh.)
ia sobieski-copia-1683.txt pbc.gda.pl.Nl_5_8_adl131 Nl_5_8_adl131_djvu.txt
# A diary of the campaign kept by the king's physician (Polish Wikisource).
src diariusz-medyczny-wikisource.html "https://pl.wikisource.org/w/index.php?title=Diariusz_medyczny_z_wyprawy_wiede%C5%84skiej&action=render"
src_text diariusz-medyczny-wikisource.html

# François-Paulin Dalerac, Sobieski's French officer and secretary: Les
# anecdotes de Pologne (Amsterdam, 1699) and the English translation, Polish
# Manuscripts (London, 1700).
ia dalerac-1699-anecdotes.txt bub_gb_C_W9HewC_nQC
ia dalerac-1700-polish-manuscripts.txt bim_early-english-books-1641-1700_polish-manuscripts-or-t_dalerac-francois-paulin_1700

# Printed relations of 1683. English (Early English Books): A True and Exact
# Relation of the Raising of the Siege of Vienna (two printings, names as in
# fetch.d/forces.sh), A Brief Relation of the Siege; Vaelckeren's diary of the
# siege in English, A Relation or Diary of the Siege of Vienna (1684; as in
# fetch.d/forces.sh). German (Gdańsk library): Ausführliche Relation von der
# Victoria der Christen (after 12 September; as in fetch.d/forces.sh),
# Summarisches Journal der Belagerung (after 14 September), Continuation I.
# ... Marches nacher Wien (after 16 September).
EEB=bim_early-english-books-1641-1700
ia eng-true-exact-relation-1683.txt ${EEB}_a-true-and-exact-relatio_1683_1
ia eng-true-exact-relation-1683-0.txt ${EEB}_a-true-and-exact-relatio_1683_0
ia relation-1683-brief.txt ${EEB}_a-brief-relation-of-the-_1683
ia vaelckeren-diary-1684.txt ${EEB}_a-relation-or-diary-of-t_valcaren-johann-peter-v_1684
ia relation-victoria-1683.txt pbc.gda.pl.Nl_7_8_adl57 Nl_7_8_adl57_djvu.txt
ia relation-1683-summarisches-journal.txt pbc.gda.pl.Nl_7_8_adl56 Nl_7_8_adl56_djvu.txt
ia relation-1683-continuation.txt pbc.gda.pl.Nl_5_8_adl129 Nl_5_8_adl129_djvu.txt

# Albert Camesina, "Wiens Bedrängniss im Jahre 1683", Berichte und
# Mittheilungen des Alterthums-Vereines zu Wien VIII (1865): the siege diary
# from the city's sources, "Begebenheiten ausserhalb des belagerten Wien"
# (the relief, pp. 120-136), the appendices and plans.
ia camesina-1865.txt berichteundmitt05wiengoog
# Das Kriegsjahr 1683, nach Acten und anderen authentischen Quellen
# dargestellt in der Abtheilung für Kriegsgeschichte des k. k. Kriegs-Archivs
# (Wien, 1883). Toruń library scan.
ia kriegsjahr-1683.txt kpbc.umk.pl.Gromadzenie_POPC_009_06_HD_011_230599 Gromadzenie_POPC_009_06_HD_011_djvu.txt
# Onno Klopp, Das Jahr 1683 und der folgende grosse Türkenkrieg (Graz, 1882).
# (Names here and below as in fetch.d/forces.sh where it fetches the same.)
ia klopp-1683.txt dasjahrundderfo00klopgoog
# Karl Toifel, Die Türken vor Wien im Jahre 1683 (Prag, 1883).
ia toifel-1883.txt turkenvorwien00toif
# Leopold Smolle, Die Belagerung Wiens durch die Türken (Wien, 1883).
ia smolle-1883.txt diebelagerungwie00smol
# Andreas Thürheim, Feldmarschall Ernst Rüdiger Graf Starhemberg (Wien, 1882).
ia thuerheim-starhemberg-1882.txt feldmarschaller00thgoog
# Henry Elliot Malden, Vienna 1683 (London, 1883).
ia malden-1883.txt viennahistorycons00mald
# Joseph von Hammer-Purgstall, Geschichte des osmanischen Reiches, vol. 6
# (Pest, 1830): 1683 from the Ottoman chroniclers (Silahdar, Raschid).
ia hammer-1830-vol6.txt 10786987bsb
# Kluczycki, König Johann III. vor Wien (Krakau, 1883), and Renner, Wien im
# Jahre 1683 (Wien, 1883).
ia kluczycki-1883.txt knigjohanniiivo00klucgoog
ia renner-1883.txt wienimjahregesc00renngoog

# German History in Documents: a German translation of "A True and Exact
# Relation" (as above), for checking the OCR.
src ghdi-tuerkische-niederlage.pdf "https://germanhistorydocs.org/de/das-heilige-roemische-reich-1648-1815/die-tuerkische-niederlage-von-wien-12-september-1683.pdf"

# Wien Geschichte Wiki: wikitext through its API (it refuses action=raw).
for p in "Zweite_Türkenbelagerung_(1683)" Kahlenberg Kara_Mustafa Johann_Sobieski Türkenschanze "Ernst_Rüdiger_Starhemberg_(Graf)"; do
  f=$(echo "$p" | tr -d "()" | sed 's/ü/ue/g; s/ä/ae/g; s/ö/oe/g')
  src "wgw-$f.json" "https://www.geschichtewiki.wien.gv.at/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&titles=$(python3 -I -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$p")"
done

# Wikipedia (plain text through the API, and wikitext for the references).
for w in "en:Battle_of_Vienna" "en:Ernst_Rüdiger_von_Starhemberg" "en:Kara_Mustafa_Pasha" \
         "de:Schlacht_am_Kahlenberg" "de:Zweite_Wiener_Türkenbelagerung" \
         "pl:Bitwa_pod_Wiedniem" "pl:Jan_III_Sobieski"; do
  l=${w%%:*}; p=${w#*:}
  f=$l-$(echo "$p" | tr -d "()" | sed 's/ü/ue/g; s/ä/ae/g; s/ö/oe/g; s/ń/n/g')
  if [ -s "downloads/wp-$f.json" ] && [ -s "downloads/wp-$f.wikitext" ] && [ -z "$REFETCH" ]; then continue; fi
  q=$(python3 -I -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$p")
  src "wp-$f.json" "https://$l.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$q"
  src "wp-$f.wikitext" "https://$l.wikipedia.org/w/index.php?title=$q&action=raw"
  sleep 6 # Wikipedia limits the request rate
done
