import React, { useState } from 'react';
import { Wind, BedDouble, Utensils, Sofa, Hotel, Tv, CheckCircle2, Phone, MessageSquare, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const ServicesSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { siteSettings, services: dataServices } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  const categories = dataServices && dataServices.length > 0 ? dataServices : t.services.categories;
  const [activeTab, setActiveTab] = useState<string>(categories[0]?.id || 'air-conditioners');


  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wind': return <Wind className="w-6 h-6" />;
      case 'BedDouble': return <BedDouble className="w-6 h-6" />;
      case 'ChefHat': return <Utensils className="w-6 h-6" />;
      case 'Sofa': return <Sofa className="w-6 h-6" />;
      case 'Hotel': return <Hotel className="w-6 h-6" />;
      case 'Tv': return <Tv className="w-6 h-6" />;
      default: return <Wind className="w-6 h-6" />;
    }
  };

  const activeCategory = categories.find((cat) => cat.id === activeTab) || categories[0];

  return (
    <section id="services" className="py-16 bg-gradient-to-b from-white via-amber-50/20 to-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300/60 mb-3">
            {t.services.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 leading-tight">
            {t.services.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-3">
            {t.services.subtitle}
          </p>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 scale-105'
                    : 'bg-white text-slate-700 hover:bg-amber-100/60 border border-amber-200/80 shadow-xs'
                }`}
              >
                {getIcon(cat.iconName)}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Detailed Showcase Card */}
        <div className="bg-white rounded-3xl border-2 border-amber-200/90 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image Column */}
            <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full bg-amber-900">
              <img
                src={activeCategory.imageUrl}
                alt={activeCategory.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="bg-amber-500 text-amber-950 text-xs font-black px-3 py-1 rounded-full w-fit mb-2">
                  {lang === 'ar' ? 'تغطية شاملة لكافة أحياء المدينة المنورة' : 'Full Medina Coverage'}
                </span>
                <h3 className="text-2xl font-black">{activeCategory.title}</h3>
                <p className="text-xs text-amber-200 mt-1 font-medium">
                  {lang === 'ar' ? 'نقل وفك مجاني بواسطة فنيين ونجارين محترفين بالمدينة المنورة' : 'Free disassembly & transport by expert carpenters'}
                </p>
              </div>
            </div>

            {/* Content Details Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              
              <div className="space-y-6">
                
                <div>
                  <h3 className="text-2xl font-black text-amber-950 mb-2">
                    {activeCategory.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                    {activeCategory.fullDesc || activeCategory.detailedDesc || activeCategory.shortDesc}
                  </p>
                </div>

                {/* Items List */}
                {activeCategory.itemsList && activeCategory.itemsList.length > 0 && (
                  <div>
                    <h4 className="text-sm font-extrabold text-amber-900 mb-3 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{t.services.itemsHeader}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeCategory.itemsList.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 bg-amber-50/50 p-2.5 rounded-xl border border-amber-200/60 text-xs sm:text-sm font-bold text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features Pills */}
                {activeCategory.features && activeCategory.features.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {activeCategory.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                )}

              </div>

              {/* Direct Actions for this Service */}
              <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm shadow-md transition-colors flex items-center justify-center gap-2 dir-ltr"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>{t.services.btnInspection}</span>
                </a>

                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(lang === 'ar' ? `مرحباً، أود استفسار وتثمين عن: ${activeCategory.title}` : `Hello, I would like an evaluation for: ${activeCategory.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>{t.services.btnWhatsApp}</span>
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* Secondary Grid View for All Services */}
        <div className="mt-16">
          <h3 className="text-xl font-black text-amber-950 text-center mb-8">
            {t.services.gridTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => {
                  setActiveTab(cat.id);
                  const el = document.getElementById('services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm hover:shadow-md transition-all duration-300 hover:border-amber-400 group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors shrink-0">
                      {getIcon(cat.iconName)}
                    </div>
                    <h4 className="font-extrabold text-amber-950 text-base group-hover:text-amber-700 transition-colors">
                      {cat.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                    {cat.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-extrabold text-amber-700">
                  <span>{t.services.valuationBadge}</span>
                  {lang === 'ar' ? (
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
