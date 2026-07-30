import React from 'react';
import { Phone, MessageSquare, ShieldCheck, CheckCircle2, Truck, Banknote, Sparkles, Star, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

interface HeroProps {
  onOpenValuationModal?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const { lang, t } = useLanguage();
  const { siteSettings } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;


  return (
    <section id="hero" className="relative bg-gradient-to-b from-amber-100/60 via-amber-50/40 to-white pt-8 pb-16 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-300/20 rounded-full filter blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-300/15 rounded-full filter blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-amber-200/80 border border-amber-300/80 text-amber-950 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold shadow-xs">
              <Award className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-950 leading-tight tracking-tight">
              {t.hero.titlePart1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800">
                {t.hero.titlePart2}
              </span>
            </h1>

            {/* Paragraph Subtext */}
            <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.desc}
            </p>

            {/* Key Advantages Grid Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="bg-white p-3 rounded-2xl border border-amber-200/70 shadow-xs flex flex-col items-center lg:items-start text-center lg:text-start">
                <Banknote className="w-6 h-6 text-emerald-600 mb-1" />
                <span className="font-extrabold text-sm text-slate-900">{t.hero.cashPayment}</span>
                <span className="text-xs text-slate-500 font-semibold">{t.hero.cashSub}</span>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-amber-200/70 shadow-xs flex flex-col items-center lg:items-start text-center lg:text-start">
                <Truck className="w-6 h-6 text-amber-600 mb-1" />
                <span className="font-extrabold text-sm text-slate-900">{t.hero.freeRemoval}</span>
                <span className="text-xs text-slate-500 font-semibold">{t.hero.freeRemovalSub}</span>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-amber-200/70 shadow-xs flex flex-col items-center lg:items-start text-center lg:text-start">
                <ShieldCheck className="w-6 h-6 text-amber-600 mb-1" />
                <span className="font-extrabold text-sm text-slate-900">{t.hero.topValuation}</span>
                <span className="text-xs text-slate-500 font-semibold">{t.hero.topValuationSub}</span>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-amber-200/70 shadow-xs flex flex-col items-center lg:items-start text-center lg:text-start">
                <CheckCircle2 className="w-6 h-6 text-amber-600 mb-1" />
                <span className="font-extrabold text-sm text-slate-900">{t.hero.service247}</span>
                <span className="text-xs text-slate-500 font-semibold">{t.hero.service247Sub}</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-base sm:text-lg shadow-xl shadow-amber-600/20 hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center text-center gap-3 dir-ltr cursor-pointer"
              >
                <Phone className="w-6 h-6 text-white animate-bounce shrink-0" />
                <span className="text-center">{t.hero.btnCallNow}</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base sm:text-lg shadow-xl shadow-emerald-600/20 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                <MessageSquare className="w-6 h-6 text-white" />
                <span>{t.hero.btnWhatsAppPhotos}</span>
              </a>
            </div>

          </div>

          {/* Right Showcase Card Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
              <img
                src={siteSettings.heroImageUrl || "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=82&fm=webp"}
                alt="Buying Used Furniture in Medina"
                className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (target.src !== '/hero-furniture.webp') {
                    target.src = '/hero-furniture.webp';
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-1 text-amber-400 mb-2">
                  <Star className="w-5 h-5 fill-amber-400" />
                  <Star className="w-5 h-5 fill-amber-400" />
                  <Star className="w-5 h-5 fill-amber-400" />
                  <Star className="w-5 h-5 fill-amber-400" />
                  <Star className="w-5 h-5 fill-amber-400" />
                  <span className="text-white text-xs font-bold ms-2">{t.hero.trustedRating}</span>
                </div>
                <h3 className="text-xl font-black text-white">
                  {t.hero.cardHeadline}
                </h3>
                <p className="text-xs text-amber-200 mt-1 font-medium">
                  {t.hero.cardSub}
                </p>
              </div>
            </div>

            {/* Overlapping Quick Stats Badge */}
            <div className="absolute -bottom-6 -right-6 rtl:-right-6 ltr:-left-6 bg-white rounded-2xl p-4 shadow-xl border border-amber-200 flex items-center gap-4 hidden sm:flex">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black text-xl">
                100%
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold">{lang === 'ar' ? 'رضا عملائنا بالمدينة' : 'Client Satisfaction'}</p>
                <p className="text-sm font-extrabold text-slate-900">{lang === 'ar' ? 'فك ونقل مجاني والدفع كاش' : 'Free Removal & Instant Cash'}</p>
              </div>
            </div>

            {/* Overlapping Trusted Seal */}
            <div className="absolute -top-6 -left-6 rtl:-left-6 ltr:-right-6 bg-amber-950 text-amber-100 rounded-2xl p-3 shadow-lg border border-amber-700/50 flex items-center gap-3 hidden sm:flex">
              <Award className="w-8 h-8 text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-extrabold text-amber-200">{t.hero.experienceBadge}</p>
                <p className="text-xs text-amber-300/80">{t.hero.experienceSub}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
