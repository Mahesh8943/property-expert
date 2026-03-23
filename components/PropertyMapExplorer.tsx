
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Hotspot, Project } from '../types';

interface PropertyMapExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectHotspot: (hotspot: string) => void;
  initialLocality?: string;
}

const TYPE_CONFIG = {
  'IT Hub': {
    color: 'bg-blue-600',
    icon: 'fa-laptop-code',
    light: 'bg-blue-50',
    text: 'text-blue-700'
  },
  'Premium': {
    color: 'bg-purple-600',
    icon: 'fa-crown',
    light: 'bg-purple-50',
    text: 'text-purple-700'
  },
  'Residential': {
    color: 'bg-emerald-600',
    icon: 'fa-people-roof',
    light: 'bg-emerald-50',
    text: 'text-emerald-700'
  },
  'Emerging': {
    color: 'bg-orange-600',
    icon: 'fa-arrow-up-right-dots',
    light: 'bg-orange-50',
    text: 'text-orange-700'
  }
};

const PUNE_HOTSPOTS: Hotspot[] = [
  { 
    id: 'h1', 
    name: 'Hinjewadi Phase 1-3', 
    priceRange: '₹5,500 - ₹7,500/sqft', 
    yield: '3.8% - 4.2%', 
    type: 'IT Hub', 
    coords: 'Hinjewadi Pune',
    position: { x: 18, y: 48 },
    lat: 18.5913,
    lng: 73.7389,
    projects: [
      { id: 'p1', name: 'Godrej Elements', price: '₹75L - 1.2Cr', displayPrice: '₹75L+', pos: { x: 20, y: 44 }, image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80' },
      { id: 'p2', name: 'Kohinoor Tinsel Town', price: '₹62L - 85L', displayPrice: '₹62L', pos: { x: 14, y: 52 }, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80' },
      { id: 'p3', name: 'Life Republic', price: '₹58L - 95L', displayPrice: '₹58L', pos: { x: 22, y: 54 }, image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&q=80' },
      { id: 'p11', name: 'Shapoorji Sensorium', price: '₹82L+', displayPrice: '₹82L', pos: { x: 18, y: 42 }, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80' }
    ]
  },
  { 
    id: 'h2', 
    name: 'Baner & Balewadi', 
    priceRange: '₹9,000 - ₹12,500/sqft', 
    yield: '3.2% - 3.5%', 
    type: 'Premium', 
    coords: 'Baner Pune',
    position: { x: 38, y: 38 },
    lat: 18.5590,
    lng: 73.7797,
    projects: [
      { id: 'p4', name: 'Supreme Estia', price: '₹1.4Cr - 2.8Cr', displayPrice: '₹1.4Cr', pos: { x: 42, y: 34 }, image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80' },
      { id: 'p5', name: 'Kasturi Epitome', price: '₹2.8Cr - 5.5Cr', displayPrice: '₹2.8Cr', pos: { x: 34, y: 42 }, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80' },
      { id: 'p12', name: 'Amar Landmark', price: '₹3.2Cr+', displayPrice: '₹3.2Cr', pos: { x: 40, y: 36 }, image: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=400&q=80' }
    ]
  },
  { 
    id: 'h3', 
    name: 'Kharadi IT Park', 
    priceRange: '₹7,500 - ₹9,500/sqft', 
    yield: '4.0% - 4.5%', 
    type: 'IT Hub', 
    coords: 'Kharadi Pune',
    position: { x: 82, y: 42 },
    lat: 18.5515,
    lng: 73.9348,
    projects: [
      { id: 'p6', name: 'Panchshil Towers', price: '₹2.2Cr - 4.5Cr', displayPrice: '₹2.2Cr', pos: { x: 84, y: 38 }, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80' },
      { id: 'p7', name: 'Gera World of Joy', price: '₹85L - 1.4Cr', displayPrice: '₹85L', pos: { x: 80, y: 46 }, image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80' },
      { id: 'p13', name: 'Kolte Patil Zen Elite', price: '₹72L+', displayPrice: '₹72L', pos: { x: 86, y: 44 }, image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=400&q=80' }
    ]
  }
];

const PropertyMapExplorer: React.FC<PropertyMapExplorerProps> = ({ isOpen, onClose, onSelectHotspot, initialLocality }) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot>(PUNE_HOTSPOTS[0]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isMapLoading, setIsMapLoading] = useState(false);
  const [displayedUrl, setDisplayedUrl] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [viewMode, setViewMode] = useState<'properties' | 'areas'>('properties');

  const allProjects = useMemo(() => {
    return PUNE_HOTSPOTS.flatMap(h => h.projects?.map(p => ({ ...p, hotspotId: h.id, hotspotName: h.name })) || []);
  }, []);

  useEffect(() => {
    if (isOpen && initialLocality) {
      const found = PUNE_HOTSPOTS.find(h => 
        h.name.toLowerCase().includes(initialLocality.toLowerCase()) || 
        initialLocality.toLowerCase().includes(h.name.toLowerCase())
      );
      if (found) {
        setSelectedHotspot(found);
      }
    }
  }, [isOpen, initialLocality]);

  useEffect(() => {
    if (isOpen) {
      setIsMapLoading(true);
      const query = selectedProject ? `${selectedProject.name} Pune` : `${selectedHotspot.name} Pune`;
      const newUrl = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=h&z=${selectedProject ? '17' : '14'}&ie=UTF8&output=embed`;
      setDisplayedUrl(newUrl);
    }
  }, [selectedHotspot, selectedProject, isOpen]);

  const handleIframeLoad = () => {
    setTimeout(() => setIsMapLoading(false), 300);
  };

  const handleFindNearby = useCallback(() => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let nearest = PUNE_HOTSPOTS[0];
        let minDist = Infinity;
        PUNE_HOTSPOTS.forEach(h => {
          const d = Math.sqrt(Math.pow(latitude - h.lat!, 2) + Math.pow(longitude - h.lng!, 2));
          if (d < minDist) { minDist = d; nearest = h; }
        });
        setSelectedHotspot(nearest);
        setSelectedProject(null);
        setIsLocating(false);
      },
      () => setIsLocating(false)
    );
  }, []);
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-slate-900/95 backdrop-blur-2xl animate-in fade-in duration-500">
      <div className="bg-white rounded-none md:rounded-[40px] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.6)] w-full max-w-[1440px] h-full md:h-[94vh] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-500 border border-white/20 relative">
        
        {/* Navigation Sidebar */}
        <div className="w-full md:w-96 bg-slate-50 border-r border-slate-100 flex flex-col overflow-hidden relative z-20">
          <div className="p-6 bg-white border-b border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg">
                  <i className="fas fa-map-marked-alt text-orange-500 text-sm"></i>
                </div>
                <div>
                  <h2 className="font-black text-slate-900 uppercase text-xs tracking-tight">Pune Property Map</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Live Inventory View</p>
                </div>
              </div>
              <button onClick={onClose} className="md:hidden w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
              <button onClick={() => setViewMode('properties')} className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${viewMode === 'properties' ? 'bg-white shadow-md text-slate-900' : 'text-slate-400'}`}>Properties</button>
              <button onClick={() => setViewMode('areas')} className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${viewMode === 'areas' ? 'bg-white shadow-md text-slate-900' : 'text-slate-400'}`}>Neighborhoods</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {viewMode === 'properties' ? (
              allProjects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => {
                    const h = PUNE_HOTSPOTS.find(h => h.id === (proj as any).hotspotId);
                    if (h) setSelectedHotspot(h);
                    setSelectedProject(proj);
                  }}
                  className={`w-full p-3 rounded-2xl flex items-center space-x-4 transition-all border group text-left ${selectedProject?.id === proj.id ? 'bg-white border-orange-500 shadow-xl scale-[1.02]' : 'bg-white/50 border-slate-100 hover:border-slate-300'}`}
                >
                  <div className="relative flex-shrink-0 w-14 h-14 overflow-hidden rounded-xl shadow-md">
                    <img src={proj.image} className="w-full h-full object-cover" alt="" />
                    {selectedProject?.id === proj.id && <div className="absolute inset-0 bg-orange-500/10"></div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-black text-slate-900 leading-tight mb-1 truncate">{proj.name}</h4>
                    <p className="text-[9px] text-orange-600 font-extrabold uppercase mb-1">{proj.price}</p>
                    <p className="text-[8px] text-slate-400 font-bold uppercase">{(proj as any).hotspotName}</p>
                  </div>
                </button>
              ))
            ) : (
              PUNE_HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  onClick={() => { setSelectedHotspot(h); setSelectedProject(null); setViewMode('properties'); }}
                  className={`w-full p-5 rounded-3xl text-left border transition-all ${selectedHotspot.id === h.id ? 'bg-white border-blue-500 shadow-xl' : 'bg-white/50 border-slate-100 hover:border-slate-300'}`}
                >
                   <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase mb-3 inline-block ${TYPE_CONFIG[h.type].light} ${TYPE_CONFIG[h.type].text}`}>{h.type}</span>
                   <h4 className="text-[13px] font-black text-slate-900 mb-1">{h.name}</h4>
                   <p className="text-[10px] text-slate-500 font-bold">{h.priceRange}</p>
                </button>
              ))
            )}
          </div>

          <div className="p-6 bg-white border-t border-slate-100 space-y-3 shadow-2xl">
            <button onClick={handleFindNearby} disabled={isLocating} className="w-full bg-blue-50 text-blue-900 font-black py-3.5 rounded-2xl text-[10px] uppercase tracking-widest flex items-center justify-center hover:bg-blue-100 transition-all active:scale-95">
              <i className={`fas ${isLocating ? 'fa-spinner fa-spin' : 'fa-location-arrow'} mr-3 text-orange-500`}></i>
              {isLocating ? 'Detecting...' : 'Near Me'}
            </button>
            <button 
              onClick={() => { onSelectHotspot(`I'm evaluating options in ${selectedHotspot.name}. Suggest best investment projects.`); onClose(); }}
              className="w-full bg-slate-900 text-white font-black py-3.5 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl hover:bg-orange-600 transition-all"
            >
              Analyze Neighborhood
            </button>
          </div>
        </div>

        {/* Live Visual Map Area */}
        <div className="flex-1 relative bg-slate-200">
          {/* Header UI Over Map */}
          <div className="absolute top-6 left-6 right-6 z-40 flex justify-between items-center pointer-events-none">
             <div className="bg-white/90 backdrop-blur-xl px-4 py-2 rounded-2xl shadow-2xl border border-white pointer-events-auto flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white text-xs">
                  <i className="fas fa-satellite"></i>
                </div>
                <div>
                   <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Map View</p>
                   <p className="text-[11px] font-black text-slate-900">{selectedProject?.name || selectedHotspot.name}</p>
                </div>
             </div>

             <button onClick={onClose} className="hidden md:flex w-12 h-12 bg-white/95 backdrop-blur-md shadow-2xl rounded-xl items-center justify-center text-slate-800 hover:text-orange-500 hover:scale-110 transition-all border border-white pointer-events-auto">
               <i className="fas fa-times"></i>
             </button>
          </div>

          {/* Interactive Property Markers Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {/* Heat Rings for Localities */}
            {PUNE_HOTSPOTS.map((h) => (
              <div key={h.id} className="absolute pointer-events-auto" style={{ left: `${h.position.x}%`, top: `${h.position.y}%` }}>
                <div className={`w-32 h-32 -ml-16 -mt-16 rounded-full ${TYPE_CONFIG[h.type].color} opacity-[0.05] animate-pulse`}></div>
              </div>
            ))}

            {/* Price-Tag Style Markers for Projects */}
            {allProjects.map((proj) => {
              const isActive = selectedProject?.id === proj.id;
              const isLocal = (proj as any).hotspotId === selectedHotspot.id;
              
              return (
                <div 
                  key={proj.id} 
                  className={`absolute pointer-events-auto transition-all duration-500 transform -translate-x-1/2 -translate-y-1/2 ${isActive ? 'z-50 scale-125' : isLocal ? 'z-30' : 'z-20 opacity-40 grayscale blur-[0.5px]'}`}
                  style={{ left: `${proj.pos.x}%`, top: `${proj.pos.y}%` }}
                >
                  <button 
                    onClick={() => { 
                      setSelectedProject(proj);
                      const h = PUNE_HOTSPOTS.find(h => h.id === (proj as any).hotspotId);
                      if (h) setSelectedHotspot(h);
                    }}
                    className={`flex items-center space-x-2 px-3 py-1.5 rounded-full shadow-2xl transition-all border-2 ${isActive ? 'bg-slate-900 text-white border-orange-500' : 'bg-white text-slate-900 border-white hover:border-orange-300'}`}
                  >
                    {/* displayPrice is now part of Project interface, removing cast */}
                    <span className="text-[10px] font-black tracking-tight">{proj.displayPrice || proj.price.split(' ')[0]}</span>
                    {isActive && <i className="fas fa-location-dot text-[8px] text-orange-500 animate-bounce"></i>}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Map Loading State */}
          {isMapLoading && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-50/50 backdrop-blur-sm">
              <div className="bg-white/95 p-8 rounded-[40px] shadow-2xl flex flex-col items-center">
                <i className="fas fa-circle-notch text-slate-900 text-3xl animate-spin mb-4"></i>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-900">Updating Satellite View...</p>
              </div>
            </div>
          )}

          {/* Main Map Viewport */}
          <iframe 
            title="Live Pune Real Estate Map" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            src={displayedUrl} 
            onLoad={handleIframeLoad} 
            className="w-full h-full grayscale-[10%] brightness-[95%] contrast-[110%] saturate-[110%]" 
          />

          {/* Selected Property Detail Modal (Floating over map) */}
          {selectedProject && (
            <div className="absolute bottom-10 left-10 z-40 animate-in fade-in slide-in-from-bottom-10 duration-700">
               <div className="bg-white/90 backdrop-blur-2xl p-4 rounded-[32px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] border border-white/50 w-72 flex flex-col group">
                  <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-4 shadow-lg">
                    <img src={selectedProject.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                    <div className="absolute top-2 left-2 bg-slate-900 text-white text-[7px] px-2 py-1 rounded-full font-black uppercase tracking-widest">Freeperty Verified</div>
                    <button onClick={() => setSelectedProject(null)} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/80 flex items-center justify-center text-slate-900 hover:bg-white">
                      <i className="fas fa-times text-[10px]"></i>
                    </button>
                  </div>
                  <div className="px-1">
                    <h3 className="font-black text-slate-900 text-[13px] leading-tight mb-0.5">{selectedProject.name}</h3>
                    <p className="text-[10px] text-slate-500 font-bold mb-3">{(selectedProject as any).hotspotName}, Pune</p>
                    
                    <div className="flex items-center justify-between mb-4 bg-slate-100 p-2.5 rounded-xl">
                       <span className="text-[8px] font-black text-slate-400 uppercase">Starting At</span>
                       <span className="text-xs font-black text-orange-600">{selectedProject.price}</span>
                    </div>

                    <div className="flex space-x-2">
                      <button 
                        onClick={() => { onSelectHotspot(`Send me floor plans and brochure for ${selectedProject.name}.`); onClose(); }}
                        className="flex-1 bg-slate-900 text-white py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg active:scale-95"
                      >
                        Info Pack
                      </button>
                      <button 
                        onClick={() => { onSelectHotspot(`Schedule a site visit for ${selectedProject.name} this weekend.`); onClose(); }}
                        className="flex-1 bg-orange-500 text-white py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg active:scale-95"
                      >
                        Book Visit
                      </button>
                    </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyMapExplorer;
