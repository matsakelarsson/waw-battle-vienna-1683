// Today's woods, vineyards, meadows, orchards and gardens.
[out:json][timeout:180];
(
  way["landuse"~"forest|vineyard|meadow|orchard|allotments|farmland|grass|cemetery"](48.18,16.22,48.32,16.43);
  relation["landuse"~"forest|vineyard|meadow|orchard|farmland"](48.18,16.22,48.32,16.43);
  way["natural"~"wood|scrub|heath|wetland|cliff"](48.18,16.22,48.32,16.43);
  relation["natural"~"wood|wetland"](48.18,16.22,48.32,16.43);
);
out geom tags;
