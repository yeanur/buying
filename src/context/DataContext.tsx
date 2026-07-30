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
import { db, auth } from '../firebase';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errMsg = error instanceof Error ? error.message : String(error);
  // Ignore benign offline / network connection timeout logs
  if (errMsg.includes('offline') || errMsg.includes('Could not reach Cloud Firestore backend') || errMsg.includes('unreachable')) {
    console.info(`[Firestore ${operationType} on ${path}]: Operating in offline/cached mode.`);
    return;
  }
  const errInfo: FirestoreErrorInfo = {
    error: errMsg,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map((p) => ({
        providerId: p.providerId,
        email: p.email,
      })) || []
    },
    operationType,
    path
  };
  console.warn(`[Firestore ${operationType} on ${path}]:`, errInfo.error);
}

// Default initial site settings
const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: COMPANY_NAME,
  phoneNumber: PHONE_NUMBER,
  phoneInt: PHONE_INT,
  whatsappUrl: WHATSAPP_URL,
  email: 'Info@madinahusedfurniture.com',
  logoUrl: '/logo.svg',
  facebookUrl: 'https://www.facebook.com/shiraalathath',
  youtubeUrl: 'https://www.youtube.com/@buysfurnitures',
  xUrl: 'https://x.com/furnituresbuy',
  instagramUrl: 'https://www.instagram.com/buysfurniture/',
  instagramHandle: 'buysfurniture',
  instagramFollowers: '2,644',
  instagramPostsCount: '878',
  developerCredit: 'Crafted by Kodaru',
  isMaintenanceMode: false,
  maintenanceMessage: 'الموقع قيد الصيانة حالياً لتقديم خدمة أفضل وميزات جديدة. سنعود قريباً!',
  showLanguageSwitcher: true
};

// Default Instagram Posts
const DEFAULT_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 1,
    title: 'شراء مطابخ ألمنيوم وثقيلة مستعملة بالمدينة المنورة',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    likes: '342',
    comments: '18',
    postUrl: ''
  },
  {
    id: 2,
    title: 'شراء مكيفات شباك واسبلت مستعملة وسكراب',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    likes: '519',
    comments: '27',
    postUrl: ''
  },
  {
    id: 3,
    title: 'شراء كنب ومجالس وطاولات مستعملة',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    likes: '428',
    comments: '31',
    postUrl: ''
  },
  {
    id: 4,
    title: 'شراء غسالات أوتوماتيك وعادية مستعملة',
    imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80',
    likes: '289',
    comments: '12',
    postUrl: ''
  },
  {
    id: 5,
    title: 'شراء أجهزة منزلية وثلاجات بالمدينة',
    imageUrl: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
    likes: '376',
    comments: '19',
    postUrl: ''
  },
  {
    id: 6,
    title: 'شراء أثاث كامل ودواليب وطاولات طعام',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    likes: '612',
    comments: '44',
    postUrl: ''
  }
];

// Default Client accounts
const DEFAULT_CLIENTS: ClientAccount[] = [
  {
    id: 'client-1',
    clientName: 'محلات المدينة للأثاث المستعمل',
    email: 'client@madinahusedfurniture.com',
    password: 'client123',
    phone: '0531218591',
    status: 'active',
    createdAt: '2026-01-15'
  }
];

// BroadcastChannel for instant local cross-tab / cross-window sync
const broadcastChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('km_realtime_sync') : null;

function broadcastUpdate(type: string, payload: any) {
  if (broadcastChannel) {
    try {
      broadcastChannel.postMessage({ type, payload });
    } catch (e) {
      // ignore serialization errors
    }
  }
}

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
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.companyName || parsed.companyName.includes('قيصر') || parsed.companyName.includes('Kaysar') || parsed.companyName.includes('Madinah')) {
          parsed.companyName = COMPANY_NAME;
        }
        if (!parsed.email || parsed.email.includes('buysfurniture')) {
          parsed.email = 'Info@madinahusedfurniture.com';
        }
        return { ...DEFAULT_SITE_SETTINGS, ...parsed };
      } catch (e) {
        // fallback
      }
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

  // 1. Test Firestore Connection on boot
  useEffect(() => {
    async function testConnection() {
      try {
        await getDoc(doc(db, 'test', 'connection'));
      } catch {
        // Offline or connection pending
      }
    }
    testConnection();
  }, []);

  // 2. Real-time Firestore Listeners (onSnapshot) for instant global cross-device synchronization
  useEffect(() => {
    const siteSettingsDocRef = doc(db, 'app_settings', 'site');
    const unsubSite = onSnapshot(siteSettingsDocRef, (snapshot) => {
      if (snapshot.metadata.hasPendingWrites) return;
      if (snapshot.exists()) {
        const data = snapshot.data() as SiteSettings;
        setSiteSettings((prev) => {
          const updated = { ...prev, ...data };
          if (!updated.logoUrl) {
            updated.logoUrl = '/logo.svg';
          }
          if (!updated.companyName || updated.companyName.includes('قيصر') || updated.companyName.includes('Kaysar') || updated.companyName.includes('Madinah')) {
            updated.companyName = COMPANY_NAME;
            setDoc(siteSettingsDocRef, { companyName: COMPANY_NAME }, { merge: true }).catch(() => {});
          }
          if (!updated.email || updated.email.includes('buysfurniture')) {
            updated.email = 'Info@madinahusedfurniture.com';
            setDoc(siteSettingsDocRef, { email: 'Info@madinahusedfurniture.com' }, { merge: true }).catch(() => {});
          }
          localStorage.setItem('km_site_settings', JSON.stringify(updated));
          return updated;
        });
      } else {
        const savedSettings = localStorage.getItem('km_site_settings');
        const initialSettings = savedSettings ? { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(savedSettings) } : DEFAULT_SITE_SETTINGS;
        initialSettings.email = 'Info@madinahusedfurniture.com';
        setDoc(siteSettingsDocRef, initialSettings, { merge: true }).catch((err) =>
          handleFirestoreError(err, OperationType.WRITE, 'app_settings/site')
        );
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'app_settings/site');
    });

    const servicesDocRef = doc(db, 'app_settings', 'services');
    const unsubServices = onSnapshot(servicesDocRef, (snapshot) => {
      if (snapshot.metadata.hasPendingWrites) return;
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.items)) {
          // Sync default category text from SERVICE_CATEGORIES if item matches default id
          const mergedItems = data.items.map((item: ServiceCategory) => {
            const defaultMatch = SERVICE_CATEGORIES.find(s => s.id === item.id);
            if (defaultMatch) {
              return {
                ...item,
                title: defaultMatch.title,
                fullDesc: defaultMatch.fullDesc,
                detailedDesc: defaultMatch.detailedDesc,
                numberedPoints: defaultMatch.numberedPoints,
                middleText: defaultMatch.middleText
              };
            }
            return item;
          });
          setServices(mergedItems);
          localStorage.setItem('km_services', JSON.stringify(mergedItems));
        }
      } else {
        const savedServices = localStorage.getItem('km_services');
        const initialServices = savedServices ? JSON.parse(savedServices) : SERVICE_CATEGORIES;
        setDoc(servicesDocRef, { items: initialServices }, { merge: true }).catch((err) =>
          handleFirestoreError(err, OperationType.WRITE, 'app_settings/services')
        );
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'app_settings/services');
    });

    const instagramDocRef = doc(db, 'app_settings', 'instagram');
    const unsubInstagram = onSnapshot(instagramDocRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.items)) {
          setInstagramPosts(data.items);
          localStorage.setItem('km_instagram_posts', JSON.stringify(data.items));
        }
      } else {
        const savedInsta = localStorage.getItem('km_instagram_posts');
        const initialInsta = savedInsta ? JSON.parse(savedInsta) : DEFAULT_INSTAGRAM_POSTS;
        setDoc(instagramDocRef, { items: initialInsta }, { merge: true }).catch((err) =>
          handleFirestoreError(err, OperationType.WRITE, 'app_settings/instagram')
        );
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'app_settings/instagram');
    });

    const faqsDocRef = doc(db, 'app_settings', 'faqs');
    const unsubFaqs = onSnapshot(faqsDocRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.items)) {
          setFaqs(data.items);
          localStorage.setItem('km_faqs', JSON.stringify(data.items));
        }
      } else {
        const savedFaqs = localStorage.getItem('km_faqs');
        const initialFaqs = savedFaqs ? JSON.parse(savedFaqs) : FAQ_ITEMS;
        setDoc(faqsDocRef, { items: initialFaqs }, { merge: true }).catch((err) =>
          handleFirestoreError(err, OperationType.WRITE, 'app_settings/faqs')
        );
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'app_settings/faqs');
    });

    const testimonialsDocRef = doc(db, 'app_settings', 'testimonials');
    const unsubTestimonials = onSnapshot(testimonialsDocRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.items)) {
          setTestimonials(data.items);
          localStorage.setItem('km_testimonials', JSON.stringify(data.items));
        }
      } else {
        const savedTestimonials = localStorage.getItem('km_testimonials');
        const initialTestimonials = savedTestimonials ? JSON.parse(savedTestimonials) : TESTIMONIALS;
        setDoc(testimonialsDocRef, { items: initialTestimonials }, { merge: true }).catch((err) =>
          handleFirestoreError(err, OperationType.WRITE, 'app_settings/testimonials')
        );
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'app_settings/testimonials');
    });

    const clientsDocRef = doc(db, 'app_settings', 'clients');
    const unsubClients = onSnapshot(clientsDocRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.items)) {
          setClients(data.items);
          localStorage.setItem('km_clients', JSON.stringify(data.items));
        }
      } else {
        const savedClients = localStorage.getItem('km_clients');
        const initialClients = savedClients ? JSON.parse(savedClients) : DEFAULT_CLIENTS;
        setDoc(clientsDocRef, { items: initialClients }, { merge: true }).catch((err) =>
          handleFirestoreError(err, OperationType.WRITE, 'app_settings/clients')
        );
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'app_settings/clients');
    });

    return () => {
      unsubSite();
      unsubServices();
      unsubInstagram();
      unsubFaqs();
      unsubTestimonials();
      unsubClients();
    };
  }, []);

  // Real-time synchronization across browser tabs/windows on same domain
  useEffect(() => {
    if (broadcastChannel) {
      broadcastChannel.onmessage = (event) => {
        const { type, payload } = event.data || {};
        if (type === 'SYNC_SITE_SETTINGS') setSiteSettings(payload);
        else if (type === 'SYNC_SERVICES') setServices(payload);
        else if (type === 'SYNC_INSTAGRAM') setInstagramPosts(payload);
        else if (type === 'SYNC_FAQS') setFaqs(payload);
        else if (type === 'SYNC_TESTIMONIALS') setTestimonials(payload);
        else if (type === 'SYNC_CLIENTS') setClients(payload);
      };
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (!e.newValue) return;
      try {
        if (e.key === 'km_site_settings') setSiteSettings(JSON.parse(e.newValue));
        else if (e.key === 'km_services') setServices(JSON.parse(e.newValue));
        else if (e.key === 'km_instagram_posts') setInstagramPosts(JSON.parse(e.newValue));
        else if (e.key === 'km_faqs') setFaqs(JSON.parse(e.newValue));
        else if (e.key === 'km_testimonials') setTestimonials(JSON.parse(e.newValue));
        else if (e.key === 'km_clients') setClients(JSON.parse(e.newValue));
      } catch (_) {}
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Save current login user locally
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

  // Helper to persist updates directly to LocalStorage, Firestore cloud DB, Express API, and BroadcastChannel
  const saveSiteSettingsLocally = async (newSettings: SiteSettings) => {
    localStorage.setItem('km_site_settings', JSON.stringify(newSettings));
    broadcastUpdate('SYNC_SITE_SETTINGS', newSettings);
    fetch('/api/site-settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSettings)
    }).catch(() => {});
    try {
      await setDoc(doc(db, 'app_settings', 'site'), newSettings, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'app_settings/site');
    }
  };

  const saveServicesLocally = async (newItems: ServiceCategory[]) => {
    localStorage.setItem('km_services', JSON.stringify(newItems));
    localStorage.setItem('km_services_updated_at', String(Date.now()));
    broadcastUpdate('SYNC_SERVICES', newItems);
    try {
      await setDoc(doc(db, 'app_settings', 'services'), { items: newItems }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'app_settings/services');
    }
  };

  const saveInstagramLocally = async (newItems: InstagramPost[]) => {
    localStorage.setItem('km_instagram_posts', JSON.stringify(newItems));
    broadcastUpdate('SYNC_INSTAGRAM', newItems);
    try {
      await setDoc(doc(db, 'app_settings', 'instagram'), { items: newItems }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'app_settings/instagram');
    }
  };

  const saveFaqsLocally = async (newItems: FAQItem[]) => {
    localStorage.setItem('km_faqs', JSON.stringify(newItems));
    broadcastUpdate('SYNC_FAQS', newItems);
    try {
      await setDoc(doc(db, 'app_settings', 'faqs'), { items: newItems }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'app_settings/faqs');
    }
  };

  const saveTestimonialsLocally = async (newItems: Testimonial[]) => {
    localStorage.setItem('km_testimonials', JSON.stringify(newItems));
    broadcastUpdate('SYNC_TESTIMONIALS', newItems);
    try {
      await setDoc(doc(db, 'app_settings', 'testimonials'), { items: newItems }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'app_settings/testimonials');
    }
  };

  const saveClientsLocally = async (newItems: ClientAccount[]) => {
    localStorage.setItem('km_clients', JSON.stringify(newItems));
    broadcastUpdate('SYNC_CLIENTS', newItems);
    try {
      await setDoc(doc(db, 'app_settings', 'clients'), { items: newItems }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'app_settings/clients');
    }
  };

  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => {
      const updated = { ...prev, ...settings };
      saveSiteSettingsLocally(updated);
      return updated;
    });
  };

  // Instagram CRUD
  const addInstagramPost = (post: Omit<InstagramPost, 'id'>) => {
    const newId = Date.now();
    setInstagramPosts((prev) => {
      const updated = [{ ...post, id: newId }, ...prev];
      saveInstagramLocally(updated);
      return updated;
    });
  };

  const updateInstagramPost = (post: InstagramPost) => {
    setInstagramPosts((prev) => {
      const updated = prev.map((p) => (p.id === post.id ? post : p));
      saveInstagramLocally(updated);
      return updated;
    });
  };

  const deleteInstagramPost = (id: number) => {
    setInstagramPosts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      saveInstagramLocally(updated);
      return updated;
    });
  };

  // Services CRUD
  const addService = (service: ServiceCategory) => {
    setServices((prev) => {
      const updated = [...prev, service];
      saveServicesLocally(updated);
      return updated;
    });
  };

  const updateService = (service: ServiceCategory) => {
    setServices((prev) => {
      const updated = prev.map((s) => (s.id === service.id ? service : s));
      saveServicesLocally(updated);
      return updated;
    });
  };

  const deleteService = (id: string) => {
    setServices((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      saveServicesLocally(updated);
      return updated;
    });
  };

  // FAQ CRUD
  const addFAQ = (faq: FAQItem) => {
    setFaqs((prev) => {
      const updated = [...prev, faq];
      saveFaqsLocally(updated);
      return updated;
    });
  };

  const updateFAQ = (index: number, faq: FAQItem) => {
    setFaqs((prev) => {
      const updated = prev.map((item, i) => (i === index ? faq : item));
      saveFaqsLocally(updated);
      return updated;
    });
  };

  const deleteFAQ = (index: number) => {
    setFaqs((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      saveFaqsLocally(updated);
      return updated;
    });
  };

  // Testimonial CRUD
  const addTestimonial = (t: Testimonial) => {
    setTestimonials((prev) => {
      const updated = [t, ...prev];
      saveTestimonialsLocally(updated);
      return updated;
    });
  };

  const updateTestimonial = (t: Testimonial) => {
    setTestimonials((prev) => {
      const updated = prev.map((item) => (item.id === t.id ? t : item));
      saveTestimonialsLocally(updated);
      return updated;
    });
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveTestimonialsLocally(updated);
      return updated;
    });
  };

  // Client Management (Mother Panel)
  const addClient = (client: Omit<ClientAccount, 'id' | 'createdAt'>) => {
    const newClient: ClientAccount = {
      ...client,
      id: `client-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setClients((prev) => {
      const updated = [newClient, ...prev];
      saveClientsLocally(updated);
      return updated;
    });
  };

  const updateClient = (client: ClientAccount) => {
    setClients((prev) => {
      const updated = prev.map((c) => (c.id === client.id ? client : c));
      saveClientsLocally(updated);
      return updated;
    });
  };

  const deleteClient = (id: string) => {
    setClients((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      saveClientsLocally(updated);
      return updated;
    });
  };

  const resetToDefaults = () => {
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    setServices(SERVICE_CATEGORIES);
    setInstagramPosts(DEFAULT_INSTAGRAM_POSTS);
    setFaqs(FAQ_ITEMS);
    setTestimonials(TESTIMONIALS);
    setClients(DEFAULT_CLIENTS);
    saveSiteSettingsLocally(DEFAULT_SITE_SETTINGS);
    saveServicesLocally(SERVICE_CATEGORIES);
    saveInstagramLocally(DEFAULT_INSTAGRAM_POSTS);
    saveFaqsLocally(FAQ_ITEMS);
    saveTestimonialsLocally(TESTIMONIALS);
    saveClientsLocally(DEFAULT_CLIENTS);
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
