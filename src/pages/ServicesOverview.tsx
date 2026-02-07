import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Wrench, Zap, Droplet, Sparkles, Paintbrush, Bug, AirVent, Waves } from 'lucide-react';

export function ServicesOverview() {
  const services = [
    {
      title: 'Electrical Work',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1660330589693-99889d60181e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzYwNTE4NTE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      path: '/service/electrician',
      description: 'Expert electrical services for your home. From installations to repairs, our certified electricians ensure safety and quality.',
      features: ['Emergency repairs', 'Wiring & installations', 'Safety inspections', 'Smart home setup']
    },
    {
      title: 'Plumbing Work',
      icon: Droplet,
      image: 'https://images.unsplash.com/photo-1624101910729-b4f4371ff265?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwZml4aW5nfGVufDF8fHx8MTc2MDU4NzEzMnww&ixlib=rb-4.1.0&q=80&w=1080',
      path: '/service/plumber',
      description: 'Reliable plumbing solutions for all your needs. Fast response time and quality workmanship guaranteed.',
      features: ['Pipe repairs', 'Drain cleaning', 'Leak detection', 'Fixture installation']
    },
    {
      title: 'House Cleaning',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1758272421751-963195322eaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGNsZWFuaW5nJTIwc2VydmljZXxlbnwxfHx8fDE3NjA0NzMyMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      path: '/service/cleaning',
      description: 'Professional home cleaning services. Enjoy a spotless home without lifting a finger.',
      features: ['Deep cleaning', 'Regular maintenance', 'Move-in/out cleaning', 'Eco-friendly products']
    },
    {
      title: 'Garden Work',
      icon: Wrench,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBsYW5kc2NhcGluZ3xlbnwxfHx8fDE3NjA3MDAzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      path: '/service/garden',
      description: 'Professional garden maintenance and landscaping services. Keep your outdoor spaces beautiful year-round.',
      features: ['Lawn maintenance', 'Landscaping design', 'Tree trimming', 'Plant care']
    },
    {
      title: 'Interior Painting',
      icon: Paintbrush,
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMHBhaW50aW5nfGVufDF8fHx8MTc2MDcwMDMxNXww&ixlib=rb-4.1.0&q=80&w=1080',
      path: '/service/painting',
      description: 'Expert interior painting services to transform your home. Quality workmanship with premium materials.',
      features: ['Wall painting', 'Color consultation', 'Surface preparation', 'Clean finish']
    },
    {
      title: 'Pest Control',
      icon: Bug,
      image: 'https://images.unsplash.com/photo-1584695930355-f3dd455d6332?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXN0JTIwY29udHJvbCUyMGV4dGVybWluYXRvcnxlbnwxfHx8fDE3NjM4MTA2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      path: '/service/pest-control',
      description: 'Professional pest control and extermination services. Keep your home pest-free year-round.',
      features: ['Insect control', 'Rodent removal', 'Preventive treatments', 'Safe methods']
    },
    {
      title: 'AC Repair',
      icon: AirVent,
      image: 'https://images.unsplash.com/photo-1763865454676-49c131929996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25pbmclMjByZXBhaXIlMjBzZXJ2aWNlfGVufDF8fHx8MTc2Mzk4MzkyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      path: '/service/ac-repair',
      description: 'Professional air conditioning repair and maintenance services. Keep your home cool and comfortable year-round.',
      features: ['AC installation', 'Maintenance', 'Emergency repairs', 'Energy efficiency']
    },
    {
      title: 'Washing Machine Repair',
      icon: Waves,
      image: 'https://images.unsplash.com/photo-1625093440280-42de742a496d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMHJlcGFpciUyMHRlY2huaWNpYW58ZW58MXx8fHwxNzYzOTgzOTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      path: '/service/washing-machine-repair',
      description: 'Expert washing machine repair and maintenance services. Get your appliances working like new.',
      features: ['Diagnostics', 'Parts replacement', 'Maintenance', 'Emergency service']
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="bg-[#4FC3F7] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl mb-4 animate-fade-in-up opacity-0">Our Services</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto animate-fade-in-up animate-delay-200 opacity-0">
            Comprehensive home services delivered by trusted professionals. 
            Choose from our range of services and book with confidence.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-12">
          {services.map((service, index) => (
            <Card key={service.path} className={`overflow-hidden ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} animate-fade-in-up opacity-0`} style={{ animationDelay: `${index * 0.1 + 0.3}s` }}>
              <div className="md:grid md:grid-cols-2 gap-8">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-[#4FC3F7] text-white p-3 rounded-lg">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl">{service.title}</h2>
                  </div>
                  
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="mb-3">What we offer:</h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 bg-[#4FC3F7] rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link to={service.path}>
                    <Button className="w-full md:w-auto bg-[#4FC3F7] hover:bg-[#3DAED8] text-white">
                      View Providers
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}