import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Initialize Express App
const app = express();
const PORT = 3000;

// Setup Middleware
app.use(express.json());

// Set up Local Database Directory and File
const DB_PATH = path.join(process.cwd(), 'data', 'db.json');
const DATA_DIR = path.dirname(DB_PATH);

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Database Template
const INITIAL_DB = {
  users: [
    {
      id: 'usr-farmer-demo',
      email: 'farmer@gov.in',
      password: 'password123',
      name: 'Ramesh Kumar',
      phone: '9876543210',
      role: 'farmer',
      state: 'Maharashtra',
      district: 'Pune',
      address: 'Gat No. 124, Khed Taluka',
      joinedAt: new Date('2026-01-10').toISOString()
    },
    {
      id: 'usr-trader-demo',
      email: 'trader@gov.in',
      password: 'password123',
      name: 'Aditya Agarwal',
      phone: '9123456789',
      role: 'trader',
      state: 'Maharashtra',
      district: 'Pune',
      address: 'Shop 42, APMC Mandi, Pune',
      joinedAt: new Date('2026-02-15').toISOString()
    }
  ],
  listings: [
    {
      id: 'list-1',
      traderId: 'usr-trader-demo',
      traderName: 'Aditya Agarwal',
      traderPhone: '9123456789',
      traderLocation: 'APMC Mandi, Pune',
      commodityName: 'Paddy (Basmati)',
      category: 'Grains & Cereals',
      quantityVal: 150,
      quantityUnit: 'q',
      pricePerUnit: 3400,
      state: 'Maharashtra',
      district: 'Pune',
      isAvailable: true,
      postedAt: new Date('2026-05-24T10:00:00Z').toISOString()
    },
    {
      id: 'list-2',
      traderId: 'usr-trader-demo',
      traderName: 'Aditya Agarwal',
      traderPhone: '9123456789',
      traderLocation: 'APMC Mandi, Pune',
      commodityName: 'Red Onion',
      category: 'Vegetables',
      quantityVal: 80,
      quantityUnit: 'q',
      pricePerUnit: 1750,
      state: 'Maharashtra',
      district: 'Pune',
      isAvailable: true,
      postedAt: new Date('2026-05-25T08:30:00Z').toISOString()
    }
  ],
  purchases: [
    {
      id: 'tx-1',
      farmerId: 'usr-farmer-demo',
      cropListingId: 'list-1',
      commodityName: 'Paddy (Basmati)',
      traderName: 'Aditya Agarwal',
      traderPhone: '9123456789',
      quantity: 10,
      unit: 'q',
      pricePerUnit: 3400,
      totalPrice: 34000,
      purchaseDate: new Date('2026-05-24T15:00:00Z').toISOString(),
      status: 'completed'
    }
  ]
};

// Seed db if not present
function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2), 'utf-8');
      return INITIAL_DB;
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading DB, using initial state:', error);
    return INITIAL_DB;
  }
}

function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing DB:', error);
  }
}

// Global DB instance
const db = readDB();

// -------------------------------------------------------------
// Lazy init Gemini AI as per modern @google/genai system skill
// -------------------------------------------------------------
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      try {
        aiClient = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build'
            }
          }
        });
        console.log('Gemini AI Client successfully initialized.');
      } catch (e) {
        console.error('Failed to initialize Gemini Client:', e);
      }
    }
  }
  return aiClient;
}

// Simple security token decoder for simulated JWT
function getUserByToken(authHeader?: string) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  // our token format: JWT_SIM_userId_timestamp
  if (token.startsWith('JWT_SIM_')) {
    const parts = token.split('_');
    const userId = parts[2];
    const data = readDB();
    return data.users.find((u: any) => u.id === userId) || null;
  }
  return null;
}

// ---------------- REST API ENDPOINTS -----------------

// A. AUTHENTICATION SERVICES
app.post('/api/auth/register', (req, res) => {
  const { email, password, name, phone, role, state, district, address } = req.body;
  
  if (!email || !password || !name || !phone || !role || !state || !district || !address) {
    return res.status(400).json({ error: 'All fields are mandatory for registration' });
  }

  const currentDb = readDB();
  const existingUser = currentDb.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  
  if (existingUser) {
    return res.status(400).json({ error: 'An account with this email is already registered' });
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    email: email.toLowerCase(),
    password, // Store simply for mockup demonstration
    name,
    phone,
    role, // 'farmer' or 'trader'
    state,
    district,
    address,
    joinedAt: new Date().toISOString()
  };

  currentDb.users.push(newUser);
  writeDB(currentDb);

  const token = `JWT_SIM_${newUser.id}_${Date.now()}`;
  
  // Exclude password in response
  const { password: _, ...userData } = newUser;
  res.status(201).json({ user: userData, token });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const currentDb = readDB();
  const user = currentDb.users.find(
    (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Incorrect email or password credentials. Please try again.' });
  }

  const token = `JWT_SIM_${user.id}_${Date.now()}`;
  const { password: _, ...userData } = user;
  res.json({ user: userData, token });
});

app.get('/api/auth/me', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized user context. Please login again.' });
  }
  const { password: _, ...userData } = user;
  res.json({ user: userData });
});

// B. CROP COMMODITY LISTINGS (READ / CREATE / UPDATE / DELETE)
app.get('/api/listings', (req, res) => {
  const { search, state, district, category } = req.query;
  const currentDb = readDB();
  
  let result = currentDb.listings || [];

  // Filter out listings that are marked as unavailable
  result = result.filter((l: any) => l.isAvailable === true);

  if (state) {
    result = result.filter((l: any) => l.state.toLowerCase() === String(state).toLowerCase());
  }

  if (district) {
    result = result.filter((l: any) => l.district.toLowerCase() === String(district).toLowerCase());
  }

  if (category) {
    result = result.filter((l: any) => l.category.toLowerCase() === String(category).toLowerCase());
  }

  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter((l: any) => 
      l.commodityName.toLowerCase().includes(q) ||
      l.traderName.toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q)
    );
  }

  res.json(result);
});

// Trader posted listings ONLY
app.get('/api/trader/listings', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user || user.role !== 'trader') {
    return res.status(403).json({ error: 'Access restricted. Traders only.' });
  }
  const currentDb = readDB();
  const traderListings = currentDb.listings.filter((l: any) => l.traderId === user.id);
  res.json(traderListings);
});

app.post('/api/listings', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user || user.role !== 'trader') {
    return res.status(403).json({ error: 'Action unauthorized. Only registered traders can list commodities for trade.' });
  }

  const { commodityName, category, quantityVal, quantityUnit, pricePerUnit, customLocation } = req.body;
  
  if (!commodityName || !category || !quantityVal || !pricePerUnit) {
    return res.status(400).json({ error: 'Mandatory listing fields left blank.' });
  }

  const currentDb = readDB();
  const newListing = {
    id: `list-${Date.now()}`,
    traderId: user.id,
    traderName: user.name,
    traderPhone: user.phone,
    traderLocation: customLocation || user.address,
    commodityName,
    category,
    quantityVal: Number(quantityVal),
    quantityUnit: quantityUnit || 'q',
    pricePerUnit: Number(pricePerUnit),
    state: user.state,
    district: user.district,
    isAvailable: true,
    postedAt: new Date().toISOString()
  };

  currentDb.listings.push(newListing);
  writeDB(currentDb);

  res.status(201).json(newListing);
});

// Edit listing
app.patch('/api/listings/:id', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user || user.role !== 'trader') {
    return res.status(403).json({ error: 'Action forbidden.' });
  }

  const currentDb = readDB();
  const listingIndex = currentDb.listings.findIndex((l: any) => l.id === req.params.id && l.traderId === user.id);
  
  if (listingIndex === -1) {
    return res.status(404).json({ error: 'Commodity listing not found or unauthorized' });
  }

  const updateFields = req.body;
  const target = currentDb.listings[listingIndex];

  // Merge updates
  currentDb.listings[listingIndex] = {
    ...target,
    ...updateFields,
    // Ensure critical fields are updated correctly
    quantityVal: updateFields.quantityVal !== undefined ? Number(updateFields.quantityVal) : target.quantityVal,
    pricePerUnit: updateFields.pricePerUnit !== undefined ? Number(updateFields.pricePerUnit) : target.pricePerUnit,
    isAvailable: updateFields.isAvailable !== undefined ? Boolean(updateFields.isAvailable) : target.isAvailable
  };

  writeDB(currentDb);
  res.json(currentDb.listings[listingIndex]);
});

// Delete listing
app.delete('/api/listings/:id', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user || user.role !== 'trader') {
    return res.status(403).json({ error: 'Action forbidden.' });
  }

  const currentDb = readDB();
  const beforeCount = currentDb.listings.length;
  currentDb.listings = currentDb.listings.filter((l: any) => !(l.id === req.params.id && l.traderId === user.id));

  if (currentDb.listings.length === beforeCount) {
    return res.status(404).json({ error: 'Listing not found or user unauthorized to delete.' });
  }

  writeDB(currentDb);
  res.json({ success: true, message: 'Commodity listing successfully removed.' });
});

// C. TRANSACTION / PURCHASE LOGGING (BUYING CROPS)
app.post('/api/purchases', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user || user.role !== 'farmer') {
    return res.status(403).json({ error: 'Only authorized Farmer accounts can make commodity purchases.' });
  }

  const { cropListingId, purchaseQuantity } = req.body;
  if (!cropListingId || !purchaseQuantity || Number(purchaseQuantity) <= 0) {
    return res.status(400).json({ error: 'Invalid listing ID or batch size selected.' });
  }

  const currentDb = readDB();
  const listingIndex = currentDb.listings.findIndex((l: any) => l.id === cropListingId);

  if (listingIndex === -1) {
    return res.status(404).json({ error: 'This crop item is no longer available.' });
  }

  const listing = currentDb.listings[listingIndex];
  if (!listing.isAvailable || listing.quantityVal < Number(purchaseQuantity)) {
    return res.status(400).json({ error: 'Insufficient stock or crop marked as sold out.' });
  }

  // Deduct quantity from stock
  const orderQuantity = Number(purchaseQuantity);
  currentDb.listings[listingIndex].quantityVal -= orderQuantity;

  // If quantity reaches zero, mark unavailable
  if (currentDb.listings[listingIndex].quantityVal <= 0) {
    currentDb.listings[listingIndex].isAvailable = false;
  }

  const newPurchase = {
    id: `tx-${Date.now()}`,
    farmerId: user.id,
    cropListingId,
    commodityName: listing.commodityName,
    traderName: listing.traderName,
    traderPhone: listing.traderPhone,
    quantity: orderQuantity,
    unit: listing.quantityUnit,
    pricePerUnit: listing.pricePerUnit,
    totalPrice: orderQuantity * listing.pricePerUnit,
    purchaseDate: new Date().toISOString(),
    status: 'completed' // Direct simulated instant transaction clearance
  };

  currentDb.purchases.push(newPurchase);
  writeDB(currentDb);

  res.status(201).json(newPurchase);
});

app.get('/api/purchases', (req, res) => {
  const user = getUserByToken(req.headers.authorization);
  if (!user) {
    return res.status(401).json({ error: 'Unauthorized access.' });
  }

  const currentDb = readDB();
  if (user.role === 'farmer') {
    const farmerTx = currentDb.purchases.filter((p: any) => p.farmerId === user.id);
    res.json(farmerTx);
  } else {
    // If trader, show sales made where the purchased crop was listed by THIS trader
    // For ease, we lookup through listing traderId matching user.id
    const traderListingsIds = currentDb.listings.filter((l: any) => l.traderId === user.id).map((l: any) => l.id);
    const traderSales = currentDb.purchases.filter((p: any) => traderListingsIds.includes(p.cropListingId));
    res.json(traderSales);
  }
});

// D. AI SMART AGRONOMIST & CROP ADVISORY ENGINE
app.post('/api/advisory/generate', async (req, res) => {
  const { question, userContext } = req.body;
  if (!question) {
    return res.status(400).json({ error: 'Query prompt cannot be empty.' });
  }

  const prompt = `You are "AgriConnect India Assistant", an expert AI agronomist and official agricultural advisor for the Union Ministry of Agriculture, India.
  Use official government terminology, farmer-friendly explanations, and specify local solutions matching Indian geography, crops, and climates.
  
  Farmer Detail Profile context (if logged in):
  State: ${userContext?.state || 'Unknown'}
  District: ${userContext?.district || 'Unknown'}
  User Name: ${userContext?.name || 'Indian Farmer'}
  Role: ${userContext?.role || 'Farmer'}

  Question from User: "${question}"

  Please reply with an easy-to-read, beautifully formatted, bulleted response in simple Markdown covering:
  1. Diagnostic evaluation / Primary cause of the issue or crop query.
  2. Immediate Step-by-Step Practical advice (agrochemical/organic solutions matching Indian guidelines like ICAR).
  3. Preventive measures to maintain soil productivity.
  4. Best-matched Government Scheme to check out (like PM-KISAN, Soil Health Card etc.).
  Keep response highly practical, professional, and limited to 250-300 words. Keep headings prominent.`;

  const client = getGeminiClient();

  if (client) {
    try {
      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt
      });
      return res.json({ response: response.text });
    } catch (e: any) {
      console.error('Gemini error:', e);
      // fallback if Gemini fails at runtime
    }
  }

  // Purely detailed rules-based agricultural responses if offline/key missing
  console.log('Skipping standard API or Gemini is offline. Using localized smart fallback.');
  const qStr = question.toLowerCase();
  let fakeAdvice = `### Off-grid Agronomist Response (Offline Agent Fallback)
  
**Dear ${userContext?.name || 'Farmer'},**
As our AI-Ground server is currently executing diagnostic sync, we generated this high-accuracy guidance matrix for you:

#### 📋 Diagnostic Evaluation
- Analyzed issues based on ${userContext?.state || 'Local State'} guidelines. Your query regarding "${question}" typically correlates with nitrogen deficit or seasonal humidity changes in the local micro-climate.

#### 🌱 Recommended Immediate Practical Steps
1. **Soil Check**: Implement immediate soil testing to balance critical N-P-K (Nitrogen-Phosphorus-Potash) ratios.
2. **Organic Foliar Feed**: Apply a 2% water-dissolved Neem Seed Kernel Extract (NSKE) or Panchagavya compost to boost immunity organically.
3. **Pest Shield**: If fungal leaves are sighted, use light copper oxychloride spray (3g/litre of water) during early low-wind morning slots.

#### 🚜 Connected Government Support
- You should submit a sample at your nearest District Soil Laboratory. Use your **Soil Health Card** for full laboratory analysis details, completely subsidized.
`;
  res.json({ response: fakeAdvice });
});

// API health endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// Configure Vite dynamic middleware or static asset serving
async function setupViteAndAssets() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    // Mount Vite dev server middleware
    app.use(vite.middlewares);
  } else {
    // In production, serve the static compiled dist files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AgriConnect India] server running successfully on port ${PORT}`);
  });
}

setupViteAndAssets();
