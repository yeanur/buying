import React, { useState } from 'react';
import { Phone, MessageSquare, ChevronDown, ChevronUp, X, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const FloatingButtons: React.FC = () => {
  const { dir, t, language } = useLanguage();
  const { siteSettings } = useData();
  const [isMinimized, setIsMinimized] = useState(false);

  const PHONE_NUMBER = siteSettings.phoneNumber || '0531218591';
  const WHATSAPP_URL = siteSettings.whatsappUrl || `https://wa.me/966${PHONE_NUMBER.replace(/^0/, '')}`;

  const isArabic = language === 'ar';

  return (
    <div className={`fixed bottom-6 ${dir === 'rtl' ? 'left-5' : 'right-5'} z-50 flex flex-col gap-3 items-center`}>
      
      {/* Minimized Trigger Pill - Ultra Transparent Frosted Glass Style */}
      {isMinimized ? (
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-white/40 hover:bg-white/60 text-amber-950 px-3 py-1.5 rounded-full shadow-[0_8px_25px_rgba(0,0,0,0.15)] border border-white/80 text-[11px] font-black flex items-center gap-1.5 backdrop-blur-xl backdrop-saturate-150 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group ring-1 ring-white/50"
          title={isArabic ? 'فتح وسائل التواصل' : 'Open Contact'}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 animate-pulse" />
          <span className="whitespace-nowrap tracking-tight drop-shadow-sm">{isArabic ? 'تواصل معنا' : 'Contact Us'}</span>
          <ChevronUp className="w-3.5 h-3.5 text-amber-800 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      ) : (
        /* Full Floating Stack */
        <div className="flex flex-col gap-3 items-center relative transition-all duration-300">
          
          {/* Small Minimize Button on Top - Ultra Transparent Glass Style */}
          <button
            onClick={() => setIsMinimized(true)}
            className="w-7 h-7 rounded-full bg-white/40 hover:bg-white/70 text-amber-950 flex items-center justify-center shadow-md border border-white/80 backdrop-blur-xl backdrop-saturate-150 transition-all hover:scale-110 active:scale-90 cursor-pointer mb-0.5"
            title={isArabic ? 'إخفاء / تصغير' : 'Minimize'}
          >
            <ChevronDown className="w-4 h-4 text-amber-900" />
          </button>

          {/* Call Button */}
          <a
            href={`tel:${PHONE_NUMBER}`}
            title="Call directly"
            className="w-14 h-14 rounded-2xl bg-[#4b3621] hover:bg-[#362717] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-amber-300/40 group relative cursor-pointer"
          >
            <Phone className="w-7 h-7 text-white animate-bounce" />
            <span className={`absolute ${dir === 'rtl' ? 'right-16' : 'left-16'} bg-amber-950 text-amber-100 text-xs font-black px-3 py-1.5 rounded-xl shadow-lg border border-amber-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
              {t.floating.callTooltip}
            </span>
          </a>

          {/* WhatsApp Button with Badge 1 */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp chat"
            className="w-14 h-14 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/60 relative group cursor-pointer"
          >
            {/* Red notification badge */}
            <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
              1
            </span>
            <MessageSquare className="w-7 h-7 text-white fill-white/20" />
            <span className={`absolute ${dir === 'rtl' ? 'right-16' : 'left-16'} bg-emerald-950 text-emerald-100 text-xs font-black px-3 py-1.5 rounded-xl shadow-lg border border-emerald-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
              {t.floating.waTooltip}
            </span>
          </a>

        </div>
      )}

    </div>
  );
};


