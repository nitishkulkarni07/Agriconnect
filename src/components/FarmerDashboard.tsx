import React, { useState, useEffect, useMemo } from 'react';
import { User as UserType, CropListing, PurchaseRecord } from '../types';
import { 
  Sprout, 
  Search, 
  MapPin, 
  Calendar, 
  Database, 
  CloudSun, 
  ShoppingBag, 
  NotebookPen, 
  SlidersHorizontal,
  ChevronRight,
  TrendingDown,
  BellRing,
  Info,
  User
} from 'lucide-react';
import { INDIAN_STATES_DISTRICTS } from '../data';

interface FarmerDashboardProps {
  user: UserType;
  onUpdateUser: (newUser: UserType) => void;
  token: string;
}

export default function FarmerDashboard({ user, onUpdateUser, token }: FarmerDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'buy' | 'history' | 'profile'>('buy');
  
  // Listings and purchase states
  const [availableCrops, setAvailableCrops] = useState<CropListing[]>([]);
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // Filters for Explorer
  const [searchWord, setSearchWord] = useState('');
  const [stateFilter, setStateFilter] = useState(user.state); // Default to user location
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Trigger buys
  const [selectedCropToBuy, setSelectedCropToBuy] = useState<CropListing | null>(null);
  const [buyQuantity, setBuyQuantity] = useState(10);
  const [buyError, setBuyError] = useState('');
  const [buySuccess, setBuySuccess] = useState('');
  const [buyLoading, setBuyLoading] = useState(false);

  // Profile fields state
  const [profileName, setProfileName] = useState(user.name);
  const [profilePhone, setProfilePhone] = useState(user.phone);
  const [profileState, setProfileState] = useState(user.state);
  const [profileDistrict, setProfileDistrict] = useState(user.district);
  const [profileAddress, setProfileAddress] = useState(user.address);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');

  // Auto set district on state modification
  useEffect(() => {
    const districts = INDIAN_STATES_DISTRICTS[profileState] || [];
    if (districts.length > 0 && !districts.includes(profileDistrict)) {
      setProfileDistrict(districts[0]);
    }
  }, [profileState]);

  useEffect(() => {
    fetchAvailableCrops();
    fetchPurchaseHistory();
  }, [token]);

  const fetchAvailableCrops = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/listings');
      const data = await response.json();
      if (Array.isArray(data)) {
        setAvailableCrops(data);
      }
    } catch (e) {
      console.error('Failure pulling market crops:', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchPurchaseHistory = async () => {
    try {
      const response = await fetch('/api/purchases', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setPurchases(data);
      }
    } catch (e) {
      console.error('Failure logging purchases:', e);
    }
  };

  // Crop list matching filters
  const filteredCrops = useMemo(() => {
    return availableCrops.filter(crop => {
      // Exclude listings posted by themselves if any, otherwise showing all
      const matchesSearch = crop.commodityName.toLowerCase().includes(searchWord.toLowerCase()) ||
                            crop.traderName.toLowerCase().includes(searchWord.toLowerCase());
      const matchesState = stateFilter === 'All' || crop.state === stateFilter;
      const matchesCategory = categoryFilter === 'All' || crop.category === categoryFilter;
      return matchesSearch && matchesState && matchesCategory;
    });
  }, [availableCrops, searchWord, stateFilter, categoryFilter]);

  // Handle Commodity purchase submit
  const handlePurchaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCropToBuy) return;
    
    setBuyError('');
    setBuySuccess('');

    if (buyQuantity <= 0) {
      setBuyError('Quantity must exceed zero.');
      return;
    }
    if (buyQuantity > selectedCropToBuy.quantityVal) {
      setBuyError(`Requested quantity exceeds available inventory (${selectedCropToBuy.quantityVal} ${selectedCropToBuy.quantityUnit}).`);
      return;
    }

    setBuyLoading(true);

    try {
      const res = await fetch('/api/purchases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          cropListingId: selectedCropToBuy.id,
          purchaseQuantity: Number(buyQuantity)
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gateway refused transactional credit approval.');
      }

      setBuySuccess(`Successfully completed trade of ${buyQuantity} ${selectedCropToBuy.quantityUnit} of ${selectedCropToBuy.commodityName}! Payout of ₹${data.totalPrice} registered under transaction ID: ${data.id}.`);
      
      // Update inventory list dynamically
      setSelectedCropToBuy(null);
      setBuyQuantity(10);
      fetchAvailableCrops();
      fetchPurchaseHistory();
    } catch (err: any) {
      setBuyError(err.message);
    } finally {
      setBuyLoading(false);
    }
  };

  // Profile details update submit
  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    // validation
    if (!profileName.trim() || !profilePhone.trim() || !profileAddress.trim()) {
      setProfileError('All parameters are mandatory.');
      return;
    }

    try {
      // Simulate patch
      const newUserData = {
        ...user,
        name: profileName,
        phone: profilePhone,
        state: profileState,
        district: profileDistrict,
        address: profileAddress
      };
      
      onUpdateUser(newUserData);
      setProfileSuccess('Agricultural Digital Identity details successfully updated!');
    } catch (err: any) {
      setProfileError('Save failed. Ensure proper parameters are structured.');
    }
  };

  const categoriesChoices = ['All', 'Grains & Cereals', 'Vegetables', 'Fruits', 'Pulses', 'Spices', 'Oilseeds', 'Cash Crops'];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
      
      {/* Dashboard Top Ribbon Grid panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar Menu */}
        <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-gray-150">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-base">
              🌾
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900 leading-tight">{user.name}</h2>
              <span className="text-[10px] text-amber-700 font-extrabold uppercase tracking-wide font-mono bg-amber-50 px-2 py-0.5 rounded border border-amber-100 inline-block mt-0.5">
                Licensed Farmer
              </span>
            </div>
          </div>

          {/* Sub Nav link blocks */}
          <nav className="flex flex-col space-y-1">
            {[
              { id: 'buy', label: '🌾 Crop Explorer Market', icon: ShoppingBag },
              { id: 'history', label: '📜 Ledger Purchase History', icon: NotebookPen },
              { id: 'profile', label: '⚙️ Digital Identity Settings', icon: User }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSubTab(tab.id as any);
                  setBuySuccess('');
                  setBuyError('');
                }}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold transition-all flex items-center space-x-2.5 border ${
                  activeSubTab === tab.id 
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-150 shadow-3xs' 
                    : 'hover:bg-gray-50 text-gray-600 border-transparent'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Alerts / Notifications widget segment */}
          <div className="pt-4 border-t border-gray-150 space-y-3">
            <h3 className="text-[10px] font-extrabold text-orange-600 uppercase tracking-widest font-mono flex items-center">
              <BellRing className="w-3.5 h-3.5 mr-1.5 animate-bounce" />
              Regional Weather Alert
            </h3>
            <div className="bg-orange-50/50 border border-orange-200/50 p-3 rounded-xl text-[11px] text-orange-950 space-y-1.5">
              <p className="font-bold flex items-center">
                🌧️ Rainfall High (Next 48 hrs)
              </p>
              <p className="text-[10px] text-orange-800 leading-normal">
                Precipitation forecasts predict heavy thunder showers over {user.district} district blocks. Delay basmati fertilizer spraying.
              </p>
            </div>
          </div>

          {/* Local Mandi support */}
          <div className="p-3.5 bg-gray-50 rounded-xl text-[10px] text-gray-500 leading-relaxed font-normal border">
            <p className="font-bold text-gray-700 flex items-center mb-1">
              🏢 Local Mandi Control Center:
            </p>
            <p className="font-semibold">{user.district} APMC Yard Headquarters</p>
            <p>Admin Officer phone: <span className="font-mono text-gray-900 font-bold">1800-180-1551</span></p>
          </div>
        </div>

        {/* Right Multi-View panel content screen */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* A. CROP EXPLORER BUY MARKET TAB */}
          {activeSubTab === 'buy' && (
            <div className="space-y-6">
              
              <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-3xs space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-gray-100">
                  <div>
                    <h3 className="text-base font-black text-gray-950">Commodity Sale Offers Nearby</h3>
                    <p className="text-xs text-slate-400 font-normal">Connect and buy crops directly from verified logistics yards and traders</p>
                  </div>
                  
                  {/* Results count indicator */}
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full font-mono">
                    AVAILABILITY INDEX: HIGH
                  </span>
                </div>

                {/* Filter and search bar controls */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
                  <div className="md:col-span-5 relative">
                    <input
                      type="text"
                      className="w-full pl-9 pr-4 py-2.5 text-xs bg-gray-50 border border-gray-250 rounded-xl outline-none focus:bg-white focus:ring-1 focus:ring-emerald-500 transition-all"
                      placeholder="Search commodity name or seller organization..."
                      value={searchWord}
                      onChange={(e) => setSearchWord(e.target.value)}
                    />
                    <Search className="absolute left-3 top-3 w-4.5 h-4.5 text-gray-400" />
                  </div>

                  <div className="md:col-span-4">
                    <select
                      className="w-full px-3 py-2.5 text-xs bg-gray-50 border border-gray-250 rounded-xl outline-none focus:bg-white"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                      {categoriesChoices.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <select
                      className="w-full px-3 py-2.5 text-xs bg-gray-50 border border-gray-250 rounded-xl outline-none focus:bg-white"
                      value={stateFilter}
                      onChange={(e) => setStateFilter(e.target.value)}
                    >
                      <option value="All">All Indian States</option>
                      {Object.keys(INDIAN_STATES_DISTRICTS).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Status responses */}
              {buySuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 space-y-1.5 animate-fade-in">
                  <p className="font-bold flex items-center">🎉 Transaction Cleared successfully under AG-Net</p>
                  <p className="font-normal font-sans leading-relaxed">{buySuccess}</p>
                </div>
              )}

              {/* Grid lists */}
              {loading ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-3xs">
                  <span className="text-xs font-bold text-gray-400 animate-pulse uppercase tracking-wider font-mono">
                    Querying central gateway trade matching engine...
                  </span>
                </div>
              ) : filteredCrops.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-3xs space-y-2.5">
                  <p className="text-2xl">🏬</p>
                  <h4 className="text-sm font-bold text-gray-900">No surplus commodities found on this radius</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto font-normal">
                    No licensed Agri-Merchants have currently posted any grain surpluses matching state "{stateFilter}".
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredCrops.map((crop) => {
                    const isNearby = crop.state === user.state && crop.district === user.district;
                    return (
                      <div 
                        key={crop.id} 
                        id={`crop-explore-${crop.id}`}
                        className="bg-white rounded-2xl border border-gray-200/80 shadow-3xs hover:shadow-xs overflow-hidden flex flex-col justify-between"
                      >
                        <div className="p-5 space-y-3.5">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="inline-block px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wide bg-emerald-50 text-emerald-850 border border-emerald-100">
                                {crop.category}
                              </span>
                              <h4 className="text-base font-black text-gray-950 mt-1">{crop.commodityName}</h4>
                            </div>

                            <div className="text-right">
                              <p className="text-sm font-black text-emerald-800 font-mono">₹{crop.pricePerUnit} / Q</p>
                              <p className="text-[10px] text-gray-400 mt-0.5 font-bold uppercase">{crop.quantityVal} Quintal Stock</p>
                            </div>
                          </div>

                          {/* Seller summary */}
                          <div className="bg-gray-50 p-3 rounded-xl space-y-1.5 flex justify-between items-center border border-gray-150">
                            <div className="text-[11px] text-gray-600 leading-snug">
                              <p className="font-bold text-gray-800">Merchant: {crop.traderName}</p>
                              <p className="text-gray-500">📍 APMC Yard: {crop.traderLocation}</p>
                              <p className="text-[10px] text-gray-400 uppercase font-mono mt-0.5">Mobile Contact: +91 {crop.traderPhone}</p>
                            </div>
                            
                            {isNearby && (
                              <span className="text-[9px] uppercase font-bold text-[#0284c7] bg-sky-50 border border-sky-100 px-2 py-0.5 rounded font-mono shrink-0">
                                🏠 NEARBY
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Order action */}
                        <div className="px-5 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                          <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">
                            MATCH: SECURED GOV ID
                          </span>
                          
                          <button
                            onClick={() => {
                              setSelectedCropToBuy(crop);
                              setBuyError('');
                              setBuySuccess('');
                              setBuyQuantity(Math.min(10, crop.quantityVal));
                            }}
                            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl hover:shadow-md transition-all flex items-center space-x-1"
                          >
                            <span>Initialize Purchase</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}

          {/* B. HISTORIC TRANSACTION RECLEDGER */}
          {activeSubTab === 'history' && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-6">
              <div className="pb-3 border-b border-gray-100">
                <h3 className="text-base font-black text-gray-950">Crop Acquisition Ledger</h3>
                <p className="text-xs text-gray-400 font-normal">History of official seed or fertilizer trading transactions authenticated under National DBT</p>
              </div>

              {purchases.length === 0 ? (
                <div className="text-center py-10 text-gray-500 font-normal text-xs">
                  No active transactional recordslogged yet for your AgriConnect ID.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-250 font-bold text-gray-500 uppercase tracking-widest text-[9px]">
                        <th className="py-2.5 px-3">Transaction ID</th>
                        <th className="py-2.5 px-3">Commodity</th>
                        <th className="py-2.5 px-3">Agri-Merchant</th>
                        <th className="py-2.5 px-3 text-right">Price per Q</th>
                        <th className="py-2.5 px-3 text-right">Quantity</th>
                        <th className="py-2.5 px-3 text-right">Total Price</th>
                        <th className="py-2.5 px-3 text-center">Receipt Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-150">
                      {purchases.map((tx) => (
                        <tr key={tx.id} className="hover:bg-gray-50">
                          <td className="py-3 px-3 font-mono text-[10px] text-slate-500 font-bold">{tx.id}</td>
                          <td className="py-3 px-3 font-bold text-gray-900">{tx.commodityName}</td>
                          <td className="py-3 px-3">
                            <p className="font-bold">{tx.traderName}</p>
                            <span className="text-[10px] text-gray-400 font-mono">+91 {tx.traderPhone}</span>
                          </td>
                          <td className="py-3 px-3 text-right font-mono">₹{tx.pricePerUnit}</td>
                          <td className="py-3 px-3 text-right font-mono font-bold">{tx.quantity} {tx.unit}</td>
                          <td className="py-3 px-3 text-right font-black font-mono text-emerald-800">₹{tx.totalPrice}</td>
                          <td className="py-3 px-3 text-center">
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-100 text-[10px] font-bold">
                              ✔️ COMPLETED
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* C. PROFILE SETTINGS */}
          {activeSubTab === 'profile' && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-6">
              <div className="pb-3 border-b border-gray-100">
                <h3 className="text-base font-black text-gray-950">AgriConnect Digital Identity</h3>
                <p className="text-xs text-gray-400 font-normal">Manage regional grain license parameters, cell numbers, and primary cargo village delivery addresses.</p>
              </div>

              {profileSuccess && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-700">
                  ✔️ {profileSuccess}
                </div>
              )}

              {profileError && (
                <div className="p-3.5 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700">
                  ⚠️ {profileError}
                </div>
              )}

              <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Farmer Representative Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Active Mobile Number</label>
                    <input
                      type="tel"
                      maxLength={10}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Permanent Sowing State</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none bg-white font-medium"
                      value={profileState}
                      onChange={(e) => setProfileState(e.target.value)}
                    >
                      {Object.keys(INDIAN_STATES_DISTRICTS).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">District Block</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none bg-white font-medium"
                      value={profileDistrict}
                      onChange={(e) => setProfileDistrict(e.target.value)}
                    >
                      {(INDIAN_STATES_DISTRICTS[profileState] || []).map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700">Village Delivery/Mandi Yard Address</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none"
                    value={profileAddress}
                    onChange={(e) => setProfileAddress(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-3xs cursor-pointer"
                >
                  Save Profile Settings
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

      {/* D. SELECTION ORDER POPUP MODAL */}
      {selectedCropToBuy && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[112] p-4 text-xs font-medium">
          <div className="bg-white rounded-3xl border border-gray-100 max-w-md w-full shadow-2xl overflow-hidden animate-scale-up">
            <div className="h-2 bg-emerald-600 w-full" />
            
            <div className="p-6 space-y-5">
              
              <div className="flex justify-between items-start pb-2 border-b border-gray-100">
                <div>
                  <h3 className="text-sm font-black text-gray-950">Acquisition Placement Gateway</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono">Commodity: {selectedCropToBuy.commodityName}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedCropToBuy(null);
                    setBuyError('');
                  }}
                  className="p-1 px-2.5 border border-gray-200 hover:bg-gray-100 hover:text-red-500 rounded font-bold"
                >
                  ❌
                </button>
              </div>

              {buyError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-700">
                  {buyError}
                </div>
              )}

              <div className="space-y-3.5">
                <div className="bg-gray-50 p-3.5 rounded-xl space-y-1.5 leading-normal">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Merchant Yard details</p>
                  <p className="font-bold text-gray-950">Organization: {selectedCropToBuy.traderName}</p>
                  <p className="text-gray-600">📍 District Base: {selectedCropToBuy.district}, {selectedCropToBuy.state}</p>
                  <p className="text-gray-500">Unit pricing: <strong>₹{selectedCropToBuy.pricePerUnit} per Quintal</strong></p>
                </div>

                <form onSubmit={handlePurchaseSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Order Quantity (Quintals)</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        min={1}
                        max={selectedCropToBuy.quantityVal}
                        className="flex-1 px-3.5 py-2.5 border border-gray-200 bg-gray-50 rounded-xl text-sm font-mono font-bold outline-none focus:bg-white"
                        value={buyQuantity}
                        onChange={(e) => setBuyQuantity(Number(e.target.value))}
                        required
                      />
                      <span className="font-bold text-gray-500 uppercase font-mono bg-gray-100 px-3 py-2.5 rounded-xl border">
                        {selectedCropToBuy.quantityUnit}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-450 italic">Max stock allotment: {selectedCropToBuy.quantityVal} Q</p>
                  </div>

                  <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/10 flex justify-between items-center">
                    <span className="font-bold text-emerald-950">Total Projected Payout:</span>
                    <span className="text-sm font-black text-emerald-800 font-mono">₹{(buyQuantity * selectedCropToBuy.pricePerUnit).toFixed(0)}</span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCropToBuy(null);
                        setBuyError('');
                      }}
                      className="flex-1 py-3 border border-gray-200 hover:bg-gray-100 rounded-xl font-bold uppercase text-[10px] tracking-wider"
                    >
                      Abort Trade
                    </button>
                    <button
                      type="submit"
                      disabled={buyLoading}
                      className="flex-1 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-xs cursor-pointer uppercase text-[10px] tracking-wider"
                    >
                      {buyLoading ? 'Authorizing Payout...' : 'Confirm Acquisition'}
                    </button>
                  </div>

                </form>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
