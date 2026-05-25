import React, { useState } from 'react';
import { X, User, ArrowRight, ShieldCheck, Mail, Phone, Lock, AlignLeft, MapPin } from 'lucide-react';
import { INDIAN_STATES_DISTRICTS } from '../data';
import { User as UserType } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: UserType, token: string) => void;
  initialRole?: 'farmer' | 'trader';
}

export default function AuthModal({ onClose, onSuccess, initialRole = 'farmer' }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'farmer' | 'trader'>(initialRole);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [district, setDistrict] = useState('');
  const [address, setAddress] = useState('');

  // Set default district when state changes
  React.useEffect(() => {
    const districts = INDIAN_STATES_DISTRICTS[state] || [];
    if (districts.length > 0) {
      setDistrict(districts[0]);
    }
  }, [state]);

  const handleToggleMode = () => {
    setIsLogin(!isLogin);
    setErrorMsg('');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password should contain at least 6 characters.');
      return;
    }

    if (!isLogin) {
      if (!name.trim()) {
        setErrorMsg('Please enter your representative or organization name.');
        return;
      }
      if (!phone.match(/^[6-9]\d{9}$/)) {
        setErrorMsg('Please enter a valid 10-digit Indian phone number starting with 6-9.');
        return;
      }
      if (!address.trim()) {
        setErrorMsg('Please supply a verified delivery or yard address.');
        return;
      }
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin 
        ? { email, password }
        : { email, password, name, phone, role, state, district, address };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Server request authentication failure.');
      }

      onSuccess(data.user, data.token);
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Connecting to regional gateway timed out. Please try verify parameters.');
    } finally {
      setLoading(false);
    }
  };

  const currentDistrictsList = INDIAN_STATES_DISTRICTS[state] || [];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[110] p-4 overflow-y-auto">
      <div 
        id="auth-modal-card" 
        className="bg-white rounded-2xl shadow-xl border border-gray-100 max-w-lg w-full overflow-hidden transition-all duration-300 relative my-auto animate-fade-in"
      >
        {/* Government Header Decorator */}
        <div className="h-2 bg-gradient-to-r from-orange-500 via-white to-green-600 w-full" />
        
        {/* Header content */}
        <div className="px-6 pt-5 pb-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-700">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900">National Integrated Portal</h2>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold font-mono">AgriConnect Secured Gateway</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-transform"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Form content */}
        <div className="p-6">
          {/* Role selector buttons */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-100 rounded-xl mb-5">
            <button
              type="button"
              id="role-select-farmer"
              onClick={() => setRole('farmer')}
              className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                role === 'farmer' 
                  ? 'bg-white text-gray-900 shadow-xs border-b border-gray-200' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <span className="text-sm">🌾</span>
              <span>Indian Farmer</span>
            </button>
            <button
              type="button"
              id="role-select-trader"
              onClick={() => setRole('trader')}
              className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                role === 'trader' 
                  ? 'bg-white text-gray-900 shadow-xs border-b border-gray-200' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <span className="text-sm">🏢</span>
              <span>Trade Merchant</span>
            </button>
          </div>

          <div className="text-center mb-5">
            <h3 className="text-lg font-extrabold text-gray-900">
              {isLogin ? `${role === 'farmer' ? 'Farmer' : 'Trader'} Portal Sign In` : `Fresh ${role === 'farmer' ? 'Farmer' : 'Trader'} Enrollment`}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {isLogin ? 'Enter security credentials to open digital session' : 'Submit state registration info to construct national ID'}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3.5 bg-red-50 border border-red-100 rounded-xl flex items-start space-x-2.5 text-xs text-red-700">
              <span className="font-bold text-sm leading-none">⚠️</span>
              <p className="font-medium leading-normal">{errorMsg}</p>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            
            {/* Extended Registration Fields */}
            {!isLogin && (
              <>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Official Name / Org Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-gray-400"
                      placeholder={role === 'farmer' ? 'e.g. Ramesh Singh' : 'e.g. Agarwal Agro Ltd.'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Contact mobile phone (+91)</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      maxLength={10}
                      className="w-full pl-10 pr-4 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-gray-400"
                      placeholder="e.g. 9876543210 (10 digit)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 font-mono">State</label>
                    <select
                      className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-medium"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    >
                      {Object.keys(INDIAN_STATES_DISTRICTS).map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 font-mono">District / City</label>
                    <select
                      className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-emerald-500 outline-none font-medium"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      {currentDistrictsList.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Mandi/Village Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-gray-400"
                      placeholder="Gat / Shop No, Village, Sub-District"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* Standard Login & Account Fields */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Digital Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-gray-400"
                  placeholder="e.g. kisan@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  className="w-full pl-10 pr-4 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-gray-400"
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed uppercase tracking-wider"
            >
              <span>{loading ? 'Authenticating with Central Node...' : isLogin ? 'Secure Gateway Login' : 'Enlist National Registry'}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Quick Demo Assist */}
          {isLogin && (
            <div className="mt-4 p-3 bg-yellow-50/70 border border-yellow-100 rounded-xl text-[10px] text-yellow-800 flex justify-between items-center bg-teal-50/10 border-teal-500/10">
              <div>
                <span className="font-bold">⚠️ Quick demo access:</span> Click to auto-fill as:
              </div>
              <div className="space-x-1">
                <button
                  onClick={() => {
                    setRole('farmer');
                    setEmail('farmer@gov.in');
                    setPassword('password123');
                  }}
                  className="px-2 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 border border-amber-200/50 rounded text-[9px] font-bold"
                >
                  Farmer
                </button>
                <button
                  onClick={() => {
                    setRole('trader');
                    setEmail('trader@gov.in');
                    setPassword('password123');
                  }}
                  className="px-2 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-900 border border-emerald-200/50 rounded text-[9px] font-bold"
                >
                  Trader
                </button>
              </div>
            </div>
          )}

          {/* Banner footer switch */}
          <div className="text-center mt-5 pt-4 border-t border-gray-100 text-xs">
            <span className="text-gray-500">
              {isLogin ? "First-time registering your crops?" : "Already possess agricultural credentials?"}
            </span>{' '}
            <button
              onClick={handleToggleMode}
              className="font-bold text-emerald-600 hover:text-emerald-700 underline focus:outline-none"
            >
              {isLogin ? 'Create Account' : 'Gateway Login'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
