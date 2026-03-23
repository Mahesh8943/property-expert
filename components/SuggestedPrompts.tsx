
import React from 'react';

const PROMPTS = [
  "Book a site visit in Hinjewadi",
  "Show me premium projects in Baner",
  "Projects in Kharadi with virtual tours",
  "Document verification checklist",
  "Latest Stamp Duty in Pune 2024"
];

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onSelect }) => {
  return (
    <div className="px-4 mb-4">
      <div className="flex items-center space-x-2.5 overflow-x-auto pb-2 scrollbar-hide flex-nowrap custom-scrollbar mask-fade-right">
        {PROMPTS.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onSelect(prompt)}
            className="flex-shrink-0 whitespace-nowrap bg-white text-slate-700 hover:text-orange-600 hover:border-orange-200 border border-slate-200 px-4 py-2.5 rounded-2xl text-[11px] font-bold transition-all duration-200 shadow-sm active:scale-95 flex items-center group"
          >
            <i className="fas fa-sparkles text-[10px] text-orange-400 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></i>
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedPrompts;
