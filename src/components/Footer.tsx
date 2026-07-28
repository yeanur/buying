import React from 'react';
import { Phone, MessageSquare, MapPin, Mail, Sparkles, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

interface FooterProps {
  onOpenAdminModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminModal }) => {
  const { lang, t } = useLanguage();
  const { siteSettings, currentUser, services: dataServices } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  const categories = dataServices && dataServices.length > 0 ? dataServices : t.services.categories;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (e: React.MouseEvent<HTMLAnchorElement>, catId: string) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('select-service-category', { detail: catId }));
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-amber-950 text-amber-100 border-t-4 border-amber-600 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-amber-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {siteSettings.logoUrl ? (
                <img
                  src={siteSettings.logoUrl}
                  alt={siteSettings.companyName || 'Logo'}
                  className="w-10 h-10 rounded-xl object-cover shadow-md border border-amber-400/40 shrink-0 bg-white"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-amber-950 font-black text-lg flex items-center justify-center shrink-0">
                  {lang === 'ar' ? 'أثاث' : 'Furn'}
                </div>
              )}
              <span className="font-extrabold text-lg text-white">
                {siteSettings.companyName || t.header.brandName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-amber-200/80 font-medium leading-relaxed">
              {t.footer.aboutText}
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-300 font-bold pt-1">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.footer.freeTag}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-extrabold text-white text-base border-b border-amber-800 pb-2">
              {t.footer.linksTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-200/80 font-semibold">
              <li><a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.header.navHome}</a></li>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.header.navServices}</a></li>
              <li><a href="#why-us" onClick={(e) => handleNavClick(e, 'why-us')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.header.navWhyUs}</a></li>
              <li><a href="#coverage" onClick={(e) => handleNavClick(e, 'coverage')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.header.navCoverage}</a></li>
              <li><a href="#faq" onClick={(e) => handleNavClick(e, 'faq')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.header.navFAQ}</a></li>
              <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.header.navContact}</a></li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-white text-base border-b border-amber-800 pb-2">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-200/80 font-semibold">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleCategoryClick(e, cat.id)}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-white text-base border-b border-amber-800 pb-2">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-amber-200/90 font-bold">
              <a href={`tel:${PHONE_NUMBER}`} className="inline-flex items-center justify-center gap-2 hover:text-amber-400 transition-colors dir-ltr text-center">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-center">{PHONE_NUMBER}</span>
              </a>

              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.footer.directWa}</span>
              </a>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.contact.directLocationSub}</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${siteSettings.email || 'info@buysfurniture.com'}`} className="hover:text-amber-400 transition-colors">
                  {siteSettings.email || 'info@buysfurniture.com'}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-2.5">
              <a
                href={siteSettings.facebookUrl || "https://www.facebook.com/shiraalathath"}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href={siteSettings.youtubeUrl || "https://www.youtube.com/@buysfurnitures"}
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              <a
                href={siteSettings.xUrl || "https://x.com/furnituresbuy"}
                target="_blank"
                rel="noopener noreferrer"
                title="X (Twitter)"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              <a
                href={siteSettings.instagramHandle
                  ? `https://www.instagram.com/${siteSettings.instagramHandle.replace('@', '').trim()}/`
                  : (siteSettings.instagramUrl || 'https://www.instagram.com/')}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 text-center text-xs text-amber-300/80 font-medium flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-amber-900/60 mt-4">
          <p className="text-center">{t.footer.rights}</p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <a
              href="https://wa.me/8801630760258"
              target="_blank"
              rel="noopener noreferrer"
              title="Contact Developer on WhatsApp (+8801630760258)"
              dir="ltr"
              className="text-amber-300 hover:text-white font-extrabold px-3.5 h-8 rounded-lg bg-amber-900/90 hover:bg-amber-800 border border-amber-700/60 transition-all inline-flex items-center justify-center text-center leading-none text-xs shadow-sm"
            >
              <span className="leading-none text-center flex items-center justify-center">{siteSettings.developerCredit || 'Crafted by Kodaru'}</span>
            </a>

            <span className="hidden sm:inline">•</span>
            <span className="text-center">{t.footer.guarantee}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

