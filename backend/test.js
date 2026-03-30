const axios = require('axios');
async function test() {
  try {
    const coords = { lat: 40.7128, lon: -74.0060 };
    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["leisure"="fitness_centre"](around:10000, ${coords.lat}, ${coords.lon});
        way["leisure"="fitness_centre"](around:10000, ${coords.lat}, ${coords.lon});
      );
      out center;
    `;
    const response = await axios.post('https://overpass-api.de/api/interpreter', overpassQuery, {
      headers: { 'Content-Type': 'text/plain' }
    });
    console.log("Success! Data length:", response.data.elements.length);
  } catch (err) {
    console.error("Error:", err.message, err.response?.data);
  }
}
test();
