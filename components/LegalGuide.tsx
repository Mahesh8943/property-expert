
import React from 'react';

interface LegalGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (topic: string) => void;
}

const LEGAL_TOPICS = [
  {
    id: 'rera',
    title: 'MahaRERA Verification',
    icon: 'fa-shield-halved',
    description: 'Check project legality and builder track record.',
    prompt: 'Can you explain the step-by-step process to verify a property on MahaRERA in Pune?'
  },
  {
    id: 'docs',
    title: 'Document Checklist',
    icon: 'fa-file-signature',
    description: '7/12 Extract, Index II, and Sale Deeds explained.',
    prompt: 'What are the essential documents I must verify before buying a flat in Pune? Please provide a checklist.'
  },
  {
    id: 'tax',
    title: 'Stamp Duty & Registration',
    icon: 'fa-indian-rupee-sign',
    description: 'Calculate costs and understand the IGR process.',
    prompt: 'What is the current Stamp Duty and Registration fee structure in Pune? How does the online registration process work?'
  },
  {
    id: 'possession',
    title: 'Possession Guide',
    icon: 'fa-key',
    description: 'Critical checks before taking the keys.',
    prompt: 'What legal documents (like OC/CC) should I collect from the builder at the time of possession in Pune?'
  }
];

const LegalGuide: React.FC<LegalGuideProps> = ({ isOpen, onClose, onSelectTopic }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
        <div className="bg-blue-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-lg shadow-inner">
              <i className="fas fa-gavel text-white"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">Legal Help Desk</h2>
              <p className="text-xs text-blue-200">Pune Property Laws & Documentation</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors p-2">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="p-6 bg-slate-50 grid grid-cols-1 gap-4">
          <p className="text-sm text-slate-600 mb-2 font-medium">Select a legal process to get expert step-by-step guidance:</p>
          
          {LEGAL_TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                onSelectTopic(topic.prompt);
                onClose();
              }}
              className="flex items-start p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all group text-left"
            >
              <div className="bg-blue-50 p-3 rounded-lg text-blue-900 mr-4 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                <i className={`fas ${topic.icon} text-lg w-6 text-center`}></i>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">{topic.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{topic.description}</p>
              </div>
              <div className="ml-auto self-center text-slate-300 group-hover:text-blue-900">
                <i className="fas fa-chevron-right text-xs"></i>
              </div>
            </button>
          ))}
        </div>
        
        <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">
            Legal advice provided by Mr. Property Expert - Freeperty
          </p>
        </div>
      </div>
    </div>
  );
};

export default LegalGuide;
