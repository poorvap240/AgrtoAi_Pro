// ============================================================
// MAIN APPLICATION - ALL FEATURES WORKING
// ============================================================

// ========== UTILITY FUNCTIONS ==========
function showToast(message, type = 'success') {
    const colors = { success: 'bg-green-500', error: 'bg-red-500', info: 'bg-blue-500', warning: 'bg-yellow-500' };
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
    const toast = document.createElement('div');
    toast.className = `fixed bottom-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-xl shadow-lg z-50`;
    toast.innerHTML = `<i class="fas ${icons[type]} mr-2"></i>${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

// ========== WEATHER MODULE ==========
let currentWeather = { location: "New Delhi", temperature: 28, humidity: 65, windSpeed: 12, condition: "Partly Cloudy" };

function updateWeather() {
    const temps = [22, 25, 28, 30, 32];
    const humidities = [55, 65, 70, 75, 80];
    const conditions = ['☀️ Sunny', '⛅ Partly Cloudy', '🌤️ Mostly Sunny', '💨 Windy'];
    currentWeather = {
        location: "New Delhi, India",
        temperature: temps[Math.floor(Math.random() * temps.length)],
        humidity: humidities[Math.floor(Math.random() * humidities.length)],
        windSpeed: Math.floor(Math.random() * 15) + 5,
        condition: conditions[Math.floor(Math.random() * conditions.length)]
    };
    displayWeather();
}

function displayWeather() {
    const div = document.getElementById('weatherDisplay');
    if (div) {
        div.innerHTML = `
            <div class="flex justify-between py-1"><span>📍 Location:</span><span class="font-semibold">${currentWeather.location}</span></div>
            <div class="flex justify-between py-1"><span>🌡️ Temperature:</span><span class="font-semibold text-blue-600">${currentWeather.temperature}°C</span></div>
            <div class="flex justify-between py-1"><span>💧 Humidity:</span><span class="font-semibold">${currentWeather.humidity}%</span></div>
            <div class="flex justify-between py-1"><span>🌬️ Wind:</span><span class="font-semibold">${currentWeather.windSpeed} km/h</span></div>
            <div class="flex justify-between py-1"><span>☀️ Condition:</span><span class="font-semibold">${currentWeather.condition}</span></div>
        `;
    }
}

function refreshWeather() {
    const div = document.getElementById('weatherDisplay');
    if (div) div.innerHTML = `<div class="text-center py-4"><div class="loader"></div></div>`;
    setTimeout(() => { updateWeather(); showToast('Weather updated!', 'success'); }, 500);
}

// ========== MARKET MODULE ==========
const basePrices = { "🌾 Rice": 2200, "🌾 Wheat": 2000, "🍅 Tomato": 1600, "🥔 Potato": 1400, "🧅 Onion": 1800, "🌽 Maize": 1900, "🌿 Cotton": 5500 };

function getMarketPrices() {
    const prices = {};
    for (const [crop, base] of Object.entries(basePrices)) {
        const variation = (Math.random() * 25 - 10) / 100;
        prices[crop] = Math.round(base * (1 + variation));
    }
    return prices;
}

function displayMarketPrices(prices) {
    const div = document.getElementById('marketDisplay');
    if (!div) return;
    let html = '';
    for (const [crop, price] of Object.entries(prices)) {
        const trend = price > basePrices[crop] ? '▲' : '▼';
        const color = price > basePrices[crop] ? 'text-green-600' : 'text-red-500';
        html += `<div class="flex justify-between py-1 border-b"><span>${crop}</span><span class="font-semibold ${color}">₹${price} ${trend}</span></div>`;
    }
    html += `<div class="mt-2 text-xs text-gray-500 text-center">Updated: ${new Date().toLocaleTimeString()}</div>`;
    div.innerHTML = html;
}

function refreshMarketPrices() {
    const div = document.getElementById('marketDisplay');
    if (div) div.innerHTML = `<div class="text-center py-4"><div class="loader"></div></div>`;
    setTimeout(() => { displayMarketPrices(getMarketPrices()); showToast('Market prices refreshed!', 'success'); }, 500);
}

// ========== AI ASSISTANT ==========
function getAIResponse(question) {
    const q = question.toLowerCase();
    if (q.includes('rice') && q.includes('season')) return "🌾 Rice grows best in Kharif season (June-October). Temperature: 20-37°C. Humidity: 85-95%.";
    if (q.includes('tomato') && q.includes('pest')) return "🐛 For tomato pests: Use neem oil (5ml/L), install yellow traps, practice crop rotation.";
    if (q.includes('wheat') && q.includes('fertilizer')) return "🌾 Wheat needs NPK 120:60:40 kg/ha. Apply DAP at sowing, Urea in two splits.";
    if (q.includes('cotton') && q.includes('soil')) return "🌿 Cotton grows best in black cotton soil with pH 6.5-7.5.";
    if (q.includes('season')) return "📅 Kharif (June-Oct): Rice, Maize. Rabi (Oct-Mar): Wheat, Potato. Summer: Vegetables.";
    if (q.includes('hello') || q.includes('hi')) return "👋 Hello! Ask me about crops, seasons, fertilizers, pests!";
    return "🌱 Ask me about specific crops like Rice, Wheat, Tomato, or topics like seasons and fertilizers!";
}

function openAIAssistant() {
    const modalId = 'modal_' + Date.now();
    const modalHtml = `
        <div id="${modalId}" class="modal-overlay">
            <div class="modal-content glass-card rounded-2xl shadow-2xl">
                <div class="bg-gradient-to-r from-green-700 to-emerald-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
                    <h3 class="text-xl font-bold">🤖 AI Farming Assistant</h3>
                    <button onclick="closeModal('${modalId}')" class="text-white text-2xl">&times;</button>
                </div>
                <div class="p-5">
                    <div id="chatMessages" style="height: 300px; overflow-y: auto;" class="mb-4 space-y-3">
                        <div class="bg-green-100 rounded-lg p-3">
                            <i class="fas fa-robot text-green-600"></i> <strong>AI Assistant:</strong><br>
                            Hello! Ask me anything about farming!
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <input type="text" id="aiQuestion" placeholder="Ask a question..." class="flex-1 p-3 border rounded-xl">
                        <button onclick="sendAIMessage('${modalId}')" class="bg-green-600 text-white px-5 rounded-xl">Send</button>
                    </div>
                    <div class="mt-3 flex gap-2 flex-wrap">
                        <button onclick="quickAsk('What is rice season?', '${modalId}')" class="text-xs bg-gray-100 px-2 py-1 rounded-full">Rice season?</button>
                        <button onclick="quickAsk('Tomato pest control?', '${modalId}')" class="text-xs bg-gray-100 px-2 py-1 rounded-full">Tomato pests?</button>
                        <button onclick="quickAsk('Wheat fertilizer?', '${modalId}')" class="text-xs bg-gray-100 px-2 py-1 rounded-full">Wheat fertilizer?</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').insertAdjacentHTML('beforeend', modalHtml);
    setTimeout(() => document.getElementById(modalId).classList.add('active'), 10);
}

function sendAIMessage(modalId) {
    const input = document.getElementById('aiQuestion');
    const question = input.value;
    if (!question.trim()) { showToast('Please ask a question!', 'warning'); return; }
    
    const chatDiv = document.getElementById('chatMessages');
    chatDiv.innerHTML += `<div class="bg-blue-100 rounded-lg p-3"><i class="fas fa-user text-blue-600"></i> <strong>You:</strong><br>${question}</div>`;
    input.value = '';
    chatDiv.innerHTML += `<div class="bg-gray-100 rounded-lg p-3" id="typing">🤖 Thinking...</div>`;
    chatDiv.scrollTop = chatDiv.scrollHeight;
    
    setTimeout(() => {
        document.getElementById('typing')?.remove();
        const response = getAIResponse(question);
        chatDiv.innerHTML += `<div class="bg-green-100 rounded-lg p-3"><i class="fas fa-robot text-green-600"></i> <strong>AI Assistant:</strong><br>${response}</div>`;
        chatDiv.scrollTop = chatDiv.scrollHeight;
    }, 500);
}

function quickAsk(question, modalId) {
    const input = document.getElementById('aiQuestion');
    if (input) input.value = question;
    sendAIMessage(modalId);
}

// ========== FERTILIZER CALCULATOR - WORKING ==========
function openFertilizerModal() {
    const crops = CropDatabase.getAllCrops().map(c => `<option value="${c.name}">${c.display}</option>`).join('');
    const modalId = 'modal_' + Date.now();
    const modalHtml = `
        <div id="${modalId}" class="modal-overlay">
            <div class="modal-content glass-card rounded-2xl shadow-2xl">
                <div class="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
                    <h3 class="text-xl font-bold">🧪 Fertilizer Calculator</h3>
                    <button onclick="closeModal('${modalId}')" class="text-white text-2xl">&times;</button>
                </div>
                <div class="p-5">
                    <div class="space-y-4">
                        <div><label class="font-semibold">📏 Area (hectares)</label><input type="number" id="fertArea" class="w-full p-3 border rounded-xl mt-1" placeholder="e.g., 1.5"></div>
                        <div><label class="font-semibold">🌾 Select Crop</label><select id="fertCrop" class="w-full p-3 border rounded-xl mt-1">${crops}</select></div>
                        <button onclick="calculateFertilizer('${modalId}')" class="w-full bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600">Calculate Fertilizer</button>
                        <div id="fertResult" class="hidden"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').insertAdjacentHTML('beforeend', modalHtml);
    setTimeout(() => document.getElementById(modalId).classList.add('active'), 10);
}

function calculateFertilizer(modalId) {
    const area = parseFloat(document.getElementById('fertArea')?.value);
    const cropName = document.getElementById('fertCrop')?.value;
    
    if (!area || area <= 0) { showToast('Enter valid area in hectares', 'error'); return; }
    
    const crop = CropDatabase.findCrop(cropName);
    if (!crop) { showToast('Crop not found', 'error'); return; }
    
    const resultDiv = document.getElementById('fertResult');
    resultDiv.innerHTML = `
        <div class="bg-green-100 p-4 rounded-xl mt-4">
            <div class="font-bold text-green-800">📊 For ${area} hectare(s) of ${crop.display}:</div>
            <div class="mt-2"><i class="fas fa-leaf"></i> Nitrogen: <strong>${crop.npk.N * area} kg</strong></div>
            <div><i class="fas fa-bone"></i> Phosphorus: <strong>${crop.npk.P * area} kg</strong></div>
            <div><i class="fas fa-gem"></i> Potash: <strong>${crop.npk.K * area} kg</strong></div>
            <div class="text-xs text-gray-600 mt-2">💡 Apply 50% basal, 50% top dressing</div>
        </div>
    `;
    resultDiv.classList.remove('hidden');
    showToast(`Fertilizer calculated for ${crop.display}!`, 'success');
}

// ========== YIELD PREDICTOR - WORKING ==========
function openYieldModal() {
    const crops = CropDatabase.getAllCrops().map(c => `<option value="${c.name}">${c.display}</option>`).join('');
    const modalId = 'modal_' + Date.now();
    const modalHtml = `
        <div id="${modalId}" class="modal-overlay">
            <div class="modal-content glass-card rounded-2xl shadow-2xl">
                <div class="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
                    <h3 class="text-xl font-bold">📊 Yield Predictor</h3>
                    <button onclick="closeModal('${modalId}')" class="text-white text-2xl">&times;</button>
                </div>
                <div class="p-5">
                    <div class="space-y-4">
                        <div><label class="font-semibold">🌾 Select Crop</label><select id="yieldCrop" class="w-full p-3 border rounded-xl mt-1">${crops}</select></div>
                        <div><label class="font-semibold">📏 Area (acres)</label><input type="number" id="yieldArea" class="w-full p-3 border rounded-xl mt-1" placeholder="e.g., 2"></div>
                        <div><label class="font-semibold">💧 Irrigation Type</label>
                            <select id="yieldIrrigation" class="w-full p-3 border rounded-xl mt-1">
                                <option value="good">✅ Excellent (Drip/Sprinkler)</option>
                                <option value="moderate" selected>💧 Moderate (Regular)</option>
                                <option value="poor">☀️ Poor (Rainfed)</option>
                            </select>
                        </div>
                        <button onclick="predictYield('${modalId}')" class="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700">Predict Yield</button>
                        <div id="yieldResult" class="hidden"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').insertAdjacentHTML('beforeend', modalHtml);
    setTimeout(() => document.getElementById(modalId).classList.add('active'), 10);
}

function predictYield(modalId) {
    const cropName = document.getElementById('yieldCrop')?.value;
    const area = parseFloat(document.getElementById('yieldArea')?.value);
    const irrigation = document.getElementById('yieldIrrigation')?.value;
    
    if (!area || area <= 0) { showToast('Enter valid area in acres', 'error'); return; }
    
    const crop = CropDatabase.findCrop(cropName);
    if (!crop) { showToast('Crop not found', 'error'); return; }
    
    const baseYield = parseInt(crop.yield.match(/\d+/)[0]);
    const multiplier = irrigation === 'good' ? 1.3 : (irrigation === 'moderate' ? 1.0 : 0.6);
    const predicted = Math.round(baseYield * area * multiplier);
    const unit = crop.yield.includes('tons') ? 'tons' : 'quintals';
    
    const resultDiv = document.getElementById('yieldResult');
    resultDiv.innerHTML = `
        <div class="bg-blue-100 p-4 rounded-xl mt-4">
            <div class="font-bold text-blue-800 text-center">📈 Predicted Yield</div>
            <div class="text-3xl font-bold text-green-700 text-center my-2">${predicted} ${unit}</div>
            <div class="text-sm text-gray-600">For ${area} acre(s) of ${crop.display}</div>
            <div class="text-xs text-amber-600 mt-2">⚠️ Actual yield varies based on soil and management</div>
        </div>
    `;
    resultDiv.classList.remove('hidden');
    showToast(`Predicted: ${predicted} ${unit}`, 'success');
}

// ========== CROP CALENDAR - WORKING ==========
function showCropCalendar() {
    const modalId = 'modal_' + Date.now();
    const modalHtml = `
        <div id="${modalId}" class="modal-overlay">
            <div class="modal-content glass-card rounded-2xl shadow-2xl">
                <div class="bg-gradient-to-r from-green-700 to-emerald-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
                    <h3 class="text-xl font-bold">📅 Crop Planting Calendar</h3>
                    <button onclick="closeModal('${modalId}')" class="text-white text-2xl">&times;</button>
                </div>
                <div class="p-5">
                    <div class="space-y-3">
                        <div class="bg-green-50 p-3 rounded-lg"><h4 class="font-bold text-green-800">🌧️ Kharif (June-October)</h4><p>Rice, Maize, Cotton, Groundnut, Soybean</p></div>
                        <div class="bg-blue-50 p-3 rounded-lg"><h4 class="font-bold text-blue-800">❄️ Rabi (October-March)</h4><p>Wheat, Potato, Tomato, Onion, Mustard</p></div>
                        <div class="bg-yellow-50 p-3 rounded-lg"><h4 class="font-bold text-yellow-800">☀️ Summer (February-May)</h4><p>Maize, Sunflower, Watermelon, Vegetables</p></div>
                        <div class="bg-purple-50 p-3 rounded-lg"><h4 class="font-bold text-purple-800">🔄 Perennial (Year-round)</h4><p>Sugarcane, Banana, Mango, Papaya</p></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').insertAdjacentHTML('beforeend', modalHtml);
    setTimeout(() => document.getElementById(modalId).classList.add('active'), 10);
}

// ========== CROP SEARCH ==========
function searchCrop() {
    const cropName = document.getElementById('cropInput').value.trim();
    if (!cropName) { showToast('Enter a crop name', 'warning'); return; }
    
    const container = document.getElementById('resultsContainer');
    container.innerHTML = `<div class="text-center py-12"><div class="loader"></div><p class="mt-4">AI analyzing...</p></div>`;
    
    setTimeout(() => {
        const crop = CropDatabase.findCrop(cropName);
        if (!crop) {
            container.innerHTML = `<div class="text-center py-12 bg-amber-50 rounded-xl"><i class="fas fa-search text-amber-500 text-5xl mb-3"></i><h3 class="font-semibold">Crop Not Found</h3><p class="mt-2">Try: Rice, Wheat, Tomato, Cotton, Maize</p></div>`;
            return;
        }
        
        container.innerHTML = `
            <div class="result-card bg-white rounded-xl p-5 border border-green-200">
                <div class="flex items-center gap-3 border-b pb-3 mb-4"><div class="text-4xl">${crop.display.split(' ')[0]}</div><h2 class="text-2xl font-bold">${crop.display}</h2></div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div class="bg-green-50 p-3 rounded"><strong>🌱 Soil:</strong><br>${crop.soil}</div>
                    <div class="bg-blue-50 p-3 rounded"><strong>💧 Water:</strong><br>${crop.waterReq}</div>
                    <div class="bg-red-50 p-3 rounded"><strong>🌡️ Temp:</strong><br>${crop.tempRange}</div>
                    <div class="bg-purple-50 p-3 rounded"><strong>💨 Humidity:</strong><br>${crop.humidity}</div>
                    <div class="bg-yellow-50 p-3 rounded"><strong>🧪 Fertilizers:</strong><br>${crop.fertilizers}</div>
                    <div class="bg-indigo-50 p-3 rounded"><strong>📅 Season:</strong><br>${crop.season}</div>
                    <div class="bg-orange-50 p-3 rounded"><strong>📊 Yield:</strong><br>${crop.yield}</div>
                    <div class="bg-pink-50 p-3 rounded"><strong>🦠 Disease:</strong><br>${crop.disease}</div>
                </div>
                <div class="bg-gradient-to-r from-green-100 to-emerald-50 p-4 rounded"><strong>💡 Expert Tip:</strong> ${crop.tips}</div>
            </div>
        `;
        showToast(`Found ${crop.display}`, 'success');
    }, 500);
}

// ========== SHARE & PRINT ==========
function shareResults() { showToast('Share this page with farmers!', 'info'); }
function printPage() { window.print(); }

// ========== EVENT LISTENERS ==========
document.addEventListener('DOMContentLoaded', function() {
    // Search
    document.getElementById('searchBtn').addEventListener('click', searchCrop);
    document.getElementById('cropInput').addEventListener('keypress', function(e) { if (e.key === 'Enter') searchCrop(); });
    
    // Chips
    document.querySelectorAll('.chip-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.getElementById('cropInput').value = this.getAttribute('data-crop');
            searchCrop();
        });
    });
    
    // Weather & Market
    document.getElementById('refreshWeatherBtn').addEventListener('click', refreshWeather);
    document.getElementById('refreshMarketBtn').addEventListener('click', refreshMarketPrices);
    
    // Share & Print
    document.getElementById('shareBtn').addEventListener('click', shareResults);
    document.getElementById('printBtn').addEventListener('click', printPage);
    
    // Initialize
    updateWeather();
    displayMarketPrices(getMarketPrices());
    
    // Default crop
    document.getElementById('cropInput').value = 'Rice';
    searchCrop();
});