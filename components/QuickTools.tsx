
import React, { useState, useRef, useEffect } from 'react';

interface QuickToolsProps {
  onROIClick: () => void;
  onProfilerClick: () => void;
  onLegalClick: () => void;
  onCompareClick: () => void;
  onBookingClick: () => void;
  onEMIClick: () => void;
  onMapClick: () => void;
}

const QuickTools: React.FC<QuickToolsProps> = ({
  onROIClick,
  onProfilerClick,
  onLegalClick,
  onCompareClick,
  onBookingClick,
  onEMIClick,
  onMapClick
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const tools = [
    {
      label: 'ROI',
      icon: 'fa-calculator',
      color: 'bg-blue-50 text-blue-700 border-blue-100',
      action: () => { onROIClick(); setIsExpanded(false); },
      description: 'Returns'
    },
    {
      label: 'Profile',
      icon: 'fa-chart-pie',
      color: 'bg-orange-50 text-orange-700 border-orange-100',
      action: () => { onProfilerClick(); setIsExpanded(false); },
      description: 'Strategy'
    },
    {
      label: 'Legal',
      icon: 'fa-gavel',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      action: () => { onLegalClick(); setIsExpanded(false); },
      description: 'RERA'
    },
    {
      label: 'Compare',
      icon: 'fa-layer-group',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-100',
      action: () => { onCompareClick(); setIsExpanded(false); },
      description: 'Analyze'
    },
    {
      label: 'Tour',
      icon: 'fa-house-flag',
      color: 'bg-rose-50 text-rose-700 border-rose-100',
      action: () => { onBookingClick(); setIsExpanded(false); },
      description: 'Booking'
    },
    {
      label: 'EMI',
      icon: 'fa-hand-holding-dollar',
      color: 'bg-slate-50 text-slate-700 border-slate-100',
      action: () => { onEMIClick(); setIsExpanded(false); },
      description: 'Loans'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative px-4" ref={menuRef}>
      <div className="flex items-end space-x-3 mb-3 w-full">
        {/* Left: Main Toolkit Toggle */}
        <div className="flex flex-col items-center">
           <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-2xl transition-all duration-300 shadow-lg border relative ${
              isExpanded 
                ? 'bg-slate-900 text-white border-slate-800' 
                : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300 hover:shadow-orange-100 active:scale-95'
            }`}
          >
            {isExpanded ? (
              <i className="fas fa-times text-sm"></i>
            ) : (
              <div className="relative flex items-center justify-center">
                <i className="fas fa-grid-2 text-orange-500 text-lg"></i>
                <div className="absolute -top-3 -right-3 bg-slate-900 text-[7px] font-black text-white px-1 py-0.5 rounded shadow-sm">TOOLS</div>
              </div>
            )}
            {!isExpanded && (
               <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-orange-500 border-2 border-white"></span>
               </span>
            )}
          </button>
        </div>

        {/* Center: Labels (pushed to the middle, flexible space) */}
        {!isExpanded && (
          <div className="flex flex-col flex-1 min-w-0 transition-opacity duration-300 pb-1">
            <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight truncate">
              Property Toolkit
            </span>
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest leading-none truncate">
              Specialized Pune Insights
            </span>
          </div>
        )}

        {/* Right: Map Explorer Button with Small Writeup */}
        <div className="flex flex-col items-end">
          {!isExpanded && (
            <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest mb-1.5 animate-in fade-in slide-in-from-bottom-1 duration-700 pr-1">
              Explore Pune Maps
              <span className="inline-block ml-1 w-1 h-1 bg-blue-500 rounded-full animate-pulse"></span>
            </span>
          )}
          <button
            onClick={onMapClick}
            className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-2xl transition-all duration-300 shadow-lg border bg-white text-blue-600 border-slate-200 hover:border-blue-400 hover:shadow-blue-100 active:scale-95 group relative overflow-hidden"
            title="Pune Map Explorer"
          >
            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 flex flex-col items-center">
              <i className="fas fa-map-location-dot text-lg group-hover:scale-110 transition-transform"></i>
            </div>
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
            <div className="absolute -top-3 -left-3 bg-blue-900 text-[7px] font-black text-white px-1 py-0.5 rounded shadow-sm z-20">MAP</div>
            
            {/* Subtle pulse animation for the map button */}
            <div className="absolute inset-0 bg-blue-400/10 animate-pulse pointer-events-none"></div>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="absolute bottom-full left-4 mb-4 p-4 bg-white/95 backdrop-blur-2xl rounded-[32px] border border-slate-200 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)] animate-in slide-in-from-bottom-6 fade-in duration-300 z-30 min-w-[360px]">
          <div className="flex items-center justify-between mb-5 px-1">
             <div className="flex items-center space-x-2.5">
               <div className="bg-slate-900 w-8 h-8 rounded-xl flex items-center justify-center shadow-md">
                 <i className="fas fa-house-chimney text-orange-500 text-xs"></i>
               </div>
               <div>
                <span className="block text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Freeperty Suite</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase">Expert Analysis Tools</span>
               </div>
             </div>
             <div className="h-6 w-px bg-slate-100 mx-2"></div>
             <span className="text-[9px] bg-orange-500 text-white px-2 py-0.5 rounded-lg font-black uppercase tracking-tighter shadow-sm">Pro AI</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {tools.map((tool, index) => (
              <button
                key={index}
                onClick={tool.action}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all hover:scale-105 hover:shadow-lg active:scale-95 ${tool.color} border-opacity-30 group relative overflow-hidden`}
              >
                <div className="absolute -right-1 -top-1 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                   <i className="fas fa-house-chimney text-3xl"></i>
                </div>

                <div className="mb-2 w-9 h-9 flex items-center justify-center rounded-xl bg-white shadow-sm relative z-10">
                  <i className={`fas ${tool.icon} text-[13px] transition-transform group-hover:scale-110`}></i>
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-slate-900 rounded-md flex items-center justify-center border-2 border-white">
                    <span className="text-[5px] text-white font-black">FP</span>
                  </div>
                </div>
                <span className="text-[9px] font-black uppercase tracking-tight leading-none mb-1 relative z-10">
                  {tool.label}
                </span>
                <span className="text-[7px] opacity-60 font-bold tracking-tighter uppercase relative z-10">
                  {tool.description}
                </span>
              </button>
            ))}
          </div>
          <div className="absolute -bottom-2 left-5 w-4 h-4 bg-white/95 border-r border-b border-slate-200 rotate-45"></div>
        </div>
      )}
    </div>
  );
};

export default QuickTools;
