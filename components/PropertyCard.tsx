
import React, { useState } from 'react';

export interface PropertyDetails {
  name: string;
  locality: string;
  images: string[];
  virtualTour?: string;
}

interface PropertyCardProps {
  details: PropertyDetails;
  onBookVisit?: (propertyName: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ details, onBookVisit }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % details.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + details.images.length) % details.images.length);
  };

  return (
    <div className="mt-4 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow max-w-sm">
      {/* Carousel */}
      <div className="relative h-48 group">
        <img 
          src={details.images[currentImageIndex] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80'} 
          alt={details.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {details.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <i className="fas fa-chevron-left text-xs"></i>
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <i className="fas fa-chevron-right text-xs"></i>
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
              {details.images.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`w-1.5 h-1.5 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                />
              ))}
            </div>
          </>
        )}
        <div className="absolute top-2 left-2 bg-blue-900/80 text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">
          Featured Project
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-bold text-slate-800 text-sm">{details.name}</h4>
          <span className="text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded font-bold border border-green-100 uppercase">
            RERA Approved
          </span>
        </div>
        <p className="text-xs text-slate-500 flex items-center mb-3">
          <i className="fas fa-location-dot mr-1.5 text-blue-900/50"></i>
          {details.locality}, Pune
        </p>

        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            {details.virtualTour && (
              <a 
                href={details.virtualTour} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 text-blue-900 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors border border-blue-100"
              >
                <i className="fas fa-vr-cardboard"></i>
                <span>Virtual Tour</span>
              </a>
            )}
            <button 
              onClick={() => onBookVisit?.(details.name)}
              className="flex-1 flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <i className="fas fa-calendar-check mr-2"></i>
              <span>Book Visit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
