import React from 'react';
import { PhoneCall, SearchCheck, Banknote, Truck, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const StepByStepProcess: React.FC = () => {
  const { lang, t } = useLanguage();

  const stepsList = [
    {
      number: '01',
      title: t.steps.step1Title,
      desc: t.steps.step1Desc,
      icon: PhoneCall
    },
    {
      number: '02',
      title: t.steps.step2Title,
      desc: t.steps.step2Desc,
      icon: SearchCheck
    },
    {
      number: '03',
      title: t.steps.step3Title,
      desc: t.steps.step3Desc,
      icon: Banknote
    },
    {
      number: '04',
      title: t.steps.step4Title,
      desc: t.steps.step4Desc,
      icon: Truck
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300/60 mb-3">
            {t.steps.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 leading-tight">
            {t.steps.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-3">
            {t.steps.subtitle}
          </p>
        </div>

        {/* 4 Steps Grid with Directional Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {stepsList.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-gradient-to-b from-amber-50/60 to-white rounded-3xl p-6 border-2 border-amber-200/80 shadow-sm relative flex flex-col justify-between group hover:border-amber-500 hover:shadow-md transition-all duration-300"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-black text-lg shadow-md group-hover:scale-110 transition-transform shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-black text-2xl text-amber-300/80 tracking-widest">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-amber-950 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-amber-200/60 flex items-center gap-1 text-xs font-bold text-amber-700">
                  <span>{lang === 'ar' ? `الخطوة ${step.number}` : `Step ${step.number}`}</span>
                  {lang === 'ar' ? (
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
