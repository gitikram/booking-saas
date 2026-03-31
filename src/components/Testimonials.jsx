import React, { useState, useEffect, useCallback } from 'react';
import { StarIcon } from './Icons';

const testimonials = [
  {
    name: 'Alexandra Rivera',
    role: 'General Manager',
    company: 'Velvet Horizon Resorts',
    avatar: 'AR',
    avatarGrad: 'from-[#7b39fc] to-[#ec4899]',
    rating: 5,
    quote: 'Datacore transformed how we manage our 12 properties. The AI-powered revenue management alone increased our RevPAR by 34% in the first quarter. The dashboard is incredibly intuitive.',
  },
  {
    name: 'Marcus Chen',
    role: 'Head of Operations',
    company: 'LuxeStay Hotels',
    avatar: 'MC',
    avatarGrad: 'from-[#06b6d4] to-[#7b39fc]',
    rating: 5,
    quote: 'We switched from a legacy system and the difference is night and day. Our booking conversion rate jumped 28% and the team actually enjoys using the platform. Best investment we\'ve made.',
  },
  {
    name: 'Sarah Johansson',
    role: 'CEO & Founder',
    company: 'Nordic Retreats Co.',
    avatar: 'SJ',
    avatarGrad: 'from-[#f59e0b] to-[#ef4444]',
    rating: 5,
    quote: 'The customer support is exceptional — our dedicated account manager feels like part of our team. The API integrations saved us months of development time.',
  },
  {
    name: 'David Okonkwo',
    role: 'Revenue Director',
    company: 'Sapphire Bay Collection',
    avatar: 'DO',
    avatarGrad: 'from-[#10b981] to-[#06b6d4]',
    rating: 5,
    quote: 'We run analytics reports that used to take hours — now they\'re instant. The channel manager keeps all 15 of our OTA connections perfectly synced. Zero overbookings since we started.',
  },
  {
    name: 'Emily Tanaka',
    role: 'Hospitality Director',
    company: 'Bloom & Branch Hotels',
    avatar: 'ET',
    avatarGrad: 'from-[#8b5cf6] to-[#d946ef]',
    rating: 5,
    quote: 'From a boutique property to a growing chain, Datacore scaled with us effortlessly. The guest CRM features helped us build meaningful relationships that drive repeat bookings.',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (isAnimating || index === active) return;
    setIsAnimating(true);
    setActive(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [active, isAnimating]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((active + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active, goTo]);

  return (
    <section id="testimonials" className="relative bg-[#08060e] py-24 md:py-32 px-6 md:px-[120px] overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#7b39fc]/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-cabin font-medium text-[13px] text-[#7b39fc] tracking-widest uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-instrument text-white text-4xl md:text-[56px] leading-[1.1] mb-5">
            Loved by hospitality{' '}
            <span style={{ fontStyle: 'italic' }}>leaders</span>
          </h2>
          <p className="font-inter text-white/50 text-[17px] max-w-[520px] mx-auto leading-relaxed">
            Join thousands of properties worldwide who trust Datacore to power their business.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-[720px] mx-auto">
          {/* Card */}
          <div className="relative min-h-[280px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-all duration-500 ease-out
                  ${i === active
                    ? 'opacity-100 translate-y-0 scale-100'
                    : i < active
                      ? 'opacity-0 -translate-y-6 scale-95 pointer-events-none'
                      : 'opacity-0 translate-y-6 scale-95 pointer-events-none'}`}
              >
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-8 md:p-10 text-center
                              backdrop-blur-sm">
                  {/* Stars */}
                  <div className="flex items-center justify-center gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <StarIcon key={si} />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="font-inter text-white/75 text-[16px] md:text-[18px] leading-relaxed mb-8 italic">
                    "{t.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex flex-col items-center gap-3">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.avatarGrad}
                                    flex items-center justify-center shadow-lg`}>
                      <span className="text-white font-manrope font-bold text-[14px]">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="font-manrope font-semibold text-white text-[15px]">{t.name}</p>
                      <p className="font-inter text-white/40 text-[13px]">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 cursor-pointer
                  ${i === active
                    ? 'w-8 h-2.5 bg-[#7b39fc]'
                    : 'w-2.5 h-2.5 bg-white/15 hover:bg-white/25'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <button
            onClick={() => goTo((active - 1 + testimonials.length) % testimonials.length)}
            className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 w-10 h-10 rounded-full
                       bg-white/[0.05] border border-white/[0.08] flex items-center justify-center
                       text-white/40 hover:text-white/70 hover:bg-white/[0.1] transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            onClick={() => goTo((active + 1) % testimonials.length)}
            className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 w-10 h-10 rounded-full
                       bg-white/[0.05] border border-white/[0.08] flex items-center justify-center
                       text-white/40 hover:text-white/70 hover:bg-white/[0.1] transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        {/* Logo bar */}
        <div className="mt-20 pt-12 border-t border-white/[0.06]">
          <p className="text-center font-inter text-white/20 text-[12px] uppercase tracking-[0.2em] mb-8">
            Trusted by leading hospitality brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {['Marriott', 'Hilton', 'Hyatt', 'Accor', 'IHG'].map((brand) => (
              <span key={brand} className="font-manrope font-bold text-white/[0.12] text-[22px] md:text-[26px] tracking-tight select-none">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
