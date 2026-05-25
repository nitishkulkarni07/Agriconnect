import React, { useState, useMemo } from 'react';
import { Search, Info, HelpCircle, CheckCircle, Landmark, ExternalLink, Filter, HelpCircleIcon } from 'lucide-react';
import { AGRI_SCHEMES } from '../data';
import { GovScheme } from '../types';

interface SchemesProps {
  initialSelectedSchemeId: string | null;
  onClearSelectedScheme: () => void;
}

export default function Schemes({ initialSelectedSchemeId, onClearSelectedScheme }: SchemesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Eligibility Matching parameters
  const [matchingLandSize, setMatchingLandSize] = useState('any');
  const [matchingOccupation, setMatchingOccupation] = useState('any');
  const [matchingSoilCard, setMatchingSoilCard] = useState('any');
  const [isMatchActive, setIsMatchActive] = useState(false);

  // Scheme Categories
  const categories = ['All', 'Income Support', 'Crop Insurance', 'Soil Health', 'Digital Trading', 'Financial Credits', 'Irrigation'];

  // Detail modal overlay
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState<GovScheme | null>(
    initialSelectedSchemeId 
      ? (AGRI_SCHEMES.find(s => s.id === initialSelectedSchemeId) || null) 
      : null
  );

  React.useEffect(() => {
    if (initialSelectedSchemeId) {
      const scheme = AGRI_SCHEMES.find(s => s.id === initialSelectedSchemeId);
      if (scheme) {
        setSelectedSchemeForModal(scheme);
      }
    }
  }, [initialSelectedSchemeId]);

  // Filter & Search Logic
  const filteredSchemes = useMemo(() => {
    return AGRI_SCHEMES.filter(scheme => {
      // Search term matching
      const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            scheme.tagline.toLowerCase().includes(searchTerm.toLowerCase());

      // Category matching
      const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;

      // Smart interactive eligibility analyzer matching
      let matchesEligibilityFilters = true;
      if (isMatchActive) {
        // PM-Kisan requires smaller plots
        if (scheme.id === 'pm-kisan') {
          if (matchingLandSize === 'large' || matchingOccupation === 'retired') {
            matchesEligibilityFilters = false;
          }
        }
        // Kisan Credit Card requires cultivation
        if (scheme.id === 'kcc') {
          if (matchingOccupation === 'tenant-sharecropper' || matchingOccupation === 'tenant') {
            matchesEligibilityFilters = true; // Tenant farmers are eligible
          }
        }
        // Soil health card requires owning land
        if (scheme.id === 'shc') {
          if (matchingSoilCard === 'done' && matchingLandSize === 'none') {
            matchesEligibilityFilters = false;
          }
        }
      }

      return matchesSearch && matchesCategory && matchesEligibilityFilters;
    });
  }, [searchTerm, selectedCategory, isMatchActive, matchingLandSize, matchingOccupation, matchingSoilCard]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setMatchingLandSize('any');
    setMatchingOccupation('any');
    setMatchingSoilCard('any');
    setIsMatchActive(false);
    onClearSelectedScheme();
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 rounded-3xl p-6 md:p-8 text-white mb-8 shadow-xs border border-orange-400/20 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 top-0 opacity-10 pointer-events-none w-1/3">
          <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L100 50 L50 100 Z" />
          </svg>
        </div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-1 px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase">
            <Landmark className="w-3.5 h-3.5 mr-1" />
            <span>Official DBT Subsidy Matching Center</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Central Government Agricultural Schemes 2026</h1>
          <p className="text-xs text-orange-100 max-w-xl leading-relaxed">
            Verify crop risk thresholds, compute interest subvention discounts, matching fertilizer coupons, and redirect safely for direct bank transfers completely authenticated.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Adaptive Quiz & Matching Engine */}
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-5">
          <div className="flex items-center justify-between pb-3.5 border-b border-gray-150">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide flex items-center">
              <Filter className="w-4.5 h-4.5 mr-2 text-emerald-600" />
              Eligibility Matching
            </h2>
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest font-mono"
            >
              Clear All
            </button>
          </div>

          <div className="space-y-4 text-xs">
            {/* Step 1: Cultivable land sizing */}
            <div className="space-y-1.5">
              <label className="block font-bold text-gray-700">What is your total cultivable landholding size?</label>
              <select
                className="w-full px-3 py-2 border border-gray-200 bg-gray-50/50 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                value={matchingLandSize}
                onChange={(e) => {
                  setMatchingLandSize(e.target.value);
                  setIsMatchActive(true);
                }}
              >
                <option value="any">Not specified (Show all)</option>
                <option value="small">Small holding (under 2 Hectares)</option>
                <option value="large">Large holding (above 2 Hectares)</option>
                <option value="none">Landless / Share-cropper</option>
              </select>
            </div>

            {/* Step 2: Primary Occupation details */}
            <div className="space-y-1.5">
              <label className="block font-bold text-gray-700">What is your primary agriculture role?</label>
              <select
                className="w-full px-3 py-2 border border-gray-200 bg-gray-50/50 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                value={matchingOccupation}
                onChange={(e) => {
                  setMatchingOccupation(e.target.value);
                  setIsMatchActive(true);
                }}
              >
                <option value="any">Not specified (Show all)</option>
                <option value="owner-cultivator">Registered Owner Cultivator</option>
                <option value="tenant-sharecropper">Tenant Farmer / Sharecropper</option>
                <option value="allied">Allied Sectors (Dairy, Fisheries, Bee keeping)</option>
                <option value="retired">Retired / Pensioner / Tax-payer</option>
              </select>
            </div>

            {/* Step 3: Soil Card Status */}
            <div className="space-y-1.5">
              <label className="block font-bold text-gray-700">Do you possess a digital Soil Health Card?</label>
              <select
                className="w-full px-3 py-2 border border-gray-200 bg-gray-50/50 rounded-xl outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
                value={matchingSoilCard}
                onChange={(e) => {
                  setMatchingSoilCard(e.target.value);
                  setIsMatchActive(true);
                }}
              >
                <option value="any">Not specified</option>
                <option value="none">No, I do not possess one yet</option>
                <option value="done">Yes, obtained card within last 3 years</option>
              </select>
            </div>

            {isMatchActive && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <p className="text-[10px] text-emerald-800 font-bold leading-normal">
                  🚀 Smart match filters are active. Displaying customized schemes matching your specified agronomic parameters.
                </p>
              </div>
            )}

            <div className="border-t border-gray-100 pt-4 text-[10px] text-gray-400 space-y-1 bg-gray-50 p-2.5 rounded-lg border">
              <p className="font-semibold text-gray-500 flex items-center">
                <Info className="w-3.5 h-3.5 mr-1 text-gray-400" />
                Note on matching guidelines:
              </p>
              <p className="leading-normal">
                These calculations are purely based on official matching parameters released by Ministry of Agriculture, India. Verification takes pace at district node level.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Schemes Search and Grid */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Filters and category selections */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-3 border-b border-gray-200">
            {/* Search Bar */}
            <div className="relative w-full md:max-w-xs">
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 shadow-3xs"
                placeholder="Search scheme name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 w-4.5 h-4.5 text-gray-400" />
            </div>

            {/* Total Results Count */}
            <span className="text-xs text-gray-500 font-mono font-semibold self-center whitespace-nowrap bg-gray-100 px-3 py-1.5 rounded-full">
              Found {filteredSchemes.length} matching policy {filteredSchemes.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          {/* Categorized filter row */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-[10px] uppercase font-bold tracking-wider transition-all border ${
                  selectedCategory === cat 
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs' 
                    : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-gray-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Scheme Cards Grid */}
          {filteredSchemes.length === 0 ? (
            <div className="text-center py-14 bg-white rounded-2xl border border-gray-200 p-8 space-y-3 shadow-3xs">
              <p className="text-2xl">🔍</p>
              <h3 className="text-sm font-bold text-gray-900">No matching schemes identified</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No policy matches the custom query parameter. Expand filter constraints or click "Clear All" to review baseline programs.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase transition-all"
              >
                Reset Matching Quiz
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSchemes.map((scheme) => (
                <div 
                  key={scheme.id} 
                  id={`scheme-card-${scheme.id}`}
                  className="bg-white rounded-2xl border border-gray-200/80 shadow-3xs hover:shadow-xs overflow-hidden transition-all flex flex-col justify-between"
                >
                  <div className="p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {scheme.category}
                      </span>
                      <button
                        onClick={() => setSelectedSchemeForModal(scheme)}
                        className="text-[10px] text-gray-400 hover:text-emerald-700 font-bold transition-all px-2 py-1 hover:bg-emerald-50 rounded"
                      >
                        Details
                      </button>
                    </div>

                    <div>
                      <h3 className="text-sm font-black text-gray-950 leading-tight mb-1">{scheme.name}</h3>
                      <p className="text-[11px] text-gray-500 italic leading-relaxed font-medium">{scheme.tagline}</p>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed font-normal">{scheme.description}</p>
                    
                    {/* Minimal eligibility snippets */}
                    <div className="space-y-1.5 p-3.5 bg-gray-50/50 rounded-xl border border-gray-150">
                      <p className="text-[10px] font-bold text-gray-800 uppercase tracking-widest font-mono">Sample Guidelines</p>
                      <ul className="space-y-1">
                        {scheme.eligibility.slice(0, 2).map((eli, idx) => (
                          <li key={idx} className="text-[11px] text-gray-600 flex items-start">
                            <span className="text-emerald-600 mr-1.5 font-bold">✔️</span>
                            <span className="leading-tight line-clamp-1">{eli}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedSchemeForModal(scheme)}
                      className="px-3.5 py-2 text-xs border border-gray-200 rounded-xl hover:bg-gray-100 text-gray-700 font-bold flex items-center shrink-0"
                    >
                      <span>Check Benefits</span>
                    </button>
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all text-center flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* 4. Interactive Detail modal */}
      {selectedSchemeForModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[115] p-4">
          <div 
            id="scheme-detail-dialog"
            className="bg-white rounded-3xl border border-gray-100 max-w-2xl w-full shadow-2xl overflow-hidden transition-all duration-300 relative my-auto animate-scale-up"
          >
            {/* National Tricolor border decor */}
            <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-600" />

            <div className="p-6 md:p-8 max-h-[85vh] overflow-y-auto space-y-6">
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-full font-bold text-[10px] uppercase tracking-wider">
                    {selectedSchemeForModal.category}
                  </span>
                  <h2 className="text-lg md:text-xl font-black text-gray-950 leading-tight mt-2.5">{selectedSchemeForModal.name}</h2>
                  <p className="text-xs text-gray-500 font-medium italic mt-0.5">{selectedSchemeForModal.tagline}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedSchemeForModal(null);
                    onClearSelectedScheme();
                  }}
                  className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full"
                >
                  ❌
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-1.5 font-mono">Overview Description</h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">{selectedSchemeForModal.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                  <div className="p-4 bg-orange-50/50 border border-orange-500/10 rounded-2xl">
                    <h3 className="text-xs font-bold text-orange-950 uppercase tracking-wider mb-2 font-mono">📋 Eligibility criteria</h3>
                    <ul className="space-y-2">
                      {selectedSchemeForModal.eligibility.map((eli, idx) => (
                        <li key={idx} className="text-xs text-orange-900 flex items-start">
                          <CheckCircle className="w-4 h-4 text-orange-500 mr-2 shrink-0 mt-0.5" />
                          <span className="leading-snug">{eli}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-emerald-50/50 border border-emerald-500/10 rounded-2xl">
                    <h3 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-2 font-mono">🎁 Financial Benefits</h3>
                    <ul className="space-y-2">
                      {selectedSchemeForModal.benefits.map((bene, idx) => (
                        <li key={idx} className="text-xs text-emerald-900 flex items-start">
                          <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 shrink-0 mt-0.5" />
                          <span className="leading-snug">{bene}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              <div className="border-t border-gray-100 pt-5 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="text-[10px] text-gray-400 leading-normal text-center sm:text-left">
                  🌐 This link connects directly to the official digital gateway of Govt of India.<br />
                  Make sure you carry your standard Aadhaar / Kisan card.
                </div>
                
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setSelectedSchemeForModal(null);
                      onClearSelectedScheme();
                    }}
                    className="px-4 py-2.5 border border-gray-200 text-gray-600 hover:bg-gray-100 text-xs font-bold rounded-xl w-full sm:w-auto"
                  >
                    Close
                  </button>
                  <a
                    href={selectedSchemeForModal.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 w-full sm:w-auto hover:shadow-md cursor-pointer"
                  >
                    <span>Proceed Application ↗</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
