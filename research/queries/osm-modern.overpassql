// Modern works that changed the ground: quarries, embankments, dams,
// motorways, landfill, the Danube Island and the regulated banks.
[out:json][timeout:180];
(
  way["landuse"~"quarry|landfill|railway|industrial|construction"](48.14,16.10,48.35,16.57);
  way["man_made"~"embankment|dyke|breakwater"](48.14,16.10,48.35,16.57);
  way["embankment"="yes"](48.14,16.10,48.35,16.57);
  way["waterway"~"dam|weir|lock_gate"](48.14,16.10,48.35,16.57);
  way["highway"~"motorway|trunk"](48.14,16.10,48.35,16.57);
  nwr["place"="island"](48.14,16.10,48.35,16.57);
);
out geom tags;
