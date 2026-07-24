import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { DataProvider, useData } from './context/DataContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { StepByStepProcess } from './components/StepByStepProcess';
import { MedinaCoverage } from './components/MedinaCoverage';
import { Testimonials } from './components/Testimonials';
import { InstagramFeed } from './components/InstagramFeed';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { FloatingButtons } from './components/FloatingButtons';
import { Footer } from './components/Footer';
import { AdminPortal } from './components/admin/AdminPortal';
import { MaintenanceScreen } from './components/MaintenanceScreen';
import { Wrench, Settings } from 'lucide-react';

function MainApp() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const { siteSettings, currentUser } = useData();

  const isMaintenance = Boolean(siteSettings.isMaintenanceMode);
  const isAdmin = Boolean(currentUser && (currentUser.role === 'mother' || currentUser.role === 'admin'));

  // URL route handler: open portal automatically if URL path, hash, or search matches admin/login/superadmin/mother routes
  useEffect(() => {
    const handleRouteCheck = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();

      const isAdminPath =
        path === '/admin' ||
        path === '/superadmin' ||
        path === '/super-admin' ||
        path === '/mother' ||
        path === '/login' ||
        path.endsWith('/admin') ||
        path.endsWith('/superadmin') ||
        path.endsWith('/super-admin') ||
        path.endsWith('/mother') ||
        path.endsWith('/login');

      const isAdminHash =
        hash === '#admin' ||
        hash === '#superadmin' ||
        hash === '#super-admin' ||
        hash === '#mother' ||
        hash === '#login';

      const isAdminSearch =
        search.includes('admin') ||
        search.includes('login') ||
        search.includes('mother') ||
        search.includes('superadmin');

      if (isAdminPath || isAdminHash || isAdminSearch) {
        setIsAdminModalOpen(true);
      }
    };

    handleRouteCheck();
    window.addEventListener('popstate', handleRouteCheck);
    window.addEventListener('hashchange', handleRouteCheck);
    return () => {
      window.removeEventListener('popstate', handleRouteCheck);
      window.removeEventListener('hashchange', handleRouteCheck);
    };
  }, []);

  // Show Maintenance Screen for regular visitors when Maintenance Mode is ON
  if (isMaintenance && !isAdmin) {
    return (
      <>
        <MaintenanceScreen />
        <AdminPortal
          isOpen={isAdminModalOpen}
          onClose={() => {
            setIsAdminModalOpen(false);
            if (window.location.hash || window.location.pathname !== '/') {
              window.history.pushState('', document.title, '/');
            }
          }}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-amber-50/20 text-slate-800 selection:bg-amber-500 selection:text-white font-['Tajawal','Cairo',sans-serif]">
      
      {/* Admin Notice Banner when Maintenance Mode is Active */}
      {isMaintenance && isAdmin && (
        <div className="bg-amber-500 text-amber-950 px-4 py-2 text-xs font-black flex items-center justify-between gap-2 shadow-inner border-b border-amber-600 z-50">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 animate-bounce shrink-0" />
            <span>⚠️ وضع الصيانة مفعّل حالياً (Maintenance Mode is ON). الزوار العاديون يرون صفحة الصيانة فقط.</span>
          </div>
          <button
            onClick={() => setIsAdminModalOpen(true)}
            className="px-3 py-1 bg-amber-950 text-white rounded-lg hover:bg-black transition-all flex items-center gap-1 shrink-0 cursor-pointer text-[11px]"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>إغلاق الصيانة / Settings</span>
          </button>
        </div>
      )}

      {/* Top Header */}
      <Header onOpenAdminModal={() => setIsAdminModalOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero />

        {/* Services Showcase */}
        <ServicesSection />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Step by Step Process */}
        <StepByStepProcess />

        {/* Medina Neighborhoods Coverage */}
        <MedinaCoverage />

        {/* Testimonials & Reviews */}
        <Testimonials />

        {/* Instagram Post Preview */}
        <InstagramFeed />

        {/* FAQ Accordion */}
        <FAQSection />

        {/* Contact Form & Direct Phone Details */}
        <ContactSection />

      </main>

      {/* Fixed Floating Buttons */}
      <FloatingButtons />

      {/* Footer */}
      <Footer onOpenAdminModal={() => setIsAdminModalOpen(true)} />

      {/* Mother Panel & Admin Portal Modal */}
      <AdminPortal
        isOpen={isAdminModalOpen}
        onClose={() => {
          setIsAdminModalOpen(false);
          if (window.location.hash || window.location.pathname !== '/') {
            window.history.pushState('', document.title, '/');
          }
        }}
      />

    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <LanguageProvider>
        <MainApp />
      </LanguageProvider>
    </DataProvider>
  );
}

