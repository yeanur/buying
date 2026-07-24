import React, { useState } from 'react';
import { Phone, MessageSquare, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { MEDINA_NEIGHBORHOODS } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { siteSettings } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    district: lang === 'ar' ? 'حي العزيزية' : 'Al-Aziziyah District',
    items: '',
  });


  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const isAr = lang === 'ar';
    const message = isAr
      ? `طلب معاينة وتثمين أثاث مستعمل:%0A` +
        `- *الاسم:* ${formData.name}%0A` +
        `- *رقم الجوال:* ${formData.phone}%0A` +
        `- *الحي بالمدينة:* ${formData.district}%0A` +
        `- *الأثاث المعروض:* ${formData.items}`
      : `Inspection and valuation request:%0A` +
        `- *Name:* ${formData.name}%0A` +
        `- *Phone:* ${formData.phone}%0A` +
        `- *District:* ${formData.district}%0A` +
        `- *Items:* ${formData.items}`;

    window.open(`${WHATSAPP_URL}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 bg-white border-t border-amber-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-amber-50/40 p-6 sm:p-8 rounded-3xl border-2 border-amber-200/80 shadow-md">
            
            <div className="mb-6">
              <span className="text-xs font-black text-amber-700 uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                {t.contact.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-amber-950 mt-2">
                {t.contact.title}
              </h2>
              <p className="text-sm text-slate-600 font-medium mt-1">
                {t.contact.subtitle}
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-300 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-black text-emerald-900">{t.contact.successTitle}</h3>
                <p className="text-sm text-emerald-800 font-medium">
                  {t.contact.successDesc}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm cursor-pointer"
                >
                  {t.contact.btnNewRequest}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-sm font-extrabold text-amber-950 mb-1.5">
                    {t.contact.labelName}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full p-3.5 rounded-xl border border-amber-200 bg-white text-sm font-bold focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-extrabold text-amber-950 mb-1.5">
                      {t.contact.labelPhone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="05xxxxxxxx"
                      className="w-full p-3.5 rounded-xl border border-amber-200 bg-white text-sm font-bold focus:outline-none focus:border-amber-600 dir-ltr text-start"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-amber-950 mb-1.5">
                      {t.contact.labelDistrict}
                    </label>
                    <select
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-amber-200 bg-white text-sm font-bold focus:outline-none focus:border-amber-600"
                    >
                      {MEDINA_NEIGHBORHOODS.map((nh) => (
                        <option key={nh.name} value={nh.name}>
                          {nh.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-extrabold text-amber-950 mb-1.5">
                    {t.contact.labelItems}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.items}
                    onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                    placeholder={t.contact.itemsPlaceholder}
                    className="w-full p-3.5 rounded-xl border border-amber-200 bg-white text-sm font-medium focus:outline-none focus:border-amber-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-base shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-5 h-5 text-white" />
                  <span>{t.contact.btnSubmit}</span>
                </button>

              </form>
            )}

          </div>

          {/* Contact Details & Map Side */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-amber-950 text-white p-6 sm:p-8 rounded-3xl border border-amber-800 space-y-6 shadow-xl">
              
              <h3 className="text-2xl font-black text-amber-100 border-b border-amber-800 pb-4">
                {t.contact.directTitle}
              </h3>

              <div className="space-y-4">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-amber-900/60 hover:bg-amber-900 border border-amber-700/60 transition-colors group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 font-bold">
                    <Phone className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <span className="text-xs text-amber-300 font-bold block">{t.contact.directPhone}</span>
                    <span className="text-xl font-extrabold text-white dir-ltr block group-hover:text-amber-300">
                      {PHONE_NUMBER}
                    </span>
                  </div>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-800/80 transition-colors group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
                    <MessageSquare className="w-6 h-6 fill-white/20" />
                  </div>
                  <div>
                    <span className="text-xs text-emerald-300 font-bold block">{t.contact.directWhatsApp}</span>
                    <span className="text-base font-extrabold text-white group-hover:text-emerald-300">
                      {lang === 'ar' ? 'اضغط للمراسلة الفورية' : 'Click to chat on WhatsApp'}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-amber-900/30 border border-amber-800/40">
                  <div className="w-12 h-12 rounded-xl bg-amber-800/80 text-amber-300 flex items-center justify-center shrink-0 font-bold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-amber-300 font-bold block">{t.contact.directLocation}</span>
                    <span className="text-sm font-extrabold text-amber-100">
                      {t.contact.directLocationSub}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-amber-900/30 border border-amber-800/40">
                  <div className="w-12 h-12 rounded-xl bg-amber-800/80 text-amber-300 flex items-center justify-center shrink-0 font-bold">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-amber-300 font-bold block">{t.contact.directHours}</span>
                    <span className="text-sm font-extrabold text-amber-100">
                      {t.contact.directHoursSub}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Embedded Google Map Frame */}
            <div className="rounded-3xl overflow-hidden border-2 border-amber-200 shadow-md h-64 relative bg-slate-100 flex flex-col">
              <iframe
                title="Google Maps Location Haraj Medina"
                src="https://maps.google.com/maps?q=%D8%AD%D8%B1%D8%A7%D8%AC%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9%20%D8%B7%D8%B1%D9%8A%D9%82%20%D8%B9%D8%AB%D9%85%D8%A7%D9%86%20%D8%A8%D9%86%20%D8%B9%D9%81%D8%A7%D9%86&t=m&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=%D8%AD%D8%B1%D8%A7%D8%AC+%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9+%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9+%D8%B7%D8%B1%D9%8A%D9%82+%D8%B9%D8%AB%D9%85%D8%A7%D9%86+%D8%A8%D9%86+%D8%B9%D9%81%D8%A7%D9%86"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold py-2 px-4 text-center flex items-center justify-center gap-1.5 transition-colors border-t border-amber-700/50"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === 'ar' ? 'افتح الموقع مباشرة في خرائط جوجل' : 'Open Location in Google Maps'}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
