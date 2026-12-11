// Rivers, streams (also culverted or in sewers), canals and water areas.
[out:json][timeout:180];
(
  way["waterway"~"river|stream|canal|ditch|drain|brook"](48.18,16.22,48.32,16.43);
  relation["waterway"](48.18,16.22,48.32,16.43);
  way["natural"="water"](48.18,16.22,48.32,16.43);
  relation["natural"="water"](48.18,16.22,48.32,16.43);
  way["water"](48.18,16.22,48.32,16.43);
);
out geom tags;
