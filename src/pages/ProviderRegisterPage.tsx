import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Briefcase, UserPlus, ArrowLeft, AlertCircle } from 'lucide-react';
import { useToast } from '../components/ui/toast';
import { ValidationMessage } from '../components/ValidationMessage';
import { useApp } from '../context/AppContext';

export function ProviderRegisterPage() {
  const navigate = useNavigate();
  const { addProvider, login, user } = useApp();
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    serviceType: '',
    city: '',
    contact: '',
    experience: '',
    rating: '5',
    photo: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    setErrors({});
    
    // Validate
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.serviceType) {
      newErrors.serviceType = 'Please select a service type';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact number is required';
    }
    if (!formData.experience) {
      newErrors.experience = 'Experience is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const provider = {
      id: Date.now().toString(),
      name: formData.name,
      serviceType: formData.serviceType,
      city: formData.city,
      contact: formData.contact,
      experience: parseInt(formData.experience),
      rating: parseFloat(formData.rating),
      photo: formData.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&size=400&background=4FC3F7&color=fff`,
      reviews: []
    };

    addProvider(provider);
    
    // Auto-login user as provider if not logged in
    if (!user || user.userType !== 'provider') {
      login({
        id: provider.id,
        name: formData.name,
        email: formData.contact,
        userType: 'provider'
      });
    }
    
    addToast('Registration successful! You can now be found by customers.', 'success');
    
    // Navigate to provider dashboard
    setTimeout(() => {
      navigate('/provider-dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="bg-[#4FC3F7] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <UserPlus className="w-10 h-10" />
            <h1 className="text-4xl">Service Provider Registration</h1>
          </div>
          <p className="text-lg opacity-90">Join our network of trusted professionals</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <h2 className="text-2xl mb-6">Register as a Service Provider</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {Object.keys(errors).length > 0 && (
                <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <div className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">✕</span>
                  </div>
                  <div>
                    <p className="font-medium text-red-800">Please fill in all required fields</p>
                    <p className="text-sm text-gray-600 mt-1">Check the form for validation errors</p>
                  </div>
                </div>
              )}

              <div>
                <label className="block mb-2">Full Name *</label>
                <Input
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                />
                <ValidationMessage message={errors.name} />
              </div>

              <div>
                <label className="block mb-2">Service Type *</label>
                <Select
                  value={formData.serviceType}
                  onValueChange={(value) => {
                    setFormData({ ...formData, serviceType: value });
                    if (errors.serviceType) setErrors({ ...errors, serviceType: '' });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electrician">Electrical Work</SelectItem>
                    <SelectItem value="Plumber">Plumbing Work</SelectItem>
                    <SelectItem value="Cleaning">House Cleaning</SelectItem>
                    <SelectItem value="Garden">Garden Work</SelectItem>
                    <SelectItem value="Painting">Interior Painting</SelectItem>
                    <SelectItem value="Pest Control">Pest Control</SelectItem>
                    <SelectItem value="AC Repair">AC Repair</SelectItem>
                    <SelectItem value="Washing Machine Repair">Washing Machine Repair</SelectItem>
                  </SelectContent>
                </Select>
                <ValidationMessage message={errors.serviceType} />
              </div>

              <div>
                <label className="block mb-2">City *</label>
                <Input
                  placeholder="Enter your city"
                  value={formData.city}
                  onChange={(e) => {
                    setFormData({ ...formData, city: e.target.value });
                    if (errors.city) setErrors({ ...errors, city: '' });
                  }}
                />
                <ValidationMessage message={errors.city} />
              </div>

              <div>
                <label className="block mb-2">Contact Number *</label>
                <Input
                  placeholder="Enter your contact number"
                  value={formData.contact}
                  onChange={(e) => {
                    setFormData({ ...formData, contact: e.target.value });
                    if (errors.contact) setErrors({ ...errors, contact: '' });
                  }}
                />
                <ValidationMessage message={errors.contact} />
              </div>

              <div>
                <label className="block mb-2">Experience (in years) *</label>
                <Input
                  type="number"
                  min="0"
                  placeholder="Enter years of experience"
                  value={formData.experience}
                  onChange={(e) => {
                    setFormData({ ...formData, experience: e.target.value });
                    if (errors.experience) setErrors({ ...errors, experience: '' });
                  }}
                />
                <ValidationMessage message={errors.experience} />
              </div>

              <div>
                <label className="block mb-2">Initial Rating (Optional)</label>
                <Select
                  value={formData.rating}
                  onValueChange={(value) => setFormData({ ...formData, rating: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 Stars</SelectItem>
                    <SelectItem value="4.5">4.5 Stars</SelectItem>
                    <SelectItem value="4">4 Stars</SelectItem>
                    <SelectItem value="3.5">3.5 Stars</SelectItem>
                    <SelectItem value="3">3 Stars</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-2">Photo URL (Optional)</label>
                <Input
                  type="url"
                  placeholder="Enter photo URL (leave blank for default)"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Leave blank to use a default avatar
                </p>
              </div>

              <Button type="submit" className="w-full bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
                <UserPlus className="w-4 h-4 mr-2" />
                Register as Provider
              </Button>
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> Once registered, you will appear in the relevant service category 
                and customers will be able to contact you directly. Make sure your contact information is accurate.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}