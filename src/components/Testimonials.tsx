import React, { useState, useEffect, useCallback } from 'react';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();
  const { testimonials: dataTestimonials } = useData();

  const reviews = dataTestimonials && dataTestimonials.length > 0 ? dataTestimonials : t.testimonials.list;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Safeguard activeIndex if testimonials length changes dynamically
  useEffect(() => {
    if (activeIndex >= reviews.length) {
      setActiveIndex(0);
    }
  }, [reviews.length, activeIndex]);

  const nextSlide = useCallback(() => {
    if (reviews.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prevSlide = useCallback(() => {
    if (reviews.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  // Auto-slide effect every 4 seconds (4000ms), paused on hover
  useEffect(() => {
    if (isPaused || reviews.length <= 1) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, reviews.length, nextSlide]);

  if (!reviews || reviews.length === 0) return null;

  const currentReview = reviews[activeIndex] || reviews[0];
  const ratingCount = typeof currentReview.rating === 'number' && currentReview.rating > 0 ? Math.min(5, Math.max(1, currentReview.rating)) : 5;

  return (
    <section className="py-16 bg-white border-b border-amber-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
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

        {/* Auto-Sliding Testimonial Banner Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="bg-gradient-to-br from-[#482838] via-[#3d212f] to-[#2a1620] text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative border-2 border-amber-500/20 overflow-hidden transition-all duration-500"
        >
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center">
            
            {/* Orange Quote Icon Badge */}
            <div className="w-12 h-12 bg-gradient-to-tr from-[#e05e26] to-[#f97316] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-950/40">
              <Quote className="w-6 h-6 text-white fill-white" />
            </div>

            {/* Testimonial Quote Text */}
            <div className="min-h-[100px] flex items-center justify-center max-w-3xl">
              <p className="text-lg sm:text-2xl font-bold leading-relaxed text-amber-50 italic transition-all duration-300">
                "{currentReview.comment}"
              </p>
            </div>

            {/* Author Profile */}
            <div className="flex flex-col items-center gap-2 mt-6 pt-6 border-t border-white/10 w-full max-w-md">
              <img
                src={currentReview.avatarUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'}
                alt={currentReview.name}
                className="w-14 h-14 rounded-full border-2 border-amber-400 object-cover shadow-md"
                referrerPolicy="no-referrer"
              />
              <h4 className="font-extrabold text-base sm:text-lg text-amber-200">
                {currentReview.name}
              </h4>

              <div className="flex items-center gap-3 flex-wrap justify-center">
                {/* Star Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(ratingCount)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <span className="text-white/30 text-xs">•</span>

                {/* District / City */}
                <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{currentReview.district || 'المدينة المنورة'}</span>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between w-full max-w-xl mt-8 pt-2">
              <button
                onClick={prevSlide}
                className="p-2.5 rounded-full bg-white/10 hover:bg-amber-500 hover:text-amber-950 text-white transition-all duration-200 cursor-pointer shadow-md"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5 dir-rtl:rotate-180" />
              </button>

              {/* Slide Indicators / Dots */}
              <div className="flex items-center gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-amber-400 shadow-sm shadow-amber-400/50'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-2.5 rounded-full bg-white/10 hover:bg-amber-500 hover:text-amber-950 text-white transition-all duration-200 cursor-pointer shadow-md"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5 dir-rtl:rotate-180" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
