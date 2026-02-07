import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { TypingIndicator } from './TypingIndicator';
import { AIAssistant, Message } from '../utils/aiChatbot';

export function WhatsAppChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: 'Hello! 👋 I\'m the SMARTFIX AI Assistant 🤖\n\nHow can I help you today?',
      isBot: true,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const aiAssistant = useRef(new AIAssistant()).current;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      text: inputMessage,
      isBot: false,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time (1-2 seconds)
    const thinkingTime = 1000 + Math.random() * 1000;
    
    setTimeout(() => {
      const aiResponse = aiAssistant.generateResponse(inputMessage);
      
      const botMessage: Message = {
        text: aiResponse,
        isBot: true,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, thinkingTime);
  };

  const handleQuickAction = (action: string) => {
    setInputMessage(action);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const quickActions = aiAssistant.getQuickActions(messages.length);

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#4FC3F7] to-[#0288D1] hover:from-[#0288D1] hover:to-[#01579B] text-white shadow-lg z-50 p-0 transition-all duration-500 hover:scale-110 hover:shadow-2xl"
        >
          <div className="relative">
            <MessageCircle className="w-7 h-7" />
            <Sparkles className="w-3 h-3 absolute -top-1 -right-1 text-yellow-300 animate-pulse" />
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[550px] shadow-2xl z-50 flex flex-col overflow-hidden animate-scale-in border-2 border-[#4FC3F7]">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#4FC3F7] to-[#0288D1] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[#4FC3F7]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
                <Sparkles className="w-3 h-3 absolute -top-1 -right-1 text-yellow-300 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold">SMARTFIX AI</h3>
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                </div>
                <p className="text-xs opacity-90 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span>
                  AI Assistant - Available 24/7
                </p>
              </div>
            </div>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-2 h-auto transition-all duration-300"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-gray-50 to-gray-100 space-y-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-3 text-sm shadow-md ${
                    message.isBot
                      ? 'bg-white text-gray-800 rounded-tl-none'
                      : 'bg-gradient-to-br from-[#4FC3F7] to-[#0288D1] text-white rounded-tr-none'
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-1.5 text-right ${message.isBot ? 'text-gray-400' : 'text-white/70'}`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <TypingIndicator />
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="p-3 bg-white border-t border-gray-200">
            <div className="flex flex-wrap gap-2 mb-2">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  variant="outline"
                  size="sm"
                  className="text-xs px-3 py-1.5 h-auto rounded-full hover:bg-[#4FC3F7] hover:text-white hover:border-[#4FC3F7] transition-all duration-300 shadow-sm"
                >
                  {action}
                </Button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message here..."
              className="flex-1 text-sm rounded-full"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              disabled={isTyping}
              className="bg-gradient-to-br from-[#4FC3F7] to-[#0288D1] hover:from-[#0288D1] hover:to-[#01579B] text-white transition-all duration-300 px-4 rounded-full shadow-md hover:shadow-lg"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}
      
      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}