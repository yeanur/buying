import React, { useState } from 'react';
import { Wind, BedDouble, Utensils, Sofa, Hotel, Tv, CheckCircle2, Phone, MessageSquare, Sparkles, Check, FileText, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const ServicesSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { siteSettings, services: dataServices } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  const categories = dataServices && dataServices.length > 0 ? dataServices : t.services.categories;
  const [activeTab, setActiveTab] = useState<string>(categories[0]?.id || 'air-conditioners');

  React.useEffect(() => {
    const handleSelectCategory = (e: CustomEvent<string>) => {
      if (e.detail) {
        setActiveTab(e.detail);
      }
    };
    window.addEventListener('select-service-category' as any, handleSelectCategory);
    return () => {
      window.removeEventListener('select-service-category' as any, handleSelectCategory);
    };
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wind': return <Wind className="w-5 h-5" />;
      case 'BedDouble': return <BedDouble className="w-5 h-5" />;
      case 'ChefHat': return <Utensils className="w-5 h-5" />;
      case 'Sofa': return <Sofa className="w-5 h-5" />;
      case 'Hotel': return <Hotel className="w-5 h-5" />;
      case 'Tv': return <Tv className="w-5 h-5" />;
      default: return <Wind className="w-5 h-5" />;
    }
  };

  const activeCategory = categories.find((cat) => cat.id === activeTab) || categories[0];

  return (
    <section id="services" className="py-14 bg-gradient-to-b from-white via-amber-50/20 to-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300/60 mb-3">
            {t.services.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 leading-tight">
            {t.services.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-2">
            {t.services.subtitle}
          </p>
        </div>

        {/* Category Tabs Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-amber-700 text-white shadow-lg shadow-amber-700/30 scale-105'
                    : 'bg-white text-slate-700 hover:bg-amber-100/60 border border-amber-200/80 shadow-xs'
                }`}
              >
                {getIcon(cat.iconName)}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* UNIFIED MASTER CARD: TOP SHOWCASE + CONNECTOR STRIP + DETAILED ARTICLE & TABLE */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-3xl border-2 border-amber-300/80 shadow-2xl overflow-hidden transition-all duration-500">
          
          {/* 1. TOP SHOWCASE CARD */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Left Image Side (with bottom overlay banner) */}
            <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[460px] bg-slate-900 overflow-hidden">
              <img
                src={activeCategory.imageUrl}
                alt={activeCategory.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Bottom Dark Overlay Banner */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-5 text-white">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-amber-950 text-[11px] font-black mb-2 shadow">
                  {lang === 'ar' ? 'تغطية كاملة بالمدينة المنورة' : 'Full Medina Coverage'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {activeCategory.title}
                </h3>
                <p className="text-xs text-amber-200/90 font-medium mt-1">
                  {lang === 'ar' ? 'فك ونقل مجاني بأيدي نجارين وفنيين محترفين' : 'Free disassembly & transport by expert technicians'}
                </p>
              </div>
            </div>

            {/* Right Details Side */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-black text-amber-950 leading-snug">
                  {activeCategory.title}
                </h2>

                {/* Main Short Description */}
                <p className="text-sm sm:text-base text-slate-700 font-semibold leading-relaxed">
                  {activeCategory.shortDesc || activeCategory.fullDesc}
                </p>

                {/* Items List Heading & Grid */}
                {activeCategory.itemsList && activeCategory.itemsList.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{lang === 'ar' ? 'الأصناف الرئيسيّة التي نشتريها في هذا القسم:' : 'Main Items we buy in this category:'}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeCategory.itemsList.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200/70 text-slate-800 text-xs font-bold"
                        >
                          <div className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold flex items-center gap-1.5">
                    ✓ {lang === 'ar' ? 'نقل مجاني بالكامل' : 'Free Transport'}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold flex items-center gap-1.5">
                    ✓ {lang === 'ar' ? 'دفع نقدي فور المعاينة' : 'Instant Cash Payment'}
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold flex items-center gap-1.5">
                    ✓ {lang === 'ar' ? 'فنيون متخصصون للفك' : 'Expert Carpenters'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="px-5 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 dir-ltr"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>{lang === 'ar' ? `طلب معاينة مجانية: ${PHONE_NUMBER}` : `Request Free Inspection: ${PHONE_NUMBER}`}</span>
                </a>

                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(lang === 'ar' ? `مرحباً، أود استفسار وتثمين عن: ${activeCategory.title}` : `Hello, I would like an evaluation for: ${activeCategory.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>{lang === 'ar' ? 'أرسل الصور بالواتساب الآن' : 'Send Photos on WhatsApp Now'}</span>
                </a>
              </div>

            </div>

          </div>

          {/* CONNECTOR STRIP (MODERN ARABIAN LUXURY STYLE) */}
          <div className="relative overflow-hidden bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 text-white px-6 py-4 border-t-2 border-b-2 border-amber-400/80 shadow-md">
            
            {/* Arabian Geometric Mashrabiya Lattice SVG Background */}
            <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="arabianLattice" width="36" height="36" patternUnits="userSpaceOnUse">
                    <path d="M18 0 L36 18 L18 36 L0 18 Z" fill="none" stroke="#fbbf24" strokeWidth="1" />
                    <circle cx="18" cy="18" r="5" fill="none" stroke="#fbbf24" strokeWidth="0.8" />
                    <path d="M9 9 L27 27 M27 9 L9 27" stroke="#fbbf24" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#arabianLattice)" />
              </svg>
            </div>

            <div className="relative z-10 flex items-center justify-between flex-wrap gap-3">
              {/* Title & Ornamental Icon */}
              <div className="flex items-center gap-3 font-black text-sm sm:text-base text-amber-100">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 p-0.5 shadow-md shrink-0 flex items-center justify-center">
                  <div className="w-full h-full bg-amber-950 rounded-full flex items-center justify-center">
                    <span className="text-amber-300 text-xs font-serif font-bold">✦</span>
                  </div>
                </div>
                <div>
                  <span className="block text-amber-300/90 text-xs font-bold tracking-wide">
                    {lang === 'ar' ? 'خدمات شراء وتثمين الأثاث بالمدينة المنورة' : 'Furniture Purchase & Evaluation Services'}
                  </span>
                  <span className="text-amber-50 font-black text-sm sm:text-base">
                    {lang === 'ar'
                      ? `تفاصيل ومعايير خدمة (${activeCategory.title})`
                      : `Service Details & Information for (${activeCategory.title})`}
                  </span>
                </div>
              </div>

              {/* Right Arabesque Badge */}
              <div className="flex items-center gap-2 text-xs font-black bg-amber-950/90 text-amber-300 px-4 py-1.5 rounded-full border border-amber-500/50 shadow-inner">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>{lang === 'ar' ? 'أعلى سعر ودفع كاش فوري' : 'Best Prices & Instant Cash'}</span>
              </div>
            </div>
          </div>

          {/* 2. LOWER EXTENDED SECTION (DETAILED ARTICLE & STRUCTURED TABLE) */}
          <div className="p-6 sm:p-10 space-y-8 bg-amber-50/20">
            
            {/* Intro Paragraphs */}
            <div className="text-slate-800 text-sm sm:text-base font-semibold leading-relaxed sm:leading-loose space-y-4">
              {((activeCategory.fullDesc || activeCategory.detailedDesc || activeCategory.shortDesc || '').split(/\n+/)).map((para, idx) => {
                const trimmed = para.trim();
                if (!trimmed) return null;
                return (
                  <p key={idx} className="whitespace-pre-line">
                    {trimmed}
                  </p>
                );
              })}
            </div>

          {/* TABLE OF SERVICES & ITEMS */}
          {activeCategory.numberedPoints && activeCategory.numberedPoints.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-base font-black text-amber-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{lang === 'ar' ? 'الأصناف والخدمات المتاحة:' : 'Available Items & Services:'}</span>
              </h4>

              <div className="overflow-x-auto rounded-2xl border border-amber-200/80 shadow-xs">
                <table className="w-full text-right border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-amber-100/80 text-amber-950 font-black border-b border-amber-200">
                      <th className="p-3.5 w-16 text-center">#</th>
                      <th className="p-3.5">{lang === 'ar' ? 'نوع الأثاث / الخدمة' : 'Furniture / Service Type'}</th>
                      <th className="p-3.5">{lang === 'ar' ? 'تفاصيل الخدمة والشراء بالمدينة المنورة' : 'Service & Purchase Details'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-100 bg-amber-50/20">
                    {activeCategory.numberedPoints.map((point, idx) => {
                      const parts = point.split(' - ');
                      const titlePart = parts[0] || point;
                      const detailPart = parts.slice(1).join(' - ') || point;

                      return (
                        <tr key={idx} className="hover:bg-amber-100/40 transition-colors">
                          <td className="p-3.5 text-center font-black text-amber-800 bg-amber-100/40">
                            {idx + 1}
                          </td>
                          <td className="p-3.5 font-bold text-slate-900 max-w-xs">
                            {titlePart}
                          </td>
                          <td className="p-3.5 text-slate-700 font-medium leading-relaxed">
                            {detailPart}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Middle Text Guarantee Callout */}
          {activeCategory.middleText && (
            <div className="bg-gradient-to-r from-amber-500/10 via-amber-100/50 to-amber-500/10 p-5 sm:p-6 rounded-2xl border-r-4 border-amber-600 text-slate-900 font-semibold text-sm sm:text-base leading-relaxed space-y-3">
              {activeCategory.middleText.split(/\n+/).map((p, idx) => {
                const trimmed = p.trim();
                if (!trimmed) return null;
                return (
                  <p key={idx} className="whitespace-pre-line">
                    {trimmed}
                  </p>
                );
              })}
            </div>
          )}

          {/* Extra Images Gallery Section (Supports adding additional images) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-black text-amber-950 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-amber-600" />
                <span>{lang === 'ar' ? 'معرض صور الأثاث:' : 'Furniture Gallery:'}</span>
              </h4>
              <span className="text-xs text-slate-500 font-medium">
                {lang === 'ar' ? 'صور واقعية من مواقع التقييم بالمدينة' : 'Real photos from actual evaluation sites'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(activeCategory.galleryImages && activeCategory.galleryImages.length > 0
                ? activeCategory.galleryImages
                : [activeCategory.imageUrl]
              ).map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden h-56 sm:h-64 border border-amber-200/90 shadow-sm bg-slate-100 relative group"
                >
                  <img
                    src={imgUrl}
                    alt={`${activeCategory.title} gallery ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-xs p-2 text-center text-[11px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {activeCategory.title} #{idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Concluding Coverage Text */}
          {activeCategory.concludingText && (
            <div className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed border-t border-amber-100 pt-6 space-y-3">
              {activeCategory.concludingText.split(/\n+/).map((p, idx) => {
                const trimmed = p.trim();
                if (!trimmed) return null;
                return (
                  <p key={idx} className="whitespace-pre-line">
                    {trimmed}
                  </p>
                );
              })}
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="pt-6 border-t border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 bg-amber-100/40 p-6 rounded-2xl">
            <div>
              <h4 className="text-base font-black text-amber-950">
                {lang === 'ar' ? 'هل تود تقييم وبيع هذا الأثاث الآن؟' : 'Want to assess and sell this furniture now?'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1">
                {lang === 'ar' ? 'فريقنا جاهز للوصول إليك فوراً في أي حي بالمدينة المنورة' : 'Our team is ready to reach you immediately anywhere in Medina'}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center gap-2 dir-ltr"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>{lang === 'ar' ? 'اتصال مباشر' : 'Call Direct'}</span>
              </a>

              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(lang === 'ar' ? `مرحباً، أود استفسار وتثمين عن: ${activeCategory.title}` : `Hello, I would like an evaluation for: ${activeCategory.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>{lang === 'ar' ? 'أرسل الصور بالواتساب' : 'Send Photos WhatsApp'}</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  </section>
  );
};
