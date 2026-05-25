import React, { useState } from 'react';
import { Sprout, Eye, AlertTriangle, CloudSun, ArrowRight, ShieldCheck, Landmark, BarChart3, Users, Network, TrendingUp, HelpCircle } from 'lucide-react';
import { SAMPLE_NEWS_ALERTS, AGRI_SCHEMES } from '../data';

interface HomeProps {
  onLearnMoreScheme: (schemeId: string) => void;
  onOpenAuth: (role?: 'farmer' | 'trader') => void;
  user: any;
  setActiveTab: (tab: string) => void;
}

export default function Home({ onLearnMoreScheme, onOpenAuth, user, setActiveTab }: HomeProps) {
  const [selectedWeatherCity, setSelectedWeatherCity] = useState('Pune');

  // Static mock weather data matching states
  const weatherData: Record<string, { temp: string; condition: string; humidity: string; wind: string; moisture: string }> = {
    'Pune': { temp: '29°C', condition: 'Moderate Rainfall', humidity: '78%', wind: '14 km/h', moisture: 'Balanced' },
    'Ludhiana': { temp: '34°C', condition: 'Sunny / Clear Sky', humidity: '42%', wind: '10 km/h', moisture: 'Dry' },
    'Lucknow': { temp: '32°C', condition: 'Light thunderstorms expected', humidity: '65%', wind: '12 km/h', moisture: 'Wet' },
    'Ahmedabad': { temp: '36°C', condition: 'Extreme Dry / Sun Heat', humidity: '28%', wind: '16 km/h', moisture: 'Arid' },
    'Bangalore': { temp: '26°C', condition: 'Drizzle / Humid air', humidity: '85%', wind: '18 km/h', moisture: 'Optimal' },
    'Jaipur': { temp: '38°C', condition: 'Dry / Hot Winds', humidity: '19%', wind: '22 km/h', moisture: 'Low' },
  };

  const activeWeather = weatherData[selectedWeatherCity] || weatherData['Pune'];

  return (
    <div className="w-full flex flex-col min-h-screen bg-gray-50/50">
      
      {/* 1. Live Marquee / Ticker section */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 overflow-hidden shadow-3xs">
        <div className="max-w-7xl mx-auto flex items-center space-x-4">
          <div className="flex items-center space-x-1 bg-amber-600 text-white font-mono font-bold text-[10px] md:text-xs px-2.5 py-1 rounded-md shrink-0 select-none animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>URGENT ALERTS / समाचार</span>
          </div>
          {/* Animated items */}
          <div className="w-full overflow-hidden relative">
            <div className="flex space-x-12 whitespace-nowrap animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
              {SAMPLE_NEWS_ALERTS.map((alert) => (
                <div key={alert.id} className="flex items-center space-x-2 text-xs font-semibold text-gray-800">
                  <span className="w-1.5 h-1.5 bg-rose-600 rounded-full inline-block animate-ping shrink-0" />
                  <span className="text-amber-900 border-r border-amber-900/10 pr-3 font-mono">[{alert.source}]</span>
                  <span className="hover:underline cursor-pointer" onClick={() => setActiveTab('advisory')}>{alert.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Hero Section */}
      <div className="relative bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 text-white py-14 px-6 md:px-12 overflow-hidden border-b-8 border-orange-500/80">
        {/* Abstract organic SVG asset backdrop */}
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 C30,40 70,60 100,100 L100,0 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-800/60 border border-emerald-500/20 rounded-full text-[11px] font-bold tracking-widest text-emerald-300 uppercase">
              <Landmark className="w-3.5 h-3.5 text-orange-400" />
              <span>National Digital Agriculture Mission Initiative</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight md:leading-none text-white">
              Connecting Indian Farmers & Merchants <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-emerald-400">Digitally</span>
            </h1>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
              AgriConnect India provides transparent electronic mandi pricing boards, robust crop trade networks, pesticide advisories powered by AI agronomists, and match tools for central government subsidies. 
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {user ? (
                <button
                  onClick={() => setActiveTab(user.role === 'farmer' ? 'farmer-dashboard' : 'trader-dashboard')}
                  className="flex items-center space-x-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold uppercase tracking-wide rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <span>Go To Your Live Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <button
                    onClick={() => onOpenAuth('farmer')}
                    className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:scale-[1.02] active:scale-[0.98] text-white text-xs font-extrabold uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
                  >
                    <span>🌾 For Farmers: Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onOpenAuth('trader')}
                    className="flex items-center space-x-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98] text-white text-xs font-extrabold uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer border border-emerald-500/30"
                  >
                    <span>🏢 For Traders: List Commodities</span>
                  </button>
                </>
              )}
            </div>

            {/* Helpline details */}
            <div className="flex items-center space-x-4 pt-3 text-xs text-slate-400">
              <span className="flex items-center text-emerald-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-ping" />
                Live Active Mandi Nodes: 1,260+
              </span>
              <span>•</span>
              <span>Government Secure Gateway ID: AD-1800</span>
            </div>
          </div>

          {/* Quick Informative Info Panel in Hero (Bento-styled) */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center">
              <CloudSun className="w-4.5 h-4.5 mr-2" />
              Real-Time Krishi Weather Station
            </h3>
            
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-white/5 rounded-xl border border-white/5">
              {['Pune', 'Ludhiana', 'Lucknow', 'Ahmedabad', 'Bangalore', 'Jaipur'].map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedWeatherCity(city)}
                  className={`py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                    selectedWeatherCity === city 
                      ? 'bg-emerald-600 text-white' 
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            <div className="bg-emerald-900/30 p-3.5 rounded-xl border border-white/5 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-slate-400 uppercase">Temp & Condition</span>
                <p className="text-lg font-black text-white">{activeWeather.temp}</p>
                <p className="text-xs text-emerald-300 font-medium leading-normal mt-0.5">{activeWeather.condition}</p>
              </div>
              <div className="border-l border-white/10 pl-4 space-y-1 text-xs">
                <p className="text-slate-400 text-[10px]">HUMIDITY: <span className="text-white font-mono font-bold">{activeWeather.humidity}</span></p>
                <p className="text-slate-400 text-[10px]">WIND FORCE: <span className="text-white font-mono font-bold">{activeWeather.wind}</span></p>
                <p className="text-slate-400 text-[10px]">SOIL STATUS: <span className="text-emerald-400 font-bold">{activeWeather.moisture}</span></p>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 flex items-center space-x-1.5">
              <span>⚠️</span>
              <p>Climatic data updated instantly from Indian Meteorological Dept (IMD).</p>
            </div>
          </div>

        </div>
      </div>

      {/* 3. National Stat Highlights Section */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 -mt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Connected Farmers', value: '4.2 Lakh+', icon: Users, color: 'border-orange-500/20 text-orange-600 bg-orange-50' },
            { label: 'Licensed Agri-Merchants', value: '18,450+', icon: Landmark, color: 'border-emerald-500/20 text-emerald-600 bg-emerald-50' },
            { label: 'Digital Trading Volume', value: '₹534 Cr+', icon: TrendingUp, color: 'border-sky-500/20 text-sky-600 bg-sky-50' },
            { label: 'Daily Market Records', value: '1,200/day', icon: Network, color: 'border-amber-500/20 text-amber-600 bg-amber-50' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-xs border border-gray-100 flex items-center space-x-3">
              <div className={`p-2.5 rounded-xl ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
                <p className="text-base sm:text-lg font-black text-gray-900 mt-0.5">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Core Features Quick Dashboard Nav */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">Agricultural Digital Services Dashboard</h2>
          <p className="text-xs text-gray-500 mt-1.5">Direct quick-shortcuts linking to official Indian agricultural departments and internal services.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-amber-50 rounded-xl text-amber-700 w-fit border border-amber-100">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">National Mandi Trading & Stats</h3>
              <p className="text-xs text-gray-500 leading-normal">
                Compare daily modal pricing updates across registered state markets. Prevent local commission cartels using transparent Agmarknet updates.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('mandi-prices')}
              className="mt-4 flex items-center text-xs font-bold text-amber-700 hover:text-amber-800 space-x-1 hover:underline text-left pointer-events-auto"
            >
              <span>View Mandi Price Board</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 w-fit border border-emerald-100">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Govt Schemes Match Center</h3>
              <p className="text-xs text-gray-500 leading-normal">
                Instant database filtering for multi-tiered central government schemes such as PM-KISAN, Fasal Bima crop protection, or micro-drip credit programs.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('schemes')}
              className="mt-4 flex items-center text-xs font-bold text-emerald-700 hover:text-emerald-800 space-x-1 hover:underline text-left"
            >
              <span>Filter Subsidies & Schemes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-sky-50 rounded-xl text-sky-700 w-fit border border-sky-100">
                <Network className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Advisory Alerts & Smart AI</h3>
              <p className="text-xs text-gray-500 leading-normal">
                Ask our agricultural AI expert regarding crop leaf infestations, optimal customized inputs, rainfall maps, and immediate preventive recommendations.
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('advisory')}
              className="mt-4 flex items-center text-xs font-bold text-sky-700 hover:text-sky-800 space-x-1 hover:underline text-left"
            >
              <span>Ask AI Agromist Advisor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* 5. Highlight Government Schemes Slider preview */}
      <div className="bg-gray-100/50 py-12 px-4 border-t border-b border-gray-200/50">
        <div className="max-w-7xl w-full mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <span className="text-[10px] font-extrabold text-orange-600 uppercase tracking-widest font-mono">Official Agriculture Policies</span>
              <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight mt-1">Featured National Support Schemes</h2>
            </div>
            <button 
              onClick={() => setActiveTab('schemes')}
              className="px-4 py-2 bg-white text-emerald-700 hover:bg-emerald-50 text-xs font-bold rounded-xl border border-emerald-100 shadow-3xs hover:shadow-xs transition-all flex items-center space-x-1.5"
            >
              <span>View All Registered Schemes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGRI_SCHEMES.slice(0, 3).map((scheme) => (
              <div key={scheme.id} className="bg-white rounded-2xl border border-gray-200 shadow-3xs overflow-hidden hover:shadow-md transition-all flex flex-col justify-between">
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">{scheme.category}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase font-mono">GOI PORTAL MATCH</span>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-gray-950 leading-tight mb-1">{scheme.name}</h3>
                    <p className="text-xs text-gray-500 italic font-medium leading-relaxed">{scheme.tagline}</p>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">{scheme.description}</p>
                </div>
                <div className="p-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={() => onLearnMoreScheme(scheme.id)}
                    className="text-xs text-gray-700 hover:text-emerald-700 font-bold flex items-center space-x-1"
                  >
                    <Eye className="w-4 h-4 text-gray-400" />
                    <span>View Eligibility Details</span>
                  </button>
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold"
                  >
                    Apply Now ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Secure Digital APMC Mission Statement banner */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 md:p-8 shadow-xs flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="space-y-2 lg:max-w-2xl text-center lg:text-left">
            <h3 className="text-lg font-extrabold text-gray-900">National Agricultural Digital Security Protocol</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Every merchant post listed on "AgriConnect India" goes through verification checks linked to regional APMC registers and state grain licensing boards, ensuring smallholders receive transparent payouts directly into cooperative bank accounts.
            </p>
          </div>
          <div className="flex gap-4 shrink-0 flex-wrap justify-center">
            <div className="px-4 py-2 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-500/10 rounded-xl text-center">
              <p className="text-lg font-black text-orange-700">99.8%</p>
              <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Payment Accuracy Rate</p>
            </div>
            <div className="px-4 py-2 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-500/10 rounded-xl text-center">
              <p className="text-lg font-black text-emerald-700">Digital</p>
              <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Direct Benefit Transfer</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
