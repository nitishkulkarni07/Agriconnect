import { GovScheme, MandiRate, NewsAlert } from './types';

// 1. Government Agriculture Schemes
export const AGRI_SCHEMES: GovScheme[] = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    tagline: 'Income support of ₹6,000 per year to landholding farmer families.',
    category: 'Income Support',
    description: 'An initiative by the Government of India that provides up to ₹6,000 per year in three equal installments directly into the bank accounts of all small and marginal farmers.',
    eligibility: [
      'All landholding small and marginal farmer families.',
      'Must have cultivable landholding in their names.',
      'Excludes institutional landholders, tax-paying families, and retired government employees receiving high pensions.'
    ],
    benefits: [
      'Direct benefit transfer of ₹6,000 per annum in 3 equal installments of ₹2,000.',
      'Critical support during sowing seasons for purchasing seeds, fertilizers, and equipment.',
      'Completely funded by the Central Government of India.'
    ],
    officialUrl: 'https://pmkisan.gov.in/'
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    tagline: 'Low-cost crop insurance protecting farmers against natural calamities.',
    category: 'Crop Insurance',
    description: 'A yield-based crop insurance scheme designed to support sustainable production in agriculture by providing financial support to farmers suffering crop loss/damage due to unforeseen calamities.',
    eligibility: [
      'All farmers growing notified crops in notified areas including sharecroppers and tenant farmers.',
      'Farmers who have taken crop loans (loanee farmers) as well as non-loanee farmers are eligible.'
    ],
    benefits: [
      'Very low premium payable by farmers: only 1.5% for rabi crops, 2% for kharif crops, and 5% for annual commercial/horticultural crops.',
      'Full insurance coverage of the remaining premium subsidized by Central and State Governments.',
      'Covers post-harvest losses, localized calamities, prevented sowing, and mid-season adversity.'
    ],
    officialUrl: 'https://pmfby.gov.in/'
  },
  {
    id: 'shc',
    name: 'Soil Health Card Scheme',
    tagline: 'Promoting soil nutrient balance through scientific card recommendations.',
    category: 'Soil Health',
    description: 'A scheme to assist state governments in issuing Soil Health Cards to all farmers in the country. The cards provide crop-wise recommendations of nutrients and fertilizers required for individual farms.',
    eligibility: [
      'All farmers holding agriculture land in India are entitled to receive Soil Health Cards for their farm holdings.'
    ],
    benefits: [
      'Comprehensive report details chemical composition and 12 parameters of soil nutrient health.',
      'Saves money for farmers by preventing over-use of chemical fertilizers (like Urea) and enhancing soil productivity.',
      'Includes customized dosage plans for major agricultural crops.'
    ],
    officialUrl: 'https://soilhealth.dac.gov.in/'
  },
  {
    id: 'enam',
    name: 'eNAM (National Agriculture Market)',
    tagline: 'One Nation One Market - A pan-India electronic trading portal.',
    category: 'Digital Trading',
    description: 'An online unified national network of physical mandi markets. It offers electronic auctions, quality assaying, and single-point trading licenses to break brokers\' monopolies and increase farmers\' take-home revenue.',
    eligibility: [
      'Farmers, Farmer Producer Organizations (FPOs), commission agents, and individual traders across all registered states are eligible to join eNAM.'
    ],
    benefits: [
      'Transparent online bidding, eliminating local middlemen cartelization.',
      'Direct online money transfer from traders to farmers\' bank accounts.',
      'Access to prices and buyers across state boundaries, ensuring higher competitive rates.'
    ],
    officialUrl: 'https://enam.gov.in/'
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC) Scheme',
    tagline: 'Hassle-free micro-credit at 4% effective interest rates.',
    category: 'Financial Credits',
    description: 'A credit scheme introduced to provide farmers with timely access to credit for cultivation, post-harvest expenses, consumption needs, and investment requirements like tractor purchases.',
    eligibility: [
      'All owner-cultivators, tenant farmers, oral lessees, and sharecroppers.',
      'Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers.'
    ],
    benefits: [
      'Simplifies loan disbursement procedure with lower paperwork.',
      'Subsidized loan interest rates: base rate of 7%, down to 4% upon prompt and timely repayment.',
      'Comes with ATM-enabled debit card and accidental insurance coverage up to ₹50,000.'
    ],
    officialUrl: 'https://www.myscheme.gov.in/schemes/kcc'
  },
  {
    id: 'pmksy',
    name: 'PM Krishi Sinchai Yojana (PMKSY)',
    tagline: 'Har Khet Ko Paani & Per Drop More Crop micro-irrigation systems.',
    category: 'Irrigation',
    description: 'A national scheme focused on expanding cultivable area under assured irrigation, improving on-farm water use efficiency (Per Drop More Crop), promoting sustainable water conservation practices.',
    eligibility: [
      'Contract farmers, agricultural communities, cooperative societies, and individual landholder farmers.'
    ],
    benefits: [
      'Financial subsidy up to 55% for small/marginal farmers and 45% for other farmers to install drip and sprinkler irrigation systems.',
      'Reliable double-cropping water supply.',
      'Saves labor, weeds growth, water wastage, and fertilizer run-off.'
    ],
    officialUrl: 'https://pmksy.gov.in/'
  }
];

// 2. Initial Sample News Alerts & Warnings
export const SAMPLE_NEWS_ALERTS: NewsAlert[] = [
  {
    id: 'alert-1',
    title: 'Monsoon Onset Advisory for Central and Southern States',
    category: 'alert',
    severity: 'high',
    source: 'Indian Meteorological Department (IMD)',
    content: 'IMD has warned of early heavy rainfall across Maharashtra, Karnataka, and Madhya Pradesh over the next 48 hours. Farmers are advised to secure harvested grains and clear drainage channels to prevent waterlogging under newly sowed Kharif crops.',
    publishedAt: '2026-05-25T10:30:00Z'
  },
  {
    id: 'alert-2',
    title: 'Locust Pest Swarm threat warning in Northern Districts',
    category: 'alert',
    severity: 'high',
    source: 'Advisory Board, Directorate of Plant Protection',
    content: 'Possible swarm movements of Desert Locusts have been identified along the border areas of Rajasthan and parts of Haryana. Immediate neem-oil based sprays or chemical controls of 5% Malathion are advised. Report any major swarm sights to state agronomy team.',
    publishedAt: '2026-05-24T14:15:00Z'
  },
  {
    id: 'news-1',
    title: 'MSP standard minimum rates updated for Kharif Crops 2026-27',
    category: 'news',
    severity: 'info',
    source: 'Ministry of Agriculture & Farmers Welfare',
    content: 'The Cabinet Committee on Economic Affairs (CCEA) has increased minimum support prices (MSP) for all mandated Kharif crops. Paddy (Common) MSP is raised to ₹2,300 per quintal, while Maize is raised to ₹2,225 and Ragi is adjusted to ₹4,290 per quintal to ensure a minimum 50% profit margin over production cost.',
    publishedAt: '2026-05-25T08:00:00Z'
  },
  {
    id: 'ann-1',
    title: 'Launch of National Drone Subsidy Portal for Farmer Cooperatives',
    category: 'announcement',
    severity: 'low',
    source: 'Gov of India Dept of Agricultural Cooperation',
    content: 'FPOs and custom hiring centers (CHCs) can now register online to process up to 80% subsidy requests for drones under the Agricultural Mechanization Scheme. Individual small farmers can avail up to 50% or ₹5 lakhs for pesticide spraying applications.',
    publishedAt: '2026-05-23T09:12:00Z'
  },
  {
    id: 'news-2',
    title: 'Soil Health Card 3.0 Mobile Diagnostic vans rolled out',
    category: 'news',
    severity: 'info',
    source: 'Soil Quality Division, ICAR',
    content: 'A fleet of 250 mobile testing labs has been officially flagged off across crucial grain districts. These laboratories will reach farmers directly at mandis and deliver digital soil maps within 4 hours, lowering transit time and providing live recommendations.',
    publishedAt: '2026-05-22T16:45:00Z'
  }
];

// 3. Indian States and Districts for Dropdowns
export const INDIAN_STATES_DISTRICTS: Record<string, string[]> = {
  'Maharashtra': ['Pune', 'Nashik', 'Nagpur', 'Aurangabad', 'Jalgaon', 'Kolhapur', 'Solapur'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Firozpur'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Gorakhpur', 'Prayagraj'],
  'Haryana': ['Karnal', 'Rohtak', 'Hisar', 'Ambala', 'Kurukshetra', 'Sirsa'],
  'Gujarat': ['Ahmedabad', 'Rajkot', 'Surat', 'Vadodara', 'Mehsana', 'Anand'],
  'Karnataka': ['Bangalore', 'Mysore', 'Dharwad', 'Belgaum', 'Gulbarga', 'Shimoga'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Sikaner', 'Alwar']
};

// 4. Sample Mandi Prices/Rates
export const SAMPLE_MANDI_RATES: MandiRate[] = [
  { id: 'mr-1', state: 'Maharashtra', mandiName: 'Pune (Hadapsar)', commodity: 'Paddy (Basmati)', variety: 'Super Fine', minPrice: 3200, maxPrice: 3800, modalPrice: 3500, updatedAt: '2026-05-25' },
  { id: 'mr-2', state: 'Maharashtra', mandiName: 'Nashik', commodity: 'Onion', variety: 'Red Onion', minPrice: 1500, maxPrice: 2200, modalPrice: 1850, updatedAt: '2026-05-25' },
  { id: 'mr-3', state: 'Punjab', mandiName: 'Ludhiana', commodity: 'Wheat', variety: 'Kalyan Sona', minPrice: 2150, maxPrice: 2400, modalPrice: 2275, updatedAt: '2026-05-25' },
  { id: 'mr-4', state: 'Punjab', mandiName: 'Amritsar', commodity: 'Rice (Basmati)', variety: 'Pusa 1121', minPrice: 3900, maxPrice: 4600, modalPrice: 4300, updatedAt: '2026-05-25' },
  { id: 'mr-5', state: 'Uttar Pradesh', mandiName: 'Lucknow', commodity: 'Potato', variety: 'Desi', minPrice: 900, maxPrice: 1300, modalPrice: 1100, updatedAt: '2026-05-25' },
  { id: 'mr-6', state: 'Uttar Pradesh', mandiName: 'Kanpur', commodity: 'Mustard Seeds', variety: 'Yellow', minPrice: 5100, maxPrice: 5800, modalPrice: 5450, updatedAt: '2026-05-25' },
  { id: 'mr-7', state: 'Gujarat', mandiName: 'Ahmedabad (Chhala)', commodity: 'Cotton', variety: 'Shankar 6', minPrice: 6200, maxPrice: 7100, modalPrice: 6700, updatedAt: '2026-05-25' },
  { id: 'mr-8', state: 'Gujarat', mandiName: 'Rajkot', commodity: 'Groundnut', variety: 'Bold G-20', minPrice: 6600, maxPrice: 7400, modalPrice: 7000, updatedAt: '2026-05-25' },
  { id: 'mr-9', state: 'Karnataka', mandiName: 'Bangalore (K R Market)', commodity: 'Tomato', variety: 'Local hybrid', minPrice: 1200, maxPrice: 2000, modalPrice: 1500, updatedAt: '2026-05-25' },
  { id: 'mr-10', state: 'Rajasthan', mandiName: 'Jaipur', commodity: 'Bajra (Pearl Millet)', variety: 'Hybrid', minPrice: 1800, maxPrice: 2200, modalPrice: 2050, updatedAt: '2026-05-25' }
];

// 5. Macro Trade statistics: Imports & Exports trends (for Recharts/Custom SVG visualization)
export const IMPORT_EXPORT_DATA = {
  exportTrends: [
    { year: '2021', rice: 9.6, wheat: 2.1, cotton: 1.8, spices: 3.2, total: 41.3 },
    { year: '2022', rice: 11.2, wheat: 7.2, cotton: 2.4, spices: 3.5, total: 50.2 },
    { year: '2023', rice: 12.1, wheat: 4.5, cotton: 1.9, spices: 3.8, total: 53.1 },
    { year: '2024', rice: 13.5, wheat: 3.2, cotton: 1.5, spices: 4.1, total: 49.8 },
    { year: '2025', rice: 14.2, wheat: 3.8, cotton: 2.1, spices: 4.5, total: 52.4 },
    { year: '2026 (Est)', rice: 15.6, wheat: 4.2, cotton: 2.3, spices: 4.8, total: 55.0 }
  ],
  importTrends: [
    { year: '2021', oil: 11.5, pulses: 1.9, sugar: 0.1, fruits: 1.2, total: 22.1 },
    { year: '2022', oil: 14.2, pulses: 2.1, sugar: 0.2, fruits: 1.4, total: 26.8 },
    { year: '2023', oil: 15.8, pulses: 1.8, sugar: 0.1, fruits: 1.5, total: 28.4 },
    { year: '2024', oil: 13.9, pulses: 2.4, sugar: 0.2, fruits: 1.6, total: 27.2 },
    { year: '2025', oil: 14.5, pulses: 2.2, sugar: 0.1, fruits: 1.8, total: 29.1 },
    { year: '2026 (Est)', oil: 15.1, pulses: 2.5, sugar: 0.1, fruits: 1.9, total: 30.5 }
  ],
  majorCommoditiesShare: [
    { name: 'Basmati Rice', value: 28, color: 'emerald' },
    { name: 'Marine Products', value: 22, color: 'teal' },
    { name: 'Spices', value: 15, color: 'lime' },
    { name: 'Buffalo Meat', value: 12, color: 'amber' },
    { name: 'Sugar', value: 10, color: 'yellow' },
    { name: 'Wheat & Coarse', value: 8, color: 'orange' },
    { name: 'Others', value: 5, color: 'stone' }
  ]
};

// 6. Crop Categories and standard parameters
export const CROP_CATEGORIES = [
  'Grains & Cereals',
  'Vegetables',
  'Fruits',
  'Pulses',
  'Spices',
  'Oilseeds',
  'Cash Crops'
];

export const INITIAL_COMMODITY_SUGGESTIONS = [
  { name: 'Paddy (Basmati)', category: 'Grains & Cereals', priceAvg: 3500 },
  { name: 'Wheat', category: 'Grains & Cereals', priceAvg: 2275 },
  { name: 'Mustard Seeds', category: 'Oilseeds', priceAvg: 5450 },
  { name: 'Chana (Gram)', category: 'Pulses', priceAvg: 4800 },
  { name: 'Red Onion', category: 'Vegetables', priceAvg: 1850 },
  { name: 'Tomato', category: 'Vegetables', priceAvg: 1500 },
  { name: 'Potato (Desi)', category: 'Vegetables', priceAvg: 1100 },
  { name: 'Hybrid Cotton', category: 'Cash Crops', priceAvg: 6700 },
  { name: 'Red Chilli (Dry)', category: 'Spices', priceAvg: 14500 },
  { name: 'Turmeric', category: 'Spices', priceAvg: 8500 }
];
