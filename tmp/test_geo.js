
const d3 = require('d3-geo');

const projection = d3.geoMercator()
  .center([78.9629, 22.5937])
  .scale(20)
  .translate([0, 0]);

const testPoints = [
  [78.9629, 22.5937], // Center
  [77.1025, 28.7041], // Delhi
  [80.2707, 13.0827], // Chennai
  [72.8777, 19.0760]  // Mumbai
];

console.log("D3 Projection Test (Scale 20):");
testPoints.forEach(p => {
  const projected = projection(p);
  console.log(`[${p}] -> [${projected[0].toFixed(4)}, ${projected[1].toFixed(4)}]`);
});
