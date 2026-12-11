// Roads and tracks, with names: the old village roads and sunken lanes
// (Hohlwege) are among them. Railways for the modern works.
[out:json][timeout:180];
(
  way["highway"~"^(primary|secondary|tertiary|unclassified|residential|track|path|footway|living_street|pedestrian|service)$"]["name"](48.14,16.10,48.35,16.57);
  way["highway"="track"](48.14,16.10,48.35,16.57);
  way["highway"]["name"~"Hohlweg|Steig|Weg"](48.14,16.10,48.35,16.57);
  way["railway"~"rail|light_rail|subway|abandoned|disused"](48.14,16.10,48.35,16.57);
);
out geom tags;
