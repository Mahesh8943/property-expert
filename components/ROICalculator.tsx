
import React, { useState } from 'react';

interface ROICalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ROIFormData) => void;
}

export interface ROIFormData {
  locality: string;
  price: string;
  rent: string;
}

const ROICalculator: React.FC<ROICalculatorProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<ROIFormData>({
    locality: '',
    price: '',
    rent: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <i className="fas fa-calculator text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">Pune ROI Calculator</h2>
              <p className="text-xs text-blue-200">Analyze property returns instantly</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Locality in Pune</label>
            <input
              required
              type="text"
              placeholder="e.g. Hinjewadi, Baner, Wakad"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all"
              value={formData.locality}
              onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Property Price (₹)</label>
            <input
              required
              type="number"
              placeholder="e.g. 7500000"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Expected Monthly Rent (₹)</label>
            <input
              required
              type="number"
              placeholder="e.g. 25000"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all"
              value={formData.rent}
              onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg transform hover:scale-[1.02] active:scale-95 transition-all mt-4 flex items-center justify-center space-x-2"
          >
            <span>Analyze with Mr. Expert</span>
            <i className="fas fa-arrow-right text-xs"></i>
          </button>
          
          <p className="text-[10px] text-slate-400 text-center italic">
            Note: Results are estimates based on current Pune market trends.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ROICalculator;
