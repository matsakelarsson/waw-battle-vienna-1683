// Rivers, streams (also culverted or in sewers), canals and water areas.
[out:json][timeout:180];
(
  way["waterway"~"river|stream|canal|ditch|drain|brook"](48.14,16.10,48.35,16.57);
  relation["waterway"](48.14,16.10,48.35,16.57);
  way["natural"="water"](48.14,16.10,48.35,16.57);
  relation["natural"="water"](48.14,16.10,48.35,16.57);
  way["water"](48.14,16.10,48.35,16.57);
);
out geom tags;
