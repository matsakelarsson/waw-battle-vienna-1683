// Named peaks, places, churches, monasteries, castles and historic sites in
// the frame and its margin (bbox S,W,N,E).
[out:json][timeout:120];
(
  node["natural"~"peak|hill|saddle"](48.14,16.10,48.35,16.57);
  node["place"~"suburb|quarter|village|hamlet|neighbourhood|locality|town"](48.14,16.10,48.35,16.57);
  nwr["amenity"="place_of_worship"](48.14,16.10,48.35,16.57);
  nwr["building"~"church|chapel|monastery"](48.14,16.10,48.35,16.57);
  nwr["historic"](48.14,16.10,48.35,16.57);
  nwr["castle_type"](48.14,16.10,48.35,16.57);
);
out center tags;
