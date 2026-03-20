import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, User, Bot, Image as ImageIcon, X } from 'lucide-react';
import { getGeminiResponse, analyzeImage } from '../services/gemini';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  image?: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Olá! Sou seu assistente Amethyst. Como posso ajudar o casal hoje?', sender: 'ai', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setImageMime(file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
      image: selectedImage || undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let responseText = '';
      if (selectedImage) {
        const base64Data = selectedImage.split(',')[1];
        responseText = await analyzeImage(input || "O que você vê nesta imagem?", base64Data, imageMime);
      } else {
        responseText = await getGeminiResponse(input);
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
      setSelectedImage(null);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-[calc(100vh-160px)] p-6"
    >
      <div className="flex-1 overflow-y-auto space-y-6 pr-2 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex items-start gap-3 max-w-[85%]",
                msg.sender === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                msg.sender === 'user' ? "bg-rose-400 text-white" : "bg-gold-200 text-gold-300"
              )}>
                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl editorial-shadow space-y-2",
                msg.sender === 'user' ? "bg-rose-400 text-white rounded-tr-none" : "bg-white text-zinc-800 rounded-tl-none"
              )}>
                {msg.image && (
                  <img src={msg.image} alt="Uploaded" className="rounded-lg max-w-full h-auto mb-2" />
                )}
                <div className="prose prose-sm prose-zinc max-w-none dark:prose-invert">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
                <span className={cn(
                  "text-[10px] block text-right opacity-60",
                  msg.sender === 'user' ? "text-white" : "text-zinc-400"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex items-center gap-2 text-rose-300 italic text-sm">
            <Sparkles className="animate-pulse" size={16} />
            <span>Gemini está pensando...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-6 space-y-4">
        {selectedImage && (
          <div className="relative inline-block">
            <img src={selectedImage} alt="Preview" className="w-20 h-20 object-cover rounded-xl border-2 border-rose-200" />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-2 -right-2 bg-rose-400 text-white rounded-full p-1 shadow-md"
            >
              <X size={12} />
            </button>
          </div>
        )}
        
        <div className="flex items-center gap-3">
          <label className="cursor-pointer p-3 text-rose-400 hover:bg-rose-100 rounded-full transition-colors">
            <ImageIcon size={24} />
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
          <div className="flex-1 relative">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte algo ao Gemini..."
              className="w-full bg-white border-none rounded-full py-4 px-6 editorial-shadow focus:ring-2 focus:ring-rose-200 outline-none"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="p-4 primary-gradient text-white rounded-full shadow-lg active:scale-90 transition-all disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
