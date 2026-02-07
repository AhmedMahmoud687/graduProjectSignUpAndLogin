import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MapPin, Phone, Star, Calendar, DollarSign, MessageSquare, ArrowLeft } from 'lucide-react';

export function ProviderProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { providers, user } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews'>('overview');

  const provider = providers.find(p => p.id === id);

  if (!provider) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Provider Not Found</h2>
          <p className="text-gray-600 mb-6">The provider you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/services')} className="bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
            Back to Services
          </Button>
        </Card>
      </div>
    );
  }

  const handleBookService = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/service/${provider.serviceType.toLowerCase()}?provider=${provider.id}`);
  };

  const handleSendMessage = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/messages');
  };

  // Calculate price based on service type (mock data)
  const getHourlyRate = () => {
    const rates: { [key: string]: number } = {
      'Electrician': 150,
      'Plumber': 120,
      'Cleaning': 100,
      'Garden': 130,
      'Painting': 140,
      'AC Repair': 180,
      'Pest Control': 160,
      'Washing Machine Repair': 170
    };
    return rates[provider.serviceType] || 150;
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#4FC3F7] to-[#3DAED8] py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white hover:text-white/80 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          
          <div className="flex items-center gap-6 text-white">
            <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center text-[#4FC3F7] text-4xl font-bold shadow-lg">
              {provider.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
              <p className="text-white/90 text-lg mb-3">{provider.serviceType}</p>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{provider.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{provider.contact}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(provider.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{provider.rating}</span>
                  <span className="text-white/80">({provider.reviews.length} reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats & Actions */}
          <div className="space-y-6">
            {/* Stats Card */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Professional Details</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-[#4FC3F7]" />
                    <span>Experience</span>
                  </div>
                  <span className="font-semibold text-gray-900">{provider.experience} years</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Star className="w-5 h-5 text-[#4FC3F7]" />
                    <span>Rating</span>
                  </div>
                  <span className="font-semibold text-gray-900">{provider.rating}/5</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3 text-gray-600">
                    <DollarSign className="w-5 h-5 text-[#4FC3F7]" />
                    <span>Rate</span>
                  </div>
                  <span className="font-semibold text-gray-900">Rs. {getHourlyRate()}/hr</span>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <Card className="p-6">
              <div className="space-y-3">
                <Button
                  onClick={handleBookService}
                  className="w-full bg-[#4FC3F7] hover:bg-[#3DAED8] text-white py-6 text-lg"
                >
                  Book Service
                </Button>
                <Button
                  onClick={handleSendMessage}
                  variant="outline"
                  className="w-full border-[#4FC3F7] text-[#4FC3F7] hover:bg-[#4FC3F7]/10 py-6 text-lg"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Reviews */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <h2 className="text-2xl font-semibold">Customer Reviews</h2>
              </div>

              {provider.reviews.length > 0 ? (
                <div className="space-y-6">
                  {provider.reviews.map(review => (
                    <div key={review.id} className="pb-6 border-b border-gray-200 last:border-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.name}</h4>
                          <p className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}</p>
                        </div>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">No reviews yet</p>
                  <p className="text-gray-400 text-sm mt-2">Be the first to review this provider!</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
