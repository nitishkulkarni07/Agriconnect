import React from 'react';
import { Sprout, Phone, ShieldCheck, HelpCircle, FileText, ChevronRight } from 'lucide-react';

export default function Footer({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 border-t-4 border-emerald-600 text-slate-300 pt-12 pb-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-600/10 rounded-lg text-emerald-400 border border-emerald-500/20">
                <Sprout className="w-6 h-6" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">AgriConnect India</span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              An advanced, digital national platform developed for the Department of Agricultural Extension & Resource Management, Ministry of Agriculture, Govt of India to connect smallhold farmers directly to food aggregators and traders digitizing rural supply chains.
            </p>
            
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Certified Government Secured Digital Portal</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Navigation</h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Platform Home', tab: 'home' },
                { label: 'Agriculture Schemes Matching', tab: 'schemes' },
                { label: 'Mandi Market Pricing Board', tab: 'mandi-prices' },
                { label: 'Import & Export Trade Stats', tab: 'import-export' },
                { label: 'AI Crop Advisory Panel', tab: 'advisory' }
              ].map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => setActiveTab(link.tab)}
                    className="flex items-center text-slate-400 hover:text-white transition-colors duration-150 py-1"
                  >
                    <ChevronRight className="w-3 h-3 mr-1 text-emerald-500" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Government Directories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Mandi Resources</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              {[
                { title: 'Agmarknet Price Portal', url: 'https://agmarknet.gov.in' },
                { title: 'e-NAM Trading Hub', url: 'https://enam.gov.in' },
                { title: 'Department of Agriculture', url: 'https://agricoop.nic.in' },
                { title: 'ICAR - Crop Research', url: 'https://icar.org.in' },
                { title: 'PM-Kisan Benefits Check', url: 'https://pmkisan.gov.in' }
              ].map((site, i) => (
                <li key={i}>
                  <a 
                    href={site.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-white flex items-center transition-all duration-150 py-1"
                  >
                    <ChevronRight className="w-3 h-3 mr-1 text-orange-400" />
                    <span>{site.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Supports */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">National Helpdesks</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-white">Central Kisan Helpline</p>
                  <p className="text-slate-400 text-[11px]">1800-180-1551 (Toll-free)</p>
                  <p className="text-emerald-500 text-[9px] font-mono font-bold uppercase">(Available in 22 languages)</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <FileText className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-white">Fasal Bima Claim Desks</p>
                  <p className="text-slate-400 text-[11px]">1800-266-9725</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <HelpCircle className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-white">Soil Diagnostic Desk</p>
                  <p className="text-slate-400 text-[11px]">support-soilhealth@gov.in</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-3.5 md:space-y-0">
          <div className="flex flex-col space-y-1.5 md:space-y-0.5 text-center md:text-left">
            <p>© {currentYear} Department of Agricultural Cooperation & Resource Management, Govt of India.</p>
            <p className="text-[10px] text-slate-600">Platform designed & managed by National Infotech Hub. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 text-slate-500 text-[11px] justify-center">
            <span className="hover:text-slate-300 cursor-pointer">Terms & Conditions</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Privacy Guidelines</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Copyright Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Hyperlink Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
