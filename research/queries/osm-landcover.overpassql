// Today's woods, vineyards, meadows, orchards and gardens.
[out:json][timeout:180];
(
  way["landuse"~"forest|vineyard|meadow|orchard|allotments|farmland|grass|cemetery"](48.14,16.10,48.35,16.57);
  relation["landuse"~"forest|vineyard|meadow|orchard|farmland"](48.14,16.10,48.35,16.57);
  way["natural"~"wood|scrub|heath|wetland|cliff"](48.14,16.10,48.35,16.57);
  relation["natural"~"wood|wetland"](48.14,16.10,48.35,16.57);
);
out geom tags;
