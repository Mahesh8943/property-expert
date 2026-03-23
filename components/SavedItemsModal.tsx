
import React from 'react';
import { SavedItem } from '../types';

interface SavedItemsModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: SavedItem[];
  onRemove: (id: string) => void;
  onView: (content: string) => void;
}

const SavedItemsModal: React.FC<SavedItemsModalProps> = ({ isOpen, onClose, items, onRemove, onView }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 flex flex-col max-h-[85vh]">
        <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg shadow-inner">
              <i className="fas fa-bookmark text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">My Saved Insights</h2>
              <p className="text-xs text-blue-200">Your favorite Pune property records</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-2">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-50">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <i className="far fa-bookmark text-4xl mb-4 opacity-20"></i>
              <p className="text-sm font-medium italic">No saved records yet.</p>
              <p className="text-xs mt-1">Bookmark helpful advice from Mr. Expert to see it here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        item.type === 'comparison' ? 'bg-purple-100 text-purple-700' : 
                        item.type === 'analysis' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {item.type}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-1"
                    >
                      <i className="fas fa-trash-alt text-xs"></i>
                    </button>
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm mb-2 line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                    {item.content}
                  </p>
                  <button 
                    onClick={() => onView(item.content)}
                    className="w-full text-center text-blue-900 font-bold text-[11px] uppercase tracking-widest py-2 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    View Full Insight
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedItemsModal;
