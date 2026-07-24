import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SiteSettings,
  ServiceCategory,
  InstagramPost,
  FAQItem,
  Testimonial,
  ClientAccount,
  AdminUser
} from '../types';
import {
  PHONE_NUMBER,
  PHONE_INT,
  WHATSAPP_URL,
  COMPANY_NAME,
  SERVICE_CATEGORIES,
  FAQ_ITEMS,
  TESTIMONIALS
} from '../data/mockData';

// Default initial site settings
const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: COMPANY_NAME,
  phoneNumber: PHONE_NUMBER,
  phoneInt: PHONE_INT,
  whatsappUrl: WHATSAPP_URL,
  logoUrl: '',
  facebookUrl: 'https://www.facebook.com/shiraalathath',
  youtubeUrl: 'https://www.youtube.com/@buysfurnitures',
  xUrl: 'https://x.com/furnituresbuy',
  instagramUrl: 'https://www.instagram.com/buysfurniture/',
  instagramHandle: 'buysfurniture',
  instagramFollowers: '2,644',
  instagramPostsCount: '878',
  developerCredit: 'Crafted by Kodaru',
  isMaintenanceMode: false,
  maintenanceMessage: 'الموقع قيد الصيانة حالياً لتقديم خدمة أفضل وميزات جديدة. سنعود قريباً!'
};

// Default Instagram Posts
const DEFAULT_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 1,
    title: 'شراء مطابخ ألمنيوم وثقيلة مستعملة بالمدينة المنورة',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    likes: '342',
    comments: '18'
  },
  {
    id: 2,
    title: 'شراء مكيفات شباك واسبلت مستعملة وسكراب',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    likes: '519',
    comments: '27'
  },
  {
    id: 3,
    title: 'شراء كنب ومجالس وطاولات مستعملة',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    likes: '428',
    comments: '31'
  },
  {
    id: 4,
    title: 'شراء غسالات أوتوماتيك وعادية مستعملة',
    imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80',
    likes: '289',
    comments: '12'
  },
  {
    id: 5,
    title: 'شراء أجهزة منزلية وثلاجات بالمدينة',
    imageUrl: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
    likes: '376',
    comments: '19'
  },
  {
    id: 6,
    title: 'شراء أثاث كامل ودواليب وطاولات طعام',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    likes: '612',
    comments: '44'
  }
];

// Default Client accounts
const DEFAULT_CLIENTS: ClientAccount[] = [
  {
    id: 'client-1',
    clientName: 'قيصر مارت - فرع المدينة',
    email: 'client@kaysarmart.com',
    password: 'client123',
    phone: '0531218591',
    status: 'active',
    createdAt: '2026-01-15'
  }
];

interface DataContextType {
  siteSettings: SiteSettings;
  services: ServiceCategory[];
  instagramPosts: InstagramPost[];
  faqs: FAQItem[];
  testimonials: Testimonial[];
  clients: ClientAccount[];
  currentUser: AdminUser | null;
  login: (email: string, pass: string) => { success: boolean; message: string };
  logout: () => void;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
  // Instagram CRUD
  addInstagramPost: (post: Omit<InstagramPost, 'id'>) => void;
  updateInstagramPost: (post: InstagramPost) => void;
  deleteInstagramPost: (id: number) => void;
  // Services CRUD
  addService: (service: ServiceCategory) => void;
  updateService: (service: ServiceCategory) => void;
  deleteService: (id: string) => void;
  // FAQ CRUD
  addFAQ: (faq: FAQItem) => void;
  updateFAQ: (index: number, faq: FAQItem) => void;
  deleteFAQ: (index: number) => void;
  // Testimonials CRUD
  addTestimonial: (t: Testimonial) => void;
  updateTestimonial: (t: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  // Client Management (Mother Panel)
  addClient: (client: Omit<ClientAccount, 'id' | 'createdAt'>) => void;
  updateClient: (client: ClientAccount) => void;
  deleteClient: (id: string) => void;
  resetToDefaults: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('km_site_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.phoneNumber === '01630760258' || !parsed.phoneNumber) {
        parsed.phoneNumber = DEFAULT_SITE_SETTINGS.phoneNumber;
        parsed.phoneInt = DEFAULT_SITE_SETTINGS.phoneInt;
        parsed.whatsappUrl = DEFAULT_SITE_SETTINGS.whatsappUrl;
      }
      if (parsed.developerCredit === 'Develop by Yeanur' || !parsed.developerCredit) {
        parsed.developerCredit = DEFAULT_SITE_SETTINGS.developerCredit;
      }
      return {
        ...DEFAULT_SITE_SETTINGS,
        ...parsed
      };
    }
    return DEFAULT_SITE_SETTINGS;
  });

  const [services, setServices] = useState<ServiceCategory[]>(() => {
    const saved = localStorage.getItem('km_services');
    return saved ? JSON.parse(saved) : SERVICE_CATEGORIES;
  });

  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>(() => {
    const saved = localStorage.getItem('km_instagram_posts');
    return saved ? JSON.parse(saved) : DEFAULT_INSTAGRAM_POSTS;
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    const saved = localStorage.getItem('km_faqs');
    return saved ? JSON.parse(saved) : FAQ_ITEMS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('km_testimonials');
    return saved ? JSON.parse(saved) : TESTIMONIALS;
  });

  const [clients, setClients] = useState<ClientAccount[]>(() => {
    const saved = localStorage.getItem('km_clients');
    return saved ? JSON.parse(saved) : DEFAULT_CLIENTS;
  });

  const [currentUser, setCurrentUser] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('km_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('km_site_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('km_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('km_instagram_posts', JSON.stringify(instagramPosts));
  }, [instagramPosts]);

  useEffect(() => {
    localStorage.setItem('km_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('km_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('km_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('km_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('km_current_user');
    }
  }, [currentUser]);

  // Authentication logic
  const login = (email: string, pass: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = pass.trim();

    // Check Super Admin (Mother Panel) credentials
    if (cleanEmail === 'mother@admin.com' && cleanPass === 'supermother123') {
      const user: AdminUser = {
        id: 'mother-0',
        name: 'Super Admin (Mother Panel)',
        email: 'mother@admin.com',
        role: 'mother',
        status: 'active',
        createdAt: '2026-01-01'
      };
      setCurrentUser(user);
      return { success: true, message: 'Welcome to Mother Panel!' };
    }

    // Check Client Admin accounts
    const clientMatch = clients.find(
      (c) => c.email.toLowerCase() === cleanEmail && c.password === cleanPass
    );

    if (clientMatch) {
      if (clientMatch.status === 'suspended') {
        return { success: false, message: 'This account has been suspended by Mother Panel.' };
      }
      const user: AdminUser = {
        id: clientMatch.id,
        name: clientMatch.clientName,
        email: clientMatch.email,
        role: 'admin',
        clientName: clientMatch.clientName,
        status: clientMatch.status,
        createdAt: clientMatch.createdAt
      };
      setCurrentUser(user);
      return { success: true, message: 'Login successful as Admin!' };
    }

    return { success: false, message: 'Invalid email or password.' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...settings }));
  };

  // Instagram CRUD
  const addInstagramPost = (post: Omit<InstagramPost, 'id'>) => {
    const newId = Date.now();
    setInstagramPosts((prev) => [{ ...post, id: newId }, ...prev]);
  };

  const updateInstagramPost = (post: InstagramPost) => {
    setInstagramPosts((prev) => prev.map((p) => (p.id === post.id ? post : p)));
  };

  const deleteInstagramPost = (id: number) => {
    setInstagramPosts((prev) => prev.filter((p) => p.id !== id));
  };

  // Services CRUD
  const addService = (service: ServiceCategory) => {
    setServices((prev) => [...prev, service]);
  };

  const updateService = (service: ServiceCategory) => {
    setServices((prev) => prev.map((s) => (s.id === service.id ? service : s)));
  };

  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  // FAQ CRUD
  const addFAQ = (faq: FAQItem) => {
    setFaqs((prev) => [...prev, faq]);
  };

  const updateFAQ = (index: number, faq: FAQItem) => {
    setFaqs((prev) => prev.map((item, i) => (i === index ? faq : item)));
  };

  const deleteFAQ = (index: number) => {
    setFaqs((prev) => prev.filter((_, i) => i !== index));
  };

  // Testimonial CRUD
  const addTestimonial = (t: Testimonial) => {
    setTestimonials((prev) => [t, ...prev]);
  };

  const updateTestimonial = (t: Testimonial) => {
    setTestimonials((prev) => prev.map((item) => (item.id === t.id ? t : item)));
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((item) => item.id !== id));
  };

  // Client Management (Mother Panel)
  const addClient = (client: Omit<ClientAccount, 'id' | 'createdAt'>) => {
    const newClient: ClientAccount = {
      ...client,
      id: `client-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setClients((prev) => [newClient, ...prev]);
  };

  const updateClient = (client: ClientAccount) => {
    setClients((prev) => prev.map((c) => (c.id === client.id ? client : c)));
  };

  const deleteClient = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  const resetToDefaults = () => {
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    setServices(SERVICE_CATEGORIES);
    setInstagramPosts(DEFAULT_INSTAGRAM_POSTS);
    setFaqs(FAQ_ITEMS);
    setTestimonials(TESTIMONIALS);
    setClients(DEFAULT_CLIENTS);
    localStorage.clear();
  };

  return (
    <DataContext.Provider
      value={{
        siteSettings,
        services,
        instagramPosts,
        faqs,
        testimonials,
        clients,
        currentUser,
        login,
        logout,
        updateSiteSettings,
        addInstagramPost,
        updateInstagramPost,
        deleteInstagramPost,
        addService,
        updateService,
        deleteService,
        addFAQ,
        updateFAQ,
        deleteFAQ,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addClient,
        updateClient,
        deleteClient,
        resetToDefaults
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
