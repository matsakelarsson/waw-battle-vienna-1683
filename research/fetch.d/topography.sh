#!/bin/sh
# --- Topography (notes/topography.md): the ground of 12 September 1683 between
# the Kahlenberg, the Danube and the city. Into research/downloads/:
#  - Vienna's open data (data.wien.gv.at, WFS, CC BY 4.0): the fortification of
#    the 16th-19th centuries, the historic watercourses (Wienerwald streams of
#    about 1780 after Hohensinner 2019, the Danube of 1829), the land use of the
#    Franziszeischer Kataster (1829) for the frame, and today's streams;
#  - the period maps, from the Wien Museum Online Sammlung (CC0 or CC BY 4.0)
#    and Wikimedia Commons (public domain): Suttinger's map of the siege and
#    relief (1688), his city plan (1684) and his plan of the attack on the Burg
#    and Loewel fronts; Alten-Allen's bird's-eye view (1686); Loschge's
#    "Prospect" of the relief (1683); the Josephinische Landesaufnahme,
#    Sektion 71 (1773-81); the 1:12,500 survey sheets of 1872-75;
#  - Hohensinner et al. (2013), the reconstructed Danube riverscape of 1632 and
#    1726 (Water History, open access, CC BY), with the figures cut out;
#  - OpenStreetMap extracts from Overpass (queries/osm-*.overpassql, ODbL);
#  - Wikipedia articles on the places (CC BY-SA);
#  - the Copernicus GLO-30 tile N48 E016 into ../.terrain-cache/ (what
#    tools/terrain.mjs and dem.mjs read), and an extract of the BEV's 1 m ALS
#    terrain model (CC BY 4.0), read by dem.mjs from the federal
#    Cloud-Optimised GeoTIFF with range requests.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
topo_src() { # topo_src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 3 --retry-delay 20 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
topo_pdftext() { # topo_pdftext <file.pdf>
  [ -s "downloads/${1%.pdf}.txt" ] && [ -z "$REFETCH" ] && return 0
  pdftotext -layout "downloads/$1" "downloads/${1%.pdf}.txt"
}

# Vienna OGD, WFS of data.wien.gv.at (CC BY 4.0, "Datenquelle: Stadt Wien -
# data.wien.gv.at"), as GeoJSON in lon/lat. Layers:
#   STADTBEFESTIGOGD  Stadtbefestigung 16.-19. Jahrhundert (Stadtarchaeologie):
#                     bastions, ravelins, curtains, gates, counterscarp, by name
#   HISTGEWAESSEROGD  historic watercourses: Wienerwald streams about 1780
#                     (Hohensinner 2019, "Wiens Gewaesser vor 1683"), the
#                     Danube, Wienfluss and Liesing of 1829 (Franz. Kataster)
#   FRANZKATOGD       land use of the Franziszeischer Kataster, 1829 (fields,
#                     vineyards, woods, meadows, gardens...), bbox of the frame
#   FLIESSGEWOGD      today's streams, open and in culverts
WFS="https://data.wien.gv.at/daten/geo?service=WFS&request=GetFeature&version=1.0.0&srsName=EPSG:4326&outputFormat=json"
BBOX="16.10,48.14,16.57,48.35,EPSG:4326"
mkdir -p downloads/ogd
topo_src ogd/stadtbefestigung.json "$WFS&typeName=ogdwien:STADTBEFESTIGOGD"
topo_src ogd/hist-gewaesser.json "$WFS&typeName=ogdwien:HISTGEWAESSEROGD"
topo_src ogd/franz-kataster-1829.json "$WFS&typeName=ogdwien:FRANZKATOGD&bbox=$BBOX"
topo_src ogd/fliessgewaesser.json "$WFS&typeName=ogdwien:FLIESSGEWOGD"

# Period maps. Wien Museum Online Sammlung: the object page gives the licence;
# the full image is images/objects/<object>/<image>_full.jpg (3500 px).
#   593923 Suttinger/Bodenehr, Grund-Riss und Situation ... Wienn, 1688,
#          ca. 1:17,900, SW at top (CC0)
#   59011  Suttinger, Tuerkische Belagerung ... (the attack on the Burg and
#          Loewel fronts), 1683/1702, ca. 1:2,700 (CC0)
#   59659  Loschge, Grundrichtiger Entwurff ... bey Entsetzung, 1683: a view
#          from the Kahlenberg with a key (CC BY 4.0)
mkdir -p downloads/maps
WM=https://sammlung.wienmuseum.at/images/objects
topo_src maps/suttinger-1688-wm593923.jpg "$WM/593923/692802_full.jpg"
topo_src maps/suttinger-trenches-wm59011.jpg "$WM/59011/519835_full.jpg"
topo_src maps/loschge-1683-prospect-wm59659.jpg "$WM/59659/519837_full.jpg"
# Wikimedia Commons (public domain):
#   Suttinger's city plan, 1684 (Camesina's lithograph, 1876), SW at top;
#   Alten-Allen's bird's-eye view from the north-west, 1686;
#   Josephinische Landesaufnahme, Sektion 71 (1773-81, OeStA Kriegsarchiv);
#   Aufnahmeblaetter 1:12,500 of the third survey, 1872-75: 4656-4d
#   (Klosterneuburg, Kahlenberg, Salmannsdorf), 4657-3c (Heiligenstadt,
#   Nussdorf), 4756-2b (Huetteldorf, Dornbach), 4757-1a (Wien Innenstadt).
C=https://upload.wikimedia.org/wikipedia/commons
topo_src maps/suttinger-1684-plan.jpg "$C/9/99/Wien_Plan-Suttinger-1683%281684%29.jpg"
topo_src maps/alten-allen-1686.jpg "$C/1/1e/Wien-1683%281686%29-Allen-uncroped.jpg"
topo_src maps/jla-sektion-71.jpg "$C/b/bd/Josephinische_Landesaufnahme_Wien.jpeg"
topo_src maps/aufnahme-1872-4656-4d.jpg "$C/7/7d/Aufnahmeblatt_4656-4d_Klosterneuburg%2C_Salmannsdorf.jpg"
topo_src maps/aufnahme-1872-4657-3c.jpg "$C/8/85/Aufnahmeblatt_4657-3c_Heiligenstadt%2C_Floridsdorf%2C_Strebersdorf.jpg"
commons_url() { # the upload URL of a Commons file, from the API
  curl -fsS -A "$UA" -G https://commons.wikimedia.org/w/api.php --data-urlencode action=query \
    --data-urlencode "titles=File:$1" --data-urlencode prop=imageinfo --data-urlencode iiprop=url --data-urlencode format=json \
    | python3 -I -c 'import sys, json; print(next(iter(json.load(sys.stdin)["query"]["pages"].values()))["imageinfo"][0]["url"])'
}
for spec in "aufnahme-1872-4756-2b.jpg|Aufnahmeblatt 4756-2b Hütteldorf, Dornbach.jpg" \
  "aufnahme-1875-4757-1a.jpg|Aufnahmeblatt 4757-1-a 1875 Wien Innenstadt.jpg"; do
  f=${spec%%|*}; t=${spec#*|}
  if [ ! -s "downloads/maps/$f" ] || [ -n "$REFETCH" ]; then topo_src "maps/$f" "$(commons_url "$t")"; sleep 2; fi
done

# Hohensinner et al. (2013), Water History 5: the reconstructed riverscape
# (1529-2010) and the method; open access, CC BY. Fig. 3 (1632) and Fig. 4
# (1726) are cut out of the PDF as maps/hohensinner-{1632,1726}.jpg.
topo_src topo-hohensinner-2013-riverscape.pdf "https://link.springer.com/content/pdf/10.1007/s12685-013-0074-2.pdf"
topo_src topo-hohensinner-2013-method.pdf "https://link.springer.com/content/pdf/10.1007/s12685-013-0076-0.pdf"
topo_pdftext topo-hohensinner-2013-riverscape.pdf
topo_pdftext topo-hohensinner-2013-method.pdf
if [ ! -s downloads/maps/hohensinner-1632.jpg ] || [ -n "$REFETCH" ]; then
  tmp=$(mktemp -d)
  pdfimages -j -f 10 -l 13 downloads/topo-hohensinner-2013-riverscape.pdf "$tmp/fig"
  cp "$tmp/fig-000.jpg" downloads/maps/hohensinner-1632.jpg
  cp "$tmp/fig-001.jpg" downloads/maps/hohensinner-1726.jpg
  rm -rf "$tmp"; echo downloads/maps/hohensinner-1632.jpg downloads/maps/hohensinner-1726.jpg
fi

# OpenStreetMap extracts from Overpass (ODbL), bbox 48.14-48.35 N,
# 16.10-16.57 E, one per queries/osm-*.overpassql, tried on three servers in
# turn with backoff.
for q in named water roads landcover modern klosterneuburg; do
  head -c 1 "downloads/osm-$q.json" 2>/dev/null | grep -q "{" && [ -z "$REFETCH" ] && continue
  wait=15
  for round in 1 2 3 4 5 6; do
    for ep in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://overpass.private.coffee/api/interpreter; do
      curl -s -A "$UA" --data-urlencode "data@queries/osm-$q.overpassql" "$ep" -o "downloads/osm-$q.json" || true
      head -c 1 "downloads/osm-$q.json" 2>/dev/null | grep -q '{' && break 2
      rm -f "downloads/osm-$q.json"
    done
    sleep $wait; wait=$((wait * 2))
  done
  [ -f "downloads/osm-$q.json" ] || { echo "Overpass gave no answer for queries/osm-$q.overpassql" >&2; exit 1; }
  echo "downloads/osm-$q.json"
  sleep 5
done

# Wikipedia (de, wikitext; CC BY-SA), 6 s apart: the hills and their names,
# the church and castle on the Leopoldsberg, the streams, the villages, the Tuerkenschanze.
for t in Kahlenberg Leopoldsberg Hermannskogel Dreimarkstein Schafberg_\(Wien\) Wilhelminenberg \
  Kirche_am_Leopoldsberg Burg_am_Leopoldsberg Türkenschanzpark \
  Schreiberbach Krottenbach_\(Wien\) Währingerbach Als_\(Fluss\) Ottakringerbach Wienfluss Donaukanal \
  Nußdorf_\(Wien\) Heiligenstadt_\(Wien\) Grinzing Sievering Neustift_am_Walde Salmannsdorf Pötzleinsdorf \
  Gersthof Währing Weinhaus Hernals Dornbach_\(Wien\) Ottakring Kahlenbergerdorf Josefsdorf_\(Wien\) \
  Wiener_Stadtmauern Zweite_Wiener_Türkenbelagerung Schlacht_am_Kahlenberg; do
  f="topo-wp-de-$(printf %s "$t" | tr -d '()' )"
  if [ ! -s "downloads/$f.wikitext" ] || [ -n "$REFETCH" ]; then
    curl -fsSL -G -A "$UA" -o "downloads/$f.wikitext" "https://de.wikipedia.org/w/index.php" \
      --data-urlencode "title=$t" --data-urlencode "action=raw" \
      || echo "no article: $t" >&2
    [ -s "downloads/$f.wikitext" ] && echo "downloads/$f.wikitext" || rm -f "downloads/$f.wikitext"
    sleep 6
  fi
done

# Copernicus GLO-30 tile N48 E016 (the whole frame and its margin), fetched the
# way tools/terrain.mjs fetches it.
mkdir -p ../.terrain-cache
for t in N48_00_E016; do
  name="Copernicus_DSM_COG_10_${t}_00_DEM"
  if [ ! -s "../.terrain-cache/$name.tif" ] || [ -n "$REFETCH" ]; then
    curl -fsSL -A "$UA" -o "../.terrain-cache/$name.tif" "https://copernicus-dem-30m.s3.amazonaws.com/$name/$name.tif" || { echo "fetch failed: $name" >&2; exit 1; }
    echo ".terrain-cache/$name.tif"
  fi
done

# BEV ALS DTM (terrain, 1 m, edition 15.09.2024, CC BY 4.0, EPSG:3035): dem.mjs
# reads the frame's window from the federal COG by range requests and writes it
# resampled to 5 m in lon/lat as downloads/topo-bev-dtm-5m.{bin,json}.
if [ ! -s downloads/topo-bev-dtm-5m.bin ] || [ -n "$REFETCH" ]; then
  node dem.mjs fetch-bev
fi
