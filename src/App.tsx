import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  MapPin, 
  PhoneCall, 
  LogOut, 
  User, 
  Menu, 
  X, 
  ShieldAlert, 
  Landmark, 
  Globe, 
  MessageSquare, 
  CalendarRange, 
  BookOpenCheck,
  TrendingUp,
  FileBadge
} from 'lucide-react';

import Home from './components/Home';
import Schemes from './components/Schemes';
import MandiPrices from './components/MandiPrices';
import ImportExport from './components/ImportExport';
import Advisory from './components/Advisory';
import FarmerDashboard from './components/FarmerDashboard';
import TraderDashboard from './components/TraderDashboard';
import AuthModal from './components/AuthModal';
import { User as UserType } from './types';

export default function App() {
  const [activeTab, setActiveTab ] = useState<string>('home');
  const [user, setUser] = useState<UserType | null>(null);
  const [authToken, setAuthToken] = useState<string>('');
  
  // Auth Modal trigger
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialRole, setAuthInitialRole] = useState<'farmer' | 'trader'>('farmer');

  // Deep linking to schemes details trigger
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);

  // Mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Read local digital session token on launch
  useEffect(() => {
    const savedUser = localStorage.getItem('agri_user');
    const savedToken = localStorage.getItem('agri_token');
    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
        setAuthToken(savedToken);
      } catch (e) {
        localStorage.removeItem('agri_user');
        localStorage.removeItem('agri_token');
      }
    }
  }, []);

  const handleAuthSuccess = (loggedUser: UserType, token: string) => {
    setUser(loggedUser);
    setAuthToken(token);
    localStorage.setItem('agri_user', JSON.stringify(loggedUser));
    localStorage.setItem('agri_token', token);
    setIsAuthOpen(false);

    // Dynamic redirect after fresh login
    if (loggedUser.role === 'farmer') {
      setActiveTab('farmer-dashboard');
    } else {
      setActiveTab('trader-dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken('');
    localStorage.removeItem('agri_user');
    localStorage.removeItem('agri_token');
    setActiveTab('home');
    setIsMobileMenuOpen(false);
  };

  const handleOpenAuth = (role: 'farmer' | 'trader' = 'farmer') => {
    setAuthInitialRole(role);
    setIsAuthOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleLearnMoreScheme = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    setActiveTab('schemes');
  };

  // Navigations listings
  const navigationItems = [
    { id: 'home', label: '🏠 Baseline Hub' },
    { id: 'mandi-prices', label: '📊 Mandi Price Board' },
    { id: 'schemes', label: '📜 Policy Schemes Match' },
    { id: 'import-export', label: '🌐 Import & Exports' },
    { id: 'advisory', label: '💬 AI Agronomist Q&A' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-gray-800 antialiased font-sans">
      
      {/* 1. Indian Government Institutional Header Badge Decorator */}
      <header className="w-full bg-[#111827] text-white select-none z-[100]">
        {/* National Tricolor Line */}
        <div className="h-1.5 bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#128807] w-full" />
        
        <div className="max-w-7xl mx-auto px-4 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-bold text-gray-300 font-mono">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              🏛️ &nbsp;GOVERNMENT OF INDIA &bull; DEPT. OF AGRICULTURE & FARMERS WELFARE
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-emerald-400">● GATEWAY SECURE: SSL-256</span>
            <span>|</span>
            <a href="https://pmkisan.gov.in" target="_blank" rel="noopener" className="hover:text-emerald-400">pmkisan.gov.in ↗</a>
            <span>|</span>
            <a href="https://enam.gov.in" target="_blank" rel="noopener" className="hover:text-emerald-400">enam.gov.in ↗</a>
          </div>
        </div>

        {/* Prime Navigation Header (Mandi style) */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div 
            onClick={() => setActiveTab('home')} 
            className="flex items-center space-x-3 cursor-pointer select-none"
          >
            <div className="p-2.5 bg-[#047857] hover:bg-[#065f46] text-white rounded-xl shadow-inner border border-[#059669]/30 transition-transform hover:scale-105">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-wider uppercase text-white flex items-center">
                AgriConnect&nbsp;
                <span className="text-[10px] bg-[#d97706]/20 text-[#f59e0b] px-1.5 py-0.5 rounded border border-[#f59e0b]/20 font-bold tracking-widest font-mono">
                  INDIA
                </span>
              </h1>
              <p className="text-[9px] uppercase font-bold tracking-widest text-[#9ca3af] font-mono leading-none mt-0.5">National Digital Agronomic Portal</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSelectedSchemeId(null);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-white bg-[#0284c7]' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Conditional Swith Tabs for profiles */}
            {user && user.role === 'farmer' && (
              <button
                onClick={() => setActiveTab('farmer-dashboard')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'farmer-dashboard' ? 'text-white bg-[#10b981]' : 'text-[#a7f3d0] hover:bg-emerald-500/10'
                }`}
              >
                🌾 Farmer Panel
              </button>
            )}

            {user && user.role === 'trader' && (
              <button
                onClick={() => setActiveTab('trader-dashboard')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === 'trader-dashboard' ? 'text-white bg-[#10b981]' : 'text-[#a7f3d0] hover:bg-emerald-500/10'
                }`}
              >
                🏢 Trader Panel
              </button>
            )}
          </nav>

          {/* Auth Toggles */}
          <div className="hidden lg:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-xl border border-white/5 pr-3">
                <div className="w-8 h-8 rounded-full bg-emerald-700 font-black text-xs flex items-center justify-center">
                  {user.name.substring(0,2).toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold tracking-wide truncate max-w-[90px]">{user.name}</p>
                  <button 
                    onClick={handleLogout}
                    className="text-[9px] hover:underline font-bold font-mono uppercase text-rose-400 mt-0.5 flex items-center"
                  >
                    <LogOut className="w-2.5 h-2.5 mr-0.5" /> Sign-out
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleOpenAuth('farmer')}
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:scale-[1.02] text-white rounded-xl text-[10px] uppercase font-bold tracking-widest cursor-pointer transition-transform"
                >
                  Farmer Join
                </button>
                <button
                  onClick={() => handleOpenAuth('trader')}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-600 rounded-xl text-[10px] uppercase font-bold tracking-widest cursor-pointer transition-transform"
                >
                  Trader Sign-in
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu hamburger toggle button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl"
            aria-label="Toggle Navigation Drawer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#1e293b] border-t border-slate-700 px-4 py-5 space-y-4 animate-fade-in text-xs font-bold uppercase tracking-wider">
            <div className="flex flex-col space-y-2">
              {navigationItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedSchemeId(null);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl border border-transparent ${
                    activeTab === item.id 
                      ? 'bg-sky-600 text-white' 
                      : 'hover:bg-white/5 text-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              {user && user.role === 'farmer' && (
                <button
                  onClick={() => {
                    setActiveTab('farmer-dashboard');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl ${
                    activeTab === 'farmer-dashboard' ? 'bg-emerald-700 text-white' : 'text-emerald-300 hover:bg-white/5'
                  }`}
                >
                  🌾 Farmer Panel
                </button>
              )}

              {user && user.role === 'trader' && (
                <button
                  onClick={() => {
                    setActiveTab('trader-dashboard');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl ${
                    activeTab === 'trader-dashboard' ? 'bg-emerald-700 text-white' : 'text-emerald-300 hover:bg-white/5'
                  }`}
                >
                  🏢 Trader Panel
                </button>
              )}
            </div>

            <div className="border-t border-slate-700 pt-4 flex flex-col gap-2">
              {user ? (
                <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Digital Identity:</span>
                    <span className="text-white font-mono font-bold text-xs">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleOpenAuth('farmer')}
                    className="py-2.5 bg-[#f59e0b] hover:bg-[#d97706] text-white rounded-xl text-center"
                  >
                    Farmer Access
                  </button>
                  <button
                    onClick={() => handleOpenAuth('trader')}
                    className="py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-center"
                  >
                    Trader Secure login
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 2. Main content router viewport components rendering */}
      <main className="flex-grow w-full">
        {activeTab === 'home' && (
          <Home 
            onLearnMoreScheme={handleLearnMoreScheme} 
            onOpenAuth={handleOpenAuth} 
            user={user}
            setActiveTab={setActiveTab}
          />
        )}
        
        {activeTab === 'mandi-prices' && (
          <MandiPrices />
        )}
        
        {activeTab === 'schemes' && (
          <Schemes 
            initialSelectedSchemeId={selectedSchemeId} 
            onClearSelectedScheme={() => setSelectedSchemeId(null)}
          />
        )}
        
        {activeTab === 'import-export' && (
          <ImportExport />
        )}

        {activeTab === 'advisory' && (
          <Advisory user={user} />
        )}

        {activeTab === 'farmer-dashboard' && user?.role === 'farmer' && (
          <FarmerDashboard 
            user={user} 
            token={authToken}
            onUpdateUser={(updated) => {
              setUser(updated);
              localStorage.setItem('agri_user', JSON.stringify(updated));
            }}
          />
        )}

        {activeTab === 'trader-dashboard' && user?.role === 'trader' && (
          <TraderDashboard 
            user={user} 
            token={authToken}
            onUpdateUser={(updated) => {
              setUser(updated);
              localStorage.setItem('agri_user', JSON.stringify(updated));
            }}
          />
        )}
      </main>

      {/* 3. National Department institutional Footer with quick links and hotlines */}
      <footer className="w-full bg-[#111827] text-white py-12 border-t-4 border-[#FF9933] select-none text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-[#047857] rounded-lg">
                <Sprout className="w-5 h-5" />
              </div>
              <h3 className="font-black uppercase text-sm tracking-wider">AgriConnect India</h3>
            </div>
            <p className="text-slate-400 leading-relaxed font-normal">
              Integrated National Digital Public Infrastructure delivering transparent market pricing models, pesticide risk notifications, scheme matching, and secured grain trades.
            </p>
            <div className="text-[10px] text-gray-500 font-mono">
              Build Version: v1.8.0-Mainnet<br />
              Secure Portal Verification Node: #GOI-AD-1800
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-gray-300 font-mono text-[10px] tracking-widest">Digital resources / लिंक</h4>
            <ul className="space-y-2 text-slate-400 font-normal">
              <li><a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">PM-KISAN Portal ↗</a></li>
              <li><a href="https://agmarknet.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">National Agmarknet Index ↗</a></li>
              <li><a href="https://enam.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">e-National Agriculture Market ↗</a></li>
              <li><a href="https://soilhealth.dac.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">Soil Health Card Directory ↗</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold uppercase text-gray-300 font-mono text-[10px] tracking-widest">Sitemap / श्रेणियां</h4>
            <ul className="space-y-2 text-slate-400 font-normal">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-amber-400">Institutional Hub</button></li>
              <li><button onClick={() => setActiveTab('mandi-prices')} className="hover:text-amber-400">Dynamic Mandi Boards</button></li>
              <li><button onClick={() => setActiveTab('schemes')} className="hover:text-amber-400">DBT Subsidy Matching</button></li>
              <li><button onClick={() => setActiveTab('advisory')} className="hover:text-amber-400">ICAR AI Agronomist Chat</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-extrabold uppercase text-gray-300 font-mono text-[10px] tracking-widest">Krishi Helpline Desk / संपर्क</h4>
            <div className="bg-white/5 p-4 rounded-xl space-y-1.5 border border-white/5">
              <p className="font-bold flex items-center text-amber-500">
                <PhoneCall className="w-4 h-4 mr-2" />
                1800-180-1551
              </p>
              <p className="text-[10px] text-slate-400 leading-normal">
                National Farmer Call Center toll-free helpline. Open daily 06:00 AM to 10:00 PM IST in 22 official languages.
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-white/10 text-center text-slate-500 flex flex-col md:flex-row justify-between items-center text-[10px] gap-2 leading-relaxed">
          <p className="font-normal">&copy; 2026 Ministry of Agriculture & Farmers Welfare, Government of India. All digital public resources curated securely.</p>
          <div className="space-x-4">
            <span>Security Audited</span>
            <span>&bull;</span>
            <span>APMC Single Window Interface Verified</span>
          </div>
        </div>
      </footer>

      {/* 4. Shared Secured Authenticator Pop-up Portal */}
      {isAuthOpen && (
        <AuthModal 
          onClose={() => setIsAuthOpen(false)} 
          onSuccess={handleAuthSuccess}
          initialRole={authInitialRole}
        />
      )}

    </div>
  );
}
