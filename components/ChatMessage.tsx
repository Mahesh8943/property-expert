
import React, { useState } from 'react';
import { Message } from '../types';
import PropertyCard, { PropertyDetails } from './PropertyCard';
import LocalityMap, { MapDetails } from './LocalityMap';

interface ChatMessageProps {
  message: Message;
  isSaved?: boolean;
  onToggleSave?: (message: Message) => void;
  onBookVisit?: (propertyName: string) => void;
  onFeedback?: (messageId: string, type: 'positive' | 'negative') => void;
  onOpenMap?: (locality: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isSaved, onToggleSave, onBookVisit, onFeedback, onOpenMap }) => {
  const isBot = message.role === 'model';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const extractJson = (str: string) => {
    const trimmed = str.trim();
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start === -1 || end === -1 || end <= start) return null;
    const jsonCandidate = trimmed.substring(start, end + 1);
    try {
      return JSON.parse(jsonCandidate);
    } catch (e) {
      return null;
    }
  };

  const parseContent = (text: string) => {
    const propertyTagRegex = /\[PROPERTY_INFO\]([\s\S]*?)\[\/PROPERTY_INFO\]/g;
    const mapTagRegex = /\[MAP_INFO\]([\s\S]*?)\[\/MAP_INFO\]/g;
    
    let match;
    const properties: PropertyDetails[] = [];
    const maps: MapDetails[] = [];
    let cleanText = text;

    while ((match = propertyTagRegex.exec(text)) !== null) {
      const data = extractJson(match[1]);
      if (data && typeof data === 'object') {
        properties.push(data);
        cleanText = cleanText.replace(match[0], '');
      } else {
        cleanText = cleanText.replace(match[0], match[1]);
      }
    }

    while ((match = mapTagRegex.exec(text)) !== null) {
      const data = extractJson(match[1]);
      if (data && typeof data === 'object') {
        maps.push(data);
        cleanText = cleanText.replace(match[0], '');
      } else {
        cleanText = cleanText.replace(match[0], match[1]);
      }
    }

    return { cleanText: cleanText.trim(), properties, maps };
  };

  const { cleanText, properties, maps } = parseContent(message.text);

  return (
    <div className={`flex w-full mb-8 animate-message opacity-0 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[92%] md:max-w-[85%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 relative ${isBot ? 'mr-3' : 'ml-3'}`}>
          <div className={`h-10 w-10 rounded-2xl flex items-center justify-center shadow-lg transition-transform hover:scale-110 duration-300 border-2 border-white ${
            isBot ? 'bg-slate-900 text-white' : 'bg-orange-500 text-white'
          }`}>
            {isBot ? <i className="fas fa-user-tie text-base"></i> : <i className="fas fa-user text-sm"></i>}
          </div>
          {isBot && <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full online-dot"></div>}
        </div>

        <div className="flex flex-col space-y-1">
          {isBot && (
            <div className="flex items-center space-x-2 px-1 mb-0.5">
              <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-widest">Mr. Property Expert</span>
              <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-md font-bold border border-blue-100 uppercase">Freeperty Verified</span>
            </div>
          )}

          <div className={`group relative px-5 py-4 rounded-[22px] shadow-sm border transition-all duration-300 ${
            isBot ? 'bg-white text-slate-700 rounded-tl-none border-slate-200/60 hover:shadow-md' : 'bg-slate-900 text-white rounded-tr-none border-slate-800 hover:shadow-lg'
          }`}>
            {isBot && (
              <div className="absolute -top-3 -right-2 flex items-center bg-white border border-slate-200 rounded-full shadow-sm px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={handleCopy} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                  <i className={`fas ${copied ? 'fa-check text-green-500' : 'fa-copy'} text-[10px]`}></i>
                </button>
                {onToggleSave && (
                  <button onClick={() => onToggleSave(message)} className={`p-1.5 transition-colors ${isSaved ? 'text-orange-500' : 'text-slate-400 hover:text-orange-500'}`}>
                    <i className={`${isSaved ? 'fas' : 'far'} fa-bookmark text-[10px]`}></i>
                  </button>
                )}
              </div>
            )}
            
            <div className="text-sm md:text-[15px] whitespace-pre-wrap leading-relaxed font-medium tracking-tight">{cleanText}</div>

            {isBot && (maps.length > 0 || properties.length > 0) && (
              <div className="flex flex-col space-y-4 mt-4">
                {maps.map((map, idx) => <LocalityMap key={idx} details={map} onOpenExplorer={onOpenMap} />)}
                {properties.map((prop, idx) => <PropertyCard key={idx} details={prop} onBookVisit={onBookVisit} />)}
              </div>
            )}

            {isBot && message.groundingChunks && message.groundingChunks.length > 0 && (
              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center"><i className="fas fa-link mr-2"></i> Verified Market Data</p>
                <div className="flex flex-wrap gap-2">
                  {message.groundingChunks.map((chunk, idx) => (
                    chunk.web && chunk.web.uri && (
                      <a key={idx} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl transition-all flex items-center max-w-[200px] truncate font-bold">
                        <i className="fas fa-globe mr-2 text-[8px] text-blue-500"></i>{chunk.web.title || chunk.web.uri}
                      </a>
                    )
                  ))}
                </div>
              </div>
            )}
            
            <div className="mt-4 flex items-center justify-between">
              <div className={`text-[9px] font-bold flex items-center uppercase tracking-wider text-slate-400`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                {!isBot && <i className="fas fa-check-double ml-2 text-blue-400"></i>}
              </div>
              {isBot && onFeedback && (
                <div className="flex items-center space-x-3">
                  <span className="text-[9px] text-slate-300 font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">Was this helpful?</span>
                  <div className="flex bg-slate-50 rounded-lg p-0.5 border border-slate-100">
                    <button onClick={() => onFeedback(message.id, 'positive')} className={`w-7 h-7 flex items-center justify-center rounded-md transition-all ${message.feedback === 'positive' ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-300 hover:text-slate-500'}`}><i className="fas fa-thumbs-up text-[11px]"></i></button>
                    <button onClick={() => onFeedback(message.id, 'negative')} className={`w-7 h-7 flex items-center justify-center rounded-md transition-all ${message.feedback === 'negative' ? 'bg-white text-slate-600 shadow-sm' : 'text-slate-300 hover:text-slate-500'}`}><i className="fas fa-thumbs-down text-[11px]"></i></button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
