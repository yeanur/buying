import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const { siteSettings, faqs: dataFaqs } = useData();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const faqList = dataFaqs && dataFaqs.length > 0 ? dataFaqs : t.faq.items;

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  return (
    <section id="faq" className="py-16 bg-amber-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300/60 mb-3">
            {t.faq.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 leading-tight">
            {t.faq.title}
          </h2>
          <p className="text-sm text-slate-600 font-medium mt-2">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border-2 border-amber-200/80 shadow-xs overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 text-start font-extrabold text-amber-950 text-base sm:text-lg flex items-center justify-between gap-4 cursor-pointer hover:bg-amber-50/50 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-slate-700 text-sm font-medium leading-relaxed border-t border-amber-100 bg-amber-50/20 space-y-2">
                    {faq.answer.split(/\n+/).map((para, pIdx) => (
                      <p key={pIdx} className="whitespace-pre-line">{para.trim()}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Contact CTA */}
        <div className="mt-10 bg-amber-900 text-white p-6 rounded-2xl text-center space-y-3">
          <h3 className="text-lg font-black">{t.faq.moreQuestions}</h3>
          <p className="text-xs text-amber-200 font-medium">
            {t.faq.moreQuestionsSub}
          </p>
          <div className="pt-2">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-black text-sm transition-colors dir-ltr cursor-pointer"
            >
              <Phone className="w-4 h-4 text-amber-950" />
              <span>{t.faq.btnCallHelp}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
