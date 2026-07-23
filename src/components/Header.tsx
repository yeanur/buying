import React, { useState } from 'react';
import { Phone, MessageSquare, Menu, X, MapPin, Clock, ShieldCheck, Sparkles, Globe, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

interface HeaderProps {
  onOpenAdminModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAdminModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();
  const { siteSettings, currentUser } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  const navLinks = [
    { name: t.header.navHome, href: '#hero' },
    { name: t.header.navServices, href: '#services' },
    { name: t.header.navWhyUs, href: '#why-us' },
    { name: t.header.navCoverage, href: '#coverage' },
    { name: t.header.navFAQ, href: '#faq' },
    { name: t.header.navContact, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-sm transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 text-amber-100 text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-amber-200/90 font-medium">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t.topAnnouncement.location}</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 border-r border-amber-800/60 pr-4 rtl:border-r ltr:border-l ltr:border-r-0 ltr:pl-4">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t.topAnnouncement.inspection}</span>
            </span>
            <span className="hidden lg:flex items-center gap-1.5 border-r border-amber-800/60 pr-4 rtl:border-r ltr:border-l ltr:border-r-0 ltr:pl-4">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{t.topAnnouncement.freeRemoval}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 ms-auto">
            {/* Admin Login Button Trigger */}
            <button
              onClick={onOpenAdminModal}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                currentUser
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-amber-800/80 hover:bg-amber-700 text-amber-200 border border-amber-600/50'
              }`}
              title="Admin & Mother Panel Portal"
            >
              <Lock className="w-3 h-3 text-amber-300" />
              <span>{currentUser ? (currentUser.role === 'mother' ? 'Mother Panel' : 'Admin Panel') : (lang === 'ar' ? 'لوحة التحكم / Admin' : 'Admin Login')}</span>
            </button>

            {/* Language Switcher Button */}
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 bg-amber-800/80 hover:bg-amber-700 text-white font-bold px-2.5 py-0.5 rounded-full text-xs transition-colors cursor-pointer border border-amber-600/50"
              title="Switch Language / تغيير اللغة"
            >
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.header.langToggle}</span>
            </button>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-1.5 text-white font-bold bg-amber-600/90 hover:bg-amber-500 px-2.5 py-0.5 rounded-full transition-colors text-xs dir-ltr"
            >
              <Phone className="w-3 h-3 text-white" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-semibold text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
              <span className="hidden sm:inline">{lang === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-700 via-amber-600 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform duration-300 border border-amber-300/40 shrink-0">
              {lang === 'ar' ? 'أثاث' : 'Furniture'}
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg text-amber-950 tracking-tight leading-snug group-hover:text-amber-700 transition-colors">
                {siteSettings.companyName || t.header.brandName}
              </span>
              <span className="text-xs font-semibold text-amber-700/90 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                <span>{t.header.brandSub}</span>
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:text-amber-700 hover:bg-amber-50 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call to Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="p-2 rounded-xl text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              title="Change Language"
            >
              <Globe className="w-4 h-4 text-amber-600" />
              <span className="uppercase">{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-700 hover:to-amber-600 text-white shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-1.5 dir-ltr"
            >
              <Phone className="w-4 h-4 text-white animate-bounce" />
              <span>{PHONE_NUMBER}</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleLang}
              className="p-2 rounded-xl text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-amber-600" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-amber-50 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-900" /> : <Menu className="w-6 h-6 text-amber-900" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-amber-200 shadow-xl px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-base font-bold text-slate-800 hover:bg-amber-50 hover:text-amber-700 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenAdminModal) onOpenAdminModal();
              }}
              className="w-full py-2.5 rounded-xl font-bold bg-amber-100 text-amber-900 text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-amber-700" />
              <span>{currentUser ? 'Open Admin Panel' : 'Admin Login / لوحة التحكم'}</span>
            </button>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="w-full py-3 rounded-xl font-extrabold bg-amber-600 text-white text-center flex items-center justify-center gap-2 shadow-md dir-ltr"
            >
              <Phone className="w-5 h-5 text-white" />
              <span>{PHONE_NUMBER}</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl font-extrabold bg-emerald-600 text-white text-center flex items-center justify-center gap-2 shadow-md"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>{lang === 'ar' ? 'تواصل عبر الواتساب للتقييم' : 'WhatsApp Valuation Chat'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

