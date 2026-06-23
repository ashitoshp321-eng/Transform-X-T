import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, Send, Mic, Image, User, Check, 
  Volume2, Play, Pause, ChevronRight, Hash 
} from 'lucide-react';
import { 
  loadConversations, saveConversations, loadClientProfile, 
  getActiveUserRole, Conversation, Message 
} from '../services/mockData';

export default function InternalChat() {
  const [role, setRole] = useState('client');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  
  // Message input state
  const [text, setText] = useState('');
  
  // Simulated Voice Notes tracking
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRole(getActiveUserRole());
    const data = loadConversations();
    setConversations(data);
    if (data.length > 0) {
      // Auto select first conversation matching user role
      setActiveConv(data[0]);
    }
  }, []);

  useEffect(() => {
    // Scroll chat bottom
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text || !activeConv) return;

    const newMsg: Message = {
      messageId: `msg_${Date.now()}`,
      senderId: 'client', // simple placeholder representing logged in user
      text: text,
      createdAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedConv = {
      ...activeConv,
      messages: [...activeConv.messages, newMsg],
      lastMessageText: text,
      lastMessageTime: newMsg.createdAt
    };

    // Update global list
    const updatedList = conversations.map(c => 
      c.conversationId === activeConv.conversationId ? updatedConv : c
    );

    saveConversations(updatedList);
    setConversations(updatedList);
    setActiveConv(updatedConv);
    setText('');
  };

  const handleAttachImage = () => {
    if (!activeConv) return;
    
    const mockImages = [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&auto=format&fit=crop&q=80"
    ];
    const imageLink = mockImages[Math.floor(Math.random() * mockImages.length)];
    
    const newMsg: Message = {
      messageId: `msg_${Date.now()}`,
      senderId: 'client',
      text: "Sent an attachment image log",
      mediaUrl: imageLink,
      mediaType: 'image',
      createdAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedConv = {
      ...activeConv,
      messages: [...activeConv.messages, newMsg],
      lastMessageText: "📎 Image file uploaded",
      lastMessageTime: newMsg.createdAt
    };

    const updatedList = conversations.map(c => 
      c.conversationId === activeConv.conversationId ? updatedConv : c
    );

    saveConversations(updatedList);
    setConversations(updatedList);
    setActiveConv(updatedConv);
    alert("Simulated image attached successfully!");
  };

  const handleRecordVoiceNote = () => {
    if (!activeConv) return;

    const newMsg: Message = {
      messageId: `msg_${Date.now()}`,
      senderId: 'client',
      text: "Voice message (0:12)",
      mediaUrl: "mock_audio_note.mp3",
      mediaType: 'voice',
      createdAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedConv = {
      ...activeConv,
      messages: [...activeConv.messages, newMsg],
      lastMessageText: "🎤 Voice note logged",
      lastMessageTime: newMsg.createdAt
    };

    const updatedList = conversations.map(c => 
      c.conversationId === activeConv.conversationId ? updatedConv : c
    );

    saveConversations(updatedList);
    setConversations(updatedList);
    setActiveConv(updatedConv);
    alert("Simulated 12-second voice note compiled!");
  };

  const toggleVoicePlayback = (msgId: string) => {
    if (playingVoiceId === msgId) {
      setPlayingVoiceId(null);
    } else {
      setPlayingVoiceId(msgId);
      // Automatically stop mock audio after 3 seconds
      setTimeout(() => {
        setPlayingVoiceId(prev => prev === msgId ? null : prev);
      }, 3000);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-brand-blue" /> Accountability Channels
        </h2>
        <p className="text-xs text-brand-textGray">Direct conversation lines mapping assigned support staff</p>
      </div>

      {/* Main chat window layout */}
      <div className="glass rounded-2xl border border-slate-800 grid md:grid-cols-3 h-[600px] overflow-hidden">
        
        {/* Left Side: Conversations selector */}
        <div className="border-r border-slate-900 flex flex-col h-full bg-brand-gray/30">
          <div className="p-4 border-b border-slate-900 font-bold text-sm text-slate-300">
            Inbox Threads
          </div>
          
          <div className="flex-1 overflow-y-auto divide-y divide-slate-950">
            {conversations.map((c) => (
              <div 
                key={c.conversationId}
                onClick={() => setActiveConv(c)}
                className={`p-4 cursor-pointer text-left transition-all flex items-center gap-3 hover:bg-slate-900/30 ${
                  activeConv?.conversationId === c.conversationId ? 'bg-brand-blue/10 border-l-4 border-brand-blue' : ''
                }`}
              >
                <img src={c.participantAvatar} alt={c.participantName} className="w-10 h-10 rounded-full bg-brand-gray shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-xs text-white truncate">{c.participantName}</h4>
                    <span className="text-[9px] text-slate-500 font-mono">{c.lastMessageTime}</span>
                  </div>
                  <span className="text-[9px] bg-slate-900 text-brand-electric px-1.5 py-0.5 rounded font-bold mt-1 inline-block uppercase">
                    {c.participantRole}
                  </span>
                  <p className="text-[10px] text-brand-textGray truncate mt-1.5">{c.lastMessageText}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 2 Columns: Messaging feed */}
        <div className="md:col-span-2 flex flex-col h-full bg-brand-dark/20 relative">
          
          {activeConv ? (
            <>
              {/* Channel metadata header */}
              <div className="p-4 border-b border-slate-900 flex items-center justify-between bg-brand-gray/40">
                <div className="flex items-center gap-3">
                  <img src={activeConv.participantAvatar} alt={activeConv.participantName} className="w-8 h-8 rounded-full bg-brand-gray" />
                  <div>
                    <h4 className="font-bold text-xs text-white">{activeConv.participantName}</h4>
                    <span className="text-[9px] text-slate-400">Response tier: Active</span>
                  </div>
                </div>
              </div>

              {/* Messages display stream */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs">
                {activeConv.messages.map((msg) => {
                  const isSelf = msg.senderId === 'client';
                  return (
                    <div 
                      key={msg.messageId}
                      className={`flex ${isSelf ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs p-3.5 rounded-2xl border ${
                        isSelf 
                          ? 'bg-brand-blue text-white border-brand-blue/30 rounded-tr-none' 
                          : 'bg-slate-900 border-slate-850 text-slate-300 rounded-tl-none'
                      }`}>
                        
                        {/* Text */}
                        <p className="leading-relaxed">{msg.text}</p>
                        
                        {/* Media: Image */}
                        {msg.mediaType === 'image' && msg.mediaUrl && (
                          <div className="mt-2.5 rounded-lg overflow-hidden border border-slate-800 max-h-48 w-full bg-black">
                            <img src={msg.mediaUrl} alt="Log Attachment" className="w-full h-full object-cover" />
                          </div>
                        )}

                        {/* Media: Voice notes play/pause */}
                        {msg.mediaType === 'voice' && (
                          <div className="mt-2.5 flex items-center gap-2 bg-slate-950/40 p-2 rounded-lg border border-slate-900">
                            <button 
                              type="button"
                              onClick={() => toggleVoicePlayback(msg.messageId)}
                              className="w-7 h-7 bg-brand-blue text-white rounded-full flex items-center justify-center shrink-0"
                            >
                              {playingVoiceId === msg.messageId ? (
                                <Pause className="w-3.5 h-3.5 text-white" />
                              ) : (
                                <Play className="w-3.5 h-3.5 text-white fill-white" />
                              )}
                            </button>
                            <span className="text-[10px] font-bold text-slate-350">
                              {playingVoiceId === msg.messageId ? 'Playing...' : 'Voice Note (0:12)'}
                            </span>
                          </div>
                        )}

                        <span className="text-[8px] text-slate-400 block text-right mt-1.5 font-mono">
                          {msg.createdAt}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input panel */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-900 flex gap-2 items-center bg-brand-gray/30">
                <button 
                  type="button" 
                  onClick={handleAttachImage}
                  className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
                  title="Simulate Photo Log"
                >
                  <Image className="w-4.5 h-4.5" />
                </button>
                
                <button 
                  type="button" 
                  onClick={handleRecordVoiceNote}
                  className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
                  title="Simulate Voice message"
                >
                  <Mic className="w-4.5 h-4.5" />
                </button>

                <input 
                  type="text" 
                  placeholder="Enter message text..." 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="flex-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs" 
                />

                <button 
                  type="submit" 
                  className="p-3.5 bg-brand-blue hover:bg-blue-650 text-white rounded-xl transition-all shadow"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 p-8">
              <MessageSquare className="w-10 h-10 mb-4 text-slate-700" />
              <span>Select an inbox thread to view channels</span>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
