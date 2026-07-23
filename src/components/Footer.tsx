import React from 'react';
import { Phone, MessageSquare, MapPin, Mail, Sparkles, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

interface FooterProps {
  onOpenAdminModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminModal }) => {
  const { lang, t } = useLanguage();
  const { siteSettings, currentUser } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  return (
    <footer className="bg-amber-950 text-amber-100 border-t-4 border-amber-600 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-amber-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-amber-950 font-black text-lg flex items-center justify-center shrink-0">
                {lang === 'ar' ? 'أثاث' : 'Furn'}
              </div>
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
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">{t.header.navHome}</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">{t.header.navServices}</a></li>
              <li><a href="#why-us" className="hover:text-amber-400 transition-colors">{t.header.navWhyUs}</a></li>
              <li><a href="#coverage" className="hover:text-amber-400 transition-colors">{t.header.navCoverage}</a></li>
              <li><a href="#faq" className="hover:text-amber-400 transition-colors">{t.header.navFAQ}</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">{t.header.navContact}</a></li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-white text-base border-b border-amber-800 pb-2">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-200/80 font-semibold">
              {t.services.categories.map((cat) => (
                <li key={cat.id}>
                  <a href="#services" className="hover:text-amber-400 transition-colors">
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
              <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 hover:text-amber-400 transition-colors dir-ltr justify-end">
                <span>{PHONE_NUMBER}</span>
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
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
                <span>info@alkhulud.com</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.facebook.com/shiraalathath"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 flex items-center justify-center font-bold text-xs"
              >
                Fb
              </a>
              <a
                href="https://www.youtube.com/@buysfurnitures"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 flex items-center justify-center font-bold text-xs"
              >
                Yt
              </a>
              <a
                href="https://x.com/furnituresbuy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 flex items-center justify-center font-bold text-xs"
              >
                X
              </a>
              <a
                href={`https://www.instagram.com/${siteSettings.instagramHandle || 'buysfurniture'}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 text-amber-200 flex items-center justify-center font-bold text-xs"
              >
                Ig
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 text-center text-xs text-amber-300/80 font-medium flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-amber-900/60 mt-4">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-amber-300 font-extrabold px-2.5 py-1 rounded-md bg-amber-900/80 border border-amber-700/50">
              {siteSettings.developerCredit || 'Develop by Yeanur'}
            </span>

            <button
              onClick={onOpenAdminModal}
              className="text-amber-400 hover:text-white font-bold flex items-center gap-1 bg-amber-900/60 hover:bg-amber-800 px-2.5 py-1 rounded-md border border-amber-700/50 cursor-pointer transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>{currentUser ? 'Admin Panel' : 'Mother & Admin Portal'}</span>
            </button>

            <span className="hidden sm:inline">•</span>
            <span>{t.footer.guarantee}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

