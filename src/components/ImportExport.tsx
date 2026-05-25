import React, { useState, useEffect, useMemo } from 'react';
import { Search, Globe, Landmark, Filter, TrendingUp, DollarSign, Scale, ArrowDownRight, ArrowUpRight, BarChart3, HelpCircle } from 'lucide-react';
import { IMPORT_EXPORT_DATA } from '../data';
import { CropListing } from '../types';

export default function ImportExport() {
  const [tradeType, setTradeType] = useState<'exports' | 'imports'>('exports');
  const [listings, setListings] = useState<CropListing[]>([]);
  const [loading, setLoading] = useState(false);

  // Filter params
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedState, setSelectedState] = useState('All');

  useEffect(() => {
    fetchListings();
  }, [selectedCategory, selectedState]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      let url = '/api/listings';
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'All') {
        params.append('category', selectedCategory);
      }
      if (selectedState && selectedState !== 'All') {
        params.append('state', selectedState);
      }
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      const response = await fetch(url);
      const data = await response.json();
      if (Array.isArray(data)) {
        setListings(data);
      }
    } catch (e) {
      console.error('Error fetching global listings:', e);
    } finally {
      setLoading(false);
    }
  };

  // Static options
  const statesOptions = ['All', 'Maharashtra', 'Punjab', 'Uttar Pradesh', 'Gujarat', 'Karnataka', 'Rajasthan'];
  const categoriesList = ['All', 'Grains & Cereals', 'Vegetables', 'Fruits', 'Pulses', 'Spices', 'Oilseeds'];

  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      const q = searchQuery.toLowerCase();
      return item.commodityName.toLowerCase().includes(q) ||
             item.traderLocation.toLowerCase().includes(q) ||
             item.traderName.toLowerCase().includes(q);
    });
  }, [listings, searchQuery]);

  // Handle graph trends array matching the active state
  const activeTrends = tradeType === 'exports' 
    ? IMPORT_EXPORT_DATA.exportTrends 
    : IMPORT_EXPORT_DATA.importTrends;

  // Maximum value for SVG scaling
  const maxTrendVal = Math.max(...activeTrends.map(t => t.total));

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
      
      {/* Page Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 mb-8 border-b-8 border-emerald-600 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none p-4">
          <Globe className="w-44 h-44 text-emerald-500" />
        </div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-800/50 rounded-full text-[10px] font-bold tracking-widest uppercase text-emerald-400">
            <Globe className="w-3.5 h-3.5" />
            <span>International Trade & Policy Division</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black">Crop Import & Export Dynamics</h1>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Review live export surplus records, national trade statistics across global nodes, state supply allocations, to hedge regional production metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Interactive Trade Trends Statistics Graph */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-200 shadow-3xs space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-150 pb-4 gap-4">
            <div>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-emerald-600" />
                National Agri-Trade Statistics Trends
              </h2>
              <p className="text-[11px] text-gray-500 mt-0.5">Report metrics parsed in Million Metric Tons (MMT)</p>
            </div>

            {/* Toggle trigger */}
            <div className="flex p-0.5 bg-gray-100 rounded-xl border border-gray-200/50 text-xs">
              <button
                onClick={() => setTradeType('exports')}
                className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  tradeType === 'exports' 
                    ? 'bg-emerald-600 text-white shadow-3xs' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <span>Export volume</span>
              </button>
              <button
                onClick={() => setTradeType('imports')}
                className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  tradeType === 'imports' 
                    ? 'bg-amber-600 text-white shadow-3xs' 
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <span>Import volume</span>
              </button>
            </div>
          </div>

          {/* SVG RENDERING OF MULTI-COMMODITY STACK-TRENDS */}
          <div className="relative pt-2">
            <svg className="w-full h-56" viewBox="0 0 500 220">
              {/* grid tracks */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#f8fafc" strokeWidth="1.5" />
              <line x1="40" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeWidth="1.5" />
              <line x1="40" y1="100" x2="480" y2="100" stroke="#f1f5f9" strokeWidth="1.5" />
              <line x1="40" y1="140" x2="480" y2="140" stroke="#f1f5f9" strokeWidth="1.5" />
              <line x1="40" y1="180" x2="480" y2="180" stroke="#cbd5e1" strokeWidth="2" /> {/* Ground line */}

              {/* Loop and draw Bar pillars for trade trends */}
              {activeTrends.map((t, idx) => {
                const stepX = 60 + idx * 75;
                const totalHeightLimit = 150;
                const pillarHeight = (t.total / maxTrendVal) * totalHeightLimit;
                
                // Sub-segments within the bar (e.g. key sub-products)
                const majorSecHeight = pillarHeight * 0.6;
                const minorSecHeight = pillarHeight * 0.3;

                return (
                  <g key={idx} className="group">
                    {/* Primary Bar segment */}
                    <rect 
                      x={stepX} 
                      y={180 - pillarHeight} 
                      width="26" 
                      height={pillarHeight} 
                      className={`${tradeType === 'exports' ? 'fill-emerald-600' : 'fill-amber-600'} hover:opacity-80 transition-opacity rounded-t`}
                      rx="3"
                    />
                    {/* Highlight outline segment overlay */}
                    <rect 
                      x={stepX + 4} 
                      y={180 - majorSecHeight} 
                      width="18" 
                      height={majorSecHeight} 
                      className="fill-white/10"
                    />

                    {/* Numeric Value Label */}
                    <text x={stepX + 13} y={172 - pillarHeight} textAnchor="middle" className="text-[10px] font-mono font-bold fill-slate-800">
                      {t.total.toFixed(1)}M
                    </text>
                    {/* Year Label */}
                    <text x={stepX + 13} y="198" textAnchor="middle" className="text-[10px] font-bold fill-slate-500 font-mono">
                      {t.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Trade indicators widget */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Key Driver</span>
              <p className="text-xs font-black text-gray-900">
                {tradeType === 'exports' ? 'Basmati & Non-Basmati Rice' : 'Crude Palm / Soybean Oil'}
              </p>
              <p className="text-[10px] text-gray-400">Accounts for {tradeType === 'exports' ? 'nearly 28%' : 'nearly 48%'} of yearly values.</p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Policy Status</span>
              <span className="inline-flex items-center space-x-1 text-emerald-800 bg-emerald-50 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-100 mt-1">
                ✏️ Export License Standardized
              </span>
              <p className="text-[10px] text-gray-400 mt-1">Customs Single-Window clearance activated.</p>
            </div>

            <div className="col-span-2 md:col-span-1 p-4 rounded-xl bg-emerald-50/50 border border-emerald-500/10 flex items-center space-x-2">
              {tradeType === 'exports' ? (
                <ArrowUpRight className="w-8 h-8 text-emerald-600 shrink-0" />
              ) : (
                <ArrowDownRight className="w-8 h-8 text-amber-600 shrink-0" />
              )}
              <div className="text-xs">
                <p className="font-bold text-gray-900">Year-on-Year</p>
                <p className="text-gray-500 font-mono font-bold">{tradeType === 'exports' ? '+5.6% Growth' : '-1.2% Reduction'}</p>
              </div>
            </div>
          </div>

          {/* Major Share distribution */}
          <div className="p-4 bg-emerald-950 text-white rounded-2xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest font-mono text-emerald-400">
              🔒 Principal Agricultural Commodity share of exports (2025-26)
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-1">
              {IMPORT_EXPORT_DATA.majorCommoditiesShare.slice(0, 4).map((share, i) => (
                <div key={i} className="border-l-2 border-emerald-500 pl-3">
                  <p className="text-[10px] text-slate-300 font-medium">{share.name}</p>
                  <p className="text-base font-black text-white">{share.value}%</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Available Surplus Crops Nearby Grid selection */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-4">
            <div>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Surplus Crops Available For Buy</h2>
              <p className="text-xs text-gray-400 font-normal mt-0.5">Crops posted by nearby licensed APMC traders</p>
            </div>

            {/* Micro Filter Panel */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-gray-600 block">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-gray-200 bg-gray-50 rounded-lg outline-none"
                >
                  {categoriesList.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-600 block">State Area</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-gray-200 bg-gray-50 rounded-lg outline-none"
                >
                  {statesOptions.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Search surplus crops, name or yard..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <Search className="absolute left-3 top-3 w-4.5 h-4.5 text-gray-400" />
            </div>

            {/* List entries */}
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {loading ? (
                <div className="text-center py-10">
                  <span className="text-xs font-bold text-gray-400 animate-pulse">Scanning APMC registers...</span>
                </div>
              ) : filteredListings.length === 0 ? (
                <div className="text-center py-10 bg-gray-50/50 rounded-xl border border-dashed border-gray-200 p-4">
                  <p className="text-lg">🌾</p>
                  <p className="text-xs font-bold text-gray-500 mt-2">Zero crop listings found</p>
                  <p className="text-[10px] text-gray-400 mt-1 max-w-xs mx-auto">
                    No matching trader listed agricultural surpluses under those filter coordinates at this time.
                  </p>
                </div>
              ) : (
                filteredListings.map((list) => (
                  <div key={list.id} className="p-3.5 bg-gray-50/50 hover:bg-gray-50 rounded-xl border border-gray-200/80 space-y-2.5">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-black text-gray-900">{list.commodityName}</h4>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-gray-200/60 uppercase font-bold text-gray-600 inline-block mt-1">
                          {list.category}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-black text-emerald-800 font-mono">₹{list.pricePerUnit} / {list.quantityUnit}</p>
                        <p className="text-[9px] text-slate-500 mt-0.5 font-bold uppercase">{list.quantityVal} {list.quantityUnit} left</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-150 pt-2 flex justify-between items-center text-[10px]">
                      <span className="text-gray-500 flex items-center">
                        <span className="mr-1">🏬</span>
                        Yard: {list.traderLocation}
                      </span>
                      <span className="text-gray-400 italic">State: {list.state}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
