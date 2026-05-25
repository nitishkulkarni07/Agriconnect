import React, { useState, useEffect } from 'react';
import { Sprout, PhoneCall, LogOut, User, Menu, X, Landmark, Globe } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  user: UserType | null;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export default function Navbar({ user, onLogout, activeTab, setActiveTab, onOpenAuth }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(new Date().toUTCString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toUTCString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'schemes', label: 'Govt Schemes' },
    { id: 'mandi-prices', label: 'Mandi Rates' },
    { id: 'import-export', label: 'Import-Export' },
    { id: 'advisory', label: 'AI Advisory & Alerts' },
  ];

  // Role-specific dashboards
  if (user) {
    if (user.role === 'farmer') {
      navItems.push({ id: 'farmer-dashboard', label: 'Farmer Dashboard' });
    } else if (user.role === 'trader') {
      navItems.push({ id: 'trader-dashboard', label: 'Trader Dashboard' });
    }
  }

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <header className="w-full flex flex-col bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      {/* Top Banner (Govt of India theme) */}
      <div className="bg-gradient-to-r from-orange-500 via-white to-green-600 text-[10px] sm:text-[11px] font-medium text-gray-800 py-1 px-4 sm:px-6 flex justify-between items-center border-b border-gray-200">
        <div className="flex items-center space-x-2 md:space-x-3">
          <span className="flex items-center text-gray-900 font-semibold uppercase tracking-wider text-[9px] sm:text-[10px]">
            <Landmark className="w-3.5 h-3.5 mr-1 text-amber-700" />
            Ministry of Agriculture & Farmers Welfare • Gov of India
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-4 text-xs">
          <span className="text-gray-500 font-mono tracking-tight">{time}</span>
          <div className="flex items-center text-emerald-800 font-semibold space-x-1">
            <PhoneCall className="w-3 h-3 text-emerald-600 animate-pulse" />
            <span>Kisan Toll-Free Helpline: 1800-180-1551</span>
          </div>
          <div className="flex items-center text-gray-600 space-x-1 border-s border-gray-300 ps-3">
            <Globe className="w-3 h-3 rounded-full" />
            <span className="text-[10px] font-bold">EN / हिन्दी</span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-2.5 flex justify-between items-center bg-white">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex items-center space-x-2.5 cursor-pointer select-none group"
        >
          <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-100 group-hover:scale-105 transition-transform duration-200">
            <Sprout className="w-7 h-7 text-emerald-600" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight flex items-center leading-tight">
              AgriConnect <span className="text-emerald-600 ml-1">India</span>
            </h1>
            <span className="text-[10px] text-emerald-700 font-bold tracking-wider uppercase leading-none">
              कृषि विभाग • Digital APMC Bridge
            </span>
          </div>
        </div>

        {/* Desktop Navigation links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const isTabActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                  isTabActive
                    ? 'text-emerald-700 bg-emerald-50/80 font-bold shadow-xs'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
                {isTabActive && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-emerald-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Dynamic Auth Section */}
        <div className="hidden lg:flex items-center space-x-3.5">
          {user ? (
            <div className="flex items-center space-x-3 bg-gray-50 pl-3.5 pr-2.5 py-1.5 rounded-xl border border-gray-200 shadow-3xs">
              <div className="flex flex-col text-right">
                <span className="text-xs font-bold text-gray-800">{user.name}</span>
                <span className={`text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-full inline-block self-end mt-0.5 ${
                  user.role === 'farmer' 
                    ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}>
                  {user.role} Account
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm uppercase shadow-2xs">
                {user.name.charAt(0)}
              </div>
              <button
                id="btn-logout-desktop"
                onClick={onLogout}
                className="ml-1 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-150"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="btn-login-trigger"
              onClick={onOpenAuth}
              className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm rounded-xl transition-all duration-150 shadow-xs cursor-pointer hover:shadow-md"
            >
              <User className="w-4 h-4" />
              <span>Sign In / Register</span>
            </button>
          )}
        </div>

        {/* Mobile Navigation toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-500 hover:text-gray-900 focus:outline-none hover:bg-gray-50 rounded-lg"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2 pb-5 animate-fade-in shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  activeTab === item.id
                    ? 'text-emerald-700 bg-emerald-50 font-bold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="border-t border-gray-100 pt-3">
            {user ? (
              <div className="flex flex-col space-y-3.5 px-4 pt-1">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm uppercase">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800 leading-tight">{user.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono italic leading-none mt-0.5">Role: {user.role}</span>
                  </div>
                </div>
                <button
                  id="btn-logout-mobile"
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center space-x-2 w-full py-2.5 text-xs text-red-600 font-semibold bg-red-50 hover:bg-red-100 rounded-xl transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out From Portal</span>
                </button>
              </div>
            ) : (
              <button
                id="btn-login-mobile"
                onClick={() => {
                  onOpenAuth();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center space-x-2 w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm rounded-xl transition-all"
              >
                <User className="w-4.5 h-4.5" />
                <span>Sign In / Register</span>
              </button>
            )}
            
            {/* Mobile Ticker highlights */}
            <div className="mt-4 px-4 py-2 bg-emerald-50/50 rounded-xl border border-emerald-100 hover:bg-emerald-50">
              <p className="text-[10px] text-emerald-800 leading-normal font-bold">
                📞 Kisan Helpline support: <br />
                <a href="tel:18001801551" className="text-xs text-emerald-600 underline">1800-180-1551 (Toll-free, 24/7)</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
