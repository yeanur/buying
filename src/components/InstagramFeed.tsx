import React, { useState } from 'react';
import { Quote, Star, ThumbsUp, Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export const InstagramFeed: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const { siteSettings, instagramPosts, testimonials } = useData();

  const PHONE_NUMBER = siteSettings.phoneNumber;
  const WHATSAPP_URL = siteSettings.whatsappUrl;

  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  const activeTestimonial = testimonials[activeTestimonialIndex] || {
    name: 'Amjad',
    comment: 'Clear pricing, good appraisal and classy service.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    district: 'sanfrt'
  };


  return (
    <section className="bg-amber-50/30 border-y border-amber-200/60">
      
      {/* Top Dark Plum Testimonial Banner matching user's image */}
      <div className="bg-[#482838] text-white py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Orange Accent Quote Box */}
          <div className="w-10 h-10 bg-[#e05e26] rounded-md flex items-center justify-center mb-6 shadow-md">
            <Quote className="w-5 h-5 text-white fill-white" />
          </div>

          {/* Main Testimonial Statement */}
          <p className="text-base sm:text-xl lg:text-2xl font-bold leading-relaxed max-w-3xl mb-6 text-slate-100 tracking-wide">
            {activeTestimonial.comment}
          </p>

          {/* User Profile */}
          <div className="flex flex-col items-center gap-1.5 mb-4">
            <img
              src={activeTestimonial.avatarUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'}
              alt={activeTestimonial.name}
              className="w-12 h-12 rounded-full border-2 border-amber-400 object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
            <span className="font-bold text-sm text-amber-200">{activeTestimonial.name}</span>
            <div className="flex items-center gap-1 text-amber-400 text-xs">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-amber-300/80 font-mono text-[11px] ms-1">{activeTestimonial.district || 'sanfrt'}</span>
            </div>
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2 mt-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonialIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeTestimonialIndex ? 'w-8 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Testimonial ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>

      {/* Instagram Post Preview Widget */}
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6">
        
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden">
          
          {/* Instagram Account Header */}
          <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              
              {/* Thumbs Up / Logo Avatar */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-blue-600 via-blue-500 to-sky-400 text-white flex items-center justify-center shadow-md shrink-0">
                <ThumbsUp className="w-7 h-7 fill-white/20 text-white" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 font-mono">
                    {siteSettings.instagramHandle || 'buysfurniture'}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold">
                    {isAr ? 'حساب رسمي' : 'Official'}
                  </span>
                </div>

                {/* Account Bio */}
                <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
                  {isAr
                    ? `شراء الاثاث المستعمل بالمدينة المنورة ${PHONE_NUMBER} نشتري بأفضل سعر`
                    : `Buying Used Furniture in Medina ${PHONE_NUMBER} at Best Price`}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold mt-1">
                  <span>{siteSettings.instagramFollowers || '2,644'} {isAr ? 'متابع' : 'followers'}</span>
                  <span>•</span>
                  <span>{instagramPosts.length || siteSettings.instagramPostsCount || '878'} {isAr ? 'منشور' : 'posts'}</span>
                </div>
              </div>

            </div>

            {/* Instagram Logo Icon Link */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform shrink-0"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* 6 Grid Instagram Photos */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1 bg-slate-100">
            {instagramPosts.map((post) => (
              <a
                key={post.id}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square bg-slate-200 overflow-hidden block"
              >
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-white text-center gap-2">
                  <span className="text-xs sm:text-sm font-bold line-clamp-2 px-2">
                    {post.title}
                  </span>
                  
                  <div className="flex items-center gap-4 text-xs font-bold pt-1">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4 fill-white text-white" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4 fill-white text-white" />
                      {post.comments}
                    </span>
                  </div>

                  <span className="mt-2 text-[11px] font-extrabold px-3 py-1 rounded-full bg-amber-500 text-amber-950 flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" />
                    <span>{isAr ? 'اطلب تسعيرة كاش' : 'Get Cash Offer'}</span>
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>

      </div>

    </section>
  );
};
