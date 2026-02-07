import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Send, Phone, Video, MoreVertical } from 'lucide-react';
import { useToast } from './ui/toast';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
  isUser: boolean;
}

interface MessageDialogProps {
  isOpen: boolean;
  onClose: () => void;
  providerName: string;
  providerId: string;
  providerContact: string;
  currentUserName: string;
}

export function MessageDialog({
  isOpen,
  onClose,
  providerName,
  providerId,
  providerContact,
  currentUserName
}: MessageDialogProps) {
  const { addToast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load messages from localStorage
  useEffect(() => {
    if (isOpen) {
      const savedMessages = localStorage.getItem(`messages_${providerId}`);
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        setMessages(parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        })));
      } else {
        // Initial welcome message
        setMessages([{
          id: '1',
          senderId: providerId,
          senderName: providerName,
          text: `Hello! I'm ${providerName}. How can I help you today?`,
          timestamp: new Date(),
          isUser: false
        }]);
      }
    }
  }, [isOpen, providerId, providerName]);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(`messages_${providerId}`, JSON.stringify(messages));
    }
  }, [messages, providerId]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      senderId: 'user',
      senderName: currentUserName,
      text: newMessage,
      timestamp: new Date(),
      isUser: true
    };

    setMessages([...messages, userMessage]);
    setNewMessage('');
    addToast('Message sent', 'success');

    // Simulate provider response after 2 seconds
    setTimeout(() => {
      const autoResponses = [
        'Thank you for your message! I will get back to you shortly.',
        'I\'m available to discuss your service needs. What time works best for you?',
        'I appreciate your interest. Let me know if you have any specific questions.',
        'I\'m here to help! Could you provide more details about your requirements?'
      ];
      
      const randomResponse = autoResponses[Math.floor(Math.random() * autoResponses.length)];
      
      const providerMessage: Message = {
        id: (Date.now() + 1).toString(),
        senderId: providerId,
        senderName: providerName,
        text: randomResponse,
        timestamp: new Date(),
        isUser: false
      };

      setMessages(prev => [...prev, providerMessage]);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    }).format(date);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl h-[600px] flex flex-col p-0">
        {/* Header */}
        <DialogHeader className="p-4 border-b bg-gradient-to-r from-[#4FC3F7] to-[#3DAED8] text-white">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-white">{providerName}</DialogTitle>
              <DialogDescription className="sr-only">
                Chat with {providerName}
              </DialogDescription>
              <p className="text-sm opacity-90 mt-1">Active now</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                onClick={() => {
                  window.location.href = `tel:${providerContact}`;
                }}
              >
                <Phone className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <Video className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    message.isUser
                      ? 'bg-gradient-to-r from-[#4FC3F7] to-[#3DAED8] text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {!message.isUser && (
                    <p className="text-xs mb-1 opacity-70">{message.senderName}</p>
                  )}
                  <p className="text-sm break-words">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.isUser ? 'text-white/70' : 'text-gray-500'}`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              className="bg-[#4FC3F7] hover:bg-[#3DAED8] text-white"
              disabled={newMessage.trim() === ''}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Contact: {providerContact}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}