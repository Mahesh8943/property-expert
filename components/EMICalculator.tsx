
import React, { useState, useEffect } from 'react';

interface EMICalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: EMIData) => void;
}

export interface EMIData {
  amount: number;
  rate: number;
  tenure: number;
  income: number;
  emi: number;
  eligibility: number;
  totalInterest: number;
  totalPayment: number;
  affordability: 'High' | 'Moderate' | 'Stretched';
}

const EMICalculator: React.FC<EMICalculatorProps> = ({ isOpen, onClose, onSubmit }) => {
  const [amount, setAmount] = useState<number>(5000000);
  const [rate, setRate] = useState<number>(8.5);
  const [tenure, setTenure] = useState<number>(20);
  const [income, setIncome] = useState<number>(100000);
  const [results, setResults] = useState<Partial<EMIData>>({});

  useEffect(() => {
    const p = amount;
    const r = rate / 12 / 100;
    const n = tenure * 12;
    
    if (p > 0 && r > 0 && n > 0) {
      const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = emi * n;
      const totalInterest = totalPayment - p;
      
      // Basic Eligibility Estimate: 60x Monthly Income
      const eligibility = income * 60;
      
      // Affordability Logic
      const emiToIncomeRatio = emi / income;
      let affordability: 'High' | 'Moderate' | 'Stretched' = 'Moderate';
      if (emiToIncomeRatio < 0.35) affordability = 'High';
      else if (emiToIncomeRatio > 0.55) affordability = 'Stretched';

      setResults({
        amount,
        rate,
        tenure,
        income,
        emi: Math.round(emi),
        eligibility: Math.round(eligibility),
        totalInterest: Math.round(totalInterest),
        totalPayment: Math.round(totalPayment),
        affordability
      });
    }
  }, [amount, rate, tenure, income]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.emi) {
      onSubmit(results as EMIData);
      onClose();
    }
  };

  const formatCurrency = (val: number | undefined) => {
    if (val === undefined) return "₹0";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2.5 rounded-2xl shadow-lg shadow-orange-500/20">
              <i className="fas fa-hand-holding-dollar text-white text-lg"></i>
            </div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Financial Expert</h2>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Pune Home Loan Guide</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {/* Input Sections */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Loan Amount</label>
                <span className="text-xs font-bold text-slate-900">{formatCurrency(amount)}</span>
              </div>
              <input 
                type="range" min="1000000" max="20000000" step="100000"
                value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Monthly Income</label>
                <span className="text-xs font-bold text-slate-900">{formatCurrency(income)}</span>
              </div>
              <input 
                type="range" min="30000" max="1000000" step="5000"
                value={income} onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block mb-1.5">Rate (%)</label>
                <input 
                  type="number" step="0.1" value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block mb-1.5">Tenure (Yrs)</label>
                <input 
                  type="number" value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100 space-y-4">
            <div className="text-center">
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Estimated Monthly EMI</p>
               <h3 className="text-3xl font-black text-slate-900">{formatCurrency(results.emi)}</h3>
               <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded-full bg-white border border-slate-200 shadow-sm">
                 <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                   results.affordability === 'High' ? 'bg-green-500' :
                   results.affordability === 'Moderate' ? 'bg-blue-500' : 'bg-red-500'
                 }`}></span>
                 <span className="text-[9px] font-bold text-slate-600 uppercase tracking-tight">
                    {results.affordability} Affordability
                 </span>
               </div>
            </div>

            <div className="pt-4 border-t border-slate-200/60 grid grid-cols-2 gap-4">
               <div>
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Loan Eligibility</p>
                  <p className="text-xs font-black text-slate-800">{formatCurrency(results.eligibility)}</p>
               </div>
               <div className="text-right">
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Total Interest</p>
                  <p className="text-xs font-black text-slate-800">{formatCurrency(results.totalInterest)}</p>
               </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-orange-500/20 transform hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3 group"
          >
            <i className="fas fa-chart-line text-sm group-hover:translate-x-1 transition-transform"></i>
            <span className="uppercase text-xs tracking-widest">Analyze with Expert</span>
          </button>
          
          <p className="text-[9px] text-slate-400 text-center font-bold uppercase tracking-tighter opacity-60">
            Estimates based on current Pune market banking rates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;
