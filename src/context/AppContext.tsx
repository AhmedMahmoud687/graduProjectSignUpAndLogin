import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Provider {
  id: string;
  name: string;
  serviceType: string;
  city: string;
  contact: string;
  experience: number;
  photo: string;
  rating: number;
  reviews: Review[];
}

export interface Reminder {
  id: string;
  serviceType: string;
  date: string;
  time: string;
  notes?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  userType: 'user' | 'provider';
  phoneNumber?: string;
  address?: string;
}

export interface Device {
  id: string;
  name: string;
  type: string;
  brand: string;
  model: string;
  status: 'Working' | 'Needs Service' | 'Off';
  power: string;
  purchaseDate: string;
  warrantyExpiry: string;
  notes?: string;
  createdAt: string;
}

interface AppContextType {
  providers: Provider[];
  addProvider: (provider: Provider) => void;
  addReview: (providerId: string, review: Review) => void;
  reminders: Reminder[];
  addReminder: (reminder: Reminder) => void;
  deleteReminder: (id: string) => void;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updatedUser: User) => void;
  favorites: string[];
  toggleFavorite: (providerId: string) => Promise<{ success: boolean; error?: string }>;
  isFavorite: (providerId: string) => boolean;
  isOnline: boolean;
  devices: Device[];
  addDevice: (device: Device) => void;
  deleteDevice: (id: string) => void;
  updateDevice: (id: string, updates: Partial<Device>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialProviders: Provider[] = [
  // Electricians
  {
    id: '1',
    name: 'Mohamed Electricals',
    serviceType: 'Electrician',
    city: 'Nasr City, Cairo',
    contact: '0932789887',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Mohamed+Electricals&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '1', name: 'Ahmed Hassan', rating: 5, comment: 'Very professional and quick service!', date: '2025-01-10' },
      { id: '2', name: 'Sara Ibrahim', rating: 4, comment: 'Good work, reasonable prices.', date: '2025-01-08' }
    ]
  },
  {
    id: '2',
    name: 'Ahmed Electrical Services',
    serviceType: 'Electrician',
    city: 'Heliopolis, Cairo',
    contact: '0932789888',
    experience: 10,
    photo: 'https://ui-avatars.com/api/?name=Ahmed+Electrical&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: [
      { id: '3', name: 'Fatima Ali', rating: 5, comment: 'Best electrician in Cairo!', date: '2025-01-12' }
    ]
  },
  {
    id: '3',
    name: 'Hassan Wiring Expert',
    serviceType: 'Electrician',
    city: 'Maadi, Cairo',
    contact: '0932789889',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Hassan+Wiring&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: []
  },
  {
    id: '4',
    name: 'Omar Electrical Works',
    serviceType: 'Electrician',
    city: 'Zamalek, Cairo',
    contact: '0932789890',
    experience: 9,
    photo: 'https://ui-avatars.com/api/?name=Omar+Electrical&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: []
  },
  {
    id: '5',
    name: 'Khaled Electric',
    serviceType: 'Electrician',
    city: 'New Cairo, Cairo',
    contact: '0932789891',
    experience: 7,
    photo: 'https://ui-avatars.com/api/?name=Khaled+Electric&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '4', name: 'Zainab Hassan', rating: 5, comment: 'Excellent service, highly recommended!', date: '2025-01-11' }
    ]
  },
  
  // Plumbers
  {
    id: '6',
    name: 'Ali Plumbing Services',
    serviceType: 'Plumber',
    city: 'Nasr City, Cairo',
    contact: '0932789892',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Ali+Plumbing&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: [
      { id: '5', name: 'Mahmoud Saeed', rating: 5, comment: 'Fixed the leak perfectly!', date: '2025-01-13' }
    ]
  },
  {
    id: '7',
    name: 'Youssef & Sons Plumbing',
    serviceType: 'Plumber',
    city: 'Heliopolis, Cairo',
    contact: '0932789893',
    experience: 12,
    photo: 'https://ui-avatars.com/api/?name=Youssef+Plumbing&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: []
  },
  {
    id: '8',
    name: 'Ibrahim Plumber',
    serviceType: 'Plumber',
    city: 'Maadi, Cairo',
    contact: '0932789894',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Ibrahim+Plumber&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: []
  },
  {
    id: '9',
    name: 'Sayed Plumbing Expert',
    serviceType: 'Plumber',
    city: 'Dokki, Cairo',
    contact: '0932789895',
    experience: 10,
    photo: 'https://ui-avatars.com/api/?name=Sayed+Plumbing&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '6', name: 'Amira Mohamed', rating: 5, comment: 'Very professional and clean work!', date: '2025-01-14' }
    ]
  },
  {
    id: '10',
    name: 'Tarek Water Solutions',
    serviceType: 'Plumber',
    city: 'New Cairo, Cairo',
    contact: '0932789896',
    experience: 5,
    photo: 'https://ui-avatars.com/api/?name=Tarek+Water&size=400&background=4FC3F7&color=fff',
    rating: 4.5,
    reviews: []
  },
  
  // Cleaning Services
  {
    id: '11',
    name: 'Nour Cleaning Services',
    serviceType: 'Cleaning',
    city: 'Nasr City, Cairo',
    contact: '0932789897',
    experience: 5,
    photo: 'https://ui-avatars.com/api/?name=Nour+Cleaning&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: [
      { id: '7', name: 'Layla Ahmed', rating: 5, comment: 'House looks spotless, amazing work!', date: '2025-01-15' }
    ]
  },
  {
    id: '12',
    name: 'Mona Deep Clean',
    serviceType: 'Cleaning',
    city: 'Heliopolis, Cairo',
    contact: '0932789898',
    experience: 7,
    photo: 'https://ui-avatars.com/api/?name=Mona+Clean&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  {
    id: '13',
    name: 'Huda Home Services',
    serviceType: 'Cleaning',
    city: 'Maadi, Cairo',
    contact: '0932789899',
    experience: 4,
    photo: 'https://ui-avatars.com/api/?name=Huda+Home&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: []
  },
  {
    id: '14',
    name: 'Aisha Cleaning Pro',
    serviceType: 'Cleaning',
    city: 'Zamalek, Cairo',
    contact: '0932789900',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Aisha+Cleaning&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: [
      { id: '8', name: 'Dina Mostafa', rating: 5, comment: 'Very thorough and professional!', date: '2025-01-16' }
    ]
  },
  {
    id: '15',
    name: 'Rania Sparkle Clean',
    serviceType: 'Cleaning',
    city: 'New Cairo, Cairo',
    contact: '0932789901',
    experience: 3,
    photo: 'https://ui-avatars.com/api/?name=Rania+Sparkle&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  
  // Garden Services
  {
    id: '16',
    name: 'Green Gardens Cairo',
    serviceType: 'Garden',
    city: 'Nasr City, Cairo',
    contact: '0932789902',
    experience: 9,
    photo: 'https://ui-avatars.com/api/?name=Green+Gardens&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '9', name: 'Karim Adel', rating: 5, comment: 'My garden looks amazing now!', date: '2025-01-17' }
    ]
  },
  {
    id: '17',
    name: 'Ahmed Landscaping',
    serviceType: 'Garden',
    city: 'Heliopolis, Cairo',
    contact: '0932789903',
    experience: 11,
    photo: 'https://ui-avatars.com/api/?name=Ahmed+Landscape&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: []
  },
  {
    id: '18',
    name: 'Nature Touch Garden',
    serviceType: 'Garden',
    city: 'Maadi, Cairo',
    contact: '0932789904',
    experience: 7,
    photo: 'https://ui-avatars.com/api/?name=Nature+Touch&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: []
  },
  {
    id: '19',
    name: 'Mahmoud Garden Care',
    serviceType: 'Garden',
    city: 'New Cairo, Cairo',
    contact: '0932789905',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Mahmoud+Garden&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: [
      { id: '10', name: 'Hana Youssef', rating: 4, comment: 'Good service, very reliable!', date: '2025-01-18' }
    ]
  },
  {
    id: '20',
    name: 'Paradise Gardens',
    serviceType: 'Garden',
    city: 'Dokki, Cairo',
    contact: '0932789906',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Paradise+Gardens&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  
  // Painting Services
  {
    id: '21',
    name: 'Color Masters Painting',
    serviceType: 'Painting',
    city: 'Nasr City, Cairo',
    contact: '0932789907',
    experience: 10,
    photo: 'https://ui-avatars.com/api/?name=Color+Masters&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: [
      { id: '11', name: 'Ramy Farid', rating: 5, comment: 'Perfect finish, very professional!', date: '2025-01-19' }
    ]
  },
  {
    id: '22',
    name: 'Ahmed Paint Pro',
    serviceType: 'Painting',
    city: 'Heliopolis, Cairo',
    contact: '0932789908',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Ahmed+Paint&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: []
  },
  {
    id: '23',
    name: 'Bright Walls Cairo',
    serviceType: 'Painting',
    city: 'Maadi, Cairo',
    contact: '0932789909',
    experience: 12,
    photo: 'https://ui-avatars.com/api/?name=Bright+Walls&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  {
    id: '24',
    name: 'Hassan Painters',
    serviceType: 'Painting',
    city: 'Zamalek, Cairo',
    contact: '0932789910',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Hassan+Painters&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: [
      { id: '12', name: 'Nadia Salah', rating: 5, comment: 'Excellent color advice and execution!', date: '2025-01-20' }
    ]
  },
  {
    id: '25',
    name: 'Premium Paint Services',
    serviceType: 'Painting',
    city: 'New Cairo, Cairo',
    contact: '0932789911',
    experience: 9,
    photo: 'https://ui-avatars.com/api/?name=Premium+Paint&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  
  // AC Repair (replacing Furniture Assembly)
  {
    id: '26',
    name: 'Cool Air Services',
    serviceType: 'AC Repair',
    city: 'Nasr City, Cairo',
    contact: '0932789912',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Cool+Air&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '13', name: 'Tarek Mansour', rating: 5, comment: 'Fixed my AC quickly and professionally!', date: '2025-01-21' }
    ]
  },
  {
    id: '27',
    name: 'Arctic AC Repair',
    serviceType: 'AC Repair',
    city: 'Heliopolis, Cairo',
    contact: '0932789913',
    experience: 10,
    photo: 'https://ui-avatars.com/api/?name=Arctic+AC&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: []
  },
  {
    id: '28',
    name: 'Mohamed AC Expert',
    serviceType: 'AC Repair',
    city: 'Maadi, Cairo',
    contact: '0932789914',
    experience: 7,
    photo: 'https://ui-avatars.com/api/?name=Mohamed+AC&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: []
  },
  {
    id: '29',
    name: 'Premium Cooling',
    serviceType: 'AC Repair',
    city: 'New Cairo, Cairo',
    contact: '0932789915',
    experience: 9,
    photo: 'https://ui-avatars.com/api/?name=Premium+Cooling&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '14', name: 'Sara Khaled', rating: 5, comment: 'Excellent service and fair prices!', date: '2025-01-22' }
    ]
  },
  {
    id: '30',
    name: 'Fast Cool Repair',
    serviceType: 'AC Repair',
    city: 'Dokki, Cairo',
    contact: '0932789916',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Fast+Cool&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: []
  },
  
  // Pest Control
  {
    id: '31',
    name: 'Cairo Pest Control',
    serviceType: 'Pest Control',
    city: 'Nasr City, Cairo',
    contact: '0932789917',
    experience: 10,
    photo: 'https://ui-avatars.com/api/?name=Cairo+Pest&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: [
      { id: '15', name: 'Ahmed Farouk', rating: 5, comment: 'Completely eliminated the problem!', date: '2025-01-23' }
    ]
  },
  {
    id: '32',
    name: 'Safe Home Pest Solutions',
    serviceType: 'Pest Control',
    city: 'Heliopolis, Cairo',
    contact: '0932789918',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Safe+Home&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  {
    id: '33',
    name: 'Eco Pest Control',
    serviceType: 'Pest Control',
    city: 'Maadi, Cairo',
    contact: '0932789919',
    experience: 7,
    photo: 'https://ui-avatars.com/api/?name=Eco+Pest&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: [
      { id: '16', name: 'Mona Hassan', rating: 5, comment: 'Safe and effective service!', date: '2025-01-24' }
    ]
  },
  {
    id: '34',
    name: 'BugFree Services',
    serviceType: 'Pest Control',
    city: 'New Cairo, Cairo',
    contact: '0932789920',
    experience: 9,
    photo: 'https://ui-avatars.com/api/?name=BugFree&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  {
    id: '35',
    name: 'Total Pest Solutions',
    serviceType: 'Pest Control',
    city: 'Zamalek, Cairo',
    contact: '0932789921',
    experience: 6,
    photo: 'https://ui-avatars.com/api/?name=Total+Pest&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: []
  },
  
  // Washing Machine Repair (replacing Auto Electricians)
  {
    id: '36',
    name: 'WashPro Repair',
    serviceType: 'Washing Machine Repair',
    city: 'Nasr City, Cairo',
    contact: '0932789922',
    experience: 9,
    photo: 'https://ui-avatars.com/api/?name=WashPro&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: [
      { id: '17', name: 'Khaled Samir', rating: 5, comment: 'Fixed my washing machine perfectly!', date: '2025-01-25' }
    ]
  },
  {
    id: '37',
    name: 'Expert Washer Repair',
    serviceType: 'Washing Machine Repair',
    city: 'Heliopolis, Cairo',
    contact: '0932789923',
    experience: 11,
    photo: 'https://ui-avatars.com/api/?name=Expert+Washer&size=400&background=4FC3F7&color=fff',
    rating: 4.9,
    reviews: []
  },
  {
    id: '38',
    name: 'Ahmed Washer Tech',
    serviceType: 'Washing Machine Repair',
    city: 'Maadi, Cairo',
    contact: '0932789924',
    experience: 8,
    photo: 'https://ui-avatars.com/api/?name=Ahmed+Washer&size=400&background=4FC3F7&color=fff',
    rating: 4.7,
    reviews: [
      { id: '18', name: 'Youssef Ali', rating: 5, comment: 'Quick diagnosis and repair!', date: '2025-01-26' }
    ]
  },
  {
    id: '39',
    name: 'Modern Appliance Fix',
    serviceType: 'Washing Machine Repair',
    city: 'New Cairo, Cairo',
    contact: '0932789925',
    experience: 10,
    photo: 'https://ui-avatars.com/api/?name=Modern+Appliance&size=400&background=4FC3F7&color=fff',
    rating: 4.8,
    reviews: []
  },
  {
    id: '40',
    name: 'Express Washer Service',
    serviceType: 'Washing Machine Repair',
    city: 'Dokki, Cairo',
    contact: '0932789926',
    experience: 7,
    photo: 'https://ui-avatars.com/api/?name=Express+Washer&size=400&background=4FC3F7&color=fff',
    rating: 4.6,
    reviews: []
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [providers, setProviders] = useState<Provider[]>(() => {
    try {
      const saved = localStorage.getItem('homeservices_providers');
      return saved ? JSON.parse(saved) : initialProviders;
    } catch {
      return initialProviders;
    }
  });

  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const saved = localStorage.getItem('homeservices_reminders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('homeservices_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('homeservices_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const [devices, setDevices] = useState<Device[]>(() => {
    try {
      const saved = localStorage.getItem('homeservices_devices');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('homeservices_providers', JSON.stringify(providers));
    } catch (error) {
      console.error('Failed to save providers:', error);
    }
  }, [providers]);

  useEffect(() => {
    try {
      localStorage.setItem('homeservices_reminders', JSON.stringify(reminders));
    } catch (error) {
      console.error('Failed to save reminders:', error);
    }
  }, [reminders]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('homeservices_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('homeservices_user');
      }
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('homeservices_favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Failed to save favorites:', error);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('homeservices_devices', JSON.stringify(devices));
    } catch (error) {
      console.error('Failed to save devices:', error);
    }
  }, [devices]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addProvider = (provider: Provider) => {
    setProviders([...providers, provider]);
  };

  const addReview = (providerId: string, review: Review) => {
    setProviders(providers.map(provider => {
      if (provider.id === providerId) {
        const updatedReviews = [...provider.reviews, review];
        const avgRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
        return {
          ...provider,
          reviews: updatedReviews,
          rating: Math.round(avgRating * 10) / 10
        };
      }
      return provider;
    }));
  };

  const addReminder = (reminder: Reminder) => {
    setReminders([...reminders, reminder]);
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const toggleFavorite = async (providerId: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // Check if offline
    if (!navigator.onLine) {
      return { success: false, error: 'You are offline. Please check your connection.' };
    }

    // Simulate random errors (10% chance)
    if (Math.random() < 0.1) {
      return { success: false, error: 'Failed to update favorites. Please try again.' };
    }

    try {
      setFavorites(prev => {
        if (prev.includes(providerId)) {
          return prev.filter(id => id !== providerId);
        } else {
          return [...prev, providerId];
        }
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: 'An unexpected error occurred.' };
    }
  };

  const isFavorite = (providerId: string) => {
    return favorites.includes(providerId);
  };

  const addDevice = (device: Device) => {
    setDevices([...devices, device]);
  };

  const deleteDevice = (id: string) => {
    setDevices(devices.filter(d => d.id !== id));
  };

  const updateDevice = (id: string, updates: Partial<Device>) => {
    setDevices(devices.map(d => d.id === id ? { ...d, ...updates } : d));
  };

  return (
    <AppContext.Provider
      value={{
        providers,
        addProvider,
        addReview,
        reminders,
        addReminder,
        deleteReminder,
        user,
        login,
        logout,
        updateUser,
        favorites,
        toggleFavorite,
        isFavorite,
        isOnline,
        devices,
        addDevice,
        deleteDevice,
        updateDevice
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}