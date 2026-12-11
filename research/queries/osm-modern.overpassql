// Modern works that changed the ground: quarries, embankments, dams,
// motorways, landfill, the Danube Island and the regulated banks.
[out:json][timeout:180];
(
  way["landuse"~"quarry|landfill|railway|industrial|construction"](48.18,16.22,48.32,16.43);
  way["man_made"~"embankment|dyke|breakwater"](48.18,16.22,48.32,16.43);
  way["embankment"="yes"](48.18,16.22,48.32,16.43);
  way["waterway"~"dam|weir|lock_gate"](48.18,16.22,48.32,16.43);
  way["highway"~"motorway|trunk"](48.18,16.22,48.32,16.43);
  nwr["place"="island"](48.18,16.22,48.32,16.43);
);
out geom tags;
