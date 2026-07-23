import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const FloatingButtons: React.FC = () => {
  const { dir, t } = useLanguage();
  const { siteSettings } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;


  return (
    <div className={`fixed bottom-6 ${dir === 'rtl' ? 'left-5' : 'right-5'} z-50 flex flex-col gap-3.5 items-center`}>
      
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
  );
};
