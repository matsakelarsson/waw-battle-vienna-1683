// Named peaks, places, churches, monasteries, castles and historic sites in
// the frame and its margin (bbox S,W,N,E).
[out:json][timeout:120];
(
  node["natural"~"peak|hill|saddle"](48.18,16.22,48.32,16.43);
  node["place"~"suburb|quarter|village|hamlet|neighbourhood|locality|town"](48.18,16.22,48.32,16.43);
  nwr["amenity"="place_of_worship"](48.18,16.22,48.32,16.43);
  nwr["building"~"church|chapel|monastery"](48.18,16.22,48.32,16.43);
  nwr["historic"](48.18,16.22,48.32,16.43);
  nwr["castle_type"](48.18,16.22,48.32,16.43);
);
out center tags;
