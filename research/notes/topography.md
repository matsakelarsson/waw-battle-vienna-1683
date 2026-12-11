# The ground of the relief battle of Vienna, 12 September 1683

Every claim is marked **[attested: source]** (a source of 1683–1700),
**[modern: who]** (later work or today's data) or **[inferred]** (my reading).
Places are `[lon, lat]` (WGS84). Heights are metres above the Adriatic, from
the BEV terrain model (section 9) unless marked. Files named here are in
`research/` (scripts, `fits/`, `notes/`) or `research/downloads/`
(`sh research/fetch.d/topography.sh`). The chronology agent's
`notes/chronology.md` gives the movements; references to it are "chron. A8"
and similar.

---

## 1. The frame

**Proposed view:** west 16.2694, east 16.3966, south 48.1985, north 48.2975;
**center `[16.333, 48.248]`, 9.4 km wide by 11.0 km high** (portrait).
The ground and relief are drawn wider than the view, over 16.12–16.55 E,
48.15–48.34 N (`geometry.mjs` FRAME; `terrain.relief.margin` [1.21, 0.45]),
so that a wide screen showing the whole battlefield has ground to its edges
(added 2026-12-12). The BEV extract (section 9) covers 16.12–16.44 E,
48.15–48.34 N: east of 16.44 is the next BEV tile, and GLO-30 serves there.

What it holds, and why:

- **North:** the Leopoldsberg (then *Kahlenberg*) and the Kahlenberg (then
  *Sauberg* or *Josephsberg*) with the Camaldolese monastery, Kahlenbergerdorf,
  and the Danube at the Wiener Pforte as far as the Kuchelau. The allied
  columns came down from here (chron. A2, B1–B2). Klosterneuburg abbey
  (48.307) lies 1 km beyond the north edge **[inferred]**: it is the
  assembly area of 9–10 September, not part of the battle of the 12th; move
  the north edge to 48.312 if the map should show it.
- **West:** the Hermannskogel (542.8 m, the frame's highest point), the
  Dreimarkstein and the Schafberg, and the Gallitzinberg at the south-west
  corner. Sobieski's Polish wing came down over these ridges to Dornbach and
  Hernals **[modern: Kriegsjahr 1883, chron. A8, B]**.
- **East:** the Danube arms as far as the Tabor and the Unterer Werd, so that
  the Danube of 1683 (section 3) reads as the right flank.
- **South:** the whole fortified city, its glacis and the Ottoman trenches
  before the Burg and Löwel bastions (section 7), and the Schmelz, where Kara
  Mustafa's tent stood (about `[16.316, 48.201]`, at the south edge)
  **[modern: Wien Geschichte Wiki, via chron. A8]**.

**The city should be fully in view** **[inferred]**: the day ends with the camp
taken and the trenches emptied in front of the Burg and Löwel bastions
(chron. B16–B19), and the garrison's signals from the Mölker bastion are
part of the story (chron. A6). The city's far side (Stubentor, Biber
bastion, 16.381) is 1.4 km inside the east edge.

The relief inside the view runs from 157 m (the Danube flood plain) to 543 m
(Hermannskogel): a 380 m drop from the ridge to the river in 5 km
**[modern: BEV DTM 2024]**. With so much real relief, `exaggeration` should be
about 1.5–2, not the default 4 **[inferred]**.

---

## 2. The hills and their names in 1683

The two hills over the Danube swapped names after the battle.

| Today | In 1683 | Top (BEV), height | OSM |
|---|---|---|---|
| **Leopoldsberg** | **Kahlenberg** (Chalwenberge 1130/36; also Kalenberg, Kallenberg) | `[16.34501, 48.27823]`, 426.3 m | node 197884491 |
| **Kahlenberg** | **Sauberg** or **Schweinsberg**; **Josephsberg** after 1628 | `[16.33253, 48.27643]`, 484.3 m | node 195763017 |

- The Leopoldsberg was the old Kahlenberg, with the Babenberg castle burnt in
  1529 and later blown up; Leopold I founded the chapel in 1679, the Ottomans
  destroyed the part already built in 1683, and the rebuilt church was
  consecrated to St. Leopold in 1693, after which the hill took his name
  **[modern: de.wikipedia "Leopoldsberg", `topo-wp-de-Leopoldsberg.wikitext`
  l. 44–48]**.
- Today's Kahlenberg was the *Sauberg* or *Schweinsberg* (for the boar in its
  oak woods); Ferdinand II bought it from Klosterneuburg abbey in 1628, named
  it *Josephsberg* and let the Camaldolese build a hermitage of St. Joseph
  there; it took the name *Kahlenberg* after the neighbour became the
  Leopoldsberg **[modern: de.wikipedia "Kahlenberg",
  `topo-wp-de-Kahlenberg.wikitext` l. 45–51]**.
- So the 1683 sources' "Kahlenberg" is the **Leopoldsberg**, and their
  Camaldolese monastery ("Closter") is on **today's Kahlenberg**. Sobieski's
  mass on the morning of the 12th was in the chapel on the Leopoldsberg
  (chron. B1). Loschge's prospect of 1683 (section 4) has, in its key, "Unten
  am Fuß dieses Bergs ist ein abgebrandtes Closter" ("below at the foot of
  this hill is a burnt monastery") and troops "hinter einer Planque" ("behind
  a fence") **[attested: Loschge 1683, Wien Museum 59659]**.
- In the map, use today's names for the hills and give the 1683 names in the
  labels or key ("Leopoldsberg (then the Kahlenberg)") **[inferred]**.

Other tops in the view (BEV, searched within 150–200 m of the OSM peak):

| Hill | Top | m | OSM peak |
|---|---|---|---|
| Hermannskogel | `[16.29469, 48.27081]` | 542.8 | `[16.29456, 48.27072]` |
| Dreimarkstein | `[16.28423, 48.25870]` | 454.6 | `[16.28430, 48.25870]` |
| Schafberg | `[16.29218, 48.23989]` | 389.2 | `[16.29238, 48.23989]` |
| Gallitzinberg (Wilhelminenberg) | `[16.27339, 48.22036]` | 393.3 | `[16.27568, 48.21942]` |
| Nussberg | `[16.34362, 48.26881]` | 342.0 | `[16.34382, 48.26868]` |

Further OSM peaks (`osm-named.json`; heights from OSM): Vogelsangberg 516,
Latisberg 494, Heuberg 464, Zwei Gehängte 442, Pfaffenberg 415, Bellevuehöhe
388, Michaelerberg 387, Sieveringer Sattel 373, Krapfenwaldl 354, Hackenberg
306, Burgstall 295, Hungerberg 242, Ganserlberg 211, Kalvarienberg 205
**[modern: OSM]**. All are in `notes/osm-features.geojson`, layer `peak`.

The **Nussberg** carried the Ottoman outposts and, on the night of 11/12
September, Leslie's battery (chron. A7, A8, B2). The **Türkenschanze** (the
battery between Döbling and Weinhaus, dug on the night of the 11th, chron. A5)
is drawn on the Josephinische Landesaufnahme as "Türken-Schanz" (the name is already on a view of 1649, so the place may be older than the battery: `topo-wp-de-Türkenschanzpark` **[modern: de.wikipedia]**); read off the
fitted sheet it is at `[16.3355, 48.2316]` (±160 m) **[attested on the 1770s
survey: JLA Sektion 71; position from fits/jla-sektion-71.json]**; today's
Türkenschanzpark lies 300–600 m west of it.

---

## 3. The Danube of 1683

Source: **Hohensinner, Lager, Sonnlechner et al. 2013** (Water History 5,
open access, CC BY; `topo-hohensinner-2013-riverscape.pdf` and `-method.pdf`
with `.txt`), a GIS reconstruction of the Vienna Danube for 1529, 1570, 1632,
1663, 1726, 1780, 1817, 1849, 1875, 1912 and 2010 from period maps. The
figures for 1632 (Fig. 3) and 1726 (Fig. 4) are cut out as
`maps/hohensinner-1632.jpg` and `-1726.jpg` and fitted (section 4: one fit,
RMS 121 m, serves both, as they share the frame). No 1683 state was drawn;
1683 lies between them, and the text says what changed **[modern:
Hohensinner 2013]**:

- **The Wiener Arm** (later the Donaukanal) still took off from the main river
  near **Nussdorf**, at about `[16.3607, 48.2616]` on the 1632 figure, and ran
  along the foot of the hills to the city in two branches: a western one along
  the Wienerwald foot and the **Waschenkittel** further east. Langsteger built a
  spur dike at its head in 1671–80 to keep water in it. **[modern: Hohensinner
  2013]**
- The straight cut of 1,140 m at its head dates from **1700–03**, and the old
  inflow was closed by 1704; only after that is the arm called the Donaukanal.
  So **the arm of 1683 is the 1632 line near Nussdorf, not the 1726 line**
  **[modern: Hohensinner 2013; inferred]**.
- The main stream was the arm later called the **Wolfsarm** or
  **Fahnenstangenwasser**, which in 1726 ran 1–2 km east of the Wiener Arm
  **[modern: Hohensinner 2013, Fig. 4]**.
- **Islands:** the **Unterer Werd** (later Leopoldstadt), about
  `[16.382, 48.217]`, and the **Oberer Werd** (later Rossau), about
  `[16.370, 48.218]`, both read off the fitted 1632 figure; the **Fugbach**
  between the Unterer Werd and the Prater **[modern: Hohensinner 2013,
  Fig. 3]**.
- **Bridges and the Tabor:** the Danube bridges were burnt in July 1683 and
  rebuilt in 1690; the Tabor (the bridgehead on the left bank) was moved in
  1688–98. The 1632 figure has "Tabor II" at about `[16.374, 48.225]`
  **[modern: Hohensinner 2013]**.
- Vienna's open data has the Danube of **1829** (`ogd/hist-gewaesser.json`,
  object "Donau", from the Franziszeischer Kataster), in
  `notes/osm-features.geojson` as layer `historic-water`. It is 146 years
  late and after the canal of 1700–03; use it for the main river's width and
  the Kahlenbergerdorf to Nussdorf bank (where the hill fixes the river) and
  not for the arms below Nussdorf **[inferred]**.

**For the map** **[inferred]:** trace the arms from the fitted 1632 figure
(`node research/fit.mjs hohensinner-1632 px x,y…`), keep the main river
against the Leopoldsberg's foot as in 1829, and draw the Wiener Arm's head at
Nussdorf. Today's river (Danube regulated 1870–75, Neue Donau and Donauinsel
1972–88) is not the 1683 river anywhere below Kahlenbergerdorf.

---

## 4. Period maps, fitted

`research/fit.mjs` fits each map in `research/fits/<map>.json` with an affine
transform, a second-order polynomial (8 or more points) and a thin-plate
spline (TPS), scores each by leave-one-out (LOO) RMS, and keeps the best:
`node research/fit.mjs all` prints the summary, and `node research/fit.mjs
<map> px x,y` turns a pixel into lon/lat. Control points are churches,
castles, gates and village centres, each with its OSM or OGD id in the file.

| Map | File | Points | Best fit | Error |
|---|---|---|---|---|
| **Suttinger 1684**, inner city plan (Commons, public domain) | `maps/suttinger-1684-plan.jpg` | 9 | affine | RMS 88 m, LOO 135 m |
| **Suttinger 1688**, *Grund-Riss … Wienn*, with the environs and the relief army (Wien Museum 593923, CC0) | `maps/suttinger-1688-wm593923.jpg` | 13 | TPS | LOO 1,300 m overall; 200–600 m in the middle (Leopoldsberg 221, Hofburg 280, Nussdorf 395, Klosterneuburg 254–423), 1–2.7 km at the edges (Ottakring 2,696, Camaldolese 2,046, Dornbach 2,000) |
| **Josephinische Landesaufnahme**, Sektion 71 (1773–81; Commons, public domain) | `maps/jla-sektion-71.jpg` | 6 (+1 skipped) | TPS | affine RMS 156 m (LOO 334); TPS LOO 162 m |
| **Hohensinner 2013**, Fig. 3 (1632) and Fig. 4 (1726) (CC BY) | `maps/hohensinner-1632.jpg` | 5 | affine | RMS 121 m (LOO 476; TPS LOO 411) |

Notes on each **[inferred unless marked]**:

- **Suttinger 1684** (SW at the top, about 0.5 m a pixel). The four surest
  points (St. Stephan, St. Peter, Stubentor, Kärntnertor) fit alone predict
  the rest 70–150 m off, so the west quarter (Freyung, Schotten) is drawn
  with real distortion. Good for the bastion names and the trench layout, not
  for metre positions; take the works' outlines from Vienna's open data
  (section 7) instead. Bastions read on it: Kärntner, Burg, Spanier,
  Wasserkunst, Löbl (Löwel), Mölker, Elend, Braun; the Freyung, Judenplatz,
  Franciscan and Dominican houses, the Jesuit college, the arsenal by the
  Elend bastion.
- **Suttinger 1688** (SW at the top) is a fisheye: about 4–5 m a pixel round
  the city and 11–13 m at the villages, with the hills between the Kahlenberg
  and Dornbach squeezed. It is the one period map with the relief army's
  blocks drawn on the ground (between about x 2350–2650 px), and it names the
  villages and marks the Als ("40") between Hernals and Währing. Use it for
  what is where relative to the villages, never for positions.
- **JLA Sektion 71** (north up, about 2.3 m a pixel). The Augartenpalais point
  is skipped: its bearing from St. Stephan is 19° off every other point (the
  sheet is stitched or the palace misread). It shows the Türken-Schanz,
  Pulverturm, Weinhaus, Unter and Ober Döbling, Gersthof, Pötzleinsdorf,
  Neustift and Sievering with their roads, vineyards and woods, about 90 years
  after the battle. The Kahlenberg is on a sheet to the north that is not on
  Commons (section 11). Licence: the scans are public domain on Commons;
  the Austrian State Archives' own copies and Arcanum's mosaic (MAPIRE) are
  not open (section 11).
- **Hohensinner 1632/1726** is a GIS product, so the 121 m is my reading of
  villages drawn as patches, about 6 px at 20 m a pixel.

Fetched and not fitted:

- **Alten-Allen 1686** (`maps/alten-allen-1686.jpg`, Commons, public domain):
  a bird's-eye plan of the inner city that adds nothing to Suttinger 1684 for
  this frame **[inferred]**.
- **Suttinger's trench plan** (`maps/suttinger-trenches-wm59011.jpg`, Wien
  Museum 59011, CC0): the approaches before the Burg and Löwel bastions;
  fit it on the bastion salients of section 7 when the trenches are drawn.
- **Loschge 1683**, prospect from the Kahlenberg side (`maps/loschge-1683-prospect-wm59659.jpg`,
  Wien Museum 59659, CC BY 4.0): a perspective view, which cannot be fitted;
  used for its key (section 2).
- **Franzisco-Josephinische (third) survey 1872–75** (`maps/aufnahme-1872-*.jpg`,
  `aufnahme-1875-4757-1a.jpg`, Commons, public domain): accurate to tens of
  metres and before most of the building; good for checking old road lines
  and the ground before the railways.
- **Franziszeischer Kataster 1829**: used as vectors (section 6), not as a
  raster.

---

## 5. The villages and churches

Village centres (OSM place nodes, `notes/osm-features.geojson` layer `place`)
**[modern: OSM]**; all existed in 1683 except Josefsdorf (round the hermitage,
after 1628) and Neuwaldegg (an estate) **[modern: de.wikipedia village
articles]**. Most were burnt by the Ottomans in July 1683
(Grinzing, Heiligenstadt: `topo-wp-de-Grinzing`, `-Heiligenstadt_Wien`)
**[modern: de.wikipedia]**, so on 12 September they were largely ruins.

| Village | Point | Church (OSM) |
|---|---|---|
| Kahlenbergerdorf | `[16.35505, 48.27471]` | parish church (way 172471258) |
| Josefsdorf (Camaldolese hermitage) | `[16.33616, 48.27506]` | St. Joseph (way 26531578, `[16.33682, 48.27493]`) |
| Nussdorf | `[16.36455, 48.25905]` | (St. Thomas, way 189050281, is of 1787) |
| Heiligenstadt | `[16.35671, 48.25490]` | St. Michael (way 100963254, `[16.35542, 48.25359]`); St. Jakob (way 124243170) |
| Grinzing | `[16.34062, 48.25630]` | |
| Sievering | `[16.32105, 48.25208]` | St. Severin (way 27804355) |
| Neustift am Walde | `[16.30190, 48.25099]` | way 223685576 |
| Salmannsdorf | `[16.29162, 48.25468]` | |
| Pötzleinsdorf | `[16.31024, 48.24159]` | |
| Ober- / Unterdöbling | `[16.34335, 48.24025]` / `[16.34862, 48.24779]` | |
| Gersthof | `[16.32374, 48.23414]` | |
| Weinhaus | `[16.33215, 48.22966]` | |
| Währing | `[16.34432, 48.22621]` | way 27116451 |
| Hernals | `[16.33118, 48.21834]` | way 25429496 |
| Dornbach | `[16.29462, 48.23110]` | way 139449263 |
| Ottakring | `[16.30904, 48.21369]` | way 27231021 |
| Neuwaldegg | `[16.28315, 48.23946]` | |

Castle and church on the Leopoldsberg: the castle, way 209343526
`[16.34644, 48.27799]`; in 1683 a ruin since 1529, and the Leopold chapel half
built (section 2).

Village outlines for 1683 **[inferred]**: take the built (`built`) and garden
cells of the 1829 Kataster round each village core (section 6), not the
1829 suburbs; the Kataster's villages are larger than in 1683, but their
cores are the same streets.

---

## 6. Ground cover

Source: **Franziszeischer Kataster 1829**, Vienna's open data layer
FRANZKATOGD (CC BY 4.0, `ogd/franz-kataster-1829.json`, 71,465 parcels in the
box), dissolved by `research/kataster.mjs` into `notes/kataster-1829.geojson`
(1,157 polygons with holes, simplified to about 8 m, each tagged with its
kind and source). The parcel types map to the site's ground kinds:

| Kataster TYP | Ground kind |
|---|---|
| Wein | vineyard |
| Laubwald, Mischwald, Nadelwald | woods |
| Acker | ploughland (`fields` in the file) |
| WieseT, WieseO, Auwiese | meadow |
| Weideland | pasture |
| Obstgarten, Gemuese, Ziergarten, Park, Friedhof | gardens |
| Stein, Holz, Oefftl, Kirche, Militaer | built (Holz is *wooden buildings*, median 35 m², not woods) |
| Fluss, Bach, Kanal, Teich | water |
| Sumpf | marsh |
| Oedland, Schotter, Felsen, Steinbruch, Lehm-/Ziegelgrube | heath / sand |

Area in the view (ha) **[modern: Kataster 1829, by kataster.mjs stats]**:
fields 1,940, meadow 1,546, woods 1,155, vineyard 1,103, gardens 608, water 494,
built 382, pasture 142, heath 88, marsh 17.

How the kinds lie by height (share of each 25 m band, `node research/kataster.mjs stats`):
vineyards hold 18 % of the ground at 200–225 m, rising to **46 % at 250–275 m**
and 37 % at 275–300 m, then fall away (6 % at 350–375 m); woods hold under
10 % below 300 m, 41 % at 350–375 m and **70–100 % above 400 m**; fields are
the plain (63 % at 200–225 m). So in 1829 the slopes from the villages up to
about 330 m were vineyards with meadows, and the ridges were wooded
**[modern: Kataster 1829]**.

**Gaps in the layer:** it holds no parcels round the Hermannskogel and on the
north slopes of the Kahlenberg (forest outside the surveyed parishes) and
nothing in Lower Austria (Klosterneuburg, Weidling). Fill these as woods
**[inferred: JLA Sektion 71 and the 1872 survey show forest there; the band
statistics give 70–100 % woods above 400 m]**.

**From 1829 to 1683** **[inferred]**:

- The vineyards and woods are the most stable layer: the vineyard rides on the
  Nussberg, Kahlenberg slopes, Grinzing and Sievering are attested from the
  14th century (Leopoldsberg vineyards from 1304: `topo-wp-de-Leopoldsberg`
  l. 46) and walled vineyard terraces of the early modern period were found
  on the Leopoldsberg's south terrace (l. 40) **[modern: de.wikipedia]**.
  Keep them as in 1829.
- The woods on the ridges: as in 1829. The *Sauberg* was named for boar in oak
  woods (section 2), so the upper Kahlenberg was wooded in 1683.
- Fields and meadows on the plain: as in 1829 outside the suburbs.
- **Leave out** everything inside the **Linienwall** of 1704 (Kataster type
  Linienwall; today's Gürtel) that the Kataster shows as built: the suburbs
  between the glacis and the Linienwall were burnt by the defenders before
  the siege and then held the Ottoman camp (section 7). Draw that ground as
  the camp, gardens and ruins, not as 1829 streets.
- Leave out the Kataster's Danube arms below Nussdorf (section 3).
- Use the `Boeschung` (bank) parcels as a hint for terraces and sunken roads
  (section 8).

---

## 7. The city, the camp and the trenches

**Fortification:** Vienna's open data layer STADTBEFESTIGOGD (CC BY 4.0,
`ogd/stadtbefestigung.json`, 208 polygons: bastions, curtains, ravelins,
counterscarp, places of arms, gates) is in `notes/osm-features.geojson` as
layer `fortification`. The layer spans the 16th to 19th centuries: several
ravelins and the outer places of arms post-date 1683; check each against
Suttinger 1684 before drawing **[modern: Stadt Wien; inferred]**. The works
of Ferdinand III and Leopold I were finished in 1672; after the siege the
shattered ravelin was rebuilt, mine galleries were driven up to 100 m into the
glacis, and "the remaining ravelins round the city were completed", none on
the Danube side (`topo-wp-de-Wiener_Stadtmauern` l. 47–58) **[modern:
de.wikipedia]**: so in 1683 only some ravelins stood, the Burg ravelin among
them. The glacis was a bare "Staubwüste" (dust desert) until 1770 (l. 64).

Bastion salients (the vertex farthest from St. Stephan) **[modern: OGD]**:

| Work | Salient |
|---|---|
| Löwel bastion | `[16.36037, 48.20978]` |
| Burg bastion | `[16.36287, 48.20553]` |
| Burg ravelin | `[16.36076, 48.20752]` |
| Löwel ravelin | `[16.35915, 48.21127]` |
| Mölker bastion | `[16.36061, 48.21297]` |
| Elend bastion | `[16.36507, 48.21484]` |
| Neutor bastion | `[16.36881, 48.21475]` |
| Gonzaga bastion | `[16.37505, 48.21319]`, `[16.37881, 48.21192]` |
| Biber bastion | `[16.38061, 48.21141]` |
| Dominikaner bastion | `[16.38073, 48.20823]` |
| Braun bastion | `[16.37742, 48.20541]` |
| Wasserkunst bastion | `[16.37356, 48.20238]` |
| Kärntner bastion | `[16.36800, 48.20317]` |

Gates: Burgtor `[16.3620, 48.2065]`, Kärntnertor `[16.3695, 48.2023]`,
Schottentor `[16.3635, 48.2148]`, Neutor `[16.3695, 48.2157]`, Stubentor
(inner) `[16.3790, 48.2076]`, (outer) `[16.3806, 48.2072]` **[modern: OGD]**.

**The trenches** were dug against the Burg and Löwel bastions and the Burg
ravelin between them (chron. A8; the True Relation 1683 **[attested]**).
Their layout is on Suttinger's trench plan (Wien Museum 59011) and at the top
of Suttinger 1688 (pixels 1440–1600, 780–860, which the 1688 fit puts at
`[16.360, 48.199–48.212]`, ±300 m) **[attested: Suttinger; position
inferred]**. Fit the trench plan on the salients above before drawing them.

**Glacis and burnt suburbs:** the open belt round the walls was cleared, and
the suburbs burnt by the defenders in July 1683 **[modern: general
literature, see chron.]**; draw the glacis about 400–600 m wide from the
counterscarp, as on Suttinger 1684 and Hohensinner's 1632 and 1726 figures
**[inferred]**.

**The Ottoman camp** filled the plain west and south of the city, its front
facing the hills on the line Heiligenstadt–Währing–Hernals–Schönbrunn, with
outposts on the Nussberg and over Sievering and Pötzleinsdorf to Dornbach;
Kara Mustafa's tent was on the Schmelz (chron. A8) **[modern: Kriegsjahr
1883, Renner 1883, Wien Geschichte Wiki]**. Sobieski: the Vizier had
"neither dug in … nor drawn his camp together" **[attested: Sobieski, letter
VIII]**. No period map in hand draws the tents; draw the camp as a spread of
tent areas on the plain between the Als and the Wien, from the glacis out to
the line Währing–Hernals–Ottakring–Schmelz **[inferred]**.

---

## 8. Streams and roads

**Streams.** Today's lines from OSM (layer `stream`, with `culvert: true`
where piped) and the streams of about 1780 from Hohensinner 2019 (OGD
HISTGEWAESSEROGD, CC BY 4.0, layer `historic-water`) **[modern]**. Use the
1780 line where it exists **[inferred]**.

| Stream (1683 name) | Today | Note |
|---|---|---|
| Schreiberbach (Nussbach) | OSM "Schreiberbach", 1780 line in OGD | rises between the Vogelsangberg and the Kahlenberg, through the **Wildgrube**, between Grinzing and Heiligenstadt to Nussdorf (`topo-wp-de-Schreiberbach`) **[modern: de.wikipedia]**. The "Kahlenberg brook" in whose hollow ways the Imperials stood on the morning of the 12th (chron. B) is this valley **[inferred]**. |
| Arbesbach | not in OSM or OGD | a feeder of the Krottenbach, rising in western Grinzing; the line between Ober- and Untersievering since the 14th century (`topo-wp-de-Sievering`, `-Grinzing`, `-Krottenbach_Wien`) **[modern: de.wikipedia]**; no line found; take it from the JLA sheet. |
| Krottenbach | OSM "Krottenbach" and "(alter Verlauf)"; 1780 in OGD | the valley the Imperials came down to the camp (chron. B) |
| Währinger Bach | OSM, 1780 in OGD | |
| Als (Alsbach) | OSM "Alsbach" and "(alter Verlauf)"; 1780 in OGD | 10.6 km, mostly piped (`topo-wp-de-Als_Fluss`) |
| Dornbach | OSM "Dornbach" (upper Als) | |
| Ottakringer Bach | 1780 in OGD only | |
| Nesselbach, Erbsenbach, Halterbach | OSM, 1780 in OGD | |
| Wienfluss | OSM "Wien"; 1829 in OGD | at the south edge |

**Roads.** OSM layer `old-road` holds the roads whose names and lines go back
to the village roads **[modern: OSM; that they keep the 1683 line is inferred
and should be checked against JLA Sektion 71 and the 1872 survey]**:
Heiligenstädter Straße (Vienna–Nussdorf–Klosterneuburg along the river),
Kahlenberger Straße (Nussdorf–Kahlenbergerdorf), Grinzinger Straße,
Cobenzlgasse and Himmelstraße (Grinzing up to the ridge), Sieveringer Straße,
Agnesgasse (Sievering up to the ridge), Krottenbachstraße, Pötzleinsdorfer
Straße, Gersthofer Straße, Währinger Straße, Alser Straße, Hernalser
Hauptstraße, Döblinger Hauptstraße, Nußdorfer Straße, Ottakringer Straße,
Dornbacher Straße, Neustift am Walde, Salmannsdorfer Straße; Wildgrubensteig
and Forstweg Wildgrube (the Wildgrube); Hohlweggasse (a sunken lane by name).

**Hollow ways.** The sources put the Imperials "in the hollow ways" below the
Kahlenberg on the morning of the 12th (chron. B) **[attested: via
chron.]**, and the vineyard slopes are cut by them: draw the roads up from
Grinzing, Sievering, Nussdorf and Heiligenstadt to the ridge as `bank`
landforms with a negative height (sunken roads), 2–4 m deep where the BEV model
still shows the cut **[inferred]**. The **Höhenstraße** (1935) is modern and
is not a 1683 road (layer `modern` does not include it; leave it out).

---

## 9. The elevation model

Three candidates **[modern]**:

| Model | Res. | What | Licence | Fetch |
|---|---|---|---|---|
| Copernicus GLO-30 | 30 m | surface (trees and buildings in) | © DLR/Airbus, free | `tools/terrain.mjs`, tile N48 E016 |
| **BEV ALS DTM** (federal, edition 15.09.2024) | 1 m (overviews 2, 4, 8 … m) | **bare earth** | **CC BY 4.0, BEV** | COG with range requests, `research/dem.mjs fetch-bev` |
| Vienna 1 m DGM | 1 m | bare earth, Vienna only | CC BY 4.0, Stadt Wien | not needed: BEV covers Vienna and Lower Austria in one file |

GLO-30 minus BEV (`node research/dem.mjs compare …`) **[modern]**:

| Point | GLO-30 | BEV | Diff |
|---|---|---|---|
| Leopoldsberg | 427.6 | 425.8 | +1.8 |
| Kahlenberg (wooded) | 491.9 | 483.3 | +8.6 |
| Hermannskogel (tower) | 542.6 | 542.3 | +0.2 |
| Schafberg (wooded) | 400.5 | 389.1 | +11.4 |
| Gallitzinberg (wooded) | 403.2 | 385.3 | **+17.9** |
| Nussdorf | 176.9 | 170.1 | +6.8 |
| St. Stephan | 176.8 | 171.4 | +5.4 |
| `[16.350, 48.210]` (Alsergrund, built) | 207.7 | 194.6 | +13.1 |
| `[16.355, 48.230]` (Währing, built) | 187.8 | 172.2 | +15.5 |
| `[16.385, 48.235]` (Brigittenau) | 184.8 | 161.6 | **+23.2** |

GLO-30 is a surface model: up to 18 m of forest on the ridges and up to 23 m
of city on the plain, which `base_smoothing_m` spreads into false hills.
**Use the BEV DTM** **[inferred]**: `research/dem.mjs fetch-bev` reads the
frame's window from
`https://data.bev.gv.at/download/ALS/DTM/20240915/ALS_DTM_CRS3035RES50000mN2800000E4750000.tif`
(11.7 GB COG, EPSG:3035; the frame lies in this one 50 km tile) at the 4 m
overview, in strips of 256 rows with retries, and writes it resampled to 5 m
in lon/lat as `downloads/topo-bev-dtm-5m.{bin,json}` (Float32, 3,113 ×
3,114 cells, 39 MB). `tools/terrain.mjs` reads only GLO-30 today; using the BEV
grid needs a source option there (a template change) or a GeoTIFF written
from the `.bin` in the shape terrain.mjs expects. Credit: "Höhendaten: ©
BEV, CC BY 4.0".

**Modern changes to the ground** (for `relief.exclude`; OSM layer `modern`
in `notes/osm-features.geojson`) **[modern: OSM; inferred]**:

- **The Danube bank**: the regulation of 1870–75, the Franz-Josefs-Bahn
  embankment and the Heiligenstädter Lände along the river, the Kuchelau
  harbour and its dam (way 209358449), Neue Donau and Donauinsel (1972–88).
  Flatten the flood plain below Kahlenbergerdorf to the river level, and
  draw the 1683 arms (section 3).
- **Quarries** on the Kahlenberg and Leopoldsberg slopes (ways 996135939,
  996138154, 1036907263, 1036907264, 1036985844) and the Sieveringer
  Steinbruch (ways 97847909, 97847923); a landfill by the Leopoldsberg
  (way 996135940). Most are 19th century **[inferred]**; fill them.
- **The Höhenstraße** (1935) cuts and embankments along the ridge.
- **The Türkenschanze** was dug for sand and gravel for centuries (the
  Schreibersche Sandgrube) and built over from 1873; the park dates from 1888
  (`topo-wp-de-Türkenschanzpark`) **[modern: de.wikipedia]**. The ground there
  is not the ground of 1683.
- **The Gürtel and the Vorortelinie** cuttings (railway, 1898), the
  Franz-Josefs-Bahnhof yards, and the U-Bahn on the Donaukanal.
- **The city:** the walls were razed from 1858 (Ringstraße); the glacis is
  level today. The ground of the bastions and ditches must be drawn as
  features, not relief.

---

## 10. What the ground layers need

- **Ground kinds that exist and fit:** vineyard, woods, ploughland, meadow,
  pasture, gardens, marsh, heath, sand, pond (`site/lists.js` GROUND_KINDS).
- **Feature kinds that exist and fit:** village, town (the city), church,
  castle (Leopoldsberg), building (the Camaldolese monastery), woods,
  stream, river, road, track, street, wall, moat (the city ditch), earthwork
  (the Türkenschanze, the trenches), gate, hill (labels), water.
- **Landforms:** hill, ridge, valley, bank (negative: the hollow ways).
- **Missing kinds** **[inferred]**:
  - *Camp* (tent areas): the Ottoman camp is the largest feature south of the
    villages. Could stand in as `fields` with a label, but a `camp` area kind
    would read better.
  - *Siege trench / approach* (zig-zag lines): `earthwork` may serve if it
    draws a trench rather than a rampart.
  - *Glacis*: an open belt; `square` or `fields` may stand in.
  - *Bastion / ravelin*: `wall` lines plus `moat` will do if the outline is
    drawn as the trace.
  - *Ruin* (the burnt villages and the Leopoldsberg chapel): no state flag
    on `village` or `church`.
  - *Danube flood-plain wood* (Au): `woods` plus `marsh` will do.

---

## 11. What could not be fetched

- **MAPIRE / Arcanum** georeferenced mosaics of the Josephinische
  Landesaufnahme and the Kataster: paid WMTS (`mapire.eu/en/wmts/` redirects to
  Arcanum, 404 without an account). Not used.
- **JLA sheet north of Sektion 71** (the Kahlenberg and Leopoldsberg): not on
  Commons.
- **Wien Kulturgut georeferenced plans** (Steinhausen 1710, Huber 1773, Nagel
  1780): served only as rendered images in the viewer; no tile or WMS endpoint
  found. The Kataster vectors were used instead.
- **SLUB / Deutsche Fotothek** Suttinger 1688: only 1,600 px; the Wien Museum
  copy (3,500 px, CC0) was used.
- **data.wien.gv.at WMS** returned a ServiceException; the WFS (`/daten/geo`)
  works.
- **Arbesbach**: no line in OSM or in Vienna's stream layers.
