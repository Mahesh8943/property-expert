
import React from 'react';

export interface MapDetails {
  locality: string;
  query: string;
  highlights?: string[];
}

interface LocalityMapProps {
  details: MapDetails;
  onOpenExplorer?: (locality: string) => void;
}

const LocalityMap: React.FC<LocalityMapProps> = ({ details, onOpenExplorer }) => {
  const encodedQuery = encodeURIComponent(details.query);
  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=15&ie=UTF8&output=embed`;

  return (
    <div className="mt-4 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all w-full group/map">
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-900 text-white p-2 rounded-xl shadow-sm">
            <i className="fas fa-map-location-dot text-sm"></i>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">{details.locality} Explorer</h4>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center">
              <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
              Live Interactive View
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => onOpenExplorer?.(details.locality)}
            className="hidden sm:flex items-center space-x-2 bg-orange-500 px-3 py-1.5 rounded-lg text-white hover:bg-orange-600 transition-all shadow-sm"
          >
            <span className="text-[10px] font-black uppercase tracking-wider">Explore Properties</span>
            <i className="fas fa-house-chimney text-[10px]"></i>
          </button>
          <a 
            href={`https://www.google.com/maps/search/${encodedQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-blue-900 hover:text-orange-600 hover:border-orange-200 hover:bg-orange-50 transition-all shadow-sm group"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider">Open Maps</span>
            <i className="fas fa-external-link-alt text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
          </a>
        </div>
      </div>
      
      <div className="relative h-72 w-full bg-slate-100 overflow-hidden">
        <iframe
          title={`Map of ${details.locality}`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          src={embedUrl}
          allowFullScreen
          loading="lazy"
          className="grayscale-[20%] contrast-[110%] group-hover/map:grayscale-0 transition-all duration-700"
        ></iframe>
        
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-0 group-hover/map:opacity-100 transition-opacity duration-500">
           <div className="bg-blue-900/10 backdrop-blur-[1px] w-full h-full flex items-center justify-center">
             <div className="bg-white/90 px-4 py-2 rounded-full shadow-lg border border-blue-100 flex items-center space-x-2 transform -translate-y-4">
               <i className="fas fa-mouse-pointer text-blue-900 text-xs animate-bounce"></i>
               <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider">Pan & Zoom Enabled</span>
             </div>
           </div>
        </div>
      </div>

      {details.highlights && details.highlights.length > 0 && (
        <div className="p-4 bg-white">
          <div className="flex items-center justify-between mb-3">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center">
               <i className="fas fa-star text-orange-400 mr-2"></i> Notable Landmarks
             </p>
             <span className="text-[9px] text-slate-300 font-medium italic">Click map pins for details</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {details.highlights.map((h, i) => (
              <span 
                key={i} 
                className="text-[10px] bg-blue-50/50 text-blue-900 px-2.5 py-1.5 rounded-lg border border-blue-100/50 font-bold flex items-center transition-all hover:bg-blue-900 hover:text-white cursor-default"
              >
                <i className="fas fa-location-pin mr-2 opacity-50 text-[8px]"></i>
                {h}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
        <p className="text-[9px] text-slate-400 font-medium text-center">
          Map data © Google • Interactive insights for {details.locality}
        </p>
      </div>
    </div>
  );
};

export default LocalityMap;
