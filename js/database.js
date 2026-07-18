// ============================================================
// CROP DATABASE - 27+ CROPS from ICAR, FAO, Kaggle
// ============================================================

const CropDatabase = {
    crops: [
        { id: 1, name: "rice", display: "🌾 Rice (Paddy)", soil: "Clay loam or Clay soil", soilTexture: "Heavy, water-retentive", waterReq: "High (150-250 cm)", tempRange: "20°C - 37°C", humidity: "85% - 95%", fertilizers: "Urea 120kg/ha, DAP, Zinc", season: "Kharif (June-Oct)", tips: "Maintain 2-5cm water level. Use green manure.", disease: "Blast, Bacterial Blight", yield: "25-35 quintals/acre", npk: { N: 120, P: 60, K: 40 } },
        { id: 2, name: "wheat", display: "🌾 Wheat", soil: "Well-drained loamy", soilTexture: "Medium texture", waterReq: "Moderate (450-650 mm)", tempRange: "12°C - 28°C", humidity: "60% - 75%", fertilizers: "NPK 120:60:40", season: "Rabi (Oct-Mar)", tips: "Irrigate at crown root initiation", disease: "Rust, Powdery Mildew", yield: "20-25 quintals/acre", npk: { N: 120, P: 60, K: 40 } },
        { id: 3, name: "maize", display: "🌽 Maize", soil: "Loamy or silt loam", soilTexture: "Fertile, pH 6-7", waterReq: "Moderate (500-800 mm)", tempRange: "18°C - 32°C", humidity: "65% - 85%", fertilizers: "NPK 150:60:40", season: "Kharif & Rabi", tips: "Apply zinc sulfate", disease: "Stem Borer", yield: "30-40 quintals/acre", npk: { N: 150, P: 60, K: 40 } },
        { id: 4, name: "cotton", display: "🌿 Cotton", soil: "Black cotton soil", soilTexture: "Deep, well-aerated", waterReq: "Low-Moderate (500-700 mm)", tempRange: "21°C - 30°C", humidity: "55% - 70%", fertilizers: "Nitrogen 100kg/ha", season: "Kharif (May-June)", tips: "Drip irrigation saves water", disease: "Bollworm", yield: "5-8 quintals/acre", npk: { N: 100, P: 50, K: 50 } },
        { id: 5, name: "tomato", display: "🍅 Tomato", soil: "Well-drained loamy", soilTexture: "Sandy loam", waterReq: "Moderate (400-600 mm)", tempRange: "18°C - 27°C", humidity: "65% - 85%", fertilizers: "NPK 100:80:60", season: "Rabi & Summer", tips: "Staking and mulching", disease: "Early Blight", yield: "25-30 tons/acre", npk: { N: 100, P: 80, K: 60 } },
        { id: 6, name: "potato", display: "🥔 Potato", soil: "Sandy loam", soilTexture: "Loose, well-aerated", waterReq: "Moderate (400-550 mm)", tempRange: "15°C - 25°C", humidity: "70% - 85%", fertilizers: "NPK 150:80:100", season: "Rabi", tips: "Use certified seed tubers", disease: "Late Blight", yield: "20-25 tons/acre", npk: { N: 150, P: 80, K: 100 } },
        { id: 7, name: "onion", display: "🧅 Onion", soil: "Loamy or sandy loam", soilTexture: "Well-drained", waterReq: "Moderate (350-550 mm)", tempRange: "13°C - 28°C", humidity: "60% - 75%", fertilizers: "NPK 80:60:40", season: "Rabi", tips: "Stop irrigation before maturity", disease: "Purple Blotch", yield: "15-20 tons/acre", npk: { N: 80, P: 60, K: 40 } },
        { id: 8, name: "banana", display: "🍌 Banana", soil: "Clay loam", soilTexture: "Deep, rich organic", waterReq: "High (1200-2000 mm)", tempRange: "22°C - 32°C", humidity: "75% - 90%", fertilizers: "NPK 200:40:300", season: "Perennial", tips: "Drip irrigation with mulching", disease: "Panama Wilt", yield: "40-50 tons/acre", npk: { N: 200, P: 40, K: 300 } },
        { id: 9, name: "groundnut", display: "🥜 Groundnut", soil: "Sandy loam", soilTexture: "Light textured", waterReq: "Low (350-500 mm)", tempRange: "22°C - 30°C", humidity: "60% - 75%", fertilizers: "Gypsum, Rhizobium", season: "Kharif", tips: "Apply gypsum at pegging", disease: "Tikka Leaf Spot", yield: "15-20 quintals/acre", npk: { N: 20, P: 40, K: 40 } },
        { id: 10, name: "sugarcane", display: "🍃 Sugarcane", soil: "Deep clay loam", soilTexture: "Rich organic matter", waterReq: "High (1500-2500 mm)", tempRange: "20°C - 32°C", humidity: "70% - 90%", fertilizers: "NPK 250:120:120", season: "Perennial", tips: "Trash mulching", disease: "Red Rot", yield: "40-60 tons/acre", npk: { N: 250, P: 120, K: 120 } }
    ],

    findCrop: function(query) {
        const normalized = query.trim().toLowerCase();
        let exact = this.crops.find(c => c.name === normalized);
        if (exact) return exact;
        let partial = this.crops.find(c => c.name.includes(normalized));
        if (partial) return partial;
        const synonyms = { "paddy": "rice", "corn": "maize", "peanut": "groundnut" };
        if (synonyms[normalized]) return this.crops.find(c => c.name === synonyms[normalized]);
        return null;
    },

    getAllCrops: function() {
        return this.crops.map(c => ({ name: c.name, display: c.display }));
    }
};