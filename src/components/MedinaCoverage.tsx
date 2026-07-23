import React, { useState } from 'react';
import { MapPin, Navigation, CheckCircle2 } from 'lucide-react';
import { MEDINA_NEIGHBORHOODS, PHONE_NUMBER, WHATSAPP_URL } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

export const MedinaCoverage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>(
    lang === 'ar' ? 'حي العزيزية' : 'Al-Aziziyah District'
  );

  return (
    <section id="coverage" className="py-16 bg-gradient-to-b from-amber-50/40 via-amber-100/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300/60 mb-3">
            {t.coverage.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 leading-tight">
            {t.coverage.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-3">
            {t.coverage.subtitle}
          </p>
        </div>

        {/* Neighborhood Badges Interactive Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200/80 shadow-lg">
          <div className="flex items-center gap-2 mb-4 text-amber-950 font-extrabold text-sm sm:text-base">
            <MapPin className="w-5 h-5 text-amber-600 animate-bounce shrink-0" />
            <span>{t.coverage.labelSelect}</span>
          </div>

          <div className="flex flex-wrap gap-2.5 mb-8">
            {MEDINA_NEIGHBORHOODS.map((nh) => {
              const isSelected = selectedNeighborhood === nh.name;
              return (
                <button
                  key={nh.name}
                  onClick={() => setSelectedNeighborhood(nh.name)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-amber-600 text-white shadow-md scale-105'
                      : 'bg-amber-50 text-slate-700 hover:bg-amber-100/80 border border-amber-200/60'
                  }`}
                >
                  <Navigation className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-amber-200' : 'text-amber-600'}`} />
                  <span>{nh.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-amber-800 text-amber-100' : 'bg-amber-200/60 text-amber-900'}`}>
                    {nh.zone}
                  </span>
                </button>
              );
            })}
          </div>

          {/* District Status Card */}
          <div className="bg-gradient-to-r from-amber-900 via-amber-950 to-amber-900 text-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-amber-700">
            <div className="space-y-2 text-center md:text-start">
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-black px-3 py-1 rounded-full border border-emerald-500/40">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.coverage.statusBadge} {selectedNeighborhood}</span>
              </div>
              <h3 className="text-xl font-black text-amber-100">
                {t.coverage.statusTitle} {selectedNeighborhood}
              </h3>
              <p className="text-xs text-amber-200/80 font-medium max-w-xl">
                {t.coverage.statusDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-sm transition-colors text-center dir-ltr cursor-pointer"
              >
                {t.coverage.btnCallRep} ({selectedNeighborhood})
              </a>

              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(lang === 'ar' ? `مرحباً، أود معاينة أثاث بـ ${selectedNeighborhood}` : `Hello, I would like an inspection in ${selectedNeighborhood}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm transition-colors text-center cursor-pointer"
              >
                {t.coverage.btnWhatsAppRep}
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
