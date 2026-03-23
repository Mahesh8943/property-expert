
import React, { useState } from 'react';

interface InvestmentProfilerProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProfileData) => void;
}

export interface ProfileData {
  riskTolerance: string;
  goal: string;
  horizon: string;
  budget: string;
}

const InvestmentProfiler: React.FC<InvestmentProfilerProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<ProfileData>({
    riskTolerance: 'Moderate',
    goal: 'Balanced Growth',
    horizon: '5-10 years',
    budget: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
        <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <i className="fas fa-user-tie text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">Investment Profiler</h2>
              <p className="text-xs text-blue-200">Personalize your Pune property strategy</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-2">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Risk Tolerance</label>
            <div className="grid grid-cols-3 gap-2">
              {['Conservative', 'Moderate', 'Aggressive'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData({ ...formData, riskTolerance: level })}
                  className={`py-2 px-1 text-xs font-bold rounded-lg border transition-all ${
                    formData.riskTolerance === level 
                      ? 'bg-blue-900 text-white border-blue-900 shadow-md' 
                      : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Primary Financial Goal</label>
            <select
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none bg-slate-50 text-sm"
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            >
              <option>Monthly Rental Income</option>
              <option>Capital Appreciation</option>
              <option>Balanced Growth</option>
              <option>Retirement Planning</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Horizon</label>
              <select
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none bg-slate-50 text-sm"
                value={formData.horizon}
                onChange={(e) => setFormData({ ...formData, horizon: e.target.value })}
              >
                <option>1-3 years</option>
                <option>5-10 years</option>
                <option>10-20 years</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Budget (₹)</label>
              <input
                required
                type="text"
                placeholder="e.g. 80 Lakhs"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none bg-slate-50 text-sm"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transform hover:scale-[1.02] active:scale-95 transition-all mt-4 flex items-center justify-center space-x-2"
          >
            <i className="fas fa-magic text-sm"></i>
            <span>Get Personalized Advice</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default InvestmentProfiler;
