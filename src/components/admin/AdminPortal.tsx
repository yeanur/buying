import React, { useState } from 'react';
import {
  Lock,
  LogOut,
  ShieldCheck,
  UserCheck,
  Settings,
  Image,
  Layers,
  HelpCircle,
  MessageSquare,
  Users,
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  Phone,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Eye,
  EyeOff,
  Wrench,
  AlertTriangle,
  Power,
  Upload,
  Globe
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { InstagramPost, ServiceCategory, FAQItem, Testimonial, ClientAccount } from '../../types';
import { SERVICE_CATEGORIES } from '../../data/mockData';
import { ImageInputControl } from './ImageInputControl';
import { compressImage } from '../../utils/imageCompressor';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ isOpen, onClose }) => {
  const {
    currentUser,
    login,
    logout,
    siteSettings,
    updateSiteSettings,
    instagramPosts,
    addInstagramPost,
    updateInstagramPost,
    deleteInstagramPost,
    services,
    addService,
    updateService,
    deleteService,
    faqs,
    addFAQ,
    updateFAQ,
    deleteFAQ,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    clients,
    addClient,
    updateClient,
    deleteClient,
    resetToDefaults
  } = useData();

  // Helper to translate Arabic Service Category Titles into clear English names for Admin reference
  const getEnglishCategoryLabel = (id: string, title: string) => {
    const cleanId = (id || '').toLowerCase();
    const cleanTitle = (title || '').toLowerCase();

    if (cleanId.includes('air') || cleanId.includes('ac') || cleanTitle.includes('مكيف')) {
      return 'Air Conditioners (AC)';
    }
    if (cleanId.includes('bed') || cleanTitle.includes('غرف نوم')) {
      return 'Bedroom Furniture';
    }
    if (cleanId.includes('kitchen') || cleanTitle.includes('مطابخ')) {
      return 'Kitchens & Aluminum';
    }
    if (cleanId.includes('living') || cleanId.includes('sofa') || cleanTitle.includes('مجالس') || cleanTitle.includes('كنب')) {
      return 'Sofas & Living Rooms';
    }
    if (cleanId.includes('hotel') || cleanId.includes('restaurant') || cleanTitle.includes('فنادق') || cleanTitle.includes('مطاعم')) {
      return 'Hotels & Restaurant Equipment';
    }
    if (cleanId.includes('appliance') || cleanId.includes('scrap') || cleanTitle.includes('كهربائية') || cleanTitle.includes('سكراب')) {
      return 'Home Appliances & Scrap';
    }
    return 'Custom Category';
  };

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'settings' | 'instagram' | 'services' | 'faqs' | 'testimonials' | 'clients'>('settings');

  // Site Settings Form
  const [settingsForm, setSettingsForm] = useState(siteSettings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  React.useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  // Instagram Form State
  const [editingPost, setEditingPost] = useState<InstagramPost | null>(null);
  const [newPost, setNewPost] = useState<Omit<InstagramPost, 'id'>>({
    title: '',
    imageUrl: '',
    likes: '150',
    comments: '15',
    postUrl: ''
  });
  const [showAddPost, setShowAddPost] = useState(false);

  // Services / Category Form State
  const [isSavingService, setIsSavingService] = useState(false);
  const [showAddService, setShowAddService] = useState(false);
  const [editingService, setEditingService] = useState<ServiceCategory | null>(null);
  const [serviceForm, setServiceForm] = useState({
    id: '',
    title: '',
    icon: 'Wind',
    shortDesc: '',
    detailedDesc: '',
    fullDesc: '',
    middleText: '',
    concludingText: '',
    imageUrl: '',
    featuresText: '',
    itemsListText: '',
    numberedPointsText: '',
    galleryImagesText: ''
  });

  // Testimonials Form State
  const [showAddTestimonial, setShowAddTestimonial] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [testimonialForm, setTestimonialForm] = useState({
    id: '',
    name: '',
    comment: '',
    avatarUrl: '',
    district: '',
    rating: 5
  });

  // FAQ Form
  const [newFaq, setNewFaq] = useState<FAQItem>({ question: '', answer: '' });
  const [editingFaqIndex, setEditingFaqIndex] = useState<number | null>(null);
  const [editingFaq, setEditingFaq] = useState<FAQItem>({ question: '', answer: '' });
  const [showAddFaq, setShowAddFaq] = useState(false);

  // Client Account Form (Mother Panel)
  const [newClient, setNewClient] = useState({ clientName: '', email: '', password: '', phone: '', status: 'active' as const });
  const [editingClient, setEditingClient] = useState<ClientAccount | null>(null);
  const [showAddClient, setShowAddClient] = useState(false);

  // Reset login form fields when modal opens
  React.useEffect(() => {
    if (!isOpen || currentUser) return;
    setEmail('');
    setPassword('');
    setLoginError('');
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const result = login(email, password);
    if (!result.success) {
      setLoginError(result.message);
    } else {
      setEmail('');
      setPassword('');
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.imageUrl) return;
    addInstagramPost(newPost);
    setNewPost({ title: '', imageUrl: '', likes: '150', comments: '15', postUrl: '' });
    setShowAddPost(false);
  };

  const handleUpdatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    updateInstagramPost(editingPost);
    setEditingPost(null);
  };

  const handleCreateFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaq.question || !newFaq.answer) return;
    addFAQ(newFaq);
    setNewFaq({ question: '', answer: '' });
    setShowAddFaq(false);
  };

  const handleUpdateFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingFaqIndex === null) return;
    updateFAQ(editingFaqIndex, editingFaq);
    setEditingFaqIndex(null);
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.clientName || !newClient.email || !newClient.password) return;
    addClient(newClient);
    setNewClient({ clientName: '', email: '', password: '', phone: '', status: 'active' });
    setShowAddClient(false);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.title || !serviceForm.imageUrl) return;

    setIsSavingService(true);
    try {
      // Compress main image if base64
      let compressedMainImg = serviceForm.imageUrl;
      if (compressedMainImg.startsWith('data:image')) {
        compressedMainImg = await compressImage(compressedMainImg, 600, 600, 0.55);
      }

      // Compress gallery images
      const rawGallery = serviceForm.galleryImagesText
        ? serviceForm.galleryImagesText.split(',').map((g) => g.trim()).filter(Boolean)
        : (editingService?.galleryImages || [compressedMainImg]);

      const compressedGallery = await Promise.all(
        rawGallery.map(async (img) => {
          if (img.startsWith('data:image')) {
            return await compressImage(img, 600, 600, 0.55);
          }
          return img;
        })
      );

      const featuresArray = serviceForm.featuresText
        ? serviceForm.featuresText.split(',').map((f) => f.trim()).filter(Boolean)
        : ['شراء فوري', 'دفع كاش', 'نقل مجاني'];

      const itemsArray = serviceForm.itemsListText
        ? serviceForm.itemsListText.split(',').map((i) => i.trim()).filter(Boolean)
        : (editingService?.itemsList || ['معاينة وفك مجاني', 'دفع كاش فوري', 'نقل بدون رسوم']);

      const numberedArray = serviceForm.numberedPointsText
        ? serviceForm.numberedPointsText.split('\n').map((p) => p.trim()).filter(Boolean)
        : (editingService?.numberedPoints || []);

      const fullDescription = serviceForm.fullDesc || serviceForm.detailedDesc || serviceForm.shortDesc || serviceForm.title;

      const newService: ServiceCategory = {
        id: serviceForm.id || `srv-${Date.now()}`,
        title: serviceForm.title,
        iconName: serviceForm.icon || 'Wind',
        icon: serviceForm.icon || 'Wind',
        shortDesc: serviceForm.shortDesc || serviceForm.title,
        fullDesc: fullDescription,
        detailedDesc: fullDescription,
        middleText: serviceForm.middleText,
        concludingText: serviceForm.concludingText,
        numberedPoints: numberedArray,
        galleryImages: compressedGallery,
        imageUrl: compressedMainImg,
        features: featuresArray,
        itemsList: itemsArray
      };

      if (editingService) {
        updateService(newService);
        setEditingService(null);
      } else {
        addService(newService);
        setShowAddService(false);
      }

      setServiceForm({
        id: '',
        title: '',
        icon: 'Wind',
        shortDesc: '',
        detailedDesc: '',
        fullDesc: '',
        middleText: '',
        concludingText: '',
        imageUrl: '',
        featuresText: '',
        itemsListText: '',
        numberedPointsText: '',
        galleryImagesText: ''
      });

      alert('✅ تم حفظ البيانات والمقال والتفاصيل بنجاح!');
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء حفظ الخدمة، يرجى إعادة المحاولة.');
    } finally {
      setIsSavingService(false);
    }
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.name || !testimonialForm.comment) return;

    const newT: Testimonial = {
      id: testimonialForm.id || `testi-${Date.now()}`,
      name: testimonialForm.name,
      rating: testimonialForm.rating || 5,
      comment: testimonialForm.comment,
      avatarUrl: testimonialForm.avatarUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      district: testimonialForm.district || 'المدينة المنورة'
    };

    if (editingTestimonial) {
      updateTestimonial(newT);
      setEditingTestimonial(null);
    } else {
      addTestimonial(newT);
      setShowAddTestimonial(false);
    }

    setTestimonialForm({ id: '', name: '', comment: '', avatarUrl: '', district: '', rating: 5 });
  };

  const isMother = currentUser?.role === 'mother';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]">
        
        {/* Top Header Bar */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${isMother ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
              {isMother ? <ShieldCheck className="w-6 h-6" /> : <UserCheck className="w-6 h-6" />}
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                {currentUser ? (
                  <>
                    <span>{isMother ? 'Mother Panel (Super Admin)' : `Admin Panel: ${currentUser.name}`}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${isMother ? 'bg-amber-500 text-slate-950' : 'bg-blue-500 text-white'}`}>
                      {isMother ? 'Full Root Access' : 'Client Admin'}
                    </span>
                  </>
                ) : (
                  <span>Management Access Portal</span>
                )}
              </h2>
              <p className="text-xs text-slate-400">
                {currentUser ? 'Live content management & site editing panel' : 'Log in to manage site content, posts, numbers & accounts'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* NOT LOGGED IN STATE: LOGIN FORM */}
        {!currentUser ? (
          <div className="p-6 sm:p-10 flex-1 overflow-y-auto flex flex-col items-center justify-center">
            
            <div className="w-full max-w-md bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <Lock className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">Admin Login</h3>
                <p className="text-xs text-slate-500 mt-1">Enter your admin credentials to access control panel</p>
              </div>

              {loginError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold text-center">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@madinahusedfurniture.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-extrabold rounded-xl text-sm shadow-md transition-all cursor-pointer"
                >
                  Log In To Dashboard
                </button>
              </form>



            </div>

          </div>
        ) : (
          /* LOGGED IN DASHBOARD STATE */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Nav Tabs */}
            <div className="w-full md:w-64 bg-slate-100 border-b md:border-b-0 md:border-r border-slate-200 p-3 sm:p-4 flex md:flex-col justify-between overflow-x-auto shrink-0 gap-2">
              <div className="flex md:flex-col gap-1 w-full">
                
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all text-start cursor-pointer ${
                    activeTab === 'settings' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Settings className="w-4 h-4 shrink-0" />
                  <span>Site Info & Contacts</span>
                </button>

                <button
                  onClick={() => setActiveTab('instagram')}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all text-start cursor-pointer ${
                    activeTab === 'instagram' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Image className="w-4 h-4 shrink-0" />
                  <span>Instagram Feed ({instagramPosts.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('services')}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all text-start cursor-pointer ${
                    activeTab === 'services' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Services ({services.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('faqs')}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all text-start cursor-pointer ${
                    activeTab === 'faqs' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>FAQs ({faqs.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('testimonials')}
                  className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all text-start cursor-pointer ${
                    activeTab === 'testimonials' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Testimonials ({testimonials.length})</span>
                </button>

                {/* Mother Panel Only Tab: Client Accounts */}
                {isMother && (
                  <button
                    onClick={() => setActiveTab('clients')}
                    className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all text-start cursor-pointer ${
                      activeTab === 'clients' ? 'bg-purple-700 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Users className="w-4 h-4 shrink-0 text-amber-300" />
                    <span>Client Accounts ({clients.length})</span>
                  </button>
                )}

              </div>

              {/* Bottom Admin Actions */}
              <div className="pt-2 md:border-t md:border-slate-200 flex flex-col gap-2 w-full mt-auto">
                <button
                  onClick={logout}
                  className="w-full py-2 px-3 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>

            </div>

            {/* Content Area */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-white">
              
              {/* TAB 1: SITE SETTINGS */}
              {activeTab === 'settings' && (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Site Settings & System Control</h3>
                      <p className="text-xs text-slate-500">Manage maintenance mode, company details, phone numbers, and WhatsApp</p>
                    </div>
                    {settingsSaved && (
                      <span className="text-xs font-bold bg-green-100 text-green-800 px-3 py-1 rounded-full animate-bounce">
                        ✓ Saved Live!
                      </span>
                    )}
                  </div>

                  {/* MAINTENANCE MODE CONTROL CARD - Only for Super Admin */}
                  {isMother && (
                    <div className={`p-5 rounded-2xl border-2 transition-all mb-6 shadow-sm ${
                      settingsForm.isMaintenanceMode 
                        ? 'bg-amber-500/10 border-amber-500/60 ring-2 ring-amber-500/20' 
                        : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
                        <div className="flex items-center gap-3">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                            settingsForm.isMaintenanceMode ? 'bg-amber-500 text-amber-950 animate-pulse shadow-md' : 'bg-slate-200 text-slate-700'
                          }`}>
                            <Wrench className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-extrabold text-slate-900 text-base">Maintenance Mode (وضع الصيانة)</h4>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${
                                settingsForm.isMaintenanceMode ? 'bg-amber-500 text-amber-950 animate-bounce' : 'bg-green-100 text-green-800'
                              }`}>
                                {settingsForm.isMaintenanceMode ? '● Maintenance ON' : '✓ Live Normal Mode'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                              When ON, website visitors and regular admins will see the maintenance screen. Only Super Admin (Mother account) can view the live site.
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const nextState = !settingsForm.isMaintenanceMode;
                            const updated = { ...settingsForm, isMaintenanceMode: nextState };
                            setSettingsForm(updated);
                            updateSiteSettings(updated);
                            setSettingsSaved(true);
                            setTimeout(() => setSettingsSaved(false), 3000);
                          }}
                          className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer shrink-0 ${
                            settingsForm.isMaintenanceMode
                              ? 'bg-amber-600 hover:bg-amber-700 text-white ring-2 ring-amber-400'
                              : 'bg-slate-900 hover:bg-slate-800 text-white'
                          }`}
                        >
                          <Power className="w-4 h-4" />
                          <span>{settingsForm.isMaintenanceMode ? 'Turn OFF Maintenance' : 'Turn ON Maintenance'}</span>
                        </button>
                      </div>

                      {/* Custom Maintenance Message Input */}
                      <div className="pt-4 space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700">
                          Custom Maintenance Notice Message (رسالة الصيانة للزوار)
                        </label>
                        <textarea
                          rows={2}
                          value={settingsForm.maintenanceMessage || ''}
                          onChange={(e) => setSettingsForm({ ...settingsForm, maintenanceMessage: e.target.value })}
                          placeholder="الموقع قيد الصيانة حالياً لتقديم خدمة أفضل وميزات جديدة. سنعود قريباً!"
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500 bg-white"
                        />
                      </div>
                    </div>
                  )}

                  {/* LANGUAGE SWITCHER CONTROL CARD - Super Admin Only */}
                  {isMother && (
                    <div className={`p-5 rounded-2xl border-2 transition-all mb-6 shadow-sm ${
                      settingsForm.showLanguageSwitcher !== false 
                        ? 'bg-blue-50/80 border-blue-200' 
                        : 'bg-slate-50 border-slate-300'
                    }`}>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                            settingsForm.showLanguageSwitcher !== false ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-200 text-slate-600'
                          }`}>
                            <Globe className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-extrabold text-slate-900 text-base">Language Switcher Button (زر تبديل اللغة EN / عربي)</h4>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                                settingsForm.showLanguageSwitcher !== false ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {settingsForm.showLanguageSwitcher !== false ? '● ON (ظاهر)' : '○ OFF (مخفي)'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Turn ON or OFF the language switcher button (EN/عربي) in the header for website visitors.
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const nextState = settingsForm.showLanguageSwitcher === false ? true : false;
                            const updated = { ...settingsForm, showLanguageSwitcher: nextState };
                            setSettingsForm(updated);
                            updateSiteSettings(updated);
                            setSettingsSaved(true);
                            setTimeout(() => setSettingsSaved(false), 3000);
                          }}
                          className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer shrink-0 ${
                            settingsForm.showLanguageSwitcher !== false
                              ? 'bg-blue-600 hover:bg-blue-700 text-white'
                              : 'bg-slate-800 hover:bg-slate-900 text-white'
                          }`}
                        >
                          <Power className="w-4 h-4" />
                          <span>{settingsForm.showLanguageSwitcher !== false ? 'Turn OFF Switcher' : 'Turn ON Switcher'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSaveSettings} className="space-y-5 max-w-2xl">
                    {/* Company Logo Direct Upload & URL Control - Super Admin Only */}
                    {isMother && (
                      <ImageInputControl
                        label="Company Brand Logo (شعار الشركة / المحل)"
                        value={settingsForm.logoUrl || ''}
                        onChange={(url) => setSettingsForm({ ...settingsForm, logoUrl: url })}
                        recommendedText="300x300 بكسل (نسبة 1:1 مربع) | الحد الأقصى للملف: 1.5 ميجابايت"
                        maxSizeBytes={1.5 * 1024 * 1024}
                        minWidth={100}
                        minHeight={100}
                        allowedAspectRatio={{ min: 0.7, max: 1.4, label: 'نسبة أبعاد مربعة (1:1)' }}
                        placeholder="https://images.unsplash.com/..."
                      />
                    )}

                    {/* Hero Section Main Banner Image Control */}
                    <ImageInputControl
                      label="Hero Section Main Banner Image (صورة واجهة الموقع الرئيسية / الهيرو)"
                      value={settingsForm.heroImageUrl || ''}
                      onChange={(url) => setSettingsForm({ ...settingsForm, heroImageUrl: url })}
                      recommendedText="1200x800 بكسل أو أعلى | يمكنك رفع صورة من جهازك أو وضع رابط مباشر"
                      maxSizeBytes={2.5 * 1024 * 1024}
                      minWidth={300}
                      minHeight={200}
                      placeholder="https://images.unsplash.com/..."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {isMother && (
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Company / Brand Name (اسم الموقع / المحل)</label>
                          <input
                            type="text"
                            value={settingsForm.companyName}
                            onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:outline-none focus:border-amber-500 bg-white"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (Display)</label>
                        <input
                          type="text"
                          value={settingsForm.phoneNumber}
                          onChange={(e) => setSettingsForm({ ...settingsForm, phoneNumber: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Contact Email Address (البريد الإلكتروني للتواصل)</label>
                        <input
                          type="email"
                          value={settingsForm.email || ''}
                          onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                          placeholder="Info@madinahusedfurniture.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Direct Link</label>
                        <input
                          type="text"
                          value={settingsForm.whatsappUrl}
                          onChange={(e) => setSettingsForm({ ...settingsForm, whatsappUrl: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Instagram Account Username (@)</label>
                        <input
                          type="text"
                          value={settingsForm.instagramHandle}
                          onChange={(e) => {
                            const handle = e.target.value;
                            const clean = handle.replace('@', '').trim();
                            setSettingsForm({
                              ...settingsForm,
                              instagramHandle: handle,
                              instagramUrl: clean ? `https://www.instagram.com/${clean}/` : settingsForm.instagramUrl
                            });
                          }}
                          placeholder="e.g. buysfurniture"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Followers Count (عدد المتابعين)</label>
                          <input
                            type="text"
                            value={settingsForm.instagramFollowers || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, instagramFollowers: e.target.value })}
                            placeholder="e.g. 5,400"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Posts Count (عدد المنشورات)</label>
                          <input
                            type="text"
                            value={settingsForm.instagramPostsCount || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, instagramPostsCount: e.target.value })}
                            placeholder="e.g. 350"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Social Media Links Management */}
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Social Media Links (روابط وسائل التواصل الاجتماعي)</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Facebook URL (رابط الفيسبوك)</label>
                          <input
                            type="text"
                            value={settingsForm.facebookUrl || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, facebookUrl: e.target.value })}
                            placeholder="https://www.facebook.com/..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">YouTube URL (رابط اليوتيوب)</label>
                          <input
                            type="text"
                            value={settingsForm.youtubeUrl || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                            placeholder="https://www.youtube.com/@..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">X / Twitter URL (رابط منصة X)</label>
                          <input
                            type="text"
                            value={settingsForm.xUrl || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, xUrl: e.target.value })}
                            placeholder="https://x.com/..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Instagram URL (رابط الانستغرام)</label>
                          <input
                            type="text"
                            value={settingsForm.instagramUrl || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                            placeholder="https://www.instagram.com/..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save & Apply To Live Website</span>
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 2: INSTAGRAM FEED & REDIRECT LINKS */}
              {activeTab === 'instagram' && (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100 flex-wrap gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span>Instagram Feed & Redirect Links</span>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold">
                          {instagramPosts.length} Posts
                        </span>
                      </h3>
                      <p className="text-xs text-slate-500">
                        Upload photos and assign specific Instagram post URLs. Clicking any image on the website will redirect directly to that exact Instagram post!
                      </p>
                    </div>
                    <button
                      onClick={() => setShowAddPost(true)}
                      className="px-4 py-2 bg-amber-600 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm hover:bg-amber-700 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Instagram Post</span>
                    </button>
                  </div>

                  {/* Add New Post Form */}
                  {showAddPost && (
                    <form onSubmit={handleCreatePost} className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between border-b border-amber-200/60 pb-2">
                        <h4 className="text-sm font-extrabold text-amber-950">Add New Instagram Post (إضافة منشور جديد)</h4>
                        <button type="button" onClick={() => setShowAddPost(false)} className="text-slate-400 hover:text-slate-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Post Caption / Title (عنوان البوست)</label>
                          <input
                            type="text"
                            required
                            value={newPost.title}
                            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                            placeholder="e.g. شراء مطابخ مستعملة بالمدينة المنورة"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Exact Instagram Post Link (رابط المنشور المباشر في انستغرام)
                          </label>
                          <input
                            type="text"
                            value={newPost.postUrl || ''}
                            onChange={(e) => setNewPost({ ...newPost, postUrl: e.target.value })}
                            placeholder="https://www.instagram.com/p/C123abc/"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                          />
                          <p className="text-[11px] text-slate-500 mt-1">If left blank, clicking image will open main account profile.</p>
                        </div>
                      </div>

                      <ImageInputControl
                        label="Post Picture (صورة البوست)"
                        value={newPost.imageUrl}
                        onChange={(url) => setNewPost({ ...newPost, imageUrl: url })}
                        recommendedText="800x800 بكسل | الحد الأقصى: 2.5 ميجابايت"
                        maxSizeBytes={2.5 * 1024 * 1024}
                        minWidth={250}
                        minHeight={250}
                        allowedAspectRatio={{ min: 0.8, max: 1.8, label: 'مربع أو عرضي' }}
                        required
                      />

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddPost(false)}
                          className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-amber-600 text-white text-xs font-extrabold rounded-lg shadow hover:bg-amber-700"
                        >
                          Publish Post
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Edit Post Modal / Form */}
                  {editingPost && (
                    <form onSubmit={handleUpdatePost} className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between border-b border-purple-200/60 pb-2">
                        <h4 className="text-sm font-extrabold text-purple-950">Edit Instagram Post (تعديل المنشور)</h4>
                        <button type="button" onClick={() => setEditingPost(null)} className="text-slate-400 hover:text-slate-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Post Caption / Title (عنوان البوست)</label>
                          <input
                            type="text"
                            required
                            value={editingPost.title}
                            onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Exact Instagram Post Link (رابط المنشور المباشر)
                          </label>
                          <input
                            type="text"
                            value={editingPost.postUrl || ''}
                            onChange={(e) => setEditingPost({ ...editingPost, postUrl: e.target.value })}
                            placeholder="https://www.instagram.com/p/C123abc/"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                          />
                        </div>
                      </div>

                      <ImageInputControl
                        label="Change Post Picture (تغيير صورة البوست)"
                        value={editingPost.imageUrl}
                        onChange={(url) => setEditingPost({ ...editingPost, imageUrl: url })}
                        maxSizeBytes={2.5 * 1024 * 1024}
                        minWidth={250}
                        minHeight={250}
                        required
                      />

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setEditingPost(null)}
                          className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-purple-700 text-white text-xs font-extrabold rounded-lg shadow hover:bg-purple-800"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Posts Grid List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {instagramPosts.map((post) => (
                      <div key={post.id} className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm flex flex-col justify-between group">
                        <div>
                          <div className="h-44 bg-slate-100 relative">
                            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                            {post.postUrl && (
                              <span className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-pink-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                                <ExternalLink className="w-3 h-3" />
                                <span>Direct Link Active</span>
                              </span>
                            )}
                          </div>
                          <div className="p-3.5 space-y-2">
                            <p className="text-xs font-extrabold text-slate-900 line-clamp-2">{post.title}</p>

                            {/* Direct Post URL Quick Input / Link */}
                            <div className="pt-1 border-t border-slate-100">
                              <span className="text-[10px] font-bold text-slate-500 block mb-1">Redirect Post URL:</span>
                              {post.postUrl ? (
                                <a
                                  href={post.postUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] font-extrabold text-amber-600 hover:underline flex items-center gap-1 truncate"
                                >
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                  <span className="truncate">{post.postUrl}</span>
                                </a>
                              ) : (
                                <span className="text-[11px] text-slate-400 italic">No direct link (uses account profile)</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="p-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/80">
                          <button
                            onClick={() => setEditingPost(post)}
                            className="px-3 py-1.5 bg-amber-100 text-amber-900 text-xs font-bold rounded-xl hover:bg-amber-200 flex items-center gap-1 cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit Post & Link</span>
                          </button>

                          <button
                            onClick={() => {
                              if (confirm('Delete this Instagram post?')) {
                                deleteInstagramPost(post.id);
                              }
                            }}
                            className="p-1.5 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: SERVICES */}
              {activeTab === 'services' && (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Main Website Posts & Categories</h3>
                      <p className="text-xs text-slate-500">Add new categories, edit service titles, change pictures & update descriptions</p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingService(null);
                        setServiceForm({
                          id: '',
                          title: '',
                          icon: 'Wind',
                          shortDesc: '',
                          detailedDesc: '',
                          fullDesc: '',
                          imageUrl: '',
                          featuresText: 'شراء فوري, دفع كاش, نقل مجاني',
                          itemsListText: 'معاينة وفك مجاني, دفع كاش فوري'
                        });
                        setShowAddService(true);
                      }}
                      className="px-4 py-2 bg-amber-600 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm hover:bg-amber-700 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Category / Service</span>
                    </button>
                  </div>

                  {/* Add / Edit Service Form Modal / Box */}
                  {(showAddService || editingService) && (
                    <form onSubmit={handleSaveService} className="mb-6 p-4 sm:p-5 bg-amber-50 border border-amber-200 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between border-b border-amber-200/80 pb-2 flex-wrap gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm font-extrabold text-amber-950">
                            {editingService ? `Edit Category: ${editingService.title}` : 'Add New Category / Service'}
                          </h4>
                          {editingService && (
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-400 font-extrabold text-[11px] shadow-xs">
                              🇬🇧 {getEnglishCategoryLabel(editingService.id, editingService.title)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddService(false);
                            setEditingService(null);
                          }}
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <ImageInputControl
                          label="Service / Category Picture (صورة الخدمة / القسم)"
                          value={serviceForm.imageUrl}
                          onChange={(url) => setServiceForm({ ...serviceForm, imageUrl: url })}
                          recommendedText="800x600 بكسل (نسبة 4:3) | الحد الأقصى للملف: 2.5 ميجابايت"
                          maxSizeBytes={2.5 * 1024 * 1024}
                          minWidth={300}
                          minHeight={200}
                          allowedAspectRatio={{ min: 1.1, max: 2.1, label: 'أفقي بعرض أكبر من الارتفاع (4:3 أو 16:9)' }}
                          required
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Category Title / Name (عنوان القسم)</label>
                            <input
                              type="text"
                              required
                              value={serviceForm.title}
                              onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                              placeholder="e.g. شراء مطابخ مستعملة بالمدينة المنورة"
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Icon Style (نمط الأيقونة)</label>
                            <select
                              value={serviceForm.icon}
                              onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                            >
                              <option value="Wind">Air Conditioners (Wind)</option>
                              <option value="BedDouble">Bedrooms (BedDouble)</option>
                              <option value="ChefHat">Kitchens (ChefHat)</option>
                              <option value="Sofa">Sofas & Living Rooms (Sofa)</option>
                              <option value="Hotel">Hotels & Furnished (Hotel)</option>
                              <option value="Tv">Electronics & TVs (Tv)</option>
                              <option value="Utensils">Kitchens / Utensils</option>
                              <option value="Sparkles">General / Premium (Sparkles)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Features List (المميزات الرئيسية - مفصولة بفواصل)</label>
                            <input
                              type="text"
                              value={serviceForm.featuresText}
                              onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })}
                              placeholder="e.g. أعلى سعر, نقل مجاني, فك احترافي"
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Included Items List (الأصناف المشمولة - مفصولة بفواصل)</label>
                            <input
                              type="text"
                              value={serviceForm.itemsListText}
                              onChange={(e) => setServiceForm({ ...serviceForm, itemsListText: e.target.value })}
                              placeholder="e.g. مكيفات اسبلت, مكيفات شباك, تكييف مركزي"
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-black text-slate-800 mb-1">
                            📝 Short Description (الوصف القصير - সংক্ষেপ বিবরণ)
                          </label>
                          <input
                            type="text"
                            value={serviceForm.shortDesc}
                            onChange={(e) => setServiceForm({ ...serviceForm, shortDesc: e.target.value })}
                            placeholder="وصف مختصر للقسم يظهر تحت العنوان..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                          />
                        </div>

                        {/* FULL DESCRIPTION SECTION - HIGHLIGHTED CLEARLY */}
                        <div className="p-4 bg-amber-100/70 border-2 border-amber-400 rounded-2xl space-y-1.5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <label className="block text-xs font-black text-amber-950 flex items-center gap-1.5">
                              <span className="text-base">📄</span>
                              <span>FULL DESCRIPTION / ARTICLE (الوصف والشارح الكامل - এখানে আপনার সম্পূর্ণ ডেসক্রিপশন লিখুন)</span>
                            </label>
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-600 text-white font-black text-[10px]">
                              ★ FULL DESCRIPTION
                            </span>
                          </div>
                          <p className="text-[11px] text-amber-900 font-bold">
                            هذا هو المكان المخصص لكتابة المقال والوصف الكامل للشراء والتثمين (Full Description Box)
                          </p>
                          <textarea
                            rows={6}
                            value={serviceForm.fullDesc || serviceForm.detailedDesc}
                            onChange={(e) => setServiceForm({ ...serviceForm, fullDesc: e.target.value, detailedDesc: e.target.value })}
                            placeholder="أكتب فقرة والمقال التفصيلي الشامل هنا (Write your full article / description here)..."
                            className="w-full px-3.5 py-2.5 rounded-xl border-2 border-amber-300 text-xs font-bold text-slate-900 leading-relaxed bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-black text-slate-800 mb-1">
                            📊 Structured Table Rows / Numbered Points (جدول الأصناف المشمولة - كل نقطة في سطر)
                          </label>
                          <p className="text-[11px] text-slate-500 mb-1 font-medium">Write title and details separated by hyphen (-) on each line to form the table.</p>
                          <textarea
                            rows={4}
                            value={serviceForm.numberedPointsText}
                            onChange={(e) => setServiceForm({ ...serviceForm, numberedPointsText: e.target.value })}
                            placeholder="1. نشتري المكيفات بكل أنواعها - معاينة وفك مجاني بالمدينة&#10;2. شراء غرف النوم الكلاسيك والمودرن - بأعلى أسعار السوق..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold leading-relaxed"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-black text-slate-800 mb-1">
                            💡 Middle Callout Box / Guarantee Paragraph (فقرة الضمان والتثمين العادل)
                          </label>
                          <textarea
                            rows={3}
                            value={serviceForm.middleText}
                            onChange={(e) => setServiceForm({ ...serviceForm, middleText: e.target.value })}
                            placeholder="فقرة التثمين والأسعار العادلة وتجنب بخس أثاث العميل..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold leading-relaxed"
                          />
                        </div>

                        {/* ADDITIONAL GALLERY IMAGES MANAGER WITH DIRECT FILE UPLOAD */}
                        <div className="p-4 bg-slate-100/90 border-2 border-slate-300 rounded-2xl space-y-3">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div>
                              <label className="block text-xs font-black text-slate-900 flex items-center gap-1.5">
                                <Image className="w-4 h-4 text-amber-600" />
                                <span>🖼️ GALLERY IMAGES (معرض صور المقال والوصف - সরাসরি ফটো আপলোড)</span>
                              </label>
                              <p className="text-[11px] text-slate-600 font-bold mt-0.5">
                                يمكنك رفع صور مباشرة من موبايلك أو جهازك لإضافتها مع وصف الخدمة والمقال (يمكنك اختيار أكثر من صورة معاً)
                              </p>
                            </div>

                            {/* DIRECT FILE UPLOAD BUTTON */}
                            <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-md flex items-center gap-2 transition-all">
                              <Upload className="w-4 h-4" />
                              <span>📸 رفع صور من الجهاز (Direct Upload)</span>
                              <input
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={async (e) => {
                                  const selectedFiles = e.target.files;
                                  if (!selectedFiles || selectedFiles.length === 0) return;

                                  const currentList = serviceForm.galleryImagesText
                                    ? serviceForm.galleryImagesText.split(',').map((u) => u.trim()).filter(Boolean)
                                    : [];

                                  const uploadPromises = Array.from(selectedFiles).map((file: File) => {
                                    return new Promise<string>((resolve) => {
                                      if (file.size > 10 * 1024 * 1024) {
                                        alert(`حجم الصورة ${file.name} كبير جداً (أكثر من 10MB).`);
                                        resolve('');
                                        return;
                                      }
                                      const reader = new FileReader();
                                      reader.onload = async (event) => {
                                        const res = event.target?.result as string;
                                        if (!res) {
                                          resolve('');
                                          return;
                                        }
                                        try {
                                          const compressed = await compressImage(res, 800, 800, 0.65);
                                          let finalUrl = compressed;
                                          try {
                                            const phpResp = await fetch('/php/upload.php', {
                                              method: 'POST',
                                              headers: { 'Content-Type': 'application/json' },
                                              body: JSON.stringify({ imageBase64: compressed, fileName: file.name })
                                            });
                                            if (phpResp.ok) {
                                              const ct = phpResp.headers.get('content-type');
                                              if (ct && ct.includes('application/json')) {
                                                const phpData = await phpResp.json();
                                                if (phpData.url) finalUrl = phpData.url;
                                              }
                                            }
                                          } catch (err) {
                                            try {
                                              const apiResp = await fetch('/api/upload', {
                                                method: 'POST',
                                                headers: { 'Content-Type': 'application/json' },
                                                body: JSON.stringify({ imageBase64: compressed, fileName: file.name })
                                              });
                                              if (apiResp.ok) {
                                                const apiData = await apiResp.json();
                                                if (apiData.url) finalUrl = apiData.url;
                                              }
                                            } catch (e) {}
                                          }
                                          resolve(finalUrl);
                                        } catch (err) {
                                          resolve(res);
                                        }
                                      };
                                      reader.onerror = () => resolve('');
                                      reader.readAsDataURL(file);
                                    });
                                  });

                                  const uploadedUrls = (await Promise.all(uploadPromises)).filter(Boolean);
                                  if (uploadedUrls.length > 0) {
                                    const combined = [...currentList, ...uploadedUrls];
                                    setServiceForm((prev) => ({
                                      ...prev,
                                      galleryImagesText: combined.join(', ')
                                    }));
                                  }
                                  e.target.value = '';
                                }}
                              />
                            </label>
                          </div>

                          {/* GALLERY THUMBNAILS PREVIEW GRID */}
                          {(() => {
                            const galleryList = serviceForm.galleryImagesText
                              ? serviceForm.galleryImagesText.split(',').map((u) => u.trim()).filter(Boolean)
                              : [];

                            if (galleryList.length === 0) {
                              return (
                                <div className="p-4 border-2 border-dashed border-slate-300 rounded-xl text-center text-xs text-slate-500 font-bold bg-white">
                                  📷 لم يتم رفع أي صور إضافية بعد. اضغط على زر "رفع صور من الجهاز" لإضافة صور المقال والفرش مباشرة.
                                </div>
                              );
                            }

                            return (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                                {galleryList.map((url, idx) => (
                                  <div key={idx} className="relative group rounded-xl overflow-hidden border-2 border-slate-300 h-24 bg-slate-900">
                                    <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const updated = galleryList.filter((_, i) => i !== idx);
                                        setServiceForm({
                                          ...serviceForm,
                                          galleryImagesText: updated.join(', ')
                                        });
                                      }}
                                      className="absolute top-1 right-1 p-1 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer shadow transition-transform hover:scale-110"
                                      title="حذف هذه الصورة"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                    <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] font-bold text-center py-0.5">
                                      صورة #{idx + 1}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            );
                          })()}

                          {/* FALLBACK / MANUAL URL TEXT INPUT */}
                          <div className="pt-2 border-t border-slate-200">
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              أو أدخل روابط الصور يدويًا (روابط تفصل بينها فاصلة):
                            </label>
                            <input
                              type="text"
                              value={serviceForm.galleryImagesText}
                              onChange={(e) => setServiceForm({ ...serviceForm, galleryImagesText: e.target.value })}
                              placeholder="https://images.unsplash.com/photo-1..., https://images.unsplash.com/photo-2..."
                              className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-black text-slate-800 mb-1">
                            📌 Concluding Text / Coverage Paragraph (فقرة الخاتمة والتغطية للأحياء)
                          </label>
                          <textarea
                            rows={3}
                            value={serviceForm.concludingText}
                            onChange={(e) => setServiceForm({ ...serviceForm, concludingText: e.target.value })}
                            placeholder="فقرة الخاتمة والنقل المجاني لكافة أحياء المدينة المنورة..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold leading-relaxed"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddService(false);
                            setEditingService(null);
                          }}
                          className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingService}
                          className={`px-5 py-2 bg-amber-600 text-white text-xs font-bold rounded-lg shadow-md cursor-pointer hover:bg-amber-700 flex items-center gap-2 ${
                            isSavingService ? 'opacity-60 cursor-not-allowed' : ''
                          }`}
                        >
                          {isSavingService ? (
                            <>
                              <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                              <span>جاري الضغط وضغط الصور والحفظ...</span>
                            </>
                          ) : editingService ? (
                            'Update Category'
                          ) : (
                            'Save New Category'
                          )}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Services List */}
                  <div className="space-y-4">
                    {services.map((srv) => (
                      <div key={srv.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50 flex flex-col sm:flex-row gap-4 items-start justify-between shadow-xs">
                        <div className="flex gap-3">
                          <img src={srv.imageUrl} alt={srv.title} className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-300 shadow-sm" />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-sm font-extrabold text-slate-900">{srv.title}</h4>
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-amber-400 font-black text-[10px] shadow-xs flex items-center gap-1 shrink-0">
                                <span>🇬🇧</span>
                                <span>{getEnglishCategoryLabel(srv.id, srv.title)}</span>
                              </span>
                            </div>
                            <p className="text-xs text-slate-700 mt-1 line-clamp-2">{srv.fullDesc || srv.detailedDesc || srv.shortDesc}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {srv.features?.map((f, idx) => (
                                <span key={idx} className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md">
                                  ✓ {f}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                          <button
                            onClick={() => {
                              const defaultMatch = SERVICE_CATEGORIES.find((c) => c.id === srv.id) || SERVICE_CATEGORIES.find((c) => c.title === srv.title);

                              const fullText = srv.fullDesc || (srv as any).fullDescription || srv.detailedDesc || defaultMatch?.fullDesc || defaultMatch?.detailedDesc || srv.shortDesc || (srv as any).shortDescription || '';
                              const shortText = srv.shortDesc || (srv as any).shortDescription || defaultMatch?.shortDesc || srv.title || '';
                              const detailedText = srv.detailedDesc || fullText;
                              const middleText = srv.middleText || defaultMatch?.middleText || 'كما أننا نشتري أثاث مكتبي مستعمل - مكيفات مستعملة - غرف نوم مستعملة - أثاث فندقي مستعمل - مجالس مستعملة - مطابخ مستعملة - أجهزة كهربائية مستعملة - سجاد تركي - ومعدات مطاعم مستعملة.';
                              const concludingText = srv.concludingText || defaultMatch?.concludingText || 'تواصل معنا الآن عبر أرقام شراء الأثاث المستعمل بالمدينة المنورة واحصل على أفضل عرض سعر وتثمين عادل اليوم.';

                              const featuresList = Array.isArray(srv.features) && srv.features.length > 0 
                                ? srv.features 
                                : (defaultMatch?.features || ['شراء فوري', 'دفع كاش', 'نقل مجاني']);

                              const itemsList = Array.isArray(srv.itemsList) && srv.itemsList.length > 0 
                                ? srv.itemsList 
                                : (defaultMatch?.itemsList || ['معاينة وفك مجاني', 'دفع كاش فوري', 'نقل بدون رسوم']);

                              const numberedPoints = Array.isArray(srv.numberedPoints) && srv.numberedPoints.length > 0 
                                ? srv.numberedPoints 
                                : (defaultMatch?.numberedPoints || []);

                              const galleryText = Array.isArray(srv.galleryImages) && srv.galleryImages.length > 0 
                                ? srv.galleryImages.join(', ') 
                                : (defaultMatch?.galleryImages?.join(', ') || srv.imageUrl || '');

                              setEditingService(srv);
                              setServiceForm({
                                id: srv.id,
                                title: srv.title,
                                icon: srv.icon || srv.iconName || defaultMatch?.iconName || 'Wind',
                                shortDesc: shortText,
                                detailedDesc: detailedText,
                                fullDesc: fullText,
                                middleText: middleText,
                                concludingText: concludingText,
                                imageUrl: srv.imageUrl || defaultMatch?.imageUrl || '',
                                featuresText: featuresList.join(', '),
                                itemsListText: itemsList.join(', '),
                                numberedPointsText: numberedPoints.join('\n'),
                                galleryImagesText: galleryText
                              });
                              setShowAddService(false);
                            }}
                            className="px-3 py-1.5 bg-amber-100 text-amber-900 hover:bg-amber-200 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit Category & Picture</span>
                          </button>

                          <button
                            onClick={() => {
                              if (confirm(`Delete service category "${srv.title}"?`)) {
                                deleteService(srv.id);
                              }
                            }}
                            className="p-1.5 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg cursor-pointer"
                            title="Delete Category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: TESTIMONIALS */}
              {activeTab === 'testimonials' && (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Client Reviews & Testimonials</h3>
                      <p className="text-xs text-slate-500">Manage real customer reviews displayed on the website</p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingTestimonial(null);
                        setTestimonialForm({ id: '', name: '', comment: '', avatarUrl: '', district: 'المدينة المنورة', rating: 5 });
                        setShowAddTestimonial(true);
                      }}
                      className="px-4 py-2 bg-amber-600 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm hover:bg-amber-700 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Review</span>
                    </button>
                  </div>

                  {(showAddTestimonial || editingTestimonial) && (
                    <form onSubmit={handleSaveTestimonial} className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-amber-950">
                          {editingTestimonial ? 'Edit Review' : 'Add Client Review'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddTestimonial(false);
                            setEditingTestimonial(null);
                          }}
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Client Name (e.g. أمجد الجهني)"
                          value={testimonialForm.name}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="text"
                          placeholder="District / Handle (e.g. العزيزية)"
                          value={testimonialForm.district}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, district: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <div className="sm:col-span-2">
                          <ImageInputControl
                            label="Client Avatar Photo (صورة العميل الشخصية)"
                            value={testimonialForm.avatarUrl}
                            onChange={(url) => setTestimonialForm({ ...testimonialForm, avatarUrl: url })}
                            recommendedText="200x200 بكسل (مربع 1:1) | الحد الأقصى للملف: 1.5 ميجابايت"
                            maxSizeBytes={1.5 * 1024 * 1024}
                            minWidth={80}
                            minHeight={80}
                            allowedAspectRatio={{ min: 0.7, max: 1.4, label: 'مربع (1:1)' }}
                          />
                        </div>
                        <div className="flex items-center gap-2 sm:col-span-2">
                          <label className="text-xs font-bold text-slate-700">Rating Stars:</label>
                          <select
                            value={testimonialForm.rating}
                            onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: Number(e.target.value) })}
                            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white"
                          >
                            <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                            <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                            <option value={3}>⭐⭐⭐ (3 Stars)</option>
                            <option value={2}>⭐⭐ (2 Stars)</option>
                            <option value={1}>⭐ (1 Star)</option>
                          </select>
                        </div>
                      </div>

                      <textarea
                        required
                        rows={3}
                        placeholder="Client comment text..."
                        value={testimonialForm.comment}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, comment: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                      />

                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddTestimonial(false);
                            setEditingTestimonial(null);
                          }}
                          className="px-3 py-1 text-xs font-bold text-slate-600"
                        >
                          Cancel
                        </button>
                        <button type="submit" className="px-4 py-1.5 bg-amber-600 text-white text-xs font-bold rounded-lg shadow">
                          Save Review
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {testimonials.map((t) => (
                      <div key={t.id} className="p-3.5 border border-slate-200 rounded-xl bg-white flex items-start justify-between gap-3 shadow-xs">
                        <div className="flex gap-3">
                          <img src={t.avatarUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0 border border-amber-300" />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs font-extrabold text-slate-900">{t.name}</h4>
                              <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md font-mono">{t.district}</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">{t.comment}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => {
                              setEditingTestimonial(t);
                              setTestimonialForm({
                                id: t.id,
                                name: t.name,
                                comment: t.comment,
                                avatarUrl: t.avatarUrl || '',
                                district: t.district || '',
                                rating: t.rating || 5
                              });
                              setShowAddTestimonial(false);
                            }}
                            className="p-1.5 bg-amber-100 text-amber-900 rounded-lg hover:bg-amber-200 cursor-pointer"
                            title="Edit Review"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('Delete this review?')) deleteTestimonial(t.id);
                            }}
                            className="p-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 cursor-pointer"
                            title="Delete Review"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: FAQS */}
              {activeTab === 'faqs' && (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h3>
                      <p className="text-xs text-slate-500">Add, edit or delete questions and answers</p>
                    </div>
                    <button
                      onClick={() => setShowAddFaq(true)}
                      className="px-4 py-2 bg-amber-600 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm hover:bg-amber-700 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New FAQ</span>
                    </button>
                  </div>

                  {editingFaqIndex !== null && (
                    <form onSubmit={handleUpdateFAQ} className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-amber-950">Edit FAQ (تعديل السؤال والجواب)</h4>
                        <button type="button" onClick={() => setEditingFaqIndex(null)} className="text-slate-400 hover:text-slate-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        value={editingFaq.question}
                        onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                      />
                      <textarea
                        required
                        rows={3}
                        value={editingFaq.answer}
                        onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                      />
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setEditingFaqIndex(null)} className="px-3 py-1 text-xs font-bold text-slate-600">Cancel</button>
                        <button type="submit" className="px-4 py-1.5 bg-amber-600 text-white text-xs font-bold rounded-lg">Update FAQ</button>
                      </div>
                    </form>
                  )}

                  {showAddFaq && (
                    <form onSubmit={handleCreateFAQ} className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
                      <h4 className="text-sm font-bold text-amber-950">Add FAQ</h4>
                      <input
                        type="text"
                        required
                        placeholder="Question (e.g. هل تسليم الكاش فوري؟)"
                        value={newFaq.question}
                        onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                      />
                      <textarea
                        required
                        placeholder="Answer details..."
                        rows={3}
                        value={newFaq.answer}
                        onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                      />
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setShowAddFaq(false)} className="px-3 py-1 text-xs font-bold text-slate-600">Cancel</button>
                        <button type="submit" className="px-4 py-1.5 bg-amber-600 text-white text-xs font-bold rounded-lg">Save FAQ</button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {faqs.map((faq, index) => (
                      <div key={index} className="p-3.5 border border-slate-200 rounded-xl bg-white flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-900">{faq.question}</p>
                          <p className="text-xs text-slate-600">{faq.answer}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => {
                              setEditingFaqIndex(index);
                              setEditingFaq(faq);
                              setShowAddFaq(false);
                            }}
                            className="p-1.5 bg-amber-100 text-amber-900 rounded-lg hover:bg-amber-200 cursor-pointer"
                            title="Edit FAQ"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('Delete this FAQ?')) deleteFAQ(index);
                            }}
                            className="p-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 cursor-pointer"
                            title="Delete FAQ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5 (MOTHER PANEL ONLY): CLIENT ACCOUNTS */}
              {activeTab === 'clients' && isMother && (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Client Admin Accounts (Mother Panel Control)</h3>
                      <p className="text-xs text-slate-500">Create login credentials to give admin panel access to your clients</p>
                    </div>
                    <button
                      onClick={() => setShowAddClient(true)}
                      className="px-4 py-2 bg-purple-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm hover:bg-purple-800 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create New Client Access</span>
                    </button>
                  </div>

                  {editingClient && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (editingClient) {
                          updateClient(editingClient);
                          setEditingClient(null);
                        }
                      }}
                      className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-2xl space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-purple-950">Edit Client Account Credentials</h4>
                        <button type="button" onClick={() => setEditingClient(null)} className="text-slate-400 hover:text-slate-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Client Name"
                          value={editingClient.clientName}
                          onChange={(e) => setEditingClient({ ...editingClient, clientName: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Client Login Email"
                          value={editingClient.email}
                          onChange={(e) => setEditingClient({ ...editingClient, email: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Client Password"
                          value={editingClient.password}
                          onChange={(e) => setEditingClient({ ...editingClient, password: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="text"
                          placeholder="Phone Number"
                          value={editingClient.phone || ''}
                          onChange={(e) => setEditingClient({ ...editingClient, phone: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={() => setEditingClient(null)} className="px-3 py-1 text-xs font-bold text-slate-600">Cancel</button>
                        <button type="submit" className="px-4 py-1.5 bg-purple-700 text-white text-xs font-bold rounded-lg shadow">Update Account</button>
                      </div>
                    </form>
                  )}

                  {showAddClient && (
                    <form onSubmit={handleCreateClient} className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-2xl space-y-3">
                      <h4 className="text-sm font-bold text-purple-950">New Client Account Credentials</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Client Name (e.g. قيصر مارت)"
                          value={newClient.clientName}
                          onChange={(e) => setNewClient({ ...newClient, clientName: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Client Login Email"
                          value={newClient.email}
                          onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Client Password"
                          value={newClient.password}
                          onChange={(e) => setNewClient({ ...newClient, password: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                        <input
                          type="text"
                          placeholder="Phone Number"
                          value={newClient.phone}
                          onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={() => setShowAddClient(false)} className="px-3 py-1 text-xs font-bold text-slate-600">Cancel</button>
                        <button type="submit" className="px-4 py-1.5 bg-purple-700 text-white text-xs font-bold rounded-lg shadow">Create Client</button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {clients.map((client) => (
                      <div key={client.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-extrabold text-slate-900">{client.clientName}</h4>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${client.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {client.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-slate-600 mt-1">Email: <strong>{client.email}</strong> | Pass: <strong>{client.password}</strong></p>
                          <p className="text-[11px] text-slate-400">Created: {client.createdAt}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditingClient(client);
                              setShowAddClient(false);
                            }}
                            className="p-1.5 bg-purple-100 text-purple-900 rounded-lg hover:bg-purple-200 cursor-pointer"
                            title="Edit Client"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              const newStatus = client.status === 'active' ? 'suspended' : 'active';
                              updateClient({ ...client, status: newStatus });
                            }}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${
                              client.status === 'active' ? 'bg-amber-100 text-amber-900 hover:bg-amber-200' : 'bg-green-100 text-green-900 hover:bg-green-200'
                            }`}
                          >
                            {client.status === 'active' ? 'Suspend' : 'Activate'}
                          </button>

                          <button
                            onClick={() => {
                              if (confirm('Delete this client account?')) deleteClient(client.id);
                            }}
                            className="p-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
