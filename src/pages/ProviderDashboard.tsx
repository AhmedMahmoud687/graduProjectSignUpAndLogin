import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Briefcase, MessageCircle, Star, TrendingUp, Users, Calendar, Settings, DollarSign } from 'lucide-react';
import { MessageDialog } from '../components/MessageDialog';

interface Conversation {
  providerId: string;
  customerName: string;
  lastMessage: string;
  lastMessageTime: Date;
}

export function ProviderDashboard() {
  const navigate = useNavigate();
  const { user, providers } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);

  if (!user || user.userType !== 'provider') {
    navigate('/login');
    return null;
  }

  // Find provider profile if exists
  const providerProfile = providers.find(p => p.contact === user.email || p.name === user.name);

  // Load conversations
  useEffect(() => {
    const convs: Conversation[] = [];
    if (providerProfile) {
      const key = `messages_${providerProfile.id}`;
      const messages = localStorage.getItem(key);
      if (messages) {
        const parsed = JSON.parse(messages);
        if (parsed.length > 0) {
          const lastMsg = parsed[parsed.length - 1];
          convs.push({
            providerId: providerProfile.id,
            customerName: 'Customer',
            lastMessage: lastMsg.text,
            lastMessageTime: new Date(lastMsg.timestamp)
          });
        }
      }
    }
    setConversations(convs);
  }, [providerProfile]);

  const stats = [
    {
      icon: MessageCircle,
      label: 'Messages',
      value: conversations.length.toString(),
      color: 'bg-blue-500'
    },
    {
      icon: Star,
      label: 'Rating',
      value: providerProfile?.rating.toFixed(1) || '5.0',
      color: 'bg-yellow-500'
    },
    {
      icon: Users,
      label: 'Reviews',
      value: providerProfile?.reviews?.length.toString() || '0',
      color: 'bg-green-500'
    },
    {
      icon: TrendingUp,
      label: 'Experience',
      value: `${providerProfile?.experience || 0} years`,
      color: 'bg-purple-500'
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-[#FFB300] text-[#FFB300]' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-20 md:pb-0">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 bg-white border-r min-h-screen p-6 sticky top-0">
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:scale-[1.02] ${
                activeTab === 'dashboard' 
                  ? 'gradient-primary text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('messages')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:scale-[1.02] ${
                activeTab === 'messages' 
                  ? 'gradient-primary text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              <span>Messages</span>
              {conversations.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {conversations.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:scale-[1.02] ${
                activeTab === 'bookings' 
                  ? 'gradient-primary text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span>Bookings</span>
            </button>

            <button
              onClick={() => setActiveTab('earnings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:scale-[1.02] ${
                activeTab === 'earnings' 
                  ? 'gradient-primary text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              <span>Earnings</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:scale-[1.02] ${
                activeTab === 'settings' 
                  ? 'gradient-primary text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl mb-2">Welcome, {user.name}!</h1>
              <p className="text-gray-600">Manage your service provider account</p>
            </div>

            {activeTab === 'dashboard' && (
              <>
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {stats.map((stat, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-4">
                        <div className={`${stat.color} text-white p-3 rounded-lg`}>
                          <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-2xl mb-1">{stat.value}</p>
                          <p className="text-sm text-gray-600">{stat.label}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Profile Info */}
                {providerProfile ? (
                  <Card className="p-6 mb-6">
                    <h2 className="text-xl mb-4">Your Profile</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Service Type</p>
                        <p className="text-lg">{providerProfile.serviceType}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">City</p>
                        <p className="text-lg">{providerProfile.city}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Contact</p>
                        <p className="text-lg">{providerProfile.contact}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Experience</p>
                        <p className="text-lg">{providerProfile.experience} years</p>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-8 text-center mb-6">
                    <Briefcase className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-xl mb-2">Complete Your Profile</h3>
                    <p className="text-gray-600 mb-4">
                      Register as a service provider to start receiving bookings
                    </p>
                    <Button
                      onClick={() => navigate('/provider-register')}
                      className="bg-[#4FC3F7] hover:bg-[#3DAED8] text-white"
                    >
                      Complete Profile
                    </Button>
                  </Card>
                )}

                {/* Recent Reviews */}
                {providerProfile && providerProfile.reviews && providerProfile.reviews.length > 0 && (
                  <Card className="p-6">
                    <h2 className="text-xl mb-4">Recent Reviews</h2>
                    <div className="space-y-4">
                      {providerProfile.reviews.slice(0, 3).map((review) => (
                        <div key={review.id} className="border-b pb-4 last:border-0">
                          <div className="flex items-center justify-between mb-2">
                            <span>{review.name}</span>
                            {renderStars(review.rating)}
                          </div>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                          <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </>
            )}

            {activeTab === 'messages' && (
              <Card className="p-6">
                <h2 className="text-xl mb-4">Customer Messages</h2>
                {conversations.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-gray-600">No messages yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {conversations.map((conv, idx) => (
                      <div
                        key={idx}
                        className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                        onClick={() => {
                          if (providerProfile) {
                            setSelectedConversation({
                              id: providerProfile.id,
                              name: conv.customerName,
                              contact: providerProfile.contact
                            });
                            setMessageDialogOpen(true);
                          }
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p>{conv.customerName}</p>
                            <p className="text-sm text-gray-600">{conv.lastMessage}</p>
                          </div>
                          <span className="text-xs text-gray-400">
                            {new Date(conv.lastMessageTime).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            )}

            {activeTab === 'bookings' && (
              <Card className="p-6">
                <h2 className="text-xl mb-4">Your Bookings</h2>
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-600">No bookings yet</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Bookings from customers will appear here
                  </p>
                </div>
              </Card>
            )}

            {activeTab === 'earnings' && (
              <Card className="p-6">
                <h2 className="text-xl mb-4">Earnings Overview</h2>
                <div className="text-center py-12">
                  <DollarSign className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-600">No earnings data yet</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Complete bookings to see your earnings
                  </p>
                </div>
              </Card>
            )}

            {activeTab === 'settings' && (
              <Card className="p-6">
                <h2 className="text-xl mb-4">Account Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2">Name</label>
                    <p className="text-gray-600">{user.name}</p>
                  </div>
                  <div>
                    <label className="block mb-2">Email</label>
                    <p className="text-gray-600">{user.email}</p>
                  </div>
                  <div>
                    <label className="block mb-2">Account Type</label>
                    <p className="text-gray-600">Service Provider</p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </main>
      </div>

      {/* Message Dialog */}
      {selectedConversation && (
        <MessageDialog
          isOpen={messageDialogOpen}
          onClose={() => {
            setMessageDialogOpen(false);
            setSelectedConversation(null);
          }}
          providerName={selectedConversation.name}
          providerId={selectedConversation.id}
          providerContact={selectedConversation.contact}
          currentUserName={user.name}
        />
      )}

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t grid grid-cols-5 p-2">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-2 rounded ${
            activeTab === 'dashboard' ? 'text-[#4FC3F7]' : 'text-gray-600'
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span className="text-xs">Dashboard</span>
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`flex flex-col items-center gap-1 p-2 rounded relative ${
            activeTab === 'messages' ? 'text-[#4FC3F7]' : 'text-gray-600'
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs">Messages</span>
          {conversations.length > 0 && (
            <span className="absolute top-0 right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {conversations.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`flex flex-col items-center gap-1 p-2 rounded ${
            activeTab === 'bookings' ? 'text-[#4FC3F7]' : 'text-gray-600'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-xs">Bookings</span>
        </button>
        <button
          onClick={() => setActiveTab('earnings')}
          className={`flex flex-col items-center gap-1 p-2 rounded ${
            activeTab === 'earnings' ? 'text-[#4FC3F7]' : 'text-gray-600'
          }`}
        >
          <DollarSign className="w-5 h-5" />
          <span className="text-xs">Earnings</span>
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center gap-1 p-2 rounded ${
            activeTab === 'settings' ? 'text-[#4FC3F7]' : 'text-gray-600'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-xs">Settings</span>
        </button>
      </div>
    </div>
  );
}