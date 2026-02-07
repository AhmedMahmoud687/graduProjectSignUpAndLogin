import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { User, Mail, Phone, MapPin, Briefcase, LogOut, Edit2, Save, X } from 'lucide-react';
import { useToast } from '../components/ui/toast';
import { ValidationMessage } from '../components/ValidationMessage';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useApp();
  const { addToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    address: user?.address || ''
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: ''
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancel editing - reset to original values
      setFormData({
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber || '',
        address: user.address || ''
      });
      setErrors({ name: '', email: '', phoneNumber: '', address: '' });
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Reset errors
    setErrors({ name: '', email: '', phoneNumber: '', address: '' });
    
    // Validate
    let hasError = false;
    const newErrors = { name: '', email: '', phoneNumber: '', address: '' };
    
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
      hasError = true;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
      hasError = true;
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      hasError = true;
    }
    
    if (formData.phoneNumber && !/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number can only contain numbers';
      hasError = true;
    } else if (formData.phoneNumber && formData.phoneNumber.length < 10) {
      newErrors.phoneNumber = 'Phone number must be at least 10 digits';
      hasError = true;
    }
    
    if (hasError) {
      setErrors(newErrors);
      return;
    }

    // Update user data
    updateUser({
      ...user,
      name: formData.name,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      address: formData.address
    });

    setIsEditing(false);
    addToast('Profile updated successfully!', 'success');
  };

  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'success');
    navigate('/');
  };

  const handleRegisterAsProvider = () => {
    navigate('/provider-register');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-[#4FC3F7] to-[#3DAED8] rounded-t-2xl p-8 text-white">
          <h1 className="text-3xl mb-2">My Profile</h1>
          <p className="text-white/90">Manage your account settings</p>
        </div>

        <Card className="rounded-t-none shadow-lg">
          <div className="p-8">
            {/* Profile Header */}
            <div className="flex items-start justify-between mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-[#4FC3F7] flex items-center justify-center text-white text-3xl font-semibold">
                  {user.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
                  <p className="text-gray-600">{user.email}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-[#4FC3F7]/10 text-[#4FC3F7] text-sm rounded-full border border-[#4FC3F7]/30">
                    Customer Account
                  </span>
                </div>
              </div>
              
              {!isEditing ? (
                <Button
                  onClick={handleEditToggle}
                  variant="outline"
                  className="border-[#4FC3F7] text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    onClick={handleSave}
                    className="bg-[#4FC3F7] hover:bg-[#3DAED8] text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button
                    onClick={handleEditToggle}
                    variant="outline"
                    className="border-gray-300"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>

            {/* Personal Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Personal Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Full Name
                  </label>
                  {isEditing ? (
                    <>
                      <Input
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="Enter your full name"
                        error={!!errors.name}
                        className="transition-all duration-300"
                      />
                      <ValidationMessage message={errors.name} />
                    </>
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                      {user.name || 'Not provided'}
                    </div>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email Address
                  </label>
                  {isEditing ? (
                    <>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="Enter your email"
                        error={!!errors.email}
                        className="transition-all duration-300"
                      />
                      <ValidationMessage message={errors.email} />
                    </>
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                      {user.email}
                    </div>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone Number
                  </label>
                  {isEditing ? (
                    <>
                      <Input
                        value={formData.phoneNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          setFormData({ ...formData, phoneNumber: value });
                          if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: '' });
                        }}
                        placeholder="Enter your phone number"
                        error={!!errors.phoneNumber}
                        className="transition-all duration-300"
                      />
                      <ValidationMessage message={errors.phoneNumber} />
                    </>
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                      {user.phoneNumber || 'Not provided'}
                    </div>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Address
                  </label>
                  {isEditing ? (
                    <>
                      <Input
                        value={formData.address}
                        onChange={(e) => {
                          setFormData({ ...formData, address: e.target.value });
                          if (errors.address) setErrors({ ...errors, address: '' });
                        }}
                        placeholder="Enter your address"
                        error={!!errors.address}
                        className="transition-all duration-300"
                      />
                      <ValidationMessage message={errors.address} />
                    </>
                  ) : (
                    <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-900">
                      {user.address || 'Not provided'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Account Actions */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>
              
              <div className="space-y-3">
                {user.userType === 'user' && (
                  <Button
                    onClick={handleRegisterAsProvider}
                    variant="outline"
                    className="w-full justify-start border-[#4FC3F7] text-[#4FC3F7] hover:bg-[#4FC3F7]/10"
                  >
                    <Briefcase className="w-4 h-4 mr-3" />
                    Register as Service Provider
                  </Button>
                )}
                
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="w-full justify-start border-red-500 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
