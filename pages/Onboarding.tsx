import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { generateChatResponse, extractProfileFromDocument } from '../services/geminiService';
import { SYSTEM_INSTRUCTION_ONBOARDING } from '../constants';
import { ChatMessage, Persona } from '../types';
import { Send, Bot, User, CheckCircle, ArrowRight, Loader2, Paperclip, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import mammoth from 'mammoth';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { addPersona } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I'm FormGenius AI. I can help you build a new persona for auto-filling forms. You can upload your Resume/CV, or we can chat to build it manually.",
      timestamp: Date.now()
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isTyping, isAnalyzingDoc]);

  // --- Helper: Process Response for JSON ---
  const processAiResponse = (text: string) => {
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/{[\s\S]*}/);
    let finalContent = text;
    let detectedPersonaData = null;

    if (jsonMatch) {
      try {
        // If the match includes markdown fences, strip them, otherwise parse directly
        const jsonStr = jsonMatch[1] || jsonMatch[0];
        detectedPersonaData = JSON.parse(jsonStr);
        
        // Remove the JSON block from the chat display to keep it clean, unless it's only JSON
        finalContent = text.replace(/```json[\s\S]*```/, "").replace(/{[\s\S]*}/, "").trim();
        if (!finalContent) finalContent = "I've extracted your details! I'm creating your profile now.";
      } catch (e) {
        console.error("Failed to parse JSON from AI", e);
      }
    }
    return { finalContent, detectedPersonaData };
  };

  // --- Handle Text Chat ---
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const responseText = await generateChatResponse(
        [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
        SYSTEM_INSTRUCTION_ONBOARDING
      );

      const { finalContent, detectedPersonaData } = processAiResponse(responseText);

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: finalContent,
        timestamp: Date.now()
      }]);

      if (detectedPersonaData) {
        createPersonaFromData(detectedPersonaData);
      }

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Sorry, I had a glitch. Could you repeat that?",
        timestamp: Date.now()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // --- Handle File Upload ---
  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsAnalyzingDoc(true);
    
    // Add a system message indicating upload
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'user',
      content: `Uploaded: ${file.name}`,
      timestamp: Date.now()
    }]);

    try {
      let analysisResult = "";

      if (file.type === "application/pdf") {
        // Convert to Base64
        const reader = new FileReader();
        reader.readAsDataURL(file);
        await new Promise((resolve) => {
          reader.onload = async () => {
            const base64Data = (reader.result as string).split(',')[1];
            analysisResult = await extractProfileFromDocument({ mimeType: 'application/pdf', data: base64Data });
            resolve(true);
          };
        });
      } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        // Extract text using Mammoth
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        const rawText = result.value;
        analysisResult = await extractProfileFromDocument(rawText);
      } else {
        throw new Error("Unsupported file type. Please upload PDF or DOCX.");
      }

      // Process the JSON returned by the Document Analysis
      const { detectedPersonaData } = processAiResponse(analysisResult);

      if (detectedPersonaData) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: `I've analyzed ${file.name}. Here is what I found:\n\nName: ${detectedPersonaData.firstName} ${detectedPersonaData.lastName}\nRole: ${detectedPersonaData.jobTitle}\n\nCreating your profile...`,
          timestamp: Date.now()
        }]);
        createPersonaFromData(detectedPersonaData);
      } else {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: "I read the document but couldn't identify the specific profile details. Let's continue chatting.",
          timestamp: Date.now()
        }]);
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: "I encountered an error reading that document. Please try a different file or just chat with me.",
        timestamp: Date.now()
      }]);
    } finally {
      setIsAnalyzingDoc(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const createPersonaFromData = (data: any) => {
    setTimeout(() => {
       const newPersona: Persona = {
         id: Date.now().toString(),
         name: data.firstName || 'New Persona',
         category: 'professional',
         avatar: '🧑‍💼',
         data: {
           firstName: data.firstName || '',
           lastName: data.lastName || '',
           email: data.email || '',
           jobTitle: data.jobTitle || '',
           company: data.company || '',
           bio: data.bio || '',
           phone: '',
           address: '',
           city: '',
           country: ''
         }
       };
       addPersona(newPersona);
       setMessages(prev => [...prev, {
         id: 'success',
         role: 'system',
         content: 'PROFILE_CREATED',
         timestamp: Date.now()
       }]);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden animate-fade-in transition-colors duration-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center text-brand-600 dark:text-brand-400">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">Persona Builder</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Powered by Gemini 3 Flash</p>
          </div>
        </div>
        <div className="text-xs font-medium text-gray-400">Est. time: 2 mins</div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((msg) => {
          if (msg.role === 'system' && msg.content === 'PROFILE_CREATED') {
            return (
              <div key={msg.id} className="flex flex-col items-center justify-center p-6 bg-brand-50 dark:bg-brand-900/20 rounded-xl border border-brand-100 dark:border-brand-800/30 animate-fade-in">
                <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/50 rounded-full flex items-center justify-center text-brand-600 dark:text-brand-400 mb-3">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-lg font-bold text-brand-800 dark:text-brand-300">Profile Created Successfully!</h3>
                <p className="text-brand-700 dark:text-brand-400 mb-4 text-center">Your new persona is ready to use.</p>
                <button 
                  onClick={() => navigate('/personas')}
                  className="flex items-center gap-2 bg-brand-400 text-black font-medium px-4 py-2 rounded-lg hover:bg-brand-500 transition"
                >
                  View Personas <ArrowRight size={16} />
                </button>
              </div>
            );
          }

          const isAi = msg.role === 'assistant';
          const isFileMsg = msg.content.startsWith('Uploaded:');

          return (
            <div key={msg.id} className={`flex ${isAi ? 'justify-start' : 'justify-end'}`}>
              <div className={`flex max-w-[80%] gap-3 ${isAi ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${isAi ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400' : 'bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-400'}`}>
                  {isAi ? <Bot size={16} /> : (isFileMsg ? <FileText size={16} /> : <User size={16} />)}
                </div>
                <div className={`p-4 rounded-2xl ${
                  isAi 
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-tl-none' 
                    : 'bg-brand-400 text-gray-900 font-medium rounded-tr-none shadow-md'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            </div>
          );
        })}
        
        {(isTyping || isAnalyzingDoc) && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] gap-3">
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                <Bot size={16} />
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                {isAnalyzingDoc ? (
                   <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                     <Loader2 size={14} className="animate-spin" /> Analyzing document...
                   </span>
                ) : (
                  <>
                    <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                    <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                    <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
        <div className="flex gap-2 relative">
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isTyping || isAnalyzingDoc}
            className="p-3 text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-gray-700 rounded-xl transition"
            title="Upload Resume (PDF/DOCX)"
          >
            <Paperclip size={20} />
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef}
            className="hidden"
            accept=".pdf,.docx"
            onChange={handleFileSelect}
          />

          <input
            type="text"
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-brand-400 dark:focus:ring-brand-500 focus:border-transparent transition shadow-sm placeholder-gray-400 dark:placeholder-gray-500"
            placeholder="Type your answer..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isTyping || isAnalyzingDoc}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping || isAnalyzingDoc}
            className="absolute right-2 top-2 p-2 bg-brand-400 dark:bg-brand-500 text-black rounded-lg hover:bg-brand-500 dark:hover:bg-brand-400 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
          >
            {isTyping ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};
