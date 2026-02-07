import { useState } from 'react';
import { Mail, Phone, MapPin, Send, AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { useToast } from '../components/ui/toast';
import { ValidationMessage } from '../components/ValidationMessage';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ContactPage() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    setErrors({});
    
    // Validate
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      addToast('Message sent successfully! We will get back to you soon.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero Section */}
      <div className="gradient-primary text-white py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl mb-4 animate-fade-in-up opacity-0">Get in Touch</h1>
          <p className="text-base md:text-lg opacity-90 animate-fade-in-up animate-delay-200 opacity-0">We'd love to hear from you. Send us a message!</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <div className="animate-slide-in-left opacity-0">
            <Card className="p-6 md:p-8 card-shadow">
              <h2 className="text-xl md:text-2xl mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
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

                <div className="relative">
                  <Input
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    className="transition-all duration-300 focus:scale-[1.02]"
                  />
                  <ValidationMessage message={errors.name} />
                </div>

                <div className="relative">
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    className="transition-all duration-300 focus:scale-[1.02]"
                  />
                  <ValidationMessage message={errors.email} />
                </div>

                <div className="relative">
                  <Input
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: '' });
                    }}
                    className="transition-all duration-300 focus:scale-[1.02]"
                  />
                  <ValidationMessage message={errors.subject} />
                </div>

                <div className="relative">
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    className="min-h-[150px] transition-all duration-300 focus:scale-[1.02]"
                  />
                  <ValidationMessage message={errors.message} />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full gradient-primary text-white btn-shadow hover:scale-[1.02] transition-transform"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </Card>

            {/* Happy Professional Image */}
            <div className="mt-8 hidden md:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1691317635349-0d9dfdd4c734?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBsdW1iZXIlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYwNzA5NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Happy Professional"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6 animate-slide-in-right opacity-0">
            {/* Contact Details Card */}
            <Card className="p-6 md:p-8 card-shadow">
              <h2 className="text-xl md:text-2xl mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#4FC3F7] text-white p-3 rounded-lg">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="mb-1">Email</h4>
                    <p className="text-gray-600">smartfix088@gmail.com</p>
                    <p className="text-sm text-gray-500 mt-1">We reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#4FC3F7] text-white p-3 rounded-lg">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="mb-1">Phone</h4>
                    <p className="text-gray-600">0932789887</p>
                    <p className="text-sm text-gray-500 mt-1">Call us for immediate assistance</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#4FC3F7] text-white p-3 rounded-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="mb-1">Location</h4>
                    <p className="text-gray-600">Cairo, Egypt</p>
                    <p className="text-sm text-gray-500 mt-1">Serving all areas of Cairo</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Map Card */}
            <Card className="p-6 md:p-8 card-shadow">
              <h3 className="text-lg md:text-xl mb-4">Find Us on Map</h3>
              <div className="bg-gray-200 rounded-lg overflow-hidden h-64 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221130.71993267464!2d31.078287!3d30.0444196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fa60b21beeb%3A0x79dfb296e8423bba!2sCairo%2C%20Egypt!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cairo Map"
                ></iframe>
              </div>
              <p className="text-sm text-gray-600 mt-3 text-center">
                We serve all major areas in Cairo including Nasr City, Heliopolis, Maadi, and more
              </p>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center bg-gradient-to-br from-[#4FC3F7] to-[#3DAED8] text-white">
                <p className="text-3xl mb-1">500+</p>
                <p className="text-sm opacity-90">Happy Customers</p>
              </Card>
              <Card className="p-4 text-center bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                <p className="text-3xl mb-1">100+</p>
                <p className="text-sm opacity-90">Providers</p>
              </Card>
              <Card className="p-4 text-center bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                <p className="text-3xl mb-1">24/7</p>
                <p className="text-sm opacity-90">Support</p>
              </Card>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="mt-16">
          <h2 className="text-3xl text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card className="p-6">
              <h4 className="mb-2">How do I book a service?</h4>
              <p className="text-sm text-gray-600">
                Browse our services, select a provider, and use the "Set Reminder" button to schedule your appointment.
              </p>
            </Card>
            <Card className="p-6">
              <h4 className="mb-2">Are the providers verified?</h4>
              <p className="text-sm text-gray-600">
                Yes, all our service providers are verified and vetted to ensure quality and reliability.
              </p>
            </Card>
            <Card className="p-6">
              <h4 className="mb-2">Is there a service fee?</h4>
              <p className="text-sm text-gray-600">
                No, our platform is completely free to use. You only pay the service provider for their work.
              </p>
            </Card>
            <Card className="p-6">
              <h4 className="mb-2">What areas do you cover?</h4>
              <p className="text-sm text-gray-600">
                We currently serve all major areas in Cairo, including Nasr City, Heliopolis, Maadi, and surrounding areas.
              </p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}