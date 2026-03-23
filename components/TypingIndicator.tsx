
import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start mb-6 animate-message">
      <div className="flex flex-row items-end">
        {/* AI Agent Avatar in a Suit */}
        <div className="flex-shrink-0 h-11 w-11 rounded-full bg-gradient-to-tr from-blue-900 via-blue-800 to-blue-700 text-white mr-3 flex items-center justify-center shadow-lg relative bot-avatar-active overflow-hidden border-2 border-white">
          <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
          {/* Stylized Suit Icon */}
          <div className="relative flex flex-col items-center justify-center">
             <i className="fas fa-user-tie text-lg"></i>
             <div className="absolute -bottom-1 w-full h-1 bg-orange-500/80 blur-[2px]"></div>
          </div>
          {/* Status Dot */}
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
        </div>

        {/* Typing Bubble */}
        <div className="bg-white border border-slate-100 px-5 py-4 rounded-2xl rounded-tl-none shadow-sm flex flex-col space-y-2">
          <div className="flex items-center space-x-1.5">
            <div className="w-1.5 h-1.5 bg-blue-900/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-1.5 h-1.5 bg-blue-900/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-1.5 h-1.5 bg-blue-900/80 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <span className="text-[10px] font-bold text-blue-900/40 uppercase tracking-widest leading-none">
            Expert is thinking...
          </span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
