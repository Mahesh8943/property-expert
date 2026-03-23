
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, ChatState, SavedItem } from './types';
import { getGeminiResponse } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import TypingIndicator from './components/TypingIndicator';
import SuggestedPrompts from './components/SuggestedPrompts';
import QuickTools from './components/QuickTools';
import ROICalculator, { ROIFormData } from './components/ROICalculator';
import InvestmentProfiler, { ProfileData } from './components/InvestmentProfiler';
import PropertyComparator, { Property } from './components/PropertyComparator';
import SavedItemsModal from './components/SavedItemsModal';
import LegalGuide from './components/LegalGuide';
import BookingModal, { BookingData } from './components/BookingModal';
import EMICalculator, { EMIData } from './components/EMICalculator';
import PropertyMapExplorer from './components/PropertyMapExplorer';

export type BotStatus = 'online' | 'typing' | 'away';

const App: React.FC = () => {
  const [state, setState] = useState<ChatState>({
    messages: [
      {
        id: '1',
        role: 'model',
        text: "Namaste! I am **Mr. Property Expert**, your senior guide to the Pune real estate market. 🏠\n\nI specialize in verified listings from **Freeperty.com**. Whether you're looking for high-yield investment properties in **Hinjewadi**, premium luxury in **Baner**, or a first home in **Kharadi**, I'm here to provide data-backed insights.\n\nHow can I assist your property journey today?",
        timestamp: new Date()
      }
    ],
    isLoading: false,
    error: null
  });
  
  const [botStatus, setBotStatus] = useState<BotStatus>('online');
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => {
    const local = localStorage.getItem('fp_saved_items');
    return local ? JSON.parse(local) : [];
  });

  const [inputValue, setInputValue] = useState('');
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isProfilerOpen, setIsProfilerOpen] = useState(false);
  const [isComparatorOpen, setIsComparatorOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isLegalGuideOpen, setIsLegalGuideOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isEMIOpen, setIsEMIOpen] = useState(false);
  const [isMapExplorerOpen, setIsMapExplorerOpen] = useState(false);
  const [mapInitialLocality, setMapInitialLocality] = useState<string | undefined>(undefined);
  const [selectedPropertyForBooking, setSelectedPropertyForBooking] = useState('');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inactivityTimer = useRef<number | null>(null);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimer.current) {
      window.clearTimeout(inactivityTimer.current);
    }
    if (!state.isLoading) {
      setBotStatus('online');
    }
    inactivityTimer.current = window.setTimeout(() => {
      if (!state.isLoading) {
        setBotStatus('away');
      }
    }, 60000);
  }, [state.isLoading]);

  useEffect(() => {
    resetInactivityTimer();
    return () => {
      if (inactivityTimer.current) window.clearTimeout(inactivityTimer.current);
    };
  }, [resetInactivityTimer]);

  useEffect(() => {
    if (state.isLoading) {
      setBotStatus('typing');
    } else {
      setBotStatus('online');
      resetInactivityTimer();
    }
  }, [state.isLoading, resetInactivityTimer]);

  useEffect(() => {
    localStorage.setItem('fp_saved_items', JSON.stringify(savedItems));
  }, [savedItems]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.messages, state.isLoading]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || state.isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date()
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMsg],
      isLoading: true,
      error: null
    }));
    setInputValue('');

    try {
      const history = state.messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const { text: botResponse, groundingChunks } = await getGeminiResponse(text, history);

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: botResponse || "I'm sorry, I couldn't generate a response. Could you try rephrasing?",
        timestamp: new Date(),
        groundingChunks: groundingChunks
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, botMsg],
        isLoading: false
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Something went wrong."
      }));
    }
  }, [state.messages, state.isLoading]);

  const handleToggleSave = (msg: Message) => {
    const isAlreadySaved = savedItems.some(item => item.id === msg.id);
    if (isAlreadySaved) {
      setSavedItems(prev => prev.filter(item => item.id !== msg.id));
    } else {
      const newItem: SavedItem = {
        id: msg.id,
        title: msg.text.split('\n')[0].substring(0, 50) + '...',
        content: msg.text,
        timestamp: new Date(),
        type: msg.text.toLowerCase().includes('compare') ? 'comparison' : 
              msg.text.toLowerCase().includes('roi') ? 'analysis' : 'recommendation'
      };
      setSavedItems(prev => [newItem, ...prev]);
    }
  };

  const handleFeedback = (messageId: string, type: 'positive' | 'negative') => {
    setState(prev => ({
      ...prev,
      messages: prev.messages.map(msg => 
        msg.id === messageId ? { ...msg, feedback: type } : msg
      )
    }));
  };

  const handleRemoveSaved = (id: string) => {
    setSavedItems(prev => prev.filter(item => item.id !== id));
  };

  const handleViewSaved = (content: string) => {
    const botMsg: Message = {
      id: 'view-' + Date.now(),
      role: 'model',
      text: `Viewing saved record from Freeperty:\n\n${content}`,
      timestamp: new Date()
    };
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, botMsg]
    }));
    setIsFavoritesOpen(false);
  };

  const handleBookingTrigger = (propertyName?: string) => {
    setSelectedPropertyForBooking(propertyName || '');
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = (data: BookingData) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: `Confirming my site visit for **${data.property}**`,
      timestamp: new Date()
    };

    const confirmMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: `✅ **Site Visit Request Received!**\n\nNamaste ${data.name.split(' ')[0]}! I've successfully recorded your booking. Here's a summary of your request:\n\n📍 **Property:** ${data.property}\n📅 **Visit Date:** ${data.visitDate}\n📞 **Contact:** ${data.mobile}\n📧 **Email:** ${data.email}\n\nOur team at **Freeperty Pune** will reach out to you within the next few hours to finalize the timings and meeting coordinates. \n\nLooking forward to showing you your potential new home! 🏠✨`,
      timestamp: new Date()
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMsg, confirmMsg],
      isLoading: false
    }));
  };

  const handleEMISubmit = (data: EMIData) => {
    const prompt = `Financial Profile Analysis for Pune Property Search:
- Desired Loan: ₹${data.amount.toLocaleString()}
- Calculated EMI: ₹${data.emi.toLocaleString()}
- Monthly Income: ₹${data.income.toLocaleString()}
- Max Eligibility Estimate: ₹${data.eligibility.toLocaleString()}
- Affordability Status: ${data.affordability}

Based on this, can you suggest property investment strategies in Pune and projects that fit this budget?`;
    handleSendMessage(prompt);
  };

  const handleMapTrigger = (locality?: string) => {
    setMapInitialLocality(locality);
    setIsMapExplorerOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div 
      className="flex flex-col h-screen max-w-5xl mx-auto bg-white shadow-2xl overflow-hidden md:my-6 md:h-[calc(100vh-3rem)] md:rounded-[40px] border border-slate-200/50"
      onMouseMove={resetInactivityTimer}
      onKeyDown={resetInactivityTimer}
    >
      {/* Header */}
      <header className="glass-panel p-5 flex items-center justify-between border-b border-slate-100 z-20">
        <div className="flex items-center space-x-4">
          <div className="bg-slate-900 h-12 w-12 rounded-2xl flex items-center justify-center shadow-xl relative cursor-pointer" onClick={() => window.location.reload()}>
            <i className="fas fa-house-chimney text-orange-500 text-xl"></i>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-4 border-white flex items-center justify-center ${
              botStatus === 'online' ? 'bg-green-500' : 
              botStatus === 'typing' ? 'bg-blue-400 animate-pulse' : 'bg-amber-500'
            }`}>
              {botStatus === 'typing' && <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>}
            </div>
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 text-lg leading-tight tracking-tight">Mr. Property Expert</h1>
            <div className="flex items-center space-x-2">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em]">Official Freeperty AI</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
           <button 
            onClick={() => handleMapTrigger()}
            className="hidden sm:flex items-center space-x-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2.5 rounded-xl border border-blue-100 transition-all group"
          >
            <i className="fas fa-map-location-dot text-sm group-hover:scale-110 transition-transform"></i>
            <span className="text-[11px] font-black uppercase tracking-wider">Live Map</span>
          </button>
          
           <button 
            onClick={() => setIsFavoritesOpen(true)}
            className="flex items-center justify-center h-10 w-10 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition-all border border-slate-200 relative group"
            title="Saved Items"
          >
            <i className="far fa-bookmark text-sm group-hover:scale-110 transition-transform"></i>
            {savedItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[8px] font-extrabold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                {savedItems.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => handleBookingTrigger()}
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-[11px] font-extrabold uppercase tracking-widest transition-all shadow-lg shadow-orange-500/20 active:scale-95"
          >
            <span className="hidden xs:inline">Book Visit</span>
            <i className="fas fa-calendar-check xs:ml-2"></i>
          </button>
        </div>
      </header>

      {/* Main Chat Feed */}
      <main 
        className="flex-1 overflow-y-auto p-6 custom-scrollbar chat-bg-pattern" 
        ref={scrollRef}
      >
        <div className="max-w-3xl mx-auto flex flex-col">
          <div className="flex justify-center mb-10">
            <span className="bg-slate-200/50 text-slate-500 text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-[0.2em]">
              Today
            </span>
          </div>
          
          {state.messages.map((msg) => (
            <ChatMessage 
              key={msg.id} 
              message={msg} 
              isSaved={savedItems.some(item => item.id === msg.id)}
              onToggleSave={msg.role === 'model' ? handleToggleSave : undefined}
              onBookVisit={handleBookingTrigger}
              onFeedback={msg.role === 'model' ? handleFeedback : undefined}
              onOpenMap={handleMapTrigger}
            />
          ))}
          {state.isLoading && <TypingIndicator />}
          
          {state.error && (
            <div className="flex justify-center my-6">
              <div className="bg-red-50 text-red-600 px-5 py-3 rounded-2xl text-xs border border-red-100 flex items-center shadow-sm font-bold">
                <i className="fas fa-triangle-exclamation mr-3 text-sm"></i>
                {state.error}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Footer Area */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-slate-100 pb-6 pt-2">
        <div className="max-w-3xl mx-auto">
          <QuickTools 
            onROIClick={() => setIsCalculatorOpen(true)}
            onProfilerClick={() => setIsProfilerOpen(true)}
            onLegalClick={() => setIsLegalGuideOpen(true)}
            onCompareClick={() => setIsComparatorOpen(true)}
            onBookingClick={() => handleBookingTrigger()}
            onEMIClick={() => setIsEMIOpen(true)}
            onMapClick={() => handleMapTrigger()}
          />
          
          <SuggestedPrompts onSelect={handleSendMessage} />
          
          <div className="px-4">
            <form onSubmit={handleSubmit} className="flex items-center space-x-2 bg-slate-50 rounded-[24px] p-2 border border-slate-200/80 focus-within:border-orange-400 focus-within:bg-white transition-all shadow-sm">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onFocus={resetInactivityTimer}
                placeholder="Ask about properties in Pune..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-slate-800 placeholder-slate-400 text-sm py-2 font-medium px-4"
              />

              <button 
                type="submit"
                disabled={!inputValue.trim() || state.isLoading}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  !inputValue.trim() || state.isLoading
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-slate-900 text-white shadow-xl transform active:scale-90 hover:bg-orange-600'
                }`}
              >
                <i className={`fas ${state.isLoading ? 'fa-spinner fa-spin' : 'fa-arrow-up'} text-xs`}></i>
              </button>
            </form>
            <div className="flex justify-center items-center mt-3 space-x-2">
              <i className="fas fa-shield-check text-green-500 text-[9px]"></i>
              <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">
                Pune Real Estate Intelligence • Freeperty Verified
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ROICalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} onSubmit={data => handleSendMessage(`Calculate ROI: ${data.locality}, ${data.price}, ${data.rent}`)} />
      <InvestmentProfiler isOpen={isProfilerOpen} onClose={() => setIsProfilerOpen(false)} onSubmit={data => handleSendMessage(`Suggest for profile: ${data.goal}, ${data.budget}`)} />
      <PropertyComparator isOpen={isComparatorOpen} onClose={() => setIsComparatorOpen(false)} onSubmit={props => handleSendMessage(`Compare properties: ${props.map(p => p.name).join(', ')}`)} />
      <SavedItemsModal isOpen={isFavoritesOpen} onClose={() => setIsFavoritesOpen(false)} items={savedItems} onRemove={handleRemoveSaved} onView={handleViewSaved} />
      <LegalGuide isOpen={isLegalGuideOpen} onClose={() => setIsLegalGuideOpen(false)} onSelectTopic={handleSendMessage} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} onSubmit={handleBookingSubmit} prefillProperty={selectedPropertyForBooking} />
      <EMICalculator isOpen={isEMIOpen} onClose={() => setIsEMIOpen(false)} onSubmit={handleEMISubmit} />
      <PropertyMapExplorer 
        isOpen={isMapExplorerOpen} 
        onClose={() => { setIsMapExplorerOpen(false); setMapInitialLocality(undefined); }} 
        onSelectHotspot={handleSendMessage} 
        initialLocality={mapInitialLocality}
      />
    </div>
  );
};

export default App;
