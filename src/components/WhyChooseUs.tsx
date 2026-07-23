import React from 'react';
import { Banknote, Truck, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { PHONE_NUMBER } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

export const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  const advantages = [
    {
      icon: Banknote,
      title: t.whyUs.card1Title,
      desc: t.whyUs.card1Desc,
      color: 'bg-emerald-500'
    },
    {
      icon: Truck,
      title: t.whyUs.card2Title,
      desc: t.whyUs.card2Desc,
      color: 'bg-amber-600'
    },
    {
      icon: ShieldCheck,
      title: t.whyUs.card3Title,
      desc: t.whyUs.card3Desc,
      color: 'bg-amber-800'
    },
    {
      icon: Clock,
      title: t.whyUs.card4Title,
      desc: t.whyUs.card4Desc,
      color: 'bg-amber-600'
    },
  ];

  return (
    <section id="why-us" className="py-16 bg-gradient-to-b from-amber-950 via-amber-900 to-amber-950 text-white relative overflow-hidden">
      
      {/* Decorative Blur BG */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-800/80 text-amber-200 font-extrabold text-xs sm:text-sm border border-amber-600/60 mb-3">
            {t.whyUs.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-100 leading-tight">
            {t.whyUs.title}
          </h2>
          <p className="text-sm sm:text-base text-amber-200/80 font-medium mt-3">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-amber-900/50 backdrop-blur-md rounded-2xl p-6 border border-amber-700/60 hover:border-amber-400 transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl ${item.color} text-white flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform shrink-0`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black text-amber-100 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-200/70 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-800/60 flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t.whyUs.guaranteeText}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra Bottom Trust Banner */}
        <div className="mt-12 bg-gradient-to-r from-amber-900/80 via-amber-800/80 to-amber-900/80 p-6 rounded-2xl border border-amber-600/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-start">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-amber-950 flex items-center justify-center shrink-0 font-black text-2xl">
              ★
            </div>
            <div>
              <h4 className="text-lg font-black text-white">
                {t.whyUs.bannerTitle}
              </h4>
              <p className="text-xs text-amber-200/80 font-medium">
                {t.whyUs.bannerSub}
              </p>
            </div>
          </div>

          <a
            href={`tel:${PHONE_NUMBER}`}
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-sm shadow-md transition-colors whitespace-nowrap dir-ltr cursor-pointer"
          >
            {t.whyUs.btnCall}
          </a>
        </div>

      </div>
    </section>
  );
};
