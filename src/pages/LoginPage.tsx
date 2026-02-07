import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { LogIn, UserPlus } from 'lucide-react';
import { useToast } from '../components/ui/toast';
import { ValidationMessage } from '../components/ValidationMessage';

// استدعاء ملف الـ API من المجلد الرئيسي src
import api from '../Api';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useApp();
  const { addToast } = useToast();
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    address: '', 
    phoneNumber: ''
  });
  
  const [loginErrors, setLoginErrors] = useState({ email: '', password: '' });
  const [signupErrors, setSignupErrors] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    address: '', 
    phoneNumber: '' 
  });

  // --- دالة تسجيل الدخول ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErrors({ email: '', password: '' });
    
    let hasError = false;
    const newErrors = { email: '', password: '' };
    
    if (!loginData.email) { newErrors.email = 'Email is required'; hasError = true; }
    if (!loginData.password) { newErrors.password = 'Password is required'; hasError = true; }
    
    if (hasError) {
      setLoginErrors(newErrors);
      return;
    }

    try {
      const response = await api.post('/api/Auth/login', {
        Email: loginData.email,
        Password: loginData.password
      });

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }

      login({
        id: response.data.id || Date.now().toString(),
        name: response.data.name || loginData.email.split('@')[0],
        email: loginData.email,
        userType: 'user'
      });
      
      addToast('Login successful!', 'success');
      navigate('/dashboard');
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Invalid email or password';
      addToast(errorMsg, 'error');
    }
  };

  // --- دالة إنشاء حساب جديد (معدلة لـ .NET) ---
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupErrors({ name: '', email: '', password: '', address: '', phoneNumber: '' });
    
    let hasError = false;
    const newErrors = { name: '', email: '', password: '', address: '', phoneNumber: '' };
    
    if (!signupData.name.trim()) { newErrors.name = 'Please enter your name'; hasError = true; }
    if (!signupData.email.trim()) { newErrors.email = 'Email is required'; hasError = true; }
    if (!signupData.password || signupData.password.length < 6) { 
      newErrors.password = 'Password must be at least 6 characters'; 
      hasError = true; 
    }
    if (!signupData.address.trim()) { newErrors.address = 'Address is required'; hasError = true; }
    if (!signupData.phoneNumber.trim()) { newErrors.phoneNumber = 'Phone is required'; hasError = true; }

    if (hasError) {
      setSignupErrors(newErrors);
      return;
    }

    try {
      // إرسال البيانات بأسماء الحقول PascalCase وإضافة UserType
      await api.post('/api/Auth/register', {
        Name: signupData.name,
        Email: signupData.email,
        Password: signupData.password,
        Address: signupData.address,
        Phone: signupData.phoneNumber,
        UserType: "User" // القيمة الافتراضية للسيرفر
      });
      
      addToast('Account created successfully! Please login.', 'success');
      
      // عمل تحديث بسيط ليعود لتبويب اللوجين
      setTimeout(() => {
        window.location.reload(); 
      }, 1500);

    } catch (error: any) {
      console.error("Signup Error Details:", error.response?.data);
      const errorData = error.response?.data;
      
      if (errorData?.errors) {
        const firstError = Object.values(errorData.errors).flat()[0];
        addToast(String(firstError), 'error');
      } else {
        addToast(errorData?.message || 'Signup failed (500), check your data', 'error');
      }
    }
  };

  // --- دالة الدخول عبر جوجل ---
  const handleGoogleLogin = async () => {
    try {
      const dummyIdToken = "GOOGLE_ID_TOKEN_HERE"; 
      const response = await api.post('/api/Auth/google-login', {
        idToken: dummyIdToken
      });

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }

      login({
        id: response.data.id || Date.now().toString(),
        name: response.data.name || 'Google User',
        email: response.data.email || 'user@gmail.com',
        userType: 'user'
      });
      
      addToast('Logged in with Google successful!', 'success');
      navigate('/dashboard');
    } catch (error: any) {
      addToast('Google login failed', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl mb-4">Welcome to SMARTFIX</h1>
            <p className="text-gray-600">Login or create an account to get started</p>
          </div>

          <Card className="p-8">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Email</label>
                    <div className="relative">
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={loginData.email}
                        onChange={(e) => {
                          setLoginData({ ...loginData, email: e.target.value });
                          if (loginErrors.email) setLoginErrors({ ...loginErrors, email: '' });
                        }}
                        error={!!loginErrors.email}
                      />
                      <ValidationMessage message={loginErrors.email} />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium">Password</label>
                    <div className="relative">
                      <Input
                        type="password"
                        placeholder="Enter your password"
                        value={loginData.password}
                        onChange={(e) => {
                          setLoginData({ ...loginData, password: e.target.value });
                          if (loginErrors.password) setLoginErrors({ ...loginErrors, password: '' });
                        }}
                        error={!!loginErrors.password}
                      />
                      <ValidationMessage message={loginErrors.password} />
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                </form>

                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">Or continue with</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full mt-4"
                    onClick={handleGoogleLogin}
                  >
                    Login with Google
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Name</label>
                    <Input
                      placeholder="Enter your full name"
                      value={signupData.name}
                      onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                      error={!!signupErrors.name}
                    />
                    <ValidationMessage message={signupErrors.name} />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={signupData.email}
                      onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                      error={!!signupErrors.email}
                    />
                    <ValidationMessage message={signupErrors.email} />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium">Password</label>
                    <Input
                      type="password"
                      placeholder="Min. 6 characters"
                      value={signupData.password}
                      onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                      error={!!signupErrors.password}
                    />
                    <ValidationMessage message={signupErrors.password} />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium">Address</label>
                    <Input
                      placeholder="Enter your address"
                      value={signupData.address}
                      onChange={(e) => setSignupData({ ...signupData, address: e.target.value })}
                      error={!!signupErrors.address}
                    />
                    <ValidationMessage message={signupErrors.address} />
                  </div>

                  <div>
                    <label className="block mb-2 text-sm font-medium">Phone Number</label>
                    <Input
                      placeholder="01xxxxxxxxx"
                      value={signupData.phoneNumber}
                      onChange={(e) => setSignupData({ ...signupData, phoneNumber: e.target.value.replace(/\D/g, '') })}
                      error={!!signupErrors.phoneNumber}
                    />
                    <ValidationMessage message={signupErrors.phoneNumber} />
                  </div>

                  <Button type="submit" className="w-full bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Create Account
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}