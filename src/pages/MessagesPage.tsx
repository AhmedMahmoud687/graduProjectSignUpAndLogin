import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MessageCircle, Search, Trash2, MessageSquare } from 'lucide-react';
import { MessageDialog } from '../components/MessageDialog';
import { Input } from '../components/ui/input';

interface Conversation {
  providerId: string;
  providerName: string;
  providerContact: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
}

export function MessagesPage() {
  const { providers } = useApp();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = () => {
    const convs: Conversation[] = [];
    
    // Load all conversations from localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('messages_')) {
        const providerId = key.replace('messages_', '');
        const provider = providers.find(p => p.id === providerId);
        
        if (provider) {
          const messages = JSON.parse(localStorage.getItem(key) || '[]');
          if (messages.length > 0) {
            const lastMsg = messages[messages.length - 1];
            convs.push({
              providerId: provider.id,
              providerName: provider.name,
              providerContact: provider.contact,
              lastMessage: lastMsg.text,
              lastMessageTime: new Date(lastMsg.timestamp),
              unreadCount: 0
            });
          }
        }
      }
    }
    
    // Sort by last message time
    convs.sort((a, b) => b.lastMessageTime.getTime() - a.lastMessageTime.getTime());
    setConversations(convs);
  };

  const deleteConversation = (providerId: string) => {
    localStorage.removeItem(`messages_${providerId}`);
    setConversations(conversations.filter(c => c.providerId !== providerId));
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) {
      return `${days}d ago`;
    } else if (hours > 0) {
      return `${hours}h ago`;
    } else {
      return 'Just now';
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.providerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="gradient-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="w-10 h-10" />
            <h1 className="text-4xl">My Messages</h1>
          </div>
          <p className="text-lg opacity-90 mt-2">View and manage your conversations with service providers</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <Card className="p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        {/* Conversations List */}
        {filteredConversations.length === 0 ? (
          <Card className="p-12 text-center">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl mb-2 text-gray-600">No Messages Yet</h3>
            <p className="text-gray-500">
              Start a conversation with a service provider to see it here
            </p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredConversations.map((conversation) => (
              <Card
                key={conversation.providerId}
                className="p-4 hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => {
                  const provider = providers.find(p => p.id === conversation.providerId);
                  if (provider) {
                    setSelectedProvider(provider);
                    setMessageDialogOpen(true);
                  }
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#4FC3F7] to-[#3DAED8] rounded-full flex items-center justify-center text-white text-xl">
                      {conversation.providerName.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1">{conversation.providerName}</h4>
                      <p className="text-sm text-gray-600 truncate max-w-md">
                        {conversation.lastMessage}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {conversation.providerContact}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        {formatTime(conversation.lastMessageTime)}
                      </p>
                      {conversation.unreadCount > 0 && (
                        <span className="inline-block bg-[#4FC3F7] text-white text-xs px-2 py-1 rounded-full mt-1">
                          {conversation.unreadCount}
                        </span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('Delete this conversation?')) {
                          deleteConversation(conversation.providerId);
                        }
                      }}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Message Dialog */}
      {selectedProvider && (
        <MessageDialog
          isOpen={messageDialogOpen}
          onClose={() => {
            setMessageDialogOpen(false);
            setSelectedProvider(null);
            loadConversations(); // Refresh conversations
          }}
          providerName={selectedProvider.name}
          providerId={selectedProvider.id}
          providerContact={selectedProvider.contact}
          currentUserName="Customer"
        />
      )}
    </div>
  );
}
