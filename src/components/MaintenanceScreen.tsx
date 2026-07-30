import React from 'react';
import { Wrench, Phone, MessageSquare, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';

export const MaintenanceScreen: React.FC = () => {
  const { siteSettings } = useData();
  const { lang } = useLanguage();
  const isAr = lang === 'ar';

  const defaultMsg = isAr
    ? 'الموقع قيد الصيانة حالياً لتقديم خدمة أفضل وميزات جديدة. نقدر تفهمكم وسنعود للعمل قريباً جداً!'
    : 'Our website is currently undergoing scheduled maintenance to improve our services. We appreciate your patience and will be back shortly!';

  const message = siteSettings.maintenanceMessage || defaultMsg;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gradient-to-br from-amber-950 via-amber-900 to-amber-950 text-white flex flex-col justify-between p-4 sm:p-8 relative overflow-hidden font-['Tajawal','Cairo',sans-serif]"
    >
      {/* Background Subtle Glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Logo */}
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between py-4 border-b border-amber-800/40 relative z-10">
        <div className="flex items-center gap-3">
          {siteSettings.logoUrl ? (
            <img
              src={siteSettings.logoUrl}
              alt={siteSettings.companyName || 'Logo'}
              className="w-10 h-10 rounded-2xl object-cover shadow-lg border border-amber-400/40 shrink-0 bg-white"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center font-black text-amber-950 text-xl shadow-lg">
              ق
            </div>
          )}
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-amber-200 leading-tight">
              {siteSettings.companyName || 'محلات المدينة للأثاث المستعمل'}
            </h1>
            <p className="text-[11px] text-amber-400/80 font-medium">
              {isAr ? 'شراء الأثاث المستعمل بالمدينة المنورة' : 'Used Furniture Buying in Medina'}
            </p>
          </div>
        </div>
      </header>

      {/* Main Center Box */}
      <main className="max-w-2xl mx-auto w-full my-auto py-12 flex flex-col items-center text-center relative z-10">
        
        {/* Animated Icon Badge */}
        <div className="relative mb-8">
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-400 rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-950/60 border-2 border-amber-300/40 rotate-3 animate-pulse">
            <Wrench className="w-12 h-12 sm:w-14 sm:h-14 text-amber-950" />
          </div>
          <div className="absolute -top-2 -right-2 bg-amber-300 text-amber-950 p-2 rounded-2xl shadow-lg">
            <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
        </div>

        {/* Maintenance Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-extrabold mb-4 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>{isAr ? 'الموقع تحت الصيانة والإشراف' : 'Maintenance Mode Active'}</span>
        </div>

        {/* Main Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
          {isAr ? 'الموقع قيد الصيانة حالياً' : 'Site Under Maintenance'}
        </h2>

        {/* Custom Message Box */}
        <div className="bg-amber-900/60 border border-amber-700/50 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl mb-8 max-w-xl text-amber-100 text-sm sm:text-base leading-relaxed">
          <p className="font-semibold">{message}</p>
        </div>

        {/* Emergency / Direct Contact Notice */}
        <p className="text-xs sm:text-sm text-amber-300/90 font-bold mb-6 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>{isAr ? 'خدماتنا مستمرة هاتفياً وعبر الواتساب طوال اليوم:' : 'Our buying services remain active via Call & WhatsApp:'}</span>
        </p>

        {/* Direct Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          {/* Call Button */}
          <a
            href={`tel:${siteSettings.phoneNumber}`}
            dir="ltr"
            className="w-full sm:w-auto flex-1 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-amber-950 font-black text-sm sm:text-base shadow-lg shadow-amber-950/50 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
          >
            <Phone className="w-5 h-5 text-amber-950" />
            <span>{siteSettings.phoneNumber}</span>
          </a>

          {/* WhatsApp Button */}
          <a
            href={siteSettings.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base shadow-lg shadow-emerald-950/50 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
          >
            <MessageSquare className="w-5 h-5 text-white" />
            <span>{isAr ? 'تواصل عبر الواتساب' : 'WhatsApp Us'}</span>
          </a>
        </div>

      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto w-full pt-6 border-t border-amber-800/40 text-center text-xs text-amber-400/70 font-medium flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-3 relative z-10">
        <p>{isAr ? 'جميع الحقوق محفوظة © محلات المدينة للأثاث المستعمل' : 'All Rights Reserved © Madinah Used Furniture'}</p>
      </footer>
    </div>
  );
};
