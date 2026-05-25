import React, { useState, useEffect, useMemo } from 'react';
import { User, CropListing, PurchaseRecord } from '../types';
import { 
  Sprout, 
  Trash2, 
  Edit3, 
  PlusCircle, 
  CheckCircle, 
  BarChart3, 
  ListOrdered, 
  X, 
  ArrowRight, 
  Smartphone, 
  MapPin, 
  Globe, 
  Briefcase 
} from 'lucide-react';
import { CROP_CATEGORIES, INITIAL_COMMODITY_SUGGESTIONS, INDIAN_STATES_DISTRICTS } from '../data';

interface TraderDashboardProps {
  user: User;
  onUpdateUser: (newUser: User) => void;
  token: string;
}

export default function TraderDashboard({ user, onUpdateUser, token }: TraderDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'my-listings' | 'post-new' | 'sales' | 'profile'>('my-listings');
  
  // Trader listings & sales records states
  const [myListings, setMyListings] = useState<CropListing[]>([]);
  const [mySales, setMySales] = useState<PurchaseRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // Form parameters for fresh listings
  const [commodityName, setCommodityName] = useState('Paddy (Basmati)');
  const [category, setCategory] = useState('Grains & Cereals');
  const [quantityVal, setQuantityVal] = useState('100');
  const [quantityUnit, setQuantityUnit] = useState('q');
  const [pricePerUnit, setPricePerUnit] = useState('3200');
  const [customLocation, setCustomLocation] = useState(user.address);
  const [listingError, setListingError] = useState('');
  const [listingSuccess, setListingSuccess] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  // Edit Listing state modal
  const [editingListing, setEditingListing] = useState<CropListing | null>(null);
  const [editQty, setEditQty] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editError, setEditError] = useState('');
  const [editLoading, setEditLoading] = useState(false);

  // Profile fields state
  const [profileName, setProfileName] = useState(user.name);
  const [profilePhone, setProfilePhone] = useState(user.phone);
  const [profileState, setProfileState] = useState(user.state);
  const [profileDistrict, setProfileDistrict] = useState(user.district);
  const [profileAddress, setProfileAddress] = useState(user.address);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');

  // Auto matching district on state change
  useEffect(() => {
    const districts = INDIAN_STATES_DISTRICTS[profileState] || [];
    if (districts.length > 0 && !districts.includes(profileDistrict)) {
      setProfileDistrict(districts[0]);
    }
  }, [profileState]);

  useEffect(() => {
    fetchTraderListings();
    fetchSalesRecords();
  }, [token]);

  const fetchTraderListings = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/trader/listings', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setMyListings(data);
      }
    } catch (e) {
      console.error('Failure getting trader listings:', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchSalesRecords = async () => {
    try {
      const response = await fetch('/api/purchases', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (Array.isArray(data)) {
        setMySales(data);
      }
    } catch (e) {
      console.error('Failure retrieving trader sales logs:', e);
    }
  };

  // Create crop listing submit
  const handlePostListingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setListingError('');
    setListingSuccess('');

    const qty = Number(quantityVal);
    const price = Number(pricePerUnit);

    if (!commodityName.trim() || !category.trim() || qty <= 0 || price <= 0) {
      setListingError('Please check parameters. Quantities and price must exceed zero.');
      return;
    }

    setFormLoading(true);
    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          commodityName,
          category,
          quantityVal: qty,
          quantityUnit,
          pricePerUnit: price,
          customLocation: customLocation || user.address
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Central grid rejected listing post.');
      }

      setListingSuccess(`Successfully listed ${qty} ${quantityUnit} of ${commodityName} for electronic bid trade inside the global market!`);
      
      // Reset form variables
      setCommodityName('Paddy (Basmati)');
      setCategory('Grains & Cereals');
      setQuantityVal('100');
      setPricePerUnit('3200');
      setCustomLocation(user.address);

      // Refetch listings & switch active sub view
      fetchTraderListings();
      setTimeout(() => {
        setActiveSubTab('my-listings');
        setListingSuccess('');
      }, 1500);

    } catch (err: any) {
      setListingError(err.message);
    } finally {
      setFormLoading(false);
    }
  };

  // Submit edits
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingListing) return;

    setEditError('');
    setEditLoading(true);

    try {
      const res = await fetch(`/api/listings/${editingListing.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          quantityVal: Number(editQty),
          pricePerUnit: Number(editPrice)
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error);
      }

      setEditingListing(null);
      fetchTraderListings();
    } catch (err: any) {
      setEditError(err.message || 'Parameters update failed.');
    } finally {
      setEditLoading(false);
    }
  };

  // Handle deletions
  const handleDeleteListing = async (id: string) => {
    if (!window.confirm('Do you want to delete this commodity listing from the digital registry?')) {
      return;
    }
    try {
      const res = await fetch(`/api/listings/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      fetchTraderListings();
    } catch (e: any) {
      alert(e.message || 'Deletion coordinate error.');
    }
  };

  // Trader general profile edit
  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    if (!profileName.trim() || !profilePhone.trim() || !profileAddress.trim()) {
      setProfileError('All parameters are mandatory.');
      return;
    }

    try {
      const newUserData = {
        ...user,
        name: profileName,
        phone: profilePhone,
        state: profileState,
        district: profileDistrict,
        address: profileAddress
      };
      
      onUpdateUser(newUserData);
      setProfileSuccess('Merchant License Digital Identity details updated!');
    } catch (err: any) {
      setProfileError('Save failed. Try checking state regulations parameters.');
    }
  };

  // Compute total sales metrics
  const cumulativeSalesSum = useMemo(() => {
    return mySales.reduce((acc, current) => acc + current.totalPrice, 0);
  }, [mySales]);

  const cumulativeUnitsSold = useMemo(() => {
    return mySales.reduce((acc, current) => acc + current.quantity, 0);
  }, [mySales]);

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side menu navigation */}
        <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-gray-150">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-base">
              🏢
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900 leading-tight">{user.name}</h2>
              <span className="text-[10px] text-emerald-700 font-extrabold uppercase tracking-wide font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 inline-block mt-0.5">
                Merchant Trader
              </span>
            </div>
          </div>

          <nav className="flex flex-col space-y-1">
            {[
              { id: 'my-listings', label: '🌾 Active Listings Catalog', icon: ListOrdered },
              { id: 'post-new', label: '➕ Enlist Fresh Crop', icon: PlusCircle },
              { id: 'sales', label: '📊 Trade Sales Analytics', icon: BarChart3 },
              { id: 'profile', label: '⚙️ Merchant Portal Settings', icon: Briefcase }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSubTab(tab.id as any);
                  setListingError('');
                  setListingSuccess('');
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

          {/* Core micro statistics */}
          <div className="pt-4 border-t border-gray-150 space-y-2">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-wider font-mono">
              Live Regional License Node:
            </p>
            <div className="bg-slate-900 text-white p-3 rounded-xl space-y-1 pr-2">
              <p className="text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-widest">APMC-M-{user.district.substring(0,3).toUpperCase()}-12</p>
              <p className="text-[10px] text-slate-300 font-normal">State Authority Level Clearance Granted.</p>
            </div>
          </div>
        </div>

        {/* Right Dashboard panel screens dynamic switcher */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* A. MY GROUP LISTINGS */}
          {activeSubTab === 'my-listings' && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <div>
                  <h3 className="text-base font-black text-gray-950">Active Sowing listings Catalog</h3>
                  <p className="text-xs text-gray-400 font-normal">Review and modify current price rates or adjust listing volume balances.</p>
                </div>
                
                <button
                  onClick={() => setActiveSubTab('post-new')}
                  className="px-3.5 py-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-xs font-bold rounded-xl shadow-3xs hover:shadow-xs flex items-center space-x-1 uppercase"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Enlist Crop</span>
                </button>
              </div>

              {loading ? (
                <div className="text-center py-10">
                  <span className="text-xs font-bold text-gray-400 animate-pulse font-mono">Loading lists...</span>
                </div>
              ) : myListings.length === 0 ? (
                <div className="text-center py-12 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200 p-8 space-y-2">
                  <p className="text-xl">📋</p>
                  <h4 className="text-sm font-bold text-gray-900">Zero active agricultural listings Catalog</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto font-normal">
                    You currently have no listed commodities. Click "Enlist Crop" to publish surplus grain lines.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto text-xs font-medium">
                  <table className="w-full text-left border-collapse-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase tracking-widest text-[9px] font-bold">
                        <th className="py-2.5 px-3">Commodity Crop</th>
                        <th className="py-2.5 px-3">Category Group</th>
                        <th className="py-2.5 px-3 text-right">Selling Price</th>
                        <th className="py-2.5 px-3 text-right">Available Vol</th>
                        <th className="py-2.5 px-3 text-center">Trade Status</th>
                        <th className="py-2.5 px-3 text-center">Catalog Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {myListings.map((list) => (
                        <tr key={list.id} className="hover:bg-gray-50">
                          <td className="py-3 px-3 font-bold text-gray-900">{list.commodityName}</td>
                          <td className="py-3 px-3">
                            <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold uppercase">
                              {list.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-slate-800">₹{list.pricePerUnit} / {list.quantityUnit}</td>
                          <td className="py-3 px-3 text-right font-mono text-slate-700 font-bold">{list.quantityVal} {list.quantityUnit}</td>
                          <td className="py-3 px-3 text-center">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              list.isAvailable && list.quantityVal > 0 
                                ? 'bg-emerald-50 text-emerald-800' 
                                : 'bg-red-50 text-red-800'
                            }`}>
                              {list.isAvailable && list.quantityVal > 0 ? '● AVAILABLE' : '● SOLD OUT'}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <div className="flex items-center justify-center space-x-1">
                              <button
                                onClick={() => {
                                  setEditingListing(list);
                                  setEditQty(String(list.quantityVal));
                                  setEditPrice(String(list.pricePerUnit));
                                  setEditError('');
                                }}
                                className="p-1 px-2.5 text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 rounded border border-gray-205 transition-all text-[10px]"
                                title="Edit Price / Inventory"
                              >
                                Edit Rate
                              </button>
                              <button
                                onClick={() => handleDeleteListing(list.id)}
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded border border-transparent transition-all"
                                title="Remove Listing"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          )}

          {/* B. POST NEW COMMODITY */}
          {activeSubTab === 'post-new' && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-6">
              <div className="pb-3 border-b border-gray-100">
                <h3 className="text-base font-black text-gray-950">Publish Surplus Commodity</h3>
                <p className="text-xs text-gray-400 font-normal">Add crops to national marketplace list. These entries are cataloged instantly under AgriConnect APMC index lines.</p>
              </div>

              {listingSuccess && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-700">
                  ✔️ {listingSuccess}
                </div>
              )}

              {listingError && (
                <div className="p-3.5 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700">
                  ⚠️ {listingError}
                </div>
              )}

              <form onSubmit={handlePostListingSubmit} className="space-y-4 text-xs font-medium">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Commodity Crop Name</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none bg-white font-bold"
                      value={commodityName}
                      onChange={(e) => {
                        setCommodityName(e.target.value);
                        // Auto match appropriate category
                        const sug = INITIAL_COMMODITY_SUGGESTIONS.find(s => s.name === e.target.value);
                        if (sug) {
                          setCategory(sug.category);
                          setPricePerUnit(String(sug.priceAvg));
                        }
                      }}
                    >
                      {INITIAL_COMMODITY_SUGGESTIONS.map(s => (
                        <option key={s.name} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Group Category</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 border border-gray-200 bg-gray-50 rounded-xl outline-none cursor-not-allowed font-bold text-emerald-800"
                      value={category}
                      readOnly
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-750">Quantity Value</label>
                    <input
                      type="number"
                      min={1}
                      className="w-full px-3.5 py-2 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:bg-white"
                      value={quantityVal}
                      onChange={(e) => setQuantityVal(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-755">Measurement Unit</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none bg-white"
                      value={quantityUnit}
                      onChange={(e) => setQuantityUnit(e.target.value)}
                    >
                      <option value="q">Quintals (q)</option>
                      <option value="kg">Kilograms (kg)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700">Rate Price per Quintal (INR / q)</label>
                  <input
                    type="number"
                    min={1}
                    className="w-full px-3.5 py-2 border border-gray-200 bg-gray-50 rounded-xl outline-none focus:bg-white font-mono font-bold text-emerald-900"
                    value={pricePerUnit}
                    onChange={(e) => setPricePerUnit(e.target.value)}
                    required
                  />
                  <p className="text-[10px] text-gray-400">Baseline modal averages are dynamically matched above.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700">Mandi Storage location / Address</label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl outline-none"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    placeholder="Gat Shop Yard coordinates"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formLoading}
                  className="w-full py-3 bg-gradient-to-r from-emerald-700 to-emerald-800 text-white font-bold rounded-xl shadow-xs hover:shadow-md transition-all uppercase tracking-wide cursor-pointer"
                >
                  {formLoading ? 'Publishing crop details...' : 'Publish Surplus to Marketplace'}
                </button>
              </form>
            </div>
          )}

          {/* C. SALES DATA ANALYTICS */}
          {activeSubTab === 'sales' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-3xs space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Total Sales cleared</span>
                  <p className="text-xl font-black text-emerald-800 font-mono">₹{cumulativeSalesSum}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-3xs space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Total volume handled</span>
                  <p className="text-xl font-black text-emerald-800 font-mono">{cumulativeUnitsSold} q</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-3xs space-y-1 col-span-1 md:col-span-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">In-demand crop</span>
                  <p className="text-xs font-black text-gray-950 truncate mt-1">Paddy (Basmati)</p>
                </div>
              </div>

              {/* Handcrafted trade SVG bar analytics */}
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-4">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider font-mono">
                  Monthly Cleared Trade Yield Matrix
                </h4>
                
                <div className="relative pt-2">
                  <svg className="w-full h-44" viewBox="0 0 500 160">
                    <line x1="30" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="30" y1="60" x2="480" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="30" y1="100" x2="480" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="30" y1="130" x2="480" y2="130" stroke="#e2e8f0" strokeWidth="2" /> {/* Bottom bar */}

                    {/* Bars values */}
                    {[
                      { m: 'Jan', val: 120000 },
                      { m: 'Feb', val: 180000 },
                      { m: 'Mar', val: 210000 },
                      { m: 'Apr', val: 140000 },
                      { m: 'May(Live)', val: cumulativeSalesSum || 45000 }
                    ].map((item, idx) => {
                      const sx = 50 + idx * 90;
                      const ratio = item.val / 220000;
                      const bHeight = ratio * 100;
                      return (
                        <g key={idx}>
                          <rect x={sx} y={130 - bHeight} width="34" height={bHeight} className="fill-emerald-700/80 rounded" />
                          <text x={sx + 17} y={122 - bHeight} textAnchor="middle" className="text-[9px] font-mono font-bold fill-emerald-900">
                            ₹{item.val.toFixed(0)}
                          </text>
                          <text x={sx + 17} y="146" textAnchor="middle" className="text-[10px] font-bold fill-slate-500 uppercase">
                            {item.m}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Transactions log */}
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-4">
                <h4 className="text-sm font-bold text-gray-900 pb-2 border-b border-gray-100 uppercase tracking-wide">
                  Recent digital purchase orders logs
                </h4>
                {mySales.length === 0 ? (
                  <p className="text-xs text-gray-500 italic py-3 text-center">No digital trade purchases verified on your cargo listings yet.</p>
                ) : (
                  <div className="divide-y divide-gray-100 text-xs">
                    {mySales.map((tx) => (
                      <div key={tx.id} className="py-3 flex justify-between items-center gap-4">
                        <div>
                          <p className="font-bold text-gray-950 font-sans">Acquisition Order #{tx.id}</p>
                          <p className="text-gray-400 text-[10px] font-mono">{new Date(tx.purchaseDate).toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-emerald-800 font-extrabold">+₹{tx.totalPrice}</p>
                          <p className="text-[10px] text-gray-500">{tx.quantity} {tx.unit} of {tx.commodityName}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* D. PROFILE SETTINGS */}
          {activeSubTab === 'profile' && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-3xs space-y-6">
              <div className="pb-3 border-b border-gray-100">
                <h3 className="text-base font-black text-gray-950">Merchant license Profile settings</h3>
                <p className="text-xs text-gray-400 font-normal">Manage regional grain authority parameters, business phone registry lines, and permanent storage yard coordinates.</p>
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
                    <label className="block font-bold text-gray-700">Organization Name / Rep</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl outline-none"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block font-bold text-gray-700">Registered Office Mobile</label>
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
                    <label className="block font-bold text-gray-700">Primary Authority State</label>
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
                    <label className="block font-bold text-gray-700">APMC District Node</label>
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
                  <label className="block font-bold text-gray-700">Central Yard / Storage address</label>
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

      {/* D. EDIT LISTING OVERLAY POPUP */}
      {editingListing && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[113] p-4 text-xs font-semibold">
          <div className="bg-white rounded-3xl border border-gray-100 max-w-sm w-full shadow-2xl overflow-hidden animate-scale-up">
            <div className="h-2 bg-emerald-600 w-full" />
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                <div>
                  <h3 className="text-sm font-black text-gray-950">Modify Market Listing</h3>
                  <p className="text-[10px] text-gray-400 uppercase font-mono font-bold mt-0.5">{editingListing.commodityName}</p>
                </div>
                <button
                  onClick={() => setEditingListing(null)}
                  className="p-1 text-gray-400 hover:text-red-500 rounded font-bold"
                >
                  ❌
                </button>
              </div>

              {editError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-700 font-medium">
                  {editError}
                </div>
              )}

              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700">Update Stock Inventory ({editingListing.quantityUnit})</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full px-3 py-2 border border-gray-200 bg-gray-50 rounded-xl focus:bg-white text-sm font-mono font-bold"
                    value={editQty}
                    onChange={(e) => setEditQty(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700">Update Market selling Rate (INR / Q)</label>
                  <input
                    type="number"
                    min={1}
                    className="w-full px-3 py-2 border border-gray-200 bg-gray-50 rounded-xl focus:bg-white text-sm font-mono font-bold text-emerald-800"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingListing(null)}
                    className="flex-1 py-2 rounded-xl border border-gray-200 hover:bg-gray-100 text-gray-700 text-xs font-bold uppercase transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={editLoading}
                    className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold uppercase hover:shadow transition"
                  >
                    {editLoading ? 'Registering...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
