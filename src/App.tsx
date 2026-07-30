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
  const isSuperAdmin = Boolean(currentUser && currentUser.role === 'mother');

  // Dynamic page title & metadata update based on siteSettings
  useEffect(() => {
    if (siteSettings?.phoneNumber) {
      document.title = `شراء الاثاث المستعمل بالمدينة المنورة | ${siteSettings.phoneNumber} | ${siteSettings.companyName || 'محلات المدينة للأثاث المستعمل'}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', `${siteSettings.companyName || 'محلات المدينة للأثاث المستعمل'} لشراء الاثاث المستعمل بالمدينة المنورة بأعلى الأسعار. اتصل بنا الآن ${siteSettings.phoneNumber} لتقييم أثاثك فوراً.`);
      }
    }
  }, [siteSettings]);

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

  // Show Maintenance Screen for visitors & regular admins when Maintenance Mode is ON
  if (isMaintenance && !isSuperAdmin) {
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
      {/* Main App Bar / Header */}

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

