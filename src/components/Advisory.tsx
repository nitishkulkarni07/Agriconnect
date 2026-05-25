import React, { useState, useRef, useEffect } from 'react';
import { SAMPLE_NEWS_ALERTS } from '../data';
import { User } from '../types';
import { 
  Sprout, 
  Send, 
  Bot, 
  AlertOctagon, 
  CloudRain, 
  Clock, 
  Bug, 
  FileText, 
  Compass, 
  HelpCircle,
  HelpCircleIcon
} from 'lucide-react';

interface AdvisoryProps {
  user: User | null;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  content: string;
  timestamp: string;
}

export default function Advisory({ user }: AdvisoryProps) {
  // Chat messaging state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      content: `**Namaskar ${user ? user.name : 'Farmer'}!** I am your **Govt of India digital AI Agronomist**. 

Ask me anything regarding:
- Fungal crop diseases & leaf color symptoms
- Optimal NPK ratio applications matching your local district soil reports
- Pest management (Whitefly, Locust control) organo-chemical remedies
- Crop planning matching forecasted monsoon warnings.

What are you sowing today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Pre-compiled quick click questions
  const SUGGESTED_QUERIES = [
    'How can I treat early blight spots on Tomato crop leaves?',
    'What is the ideal N-P-K fertilizer ratio for organic wheat?',
    'How do I treat root-rot infestation on paddy seedlings?',
    'Recommended preventive measures against Locust swarms in Rajasthan.'
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputVal;
    if (!textToSend.trim() || loading) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputVal('');
    setLoading(true);

    try {
      const res = await fetch('/api/advisory/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          question: textToSend,
          userContext: user || { role: 'farmer', state: 'Maharashtra', district: 'Pune', name: 'Farmer' }
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Add bot message
      setMessages(prev => [...prev, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        content: data.response || 'Apologies, our agronomy synchronization node is currently crowded. Please retry.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (e: any) {
      setMessages(prev => [...prev, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        content: `⚠️ **Advisory Server Notification:** ${e.message || 'Connecting to regional gateway timed out. Please check network connection.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  // Convert simple markdown-like double stars into Bold spans and headings into styling
  const renderFormattedMarkdown = (text: string) => {
    return text.split('\n').map((line, lIdx) => {
      let content = line;
      
      // Prominent Headings matching
      if (content.startsWith('#### ')) {
        return <h4 key={lIdx} className="text-xs font-black text-gray-950 uppercase tracking-widest font-mono mt-3.5 mb-1.5">{content.replace('#### ', '')}</h4>;
      }
      if (content.startsWith('### ')) {
        return <h3 key={lIdx} className="text-sm font-black text-slate-900 border-b border-gray-150 pb-1 mt-4 mb-2">{content.replace('### ', '')}</h3>;
      }
      if (content.startsWith('## ')) {
        return <h2 key={lIdx} className="text-base font-black text-gray-900 mt-4 mb-2">{content.replace('## ', '')}</h2>;
      }

      // Replace bold highlights "**"
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
          parts.push(content.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="font-extrabold text-[#065f46]">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
      }

      return (
        <p key={lIdx} className="text-xs leading-relaxed mb-1.5 font-normal">
          {parts.length > 0 ? parts : content}
        </p>
      );
    });
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Official News Bureau, Climate Warnings & Alerts list */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-3xs space-y-4">
            <div>
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center">
                <AlertOctagon className="w-5 h-5 text-orange-600 mr-2" />
                Regional Plant Protection Alerts
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">Alerts dispatched by state agronomist labs & IMD</p>
            </div>

            <div className="divide-y divide-gray-100 max-h-[480px] overflow-y-auto pr-1">
              {SAMPLE_NEWS_ALERTS.map((item) => (
                <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider font-mono ${
                      item.severity === 'high' 
                        ? 'bg-red-50 text-red-800 border border-red-100' 
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                    }`}>
                      {item.category}: {item.severity} Warning
                    </span>
                    <span className="text-[9px] text-gray-400 font-bold uppercase font-mono tracking-tight flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {new Date(item.publishedAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </span>
                  </div>

                  <h3 className="text-xs font-extrabold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-normal">{item.content}</p>
                  
                  <div className="text-[10px] text-gray-400 flex items-center bg-gray-50 p-1 rounded">
                    <span>Source agency: <strong>{item.source}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Smart Agronomist Dialogue Hub */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 shadow-3xs overflow-hidden flex flex-col h-[600px]">
          
          {/* Header */}
          <div className="p-4 bg-emerald-50 border-b border-emerald-100 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2.5 bg-emerald-700 text-white rounded-xl">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-emerald-950 flex items-center">
                  PM-KISAN Smart AI Advisor
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 ml-2 animate-ping" />
                </h3>
                <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider font-mono">Central Advisory Node Online</p>
              </div>
            </div>
            {/* Context details */}
            {user && (
              <span className="hidden sm:inline-block text-[9px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-1 rounded">
                GEO-SYNC: {user.district}, {user.state}
              </span>
            )}
          </div>

          {/* Dialog Space */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((m) => {
              const isBot = m.sender === 'bot';
              return (
                <div key={m.id} className={`flex items-start ${isBot ? 'justify-start' : 'justify-end'} gap-3 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto'}`}>
                  {isBot && (
                    <div className="p-1.5 bg-emerald-700 text-white rounded-lg shrink-0 mt-1">
                      <Sprout className="w-3.5 h-3.5" />
                    </div>
                  )}
                  
                  <div className={`p-4 rounded-2xl text-xs space-y-1 shadow-3xs border ${
                    isBot 
                      ? 'bg-white text-gray-800 border-gray-150 rounded-tl-none' 
                      : 'bg-emerald-700 text-white border-emerald-600 rounded-tr-none'
                  }`}>
                    {isBot ? renderFormattedMarkdown(m.content) : <p className="leading-relaxed font-med font-sans font-medium">{m.content}</p>}
                    <span className={`text-[9px] block text-right font-mono mt-1 ${isBot ? 'text-gray-400' : 'text-emerald-300'}`}>
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start gap-3 max-w-sm mr-auto animate-pulse">
                <div className="p-1.5 bg-emerald-700 text-white rounded-lg shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-4 bg-white text-gray-500 rounded-2xl border border-gray-150 rounded-tl-none text-xs flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                  <span className="font-medium text-emerald-800 font-mono text-[10px] pl-1">Consulting agricultural data matrix...</span>
                </div>
              </div>
            )}
            
            <div ref={scrollRef} />
          </div>

          {/* Quick templates click drawer */}
          <div className="px-4 py-2 bg-gray-50 border-t border-b border-gray-150">
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest font-mono mb-1.5 flex items-center">
              <Compass className="w-3.5 h-3.5 mr-1 text-emerald-700" />
              Frequently queried plant-disease symptoms:
            </p>
            <div className="flex flex-wrap gap-1">
              {SUGGESTED_QUERIES.map((query, qIdx) => (
                <button
                  key={qIdx}
                  onClick={() => handleSendMessage(query)}
                  disabled={loading}
                  className="px-2.5 py-1.5 bg-white hover:bg-emerald-50 text-[10px] text-gray-600 hover:text-emerald-800 border border-gray-200 rounded-lg hover:border-emerald-300 transition-all font-medium text-left truncate max-w-sm cursor-pointer disabled:opacity-50"
                >
                  🌾 {query}
                </button>
              ))}
            </div>
          </div>

          {/* Input control */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }} 
            className="p-3 bg-white border-t border-gray-200 flex gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask regarding crop disease, NPK dosage or government subsidy matching..."
              className="flex-1 pl-3.5 pr-4 py-2.5 bg-gray-50 border border-gray-150 rounded-xl text-xs outline-none focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              required
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="p-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-3xs cursor-pointer hover:shadow-xs transition-transform hover:scale-[1.03] disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
              title="Send Prompt"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>

    </div>
  );
}
