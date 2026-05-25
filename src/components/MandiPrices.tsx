import React, { useState, useMemo } from 'react';
import { SAMPLE_MANDI_RATES } from '../data';
import { Search, MapPin, Landmark, Filter, RefreshCw, BarChart2, TrendingUp, Info } from 'lucide-react';
import { MandiRate } from '../types';

export default function MandiPrices() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('All');
  const [activeTab, setActiveTab ] = useState<'list' | 'trends'>('list');

  // Interactive selected commodity for the dynamic visual graph
  const [selectedGraphCommodity, setSelectedGraphCommodity] = useState('Paddy (Basmati)');

  const statesList = ['All', 'Maharashtra', 'Punjab', 'Uttar Pradesh', 'Gujarat', 'Karnataka', 'Rajasthan'];

  // Prices / Rates matching filter logic
  const filteredRates = useMemo(() => {
    return SAMPLE_MANDI_RATES.filter(rate => {
      const matchesSearch = rate.commodity.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            rate.mandiName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            rate.variety.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesState = selectedState === 'All' || rate.state === selectedState;
      return matchesSearch && matchesState;
    });
  }, [searchTerm, selectedState]);

  // Daily price trends data for line rendering based on selected commodity
  const getLineTrendCoordinates = (commodity: string) => {
    // Generate simple deterministic historical points for high-quality SVG plotting
    const hash = commodity.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const baseValue = 1000 + (hash % 10) * 800; // e.g. 1000 to 9000

    return [
      { label: 'Jan', price: baseValue * 0.95 },
      { label: 'Feb', price: baseValue * 1.02 },
      { label: 'Mar', price: baseValue * 1.08 },
      { label: 'Apr', price: baseValue * 1.15 },
      { label: 'May(Live)', price: baseValue * 1.11 }
    ];
  };

  const currentTrendPoints = getLineTrendCoordinates(selectedGraphCommodity);
  const maxPriceValue = Math.max(...currentTrendPoints.map(p => p.price));
  const minPriceValue = Math.min(...currentTrendPoints.map(p => p.price));

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
      
      {/* Mandi Title header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-5 border-b border-gray-200 gap-4 mb-6">
        <div>
          <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest font-mono">Live APMC Price Board Agency</span>
          <h1 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight mt-1 flex items-center">
            <Landmark className="w-5.5 h-5.5 text-orange-500 mr-2.5 shrink-0" />
            National Mandi Prices & Analytics Daily (INR/q)
          </h1>
        </div>
        
        {/* Toggle options */}
        <div className="flex items-center space-x-2 bg-gray-100 p-1.5 rounded-xl border border-gray-200">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'list' 
                ? 'bg-white text-gray-900 shadow-3xs' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <span>📜 Market Rates</span>
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'trends' 
                ? 'bg-white text-gray-900 shadow-3xs' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>📊 Interactive Trends</span>
          </button>
        </div>
      </div>

      {activeTab === 'list' ? (
        <div className="space-y-6">
          {/* Filters segment */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-3xs grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 relative">
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 text-xs border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500"
                placeholder="Search commodity or market..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>

            <div className="md:col-span-5 flex flex-wrap gap-1">
              {statesList.map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedState(st)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-wide border transition-all ${
                    selectedState === st 
                      ? 'bg-emerald-700 text-white border-emerald-700 font-extrabold' 
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border-gray-200/80'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="md:col-span-3 text-right">
              <span className="text-[10px] text-gray-400 font-bold font-mono">
                LAST REFRESHED: Today 17:00 IST
              </span>
            </div>
          </div>

          {/* Table display */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-3xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-[10px] uppercase font-extrabold text-gray-500 tracking-wider">
                    <th className="py-3 px-4">State / Mandi</th>
                    <th className="py-3 px-4">Commodity Group</th>
                    <th className="py-3 px-4">Variety</th>
                    <th className="py-3 px-4 text-right">Min Price</th>
                    <th className="py-3 px-4 text-right">Max Price</th>
                    <th className="py-3 px-4 text-right text-emerald-800 bg-emerald-50/50">Modal Price Avg</th>
                    <th className="py-3 px-4 text-center">Trend Context</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-gray-100 font-medium">
                  {filteredRates.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-gray-500 font-normal">
                        No active APMC mandi prices found matching the specified parameters.
                      </td>
                    </tr>
                  ) : (
                    filteredRates.map((rate) => (
                      <tr 
                        key={rate.id} 
                        className="hover:bg-gray-50/80 transition-all cursor-pointer"
                        onClick={() => {
                          setSelectedGraphCommodity(rate.commodity);
                          setActiveTab('trends');
                        }}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-1.5">
                            <span className="text-gray-400">📍</span>
                            <div>
                              <p className="font-bold text-gray-900">{rate.mandiName}</p>
                              <p className="text-[10px] text-gray-400 uppercase font-bold">{rate.state}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-800 font-bold">{rate.commodity}</td>
                        <td className="py-3 px-4 text-gray-500">{rate.variety}</td>
                        <td className="py-3 px-4 text-right text-slate-600 font-mono">₹{rate.minPrice}</td>
                        <td className="py-3 px-4 text-right text-slate-600 font-mono">₹{rate.maxPrice}</td>
                        <td className="py-3 px-4 text-right text-emerald-700 font-black font-mono bg-emerald-50/10">₹{rate.modalPrice}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-flex items-center space-x-1.5 px-2 py-1 rounded bg-teal-50 text-teal-800 border border-teal-100 text-[9px] font-bold">
                            <BarChart2 className="w-3 h-3 text-teal-600" />
                            <span>Plot Trend</span>
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-gray-50 border-t border-gray-150 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 gap-2">
              <span className="flex items-center">
                <Info className="w-4 h-4 mr-1.5 text-gray-400 shrink-0" />
                Price points calculated in Rupees per Quintal (100 Kgs). Information curated with Union AG-API limits.
              </span>
              <a href="https://agmarknet.gov.in" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline font-bold">
                Go to Official AGMARKNET ↗
              </a>
            </div>
          </div>
        </div>
      ) : (
        /* Trends Dashboard Analytics with Native Responsive high-contrast vector SVGs */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: click selector */}
          <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-150 pb-2.5 uppercase tracking-wider">Select Commodity</h3>
            <p className="text-xs text-gray-400 font-normal">Choose target item to dynamically analyze national pricing trend graphs:</p>
            
            <div className="flex flex-col space-y-1 max-h-[350px] overflow-y-auto pr-1">
              {Array.from(new Set(SAMPLE_MANDI_RATES.map(r => r.commodity))).map((comm) => (
                <button
                  key={comm}
                  onClick={() => setSelectedGraphCommodity(comm)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    selectedGraphCommodity === comm
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'hover:bg-gray-50 text-gray-600 border-transparent'
                  }`}
                >
                  🌾 {comm}
                </button>
              ))}
            </div>
          </div>

          {/* Right panel: SVG charts visual layout */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-3xs space-y-6">
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                    Price Cycle Matrix
                  </span>
                  <h3 className="text-base font-black text-gray-950 mt-2">5-Month Mandi Modal Value Forecast</h3>
                  <p className="text-xs text-gray-400 font-normal italic">Selected commodity: {selectedGraphCommodity}</p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-gray-400">Modal Price Peak:</span>
                  <p className="text-lg font-black text-emerald-700 font-mono">₹{maxPriceValue.toFixed(0)}</p>
                </div>
              </div>

              {/* HANDCRAFTED INTERACTIVE SVG LINE GRAPH */}
              <div className="relative pt-4">
                <svg className="w-full h-48 md:h-56" viewBox="0 0 500 200">
                  {/* Grid background lines */}
                  <line x1="30" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1.5" />
                  <line x1="30" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeWidth="1.5" />
                  <line x1="30" y1="100" x2="480" y2="100" stroke="#f1f5f9" strokeWidth="1.5" />
                  <line x1="30" y1="140" x2="480" y2="140" stroke="#f1f5f9" strokeWidth="1.5" />
                  <line x1="30" y1="170" x2="480" y2="170" stroke="#e2e8f0" strokeWidth="2" /> {/* Bottom axis */}

                  {/* SVG Line mapping */}
                  <path
                    d={`M 50 ${170 - (currentTrendPoints[0].price / maxPriceValue) * 130} 
                        L 150 ${170 - (currentTrendPoints[1].price / maxPriceValue) * 130} 
                        L 250 ${170 - (currentTrendPoints[2].price / maxPriceValue) * 130} 
                        L 350 ${170 - (currentTrendPoints[3].price / maxPriceValue) * 130} 
                        L 450 ${170 - (currentTrendPoints[4].price / maxPriceValue) * 130}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Shading gradient under the line */}
                  <path
                    d={`M 50 170 
                        L 50 ${170 - (currentTrendPoints[0].price / maxPriceValue) * 130} 
                        L 150 ${170 - (currentTrendPoints[1].price / maxPriceValue) * 130} 
                        L 250 ${170 - (currentTrendPoints[2].price / maxPriceValue) * 130} 
                        L 350 ${170 - (currentTrendPoints[3].price / maxPriceValue) * 130} 
                        L 450 ${170 - (currentTrendPoints[4].price / maxPriceValue) * 130} 
                        L 450 170 Z`}
                    fill="url(#grad)"
                    opacity="0.12"
                  />

                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#ffff" />
                    </linearGradient>
                  </defs>

                  {/* Value Interactive Dots */}
                  {currentTrendPoints.map((pt, idx) => {
                    const cx = 50 + idx * 100;
                    const cy = 170 - (pt.price / maxPriceValue) * 130;
                    return (
                      <g key={idx} className="group">
                        <circle cx={cx} cy={cy} r="6.5" className="fill-emerald-600 stroke-white stroke-2 cursor-pointer hover:scale-125 transition-transform" />
                        <text x={cx} y={cy - 12} textAnchor="middle" className="text-[10px] font-mono font-bold fill-gray-800 opacity-60 hover:opacity-100">
                          ₹{pt.price.toFixed(0)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Labels alignment on bottom */}
                  {currentTrendPoints.map((pt, idx) => (
                    <text key={idx} x={50 + idx * 100} y="188" textAnchor="middle" className="text-[10px] font-bold fill-slate-500 font-mono uppercase">
                      {pt.label}
                    </text>
                  ))}
                </svg>
              </div>

              {/* Footnotes */}
              <div className="flex bg-amber-50 rounded-xl p-3 border border-amber-200/50 text-[10px] text-amber-800 items-start space-x-1.5 leading-normal">
                <span>⚡</span>
                <p>
                  <strong>Analytics insights:</strong> Standard deviations suggest safe hoarding guidelines. Sowing baseline crops is recommended around late June cycle.
                </p>
              </div>

            </div>

            {/* BARS COMPONENT: Comparing Top Mandis Modal Prices side-by-side */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-3xs space-y-4">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-widest font-mono">
                Comparative APMC Sowing Modal Price board
              </h3>
              
              <div className="space-y-4 pt-1">
                {SAMPLE_MANDI_RATES.slice(0, 5).map((mandi) => {
                  const maxPossibleVal = 7000;
                  const ratioPercent = (mandi.modalPrice / maxPossibleVal) * 100;
                  return (
                    <div key={mandi.id} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-gray-900">{mandi.mandiName} ({mandi.state}) • <span className="text-xs text-gray-500 font-normal">{mandi.commodity}</span></span>
                        <span className="text-emerald-700 font-mono font-black">₹{mandi.modalPrice}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden border border-gray-200/50">
                        <div 
                          className="bg-emerald-600 h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${ratioPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
