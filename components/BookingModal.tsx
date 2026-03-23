
import React, { useState, useEffect } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BookingData) => void;
  prefillProperty?: string;
}

export interface BookingData {
  name: string;
  mobile: string;
  email: string;
  property: string;
  visitDate: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSubmit, prefillProperty }) => {
  const [formData, setFormData] = useState<BookingData>({
    name: '',
    mobile: '',
    email: '',
    property: prefillProperty || '',
    visitDate: ''
  });

  useEffect(() => {
    if (prefillProperty) {
      setFormData(prev => ({ ...prev, property: prefillProperty }));
    }
  }, [prefillProperty]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    // Reset form
    setFormData({ name: '', mobile: '', email: '', property: '', visitDate: '' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
        <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg shadow-inner">
              <i className="fas fa-calendar-check text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">Book a Site Visit</h2>
              <p className="text-xs text-blue-200">Schedule your Pune property tour</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-2">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Full Name</label>
            <input
              required
              type="text"
              placeholder="e.g. Rajesh Kumar"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all bg-slate-50"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Mobile Number</label>
              <input
                required
                type="tel"
                placeholder="10-digit mobile"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all bg-slate-50"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Email Address</label>
              <input
                required
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all bg-slate-50"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Property to Visit</label>
            <input
              required
              type="text"
              placeholder="e.g. Godrej 24, Hinjewadi"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all bg-slate-50"
              value={formData.property}
              onChange={(e) => setFormData({ ...formData, property: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1 tracking-wider">Preferred Date</label>
            <input
              required
              type="date"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-transparent outline-none transition-all bg-slate-50"
              value={formData.visitDate}
              onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transform hover:scale-[1.02] active:scale-95 transition-all mt-4 flex items-center justify-center space-x-2"
          >
            <i className="fas fa-paper-plane text-xs"></i>
            <span>Confirm Booking Request</span>
          </button>
          
          <p className="text-[10px] text-slate-400 text-center font-medium">
            Mr. Property Expert will arrange the site visit with the respective developers in Pune.
          </p>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
