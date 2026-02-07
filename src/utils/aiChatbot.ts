// AI Chatbot Logic for SMARTFIX Home Services
// Supports English language

export interface Message {
  text: string;
  isBot: boolean;
  time: string;
  isTyping?: boolean;
}

export interface ConversationContext {
  lastTopic?: string;
  selectedService?: string;
  userName?: string;
  isBooking?: boolean;
  bookingStep?: number;
}

// Service information database
const services = {
  'electrical': {
    name: 'Electrical Work',
    description: 'Installation and repair of electrical systems, wiring, and switches',
    price: 'Starting from EGP 150'
  },
  'plumbing': {
    name: 'Plumbing',
    description: 'Repair of faucets, water heaters, and drainage systems',
    price: 'Starting from EGP 200'
  },
  'cleaning': {
    name: 'House Cleaning',
    description: 'Comprehensive cleaning for homes and apartments',
    price: 'Starting from EGP 300'
  },
  'garden': {
    name: 'Garden Work',
    description: 'Garden design and maintenance services',
    price: 'Starting from EGP 250'
  },
  'painting': {
    name: 'Interior Painting',
    description: 'Wall painting and decorative work',
    price: 'Starting from EGP 15 per sqm'
  },
  'ac': {
    name: 'AC Repair',
    description: 'Air conditioner maintenance and repair',
    price: 'Starting from EGP 180'
  },
  'washing': {
    name: 'Washing Machine Repair',
    description: 'Washing machine maintenance and repair',
    price: 'Starting from EGP 150'
  },
  'pest': {
    name: 'Pest Control',
    description: 'Spraying and control of all types of pests',
    price: 'Starting from EGP 350'
  }
};

// AI Response Generator
export class AIAssistant {
  private context: ConversationContext = {};
  private conversationHistory: string[] = [];

  private detectIntent(message: string): string {
    const msg = message.toLowerCase().trim();
    
    // Store message in history
    this.conversationHistory.push(msg);
    
    // Greetings
    if (/^(hello|hi|hey|good morning|good evening|greetings)/.test(msg)) {
      return 'greeting';
    }
    
    // Service inquiry
    if (/(service|what do you|what services|what can|help me with|need|want)/.test(msg)) {
      this.context.lastTopic = 'services';
      return 'services';
    }
    
    // Specific service detection
    if (/(electrical|electric|electrician)/.test(msg)) {
      this.context.selectedService = 'electrical';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(plumb|plumber)/.test(msg)) {
      this.context.selectedService = 'plumbing';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(clean|cleaning)/.test(msg)) {
      this.context.selectedService = 'cleaning';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(garden|landscap)/.test(msg)) {
      this.context.selectedService = 'garden';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(paint|painting)/.test(msg)) {
      this.context.selectedService = 'painting';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(ac|air condition|cooling)/.test(msg)) {
      this.context.selectedService = 'ac';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(washing machine|washer)/.test(msg)) {
      this.context.selectedService = 'washing';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    if (/(pest|insect|bug|termite)/.test(msg)) {
      this.context.selectedService = 'pest';
      this.context.lastTopic = 'specific_service';
      return 'specific_service';
    }
    
    // Pricing
    if (/(price|cost|pricing|how much|rate|charge|fee)/.test(msg)) {
      this.context.lastTopic = 'pricing';
      return 'pricing';
    }
    
    // Booking
    if (/(book|schedule|appointment|reserve|yes|yeah)/.test(msg)) {
      // Check if context suggests booking
      if (this.context.lastTopic === 'specific_service' || this.context.selectedService) {
        this.context.isBooking = true;
        return 'booking_confirmed';
      }
      return 'booking';
    }
    
    // Service areas
    if (/(area|location|where|region|zone|coverage|serve)/.test(msg)) {
      this.context.lastTopic = 'areas';
      return 'areas';
    }
    
    // Contact
    if (/(contact|call|phone|email|reach|support|speak|talk)/.test(msg)) {
      this.context.lastTopic = 'contact';
      return 'contact';
    }
    
    // Help
    if (/(help|assist|confused|don't understand)/.test(msg)) {
      return 'help';
    }
    
    // Thanks
    if (/(thank|thanks|appreciate|grateful)/.test(msg)) {
      return 'thanks';
    }
    
    // Yes/No responses (context-aware)
    if (/(yes|yeah|sure|okay|ok|yep|definitely)/.test(msg) && this.context.lastTopic) {
      return 'affirmative';
    }
    
    if (/(no|nope|not now|maybe later|cancel)/.test(msg)) {
      return 'negative';
    }
    
    return 'unknown';
  }

  public generateResponse(userMessage: string): string {
    const intent = this.detectIntent(userMessage);
    
    switch (intent) {
      case 'greeting':
        return this.getGreetingResponse();
      
      case 'services':
        return this.getServicesResponse();
      
      case 'specific_service':
        return this.getSpecificServiceResponse();
      
      case 'pricing':
        return this.getPricingResponse();
      
      case 'booking':
        return this.getBookingResponse();
      
      case 'booking_confirmed':
        return this.getBookingConfirmedResponse();
      
      case 'areas':
        return this.getAreasResponse();
      
      case 'contact':
        return this.getContactResponse();
      
      case 'help':
        return this.getHelpResponse();
      
      case 'thanks':
        return 'You\'re very welcome! 😊 Is there anything else I can help you with?';
      
      case 'affirmative':
        return this.handleAffirmativeResponse();
      
      case 'negative':
        return this.handleNegativeResponse();
      
      default:
        return this.getUnknownResponse();
    }
  }

  private handleAffirmativeResponse(): string {
    if (this.context.lastTopic === 'specific_service') {
      this.context.isBooking = true;
      return this.getBookingConfirmedResponse();
    }
    return 'Great! 😊 Is there anything else you\'d like to know?';
  }

  private handleNegativeResponse(): string {
    this.context.isBooking = false;
    return 'No problem at all! 😊\n\nIs there anything else I can assist you with?';
  }

  private getBookingConfirmedResponse(): string {
    const serviceName = this.context.selectedService 
      ? services[this.context.selectedService as keyof typeof services].name
      : 'the service';
    
    return `Excellent! 🎉 I'll help you book ${serviceName}\n\nTo complete your booking:\n\n1️⃣ Visit our Services page on the website\n2️⃣ Or call us directly:\n📞 0932789887\n\nWe'll be happy to serve you! 😊`;
  }

  private getGreetingResponse(): string {
    const greetings = [
      'Hello! 👋 I\'m the SMARTFIX AI Assistant 🤖\n\nHow are you today? How can I help you?',
      'Welcome! 😊 I\'m here to help you with all your home service needs.\n\nWhat would you like to know about?',
      'Greetings! 🌟 I\'m your AI assistant for home services.\n\nWhat can I help you with today?',
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  private getServicesResponse(): string {
    return `We offer 8 main services at SMARTFIX:\n\n⚡ Electrical Work\n🔧 Plumbing\n🧹 House Cleaning\n🌿 Garden Work\n🎨 Interior Painting\n❄️ AC Repair\n🌀 Washing Machine Repair\n🐛 Pest Control\n\nWould you like to know more about any specific service? 😊`;
  }

  private getSpecificServiceResponse(): string {
    if (!this.context.selectedService) return this.getServicesResponse();
    
    const service = services[this.context.selectedService as keyof typeof services];
    return `${service.name} Service 👨‍🔧\n\n📋 ${service.description}\n💰 Price: ${service.price}\n\nWould you like to book this service? 📅`;
  }

  private getPricingResponse(): string {
    let response = 'Our competitive pricing:\n\n';
    
    for (const key in services) {
      const service = services[key as keyof typeof services];
      response += `${service.name}: ${service.price}\n`;
    }
    
    response += '\n💡 Prices vary based on job scope\nWould you like to book a service?';
    
    return response;
  }

  private getBookingResponse(): string {
    return `Perfect! 📅 To book a service:\n\n1️⃣ Select the service you need\n2️⃣ Choose your preferred date & time\n3️⃣ Provide your address\n4️⃣ Share your phone number\n\nYou can start by visiting our Services page 👉\nOr call us at: 0932789887 📞`;
  }

  private getAreasResponse(): string {
    return `We serve most areas in Cairo:\n\n📍 Nasr City\n📍 Heliopolis\n📍 Maadi\n📍 Dokki\n📍 Mohandessin\n📍 6th of October\n📍 Fifth Settlement\n📍 And many more!\n\nCall us and let us know your area 😊`;
  }

  private getContactResponse(): string {
    return `You can reach us at:\n\n📞 Phone: 0932789887\n📧 Email: smartfix088@gmail.com\n📍 Cairo, Egypt\n\n⏰ Available 24/7 at your service! 🌟`;
  }

  private getHelpResponse(): string {
    return `I'm here to help! 😊\n\nYou can ask me about:\n\n✅ Available services\n✅ Pricing\n✅ How to book\n✅ Service areas\n✅ Contact support\n\nWhat would you like to know?`;
  }

  private getUnknownResponse(): string {
    const responses = [
      'I\'m sorry, I\'m not quite sure what you mean 🤔\n\nCould you clarify? Or ask about:\n- Available services\n- Pricing\n- Booking',
      'Apologies, I didn\'t quite understand that 😅\n\nIf you need help from our support team, call us at:\n📞 0932789887',
      'Sorry, I\'m not sure about that 🙏\n\nCould you rephrase your question? Or try the quick action buttons below 👇',
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  public getQuickActions(messageCount: number): string[] {
    if (messageCount <= 2) {
      return [
        'What services? 🛠️',
        'Book a service 📅',
        'Pricing info 💰',
        'Contact support 📞'
      ];
    } else if (this.context.selectedService) {
      return [
        'Book now 📅',
        'Other services 🔄',
        'Contact us 📞'
      ];
    } else {
      return [
        'View services 👀',
        'Book service 📅',
        'Pricing 💰',
        'Service areas 📍'
      ];
    }
  }

  public resetContext(): void {
    this.context = {};
    this.conversationHistory = [];
  }
}