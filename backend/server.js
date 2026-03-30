require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- Database Connection ---
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri || mongoUri.includes('<YOUR_ATLAS_URI_HERE>')) {
      console.warn('⚠️ WARNING: MongoDB URI is not set in .env. Authentication routes will fail.');
      return;
    }
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Connected Successfully');
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
  }
};
connectDB();


// --- Auth Routes ---
app.use('/api/auth', require('./routes/authRoutes'));

// --- User Data Routes ---
app.use('/api/user', require('./routes/userRoutes'));


// --- Maps API (Proxy) ---
const generateMockAttributes = (id, name) => {
  const seed = name.length + parseInt(id.substring(0, 5) || "0");
  const prices = [25, 45, 60, 85, 120, 150];
  const price = prices[seed % prices.length];
  const rating = (3.5 + (seed % 15) * 0.1).toFixed(1);
  const allFacilities = ["Cardio", "Free Weights", "Sauna", "24/7 Access", "Pool", "Yoga Studio", "Personal Trainers", "Spa", "Powerlifting", "CrossFit", "Heavy Bags", "Smoothie Bar"];
  const numFacilities = 3 + (seed % 6);
  const facilities = [];
  for (let i = 0; i < numFacilities; i++) {
    facilities.push(allFacilities[(seed + i * 2) % allFacilities.length]);
  }
  const imageIds = ["1534438327276-14e5300c3a48", "1540497077202-7c8a3999166f", "1571019614242-c5c5dee9f50b", "1593079831268-3381b0a5e46c", "1558611848593-1940d6cfa9ff", "1518611012118-696072aa579a"];
  const image = `https://images.unsplash.com/photo-${imageIds[seed % imageIds.length]}?auto=format&fit=crop&q=80&w=800`;
  return { price, rating: parseFloat(rating), facilities: [...new Set(facilities)], image };
};

const geocodeCity = async (city) => {
  try {
    const res = await axios.get(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1&addressdetails=1`,
      { headers: { 'User-Agent': 'FitLocatorApp/1.0' } }
    );
    if (res.data && res.data.length > 0) {
      const place = res.data[0];
      // Use a larger radius for countries vs cities based on the result type
      const type = place.type || place.class || '';
      const isCountry = type === 'country' || place.addresstype === 'country';
      return {
        lat: parseFloat(place.lat),
        lon: parseFloat(place.lon),
        radius: isCountry ? 25000 : 15000  // 25km for countries, 15km for cities
      };
    }
  } catch (error) {
    console.error("Geocoding failed", error.message);
  }
  return { lat: 40.7128, lon: -74.0060, radius: 15000 }; // Default NYC
};

const OVERPASS_ENDPOINTS = [
  'https://lz4.overpass-api.de/api/interpreter',
  'https://z.overpass-api.de/api/interpreter',
  'https://overpass-api.de/api/interpreter'
];

app.get('/api/gyms', async (req, res) => {
  try {
    let city = req.query.city || 'New York';
    const coords = await geocodeCity(city);
    const radius = coords.radius || 15000;
    
    // Query both nodes AND ways (buildings) - many Asian gyms are mapped as ways
    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["leisure"="fitness_centre"](around:${radius}, ${coords.lat}, ${coords.lon});
        way["leisure"="fitness_centre"](around:${radius}, ${coords.lat}, ${coords.lon});
        node["sport"="fitness"](around:${radius}, ${coords.lat}, ${coords.lon});
        way["sport"="fitness"](around:${radius}, ${coords.lat}, ${coords.lon});
      );
      out center;
    `;

    let response = null;
    let lastError = null;

    for (const endpoint of OVERPASS_ENDPOINTS) {
       try {
         const axiosRes = await axios.post(endpoint, overpassQuery, { headers: { 'Content-Type': 'text/plain' }, timeout: 30000 });
         response = axiosRes;
         break;
       } catch (err) {
         lastError = err;
       }
    }

    if (!response || !response.data) {
       throw lastError || new Error("All endpoints failed");
    }

    const elements = response.data.elements || [];
    const gyms = elements
      .filter(el => el.tags && el.tags.name)
      .slice(0, 25)  // Bumped from 15 to 25
      .map(el => {
        const name = el.tags.name;
        const id = el.id.toString();
        const address = el.tags['addr:street'] ? `${el.tags['addr:housenumber'] || ''} ${el.tags['addr:street']}`.trim() : city;
        const mockData = generateMockAttributes(id, name);

        // For ways, coordinates come from el.center; for nodes they're directly el.lat/el.lon
        const lat = el.lat || (el.center && el.center.lat);
        const lon = el.lon || (el.center && el.center.lon);

        return {
          id, name, location: address, price: mockData.price, rating: mockData.rating,
          lat, lon,
          facilities: mockData.facilities, image: mockData.image, timings: el.tags.opening_hours || "6:00 AM - 10:00 PM",
          rules: "Always wipe down equipment after use. Follow staff guidelines.",
          description: `Welcome to ${name}, located in ${city}. This authentic local fitness center provides top-notch equipment and an inviting community.`
        };
      });

    if (gyms.length === 0) {
       return res.json([
         {
            id: "fallback-1", name: `${city} Fitness Center`, location: `123 Main St, ${city}`, price: 50, rating: 4.5, 
            facilities: ["Cardio", "Free Weights"], image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800",
            timings: "24/7", rules: "Bring towel", description: "Default gym"
         }
       ]);
    }
    res.json(gyms);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch gym data' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
