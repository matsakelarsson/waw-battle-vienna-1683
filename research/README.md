# Research for the relief battle of Vienna (12 September 1683)

`downloads/` is git-ignored. Rebuild it with:

```sh
sh research/fetch.sh            # fetch what is missing
REFETCH=1 sh research/fetch.sh  # fetch everything again
```

`fetch.sh` runs each block in `fetch.d/*.sh` in turn. They send the
User-Agent `battle-map-research/1.0` and stop at the first failed request.

## Chronology

### Notes

| File | What it holds |
|---|---|
| `notes/chronology.md` | The approach of 9–11 September and Kara Mustafa's dispositions (A1–A8), 12 September step by step from the 03:00 letter and the 04:00 mass to the night in the trenches (B1–B19), the end of the siege and the meeting with Leopold on the 15th (C1–C3), and twelve points where the sources disagree (E1–E12). Every claim marked attested (1683–1700), modern or inferred, with short quotes and English translations. |
| `notes/time-of-day.md` | What clock the sources use (Gregorian dates, sun time ≈ LMT); every clock time found, with its spread and sources; the proposed map clock (LMT, 03:00 to night); sunrise, sunset and twilight for 10–13 September 1683 (12th: civil dawn 05:01, sunrise 05:32, sunset 18:19, civil dusk 18:50, nautical dusk 19:28), sun altitudes, the moon (rise 21:34, 62 %); weather. |

### Downloads (`fetch.d/chronology.sh`)

| File | Text |
|---|---|
| `sobieski-listy-wikisource.html`, `.txt` | Sobieski's letters to the queen (Raczyński's edition, Lwów reprint) from Polish Wikisource; ll. 163–176 letters VIII (12 Sept, 3 a.m.) and IX (13 Sept, night), ll. 181–184 letter X (17 Sept). |
| `sobieski-listy-1823-lodz.txt` | The same letters, Raczyński 1823 print (IA OCR from the Łódź library); l. 1718 the date of letter VIII, l. 1843 the wind. |
| `sobieski-listy-1860-helcel.txt` | Helcel's 1860 edition of the letters (letter 149 at l. 31918), for checking readings. |
| `sobieski-lettres-1827.txt` | Plater's French translation (1827); l. 3484 "depuis dix heures, un vent violent". Also fetched by `forces.sh`. |
| `sobieski-copia-1683.txt` | German print of the letter of 13 September (Gdańsk library). Also fetched by `forces.sh`. Not quoted. |
| `diariusz-medyczny-wikisource.html`, `.txt` | "Diariusz medyczny z wyprawy wiedeńskiej" (Bardysz 1983, a reconstruction, not a 1683 text): wind, hunger, losses. |
| `dalerac-1699-anecdotes.txt` | Dalerac, *Anecdotes de Pologne* (1699). Fetched; the English below is cited instead. |
| `dalerac-1700-polish-manuscripts.txt` | Dalerac, *Polish Manuscripts* (London 1700), pp. 91–103 (ll. 6140–7000): the clock times "about Ten", "just past Eleven", "half an hour after Six", "till Ten at Night", heat, night. |
| `eng-true-exact-relation-1683.txt`, `-0.txt` | *A True and Exact Relation of the Raising of the Siege of Vienna* (London 1683), two issues: descent seen "early in the Morning", relieved "about Five of the Clock", the night, the Emperor's entry and the meeting of the 15th. Also fetched by `forces.sh`. |
| `relation-1683-brief.txt` | *A Brief Relation of the …* (London 1683). Fetched, little used. |
| `vaelckeren-diary-1684.txt` | Vaelckeren's siege diary in English (1684), ll. 5040–5120: 11 and 12 September seen from the city. |
| `relation-victoria-1683.txt` | The Saxon *Ausführliche Relation* (dual dates): break of day on the 11th and 12th, noon, night. Also fetched by `forces.sh`. |
| `relation-1683-summarisches-journal.txt` | *Summarisches Journal* (Gdańsk library). Fetched, not quoted. |
| `relation-1683-continuation.txt` | A German *Continuation* news print, ll. 255–300: "Umb die sechste Stunde", "12 gantze Stunden". |
| `camesina-1865.txt` | Camesina, *Wiens Bedrängniss im Jahre 1683* (Berichte und Mittheilungen VIII): the city diaries pp. 69–71, the relief army pp. 123–134. Main source for the city's clock times. |
| `kriegsjahr-1683.txt` | *Das Kriegsjahr 1683* (k. k. Kriegs-Archiv, 1883), pp. 245–261: the staff history, hour by hour. |
| `klopp-1683.txt` | Klopp, *Das Jahr 1683* (1882); Fraktur OCR, hard to read. Also fetched by `forces.sh`. |
| `toifel-1883.txt`, `smolle-1883.txt` | Toifel and Smolle, popular histories of 1883 (Fraktur OCR); no usable clock times. |
| `thuerheim-starhemberg-1882.txt` | Thürheim's life of Starhemberg (1882); Fraktur OCR, no usable times. Also fetched by `forces.sh`. |
| `malden-1883.txt` | Malden, *Vienna 1683* (1883), pp. 85–103: the battle, noon, "four or five o'clock". |
| `hammer-1830-vol6.txt` | Hammer-Purgstall, *Geschichte des osmanischen Reiches* vol. 6, pp. 412–413: times and the note on Huhn and Suttinger. |
| `kluczycki-1883.txt` | Kluczycki's 1883 documents on John III; l. 3101 the 3 a.m. letter. |
| `renner-1883.txt` | Renner, *Wien im Jahre 1683* (1883), pp. 426–436, l. 859 Kunitz's title "von neun Uhr früche biß 4 Uhr Abents"; quotes Dupont. |
| `ghdi-tuerkische-niederlage.pdf` | German History in Documents: German translation of the True and Exact Relation. |
| `wgw-*.json` | Wien Geschichte Wiki (revisions API): Zweite Türkenbelagerung (1683), Kahlenberg, Kara Mustafa, Johann Sobieski, Türkenschanze, Ernst Rüdiger Starhemberg. |
| `wp-<lang>-*.json`, `.wikitext` | Wikipedia en (Battle of Vienna, Starhemberg, Kara Mustafa), de (Schlacht am Kahlenberg, Zweite Wiener Türkenbelagerung), pl (Bitwa pod Wiedniem, Jan III Sobieski). |

### What could not be fetched

- **Dupont**, *Mémoires pour servir à l'histoire de Jean III* (ed. Janicki, 1885): HathiTrust only, behind a Cloudflare check. Quoted second-hand from Renner.
- **The siege diaries of Hocke, Ghelen and Kunitz**: no free text found; used through Camesina, Hammer and Renner (Kunitz's title).
- **Lorraine's and Starhemberg's own reports**: not found as free texts.
- **Silahdar** and **Kreutel**, *Kara Mustafa vor Wien* (1955): not free (the Internet Archive copy is lending only). The Ottoman side is known here only through Hammer, Camesina and de.wikipedia.
- **Rieder**, *Johann III Sobieski in Wien* (1882), and **Lochner** (1831): HathiTrust only.
- **Stoye**, *The Siege of Vienna*: in copyright; known only through Wikipedia's citations.

## Forces and people

### Notes

| File | What it holds |
|---|---|
| `notes/forces.md` | The texts and how far to trust them (§ 1). The relief army by wing, with the totals and their spread (§ 2): the Imperial, Saxon, Bavarian, Circle and Polish contingents, Kriegsjahr's order of battle, Kochowski's twenty Polish foot regiments, and the evidence that Lubomirski stood on the left with Lorraine. The garrison and the militia (§ 3). The Ottoman army: the 7 September muster, the wings and the trenches, and the spread from 30,000 to 107,000 (§ 4). The ground each man, horse and gun took, from Montecuccoli, the Feldzüge des Prinzen Eugen and Kriegsjahr's appendix on the Poles (§ 5). Losses, guns and standards (§ 6). A proposed split into 62 units, 56 after six named merges, each with its strength, front × depth, place and time, and commander (§ 7). Choices left for the map (§ 8). |
| `notes/people.md` | Thirty-odd people: role, where and when, fate, and the unit each rides with. Includes Sobieski, Jakub, Lorraine, Max Emanuel, Johann Georg III, Waldeck, both Badens, Eugene, Starhemberg, the hetmans, Lubomirski, d'Aviano, Goltz, Kolschitzky, Kara Mustafa, Ibrahim of Buda, Kara Mehmed, Murad Giray and the vassal princes. Things the usual story tells without a 1683–1700 source (the coffee house, "Venimus, vidimus, Deus vicit") are marked USUAL TELLING. |

### Downloads (`fetch.d/forces.sh`)

| File | Text |
|---|---|
| `sobieski-listy-1823.txt`, `sobieski-lettres-1827.txt` | Sobieski's letters to the queen: Raczyński's Polish edition (1823) and Plater's French translation (1827). The letter of 13 September is quoted from the chronology agent's Wikisource copy (`sobieski-listy-wikisource.txt`, Lwów 1883, pp. 63–68). |
| `sobieski-copia-1683.txt` | The letter of 13 September in German print, 1683 ("Aus des Groß-Veziers Gezelt"): the Prophet's flag sent to Rome, the janissaries left in the approaches, the Kihaja killed. |
| `relation-victoria-1683.txt` | *Ausführliche Relation von der Victoria* (1683), the Saxon account: Saxon battalions 6 + 4 + 2, the four battalions lent to the king, the fight in the hollow way, Waldeck's refusals, Goltz and Lorraine at midday, the Türkenschanze and its 6 guns. |
| `eng-true-exact-relation-1683.txt`, `-0.txt`, `-b.txt` | *A True and Exact Relation* (London 1683), three issues: 200,000 Turks, "near 100 Men" lost in the hills, Croy killed, 75 + 14 guns and later about 120, Ibrahim of Buda strangled. |
| `eng-particular-relation-1683.txt`, `eng-brief-account-1683.txt` | Two more London relations of 1683. Fetched, little used. |
| `vaelckeren-diary-1684.txt` | Vaelckeren's diary of the siege in English (1684): garrison of "hardly ... Ten Thousand effective", the officers, the order of the relief army, the evening sally, the great standard. Poor OCR. |
| `kriegsjahr-1683.txt` | *Das Kriegsjahr 1683* (k.k. Kriegs-Archiv, 1883): contingents pp. 232–236, order of battle pp. 237–239, Ottoman muster pp. 241–243, battle pp. 244–261, losses and booty pp. 261–266, garrison and militia pp. 143–153, Kolschitzky pp. 189–190, appendices on organisation pp. 325–338. The main source for § 2–§ 6. |
| `klopp-1683.txt`, `renner-1883.txt`, `toifel-1883.txt` | Klopp (1882), Renner (1883), Toifel (1883). Fraktur OCR, badly garbled; used only through Kriegsjahr's citations. |
| `camesina-1865.txt` | Camesina, *Wiens Bedrängniss im Jahre 1683* (1865): Kolschitzky's crossing (p. ~43), his death entry (p. ~47 n.), and his petitions of 1684 (Anhang XXXI–XXXIII), which do not mention coffee. |
| `kluczycki-1883.txt` | Kluczycki, *König Johann III. vor Wien* (1883): the Polish line (p. ~66), Prince Jakub's diary (pp. 70–72), Dupont on the Mass, Polish names and losses (pp. 75–76). |
| `antheil-sachsen-1831.txt` | The Saxon study of 1831 on Saxony's part in the relief. Fetched, checked, not quoted. |
| `thuerheim-starhemberg-1882.txt` | Thürheim's life of Starhemberg (1882). Fraktur OCR, not quoted. |
| `twardowski-spis-1883.txt` | Twardowski, *Spis rycerstwa polskiego walczącego z Janem III* (Poznań 1883): totals after Ulich/Hormayr (84,800), Wagner (64,500) and Naruszewicz (34,400 for the whole crown army); Załuski's "non excessisse" 20,000; Hormayr's three lines; Jabłonowski's relation to the Sejm, with Lubomirski on the left. |
| `cantemir-othman-1756.txt` | Cantemir, *History of the Growth and Decay of the Othman Empire* (English, 1756 print), Book IV §§ LXVIII–LXXX (about ll. 45120–45700): the council, Ibrahim's advice, the three commands, the flight, 108 guns. Written c. 1715, so marked modern. |
| `hammer-gor-3.txt` | Hammer-Purgstall, *Geschichte des osmanischen Reiches*, 2nd ed., vol. 3 (1835), pp. 736–747: 200,000 before Vienna, the janissaries at the Türkenschanze with 10 guns, 300 guns, the coffee story (p. 741). |
| `montecuccoli-memoires-1712.txt` | Montecuccoli, *Mémoires* (1712), pp. 39–47, 101, 189–191: the ground each man and horse takes, squadrons of 150 three deep, battalions six deep, the distance between lines. |
| `montecuccoli-veltze-2.txt` | Veltzé's edition of Montecuccoli's writings, vol. 2 (1899). Fetched, not quoted. |
| `feldzuege-eugen-1.txt` | *Feldzüge des Prinzen Eugen von Savoyen* vol. 1 (1876), pp. 372–391, 535: Imperial drill around 1700 (files, ranks, squadrons, intervals). |
| `gorski-piechota-1893.txt`, `gorski-artylerya-1902.txt` | Górski, *Historya piechoty polskiej* (1893) and *Historya artyleryi polskiej* (1902): six ranks for the Polish foot. |
| `wrede-wehrmacht-1.txt` | Wrede, *Geschichte der k. und k. Wehrmacht* vol. 1 (1898): regimental histories. Fetched, not quoted. |
| `wgw-*.html`, `.txt` | Wien Geschichte Wiki: the second siege, the Türkenbelagerung, Starhemberg, Lorraine, Sobieski, Kara Mustafa, d'Aviano, Kollonitsch, Liebenberg, the Bürgermiliz, the Kolschitzky monument and Kolschitzky-Hof, the Löwel and Burg bastions. |
| `hgm-saal-i.html`, `hgm-feldherrenhalle.html`, `.txt` | Heeresgeschichtliches Museum pages for Hall I (Thirty Years' War to 1700) and the Hall of Generals. |
| `wpen-*`, `wpde-*`, `wppl-*` (`.json` plain text, `.wikitext`) | Wikipedia. English: the battle, the Great Turkish War, the hussars, the Imperial and Reich armies, the Polish army, and the people in `notes/people.md`. German: the siege, the battle, the Kaiserliche Armee, the Reichsarmee, the Husaria, Lorraine, Waldeck, Starhemberg, Kolschitzky, Liebenberg, Kara Mustafa, Murad Giray. Polish: the battle, the husaria, the pancerni, the crown army, Jakub, the hetmans, Lubomirski, Kulczycki, Kara Mehmed, Kara Mustafa. |

### What could not be fetched

- **Wimmer**, *Wiedeń 1683* (1983) and *Odsiecz wiedeńska*; **Sikora** on the hussars; **Kreutel**, *Kara Mustafa vor Wien*; **Silahdar**; **Şakul**; **Ágoston**: in copyright or not free. Their figures are used only as Wikipedia reports them.
- **Dupont's *Mémoires*** (ed. Janicki 1885): not free; used through Kluczycki.
- **Coyer**, *Histoire de Jean Sobieski*, which Kriegsjahr uses for Sobieski's written order, and the ***Réponse d'un officier***: not found as free texts; used through Kriegsjahr.
- **Dolleczek** (1883), Kriegsjahr's source for Polish organisation: not found.
- **Cantemir** in the Internet Archive item `in.ernet.dli.2015.245585`: the OCR is unreadable, so the 1756 Eighteenth Century Collections copy is used instead.
- **Imperial drill regulations of the 1680s**: no printed regulation of the period found free. Montecuccoli and the Feldzüge (which summarises the regulations of 1697 and after) stand in for them.

## Topography: the ground of 1683

### Notes and scripts

| File | What it holds |
|---|---|
| `notes/topography.md` | The proposed view (center 16.333, 48.248; 9.4 × 11.0 km, the whole city in view); the hills with BEV heights and their 1683 names (the Leopoldsberg was then the Kahlenberg, today's Kahlenberg the Sauberg or Josephsberg); the Danube of 1683 after Hohensinner 2013; the period maps fitted and their errors; villages and churches; ground cover from the 1829 Kataster and what of it stands for 1683; the fortification, trenches, glacis and camp; streams and old roads; the elevation model (BEV DTM over GLO-30, with the differences); modern works to leave out; missing feature kinds. Claims marked **[attested: …]**, **[modern: …]** or **[inferred]**. |
| `fit.mjs`, `fits/<map>.json` | Fits a period map to lon/lat on control points (affine, second-order, thin-plate spline; leave-one-out RMS picks the best). `node research/fit.mjs all` prints the summary; `<map> px x,y` and `<map> ll lon,lat` convert. Fits: `suttinger-1684` (9 points, affine RMS 88 m, LOO 135 m), `suttinger-1688` (13 points, TPS LOO 1,300 m; 200–600 m in the middle), `jla-sektion-71` (6 points, TPS LOO 162 m), `hohensinner-1632` (5 points, affine RMS 121 m; serves the 1726 figure too). |
| `dem.mjs` | Samples GLO-30 or (`--bev`) the BEV extract: `at`, `top`, `low`, `line`, `compare` (GLO-30 minus BEV); `fetch-bev` reads the frame from the BEV COG by range requests and writes `downloads/topo-bev-dtm-5m.{bin,json}`. |
| `kataster.mjs` → `notes/kataster-1829.geojson` | The Franziszeischer Kataster's 97,467 parcels (in the ground's frame, 16.10–16.57 E, 48.14–48.35 N) merged by kind on a 10 m grid into 1,157 polygons (vineyard, woods, fields, meadow, pasture, gardens, built, water, marsh, heath); `stats` prints the area of each kind in the view and its share of each 25 m height band. |
| `raster.mjs` | A grid over lon/lat for `kataster.mjs` (adapted from Gettysburg's). |
| `osm-features.mjs` → `notes/osm-features.geojson` | Peaks, villages, churches, castles, the streams (today's line, culverts marked), the roads on old village lines, the modern works to leave out (quarries, landfills, railways, embankments, motorways), the city's fortification and the historic streams of about 1780 and Danube of 1829 from Vienna's open data; each with its OSM or OGD id and licence. |
| `queries/osm-*.overpassql` | The Overpass queries: named places, water, roads, land cover, modern works. |

### Downloads (`fetch.d/topography.sh`)

| File | Text |
|---|---|
| `ogd/stadtbefestigung.json` | Vienna's fortification, 16th–19th c. (Stadt Wien OGD STADTBEFESTIGOGD, WFS, CC BY 4.0). |
| `ogd/hist-gewaesser.json` | Historic streams of about 1780 (Hohensinner 2019) and Danube, Wienfluss, Liesing of 1829 (OGD HISTGEWAESSEROGD, CC BY 4.0). |
| `ogd/franz-kataster-1829.json` | Franziszeischer Kataster 1829, land use by parcel, bbox 16.10–16.57 E, 48.14–48.35 N (OGD FRANZKATOGD, CC BY 4.0, 90 MB). |
| `ogd/fliessgewaesser.json` | Today's streams (OGD FLIESSGEWOGD, CC BY 4.0). |
| `maps/suttinger-1688-wm593923.jpg` | Suttinger/Bodenehr, *Grund-Riss … Wienn* 1688, with the environs (Wien Museum 593923, CC0). |
| `maps/suttinger-trenches-wm59011.jpg` | Suttinger, the Ottoman approaches (Wien Museum 59011, CC0). |
| `maps/loschge-1683-prospect-wm59659.jpg` | Loschge, prospect of the relief, 1683, with key (Wien Museum 59659, CC BY 4.0). |
| `maps/suttinger-1684-plan.jpg`, `maps/alten-allen-1686.jpg` | City plans (Wikimedia Commons, public domain). |
| `maps/jla-sektion-71.jpg` | Josephinische Landesaufnahme, Lower Austria Sektion 71, 1773–81 (Commons, public domain). |
| `maps/aufnahme-1872-*.jpg`, `maps/aufnahme-1875-4757-1a.jpg` | Third military survey sheets 4656-4d, 4657-3c, 4756-2b, 4757-1a (Commons, public domain). |
| `topo-hohensinner-2013-riverscape.pdf`, `topo-hohensinner-2013-method.pdf`, `.txt` | Hohensinner et al. 2013, Water History 5 (Springer open access, CC BY): the reconstructed Vienna Danube 1529–2010; `maps/hohensinner-1632.jpg`, `-1726.jpg` cut from Figs. 3 and 4 with `pdfimages`. |
| `osm-{named,water,roads,landcover,modern}.json` | OpenStreetMap (ODbL) via Overpass, bbox 48.14–48.35 N, 16.10–16.57 E. |
| `osm-klosterneuburg.json` | OpenStreetMap buildings of Klosterneuburg's old core (ODbL), for its blocks. |
| `topo-wp-de-*.wikitext` | German Wikipedia (CC BY-SA): the hills and their names, the church and castle on the Leopoldsberg, the Türkenschanzpark, the streams, the villages, the city walls, the siege, the battle. |
| `topo-bev-dtm-5m.bin`, `.json` | BEV ALS DTM (edition 15.09.2024, 1 m, bare earth, CC BY 4.0), read at its 4 m overview and resampled to 5 m in lon/lat by `dem.mjs fetch-bev`, over 16.12–16.44 E, 48.15–48.34 N (east of that is the next tile). |
| `../.terrain-cache/Copernicus_DSM_COG_10_N48_00_E016_00_DEM.tif` | Copernicus GLO-30 (what `tools/terrain.mjs` reads). |

### What could not be fetched

- **MAPIRE / Arcanum** mosaics of the Josephinische Landesaufnahme and the Kataster: a paid WMTS. Not used.
- **The JLA sheet north of Sektion 71** (Kahlenberg and Leopoldsberg): not on Commons.
- **Wien Kulturgut's georeferenced plans** (Steinhausen 1710, Huber 1773, Nagel 1780): only rendered in the viewer, no tile or WMS endpoint; the Kataster vectors stand in.
- **SLUB / Deutsche Fotothek** copy of Suttinger 1688: only 1,600 px; the Wien Museum copy is used.
- **The Arbesbach**: no line in OSM or Vienna's stream layers.

## Building `battle.yaml`

`node research/assemble.mjs` writes `../battle.yaml`. Then run
`node research/check.mjs`, `node tools/terrain.mjs` (only when the relief
changes) and `npm run build`. The scripts read `downloads/` and `notes/`, so
run `fetch.sh` first on a fresh clone.

| File | What it does |
|---|---|
| `battle.in.yaml` | The hand-written battle: header, view, sides, relief (BEV grid over GLO-30, 705 modern works left out), the named features (churches, castle, hermitage, gates, the Türkenschanze, the vizier's tent, the hills with their 1683 names), people with their tracks and events, moments, weather, notes and sources. Holds three placeholders, `@@EXCLUDES@@`, `@@AREAS@@` and `@@FEATURES@@`, for what `geometry.mjs` makes. |
| `geometry.mjs` → `downloads/geometry.json` | Turns the open data into map features on a 10 m grid over the ground's frame (`FRAME`: 16.12–16.55 E, 48.15–48.34 N, about 32 × 21 km, wider than the view so a wide screen showing the whole battlefield has ground to its edges; `battle.in.yaml`'s `relief.margin` makes the relief as wide). **Beyond the view:** the camp to the extent Kriegsjahr gives (p. 152), the villages first named before 1683, the high roads (Linz, Wiener Neustadt, Simmering), Klosterneuburg's old core from OSM buildings, and today's Danube above the city where the 1829 river stops at Vienna's boundary. **Ground:** Kataster kinds, from fields to stubble; the woods are filled in above 330 m where the Kataster has no parcels. **City:** the hull of the fortification, with a 450 m glacis round it, and the bastion and curtain walls, the ravelins and the counterscarp ditch. **Houses:** the Kataster's stone, timber, public, church and military parcels joined into blocks, with the burnt villages noted. **Danube:** every piece of the 1829 river, clipped to the frame, with its islands as holes. **Streams and roads:** named from OSM. **Camp:** an outline drawn from the sources, minus the city, glacis, river and village houses. **Approaches:** four parallels and three zigzags before the Burg and Löwel bastions. **Excludes:** the modern works. The camp, glacis, approaches and Danube are marked `estimate` with their `why`. |
| `units.mjs` | The 55 units with their tracks, with a note and source on each point; it prints YAML. The Polish wing is laid out as one formation from the centre hussars' place at Dornbach (`PP(a, f)`: metres along the line and forward), and its columns at dawn on the crest (`DP`). A column that turns into a line deploys in the last 6 minutes before it stands, and a unit `formed` at one point but elsewhere at the next is `moving` between them. It warns of points out of time order or outside the view. |
| `assemble.mjs` | Runs `geometry.mjs`, fills the placeholders and puts the units before `people:`. |
| `check.mjs` | Checks the assembled battle. It reports: enemy blocks within 120 m with neither engaged; friendly blocks over each other for more than 10 minutes (oriented rectangles, 5 m slack); moves faster than 250 m a minute; person events more than 120 m from the person; units standing in the Danube; and units `formed` at one point yet more than 150 m away at the next. A clean run prints only the headings. |
