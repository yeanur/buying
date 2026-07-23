import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  const { testimonials: dataTestimonials } = useData();

  const reviews = dataTestimonials && dataTestimonials.length > 0 ? dataTestimonials : t.testimonials.list;

  return (
    <section className="py-16 bg-white border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300/60 mb-3">
            {t.testimonials.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-amber-950 leading-tight">
            {t.testimonials.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-3">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => {
            const ratingCount = typeof review.rating === 'number' && Number.isInteger(review.rating) && review.rating > 0 ? Math.min(5, review.rating) : 5;
            return (
              <div
                key={review.id}
                className="bg-amber-50/40 rounded-3xl p-6 border-2 border-amber-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative group"
              >
                <div>
                  <Quote className="w-10 h-10 text-amber-300/60 mb-2" />
                  
                  {/* Star rating */}
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {[...Array(ratingCount)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 font-semibold leading-relaxed mb-6 italic">
                    "{review.comment}"
                  </p>
                </div>

                {/* Author info */}
                <div className="flex items-center gap-3 pt-4 border-t border-amber-200/60">
                  <img
                    src={review.avatarUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-extrabold text-amber-950 text-base">
                      {review.name}
                    </h4>
                    <p className="text-xs text-amber-700 font-extrabold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{review.district || 'المدينة المنورة'}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
