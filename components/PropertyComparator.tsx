
import React, { useState } from 'react';

// Added export to Property interface to fix import error in App.tsx
export interface Property {
  id: number;
  name: string;
  locality: string;
  price: string;
  rent: string;
}

interface PropertyComparatorProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (properties: Property[]) => void;
}

const PropertyComparator: React.FC<PropertyComparatorProps> = ({ isOpen, onClose, onSubmit }) => {
  const [properties, setProperties] = useState<Property[]>([
    { id: 1, name: 'Property 1', locality: '', price: '', rent: '' },
    { id: 2, name: 'Property 2', locality: '', price: '', rent: '' },
  ]);

  if (!isOpen) return null;

  const addProperty = () => {
    if (properties.length < 3) {
      setProperties([...properties, { id: Date.now(), name: `Property ${properties.length + 1}`, locality: '', price: '', rent: '' }]);
    }
  };

  const removeProperty = (id: number) => {
    if (properties.length > 2) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  const updateProperty = (id: number, field: keyof Property, value: string) => {
    setProperties(properties.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(properties);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 flex flex-col max-h-[90vh]">
        <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <i className="fas fa-columns text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">Property Comparison</h2>
              <p className="text-xs text-blue-200">Compare up to 3 properties in Pune side-by-side</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-2">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((prop, index) => (
              <div key={prop.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative group transition-all hover:border-blue-200 hover:shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-blue-900 text-sm flex items-center">
                    <span className="w-6 h-6 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center mr-2 text-[10px]">
                      {index + 1}
                    </span>
                    {prop.name || `Property ${index + 1}`}
                  </h3>
                  {properties.length > 2 && (
                    <button 
                      type="button" 
                      onClick={() => removeProperty(prop.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors text-xs"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Label</label>
                    <input
                      type="text"
                      placeholder="e.g. My Option A"
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none"
                      value={prop.name}
                      onChange={(e) => updateProperty(prop.id, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Locality in Pune</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Baner"
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none"
                      value={prop.locality}
                      onChange={(e) => updateProperty(prop.id, 'locality', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Price (₹)</label>
                    <input
                      required
                      type="number"
                      placeholder="e.g. 8500000"
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none"
                      value={prop.price}
                      onChange={(e) => updateProperty(prop.id, 'price', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Expected Rent (₹/mo)</label>
                    <input
                      required
                      type="number"
                      placeholder="e.g. 30000"
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none"
                      value={prop.rent}
                      onChange={(e) => updateProperty(prop.id, 'rent', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}

            {properties.length < 3 && (
              <button
                type="button"
                onClick={addProperty}
                className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-6 text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-all group"
              >
                <i className="fas fa-plus-circle text-2xl mb-2 group-hover:scale-110 transition-transform"></i>
                <span className="text-xs font-bold uppercase tracking-wider">Add Property</span>
              </button>
            )}
          </div>

          <div className="mt-8 flex justify-end space-x-3">
             <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-2.5 rounded-xl shadow-lg shadow-orange-200 transform hover:scale-[1.02] active:scale-95 transition-all flex items-center space-x-2"
            >
              <i className="fas fa-balance-scale"></i>
              <span>Compare Now</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PropertyComparator;
