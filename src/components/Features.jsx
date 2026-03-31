import React from 'react';
import { ZapIcon, ShieldIcon, BarChartIcon, GlobeIcon, LayersIcon, HeartIcon } from './Icons';

const features = [
  {
    icon: <ZapIcon />,
    title: 'Lightning Fast Booking',
    description: 'Book rooms in seconds with our AI-powered instant reservation engine. No more waiting, no more friction.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Enterprise-Grade Security',
    description: 'Bank-level encryption and SOC 2 compliance ensure your data and transactions are always protected.',
  },
  {
    icon: <BarChartIcon />,
    title: 'Advanced Analytics',
    description: 'Deep insights into occupancy rates, revenue trends, and guest behavior with real-time dashboards.',
  },
  {
    icon: <GlobeIcon />,
    title: 'Global Distribution',
    description: 'Reach millions of travelers through 200+ integrated booking channels and OTA partnerships worldwide.',
  },
  {
    icon: <LayersIcon />,
    title: 'Smart Integrations',
    description: 'Seamlessly connect with your existing PMS, CRM, and payment systems through our open API platform.',
  },
  {
    icon: <HeartIcon />,
    title: '24/7 Concierge Support',
    description: 'Dedicated account managers and round-the-clock support to ensure you and your guests are always taken care of.',
  },
];

const Features = () => (
  <section id="features" className="relative bg-[#08060e] py-24 md:py-32 px-6 md:px-[120px]">
    {/* Subtle glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#7b39fc]/[0.05] rounded-full blur-[120px] pointer-events-none" />

    <div className="relative z-10 max-w-[1200px] mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <span className="inline-block font-cabin font-medium text-[13px] text-[#7b39fc] tracking-widest uppercase mb-4">
          Features
        </span>
        <h2 className="font-instrument text-white text-4xl md:text-[56px] leading-[1.1] mb-5">
          Everything you need to{' '}
          <span style={{ fontStyle: 'italic' }}>scale</span>
        </h2>
        <p className="font-inter text-white/50 text-[17px] max-w-[560px] mx-auto leading-relaxed">
          Powerful tools designed for modern hospitality businesses. From booking to checkout, we've got you covered.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group relative bg-white/[0.02] border border-white/[0.06] rounded-2xl p-7
                       hover:bg-white/[0.04] hover:border-[#7b39fc]/30
                       transition-all duration-300 cursor-default"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-[#7b39fc]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-[#7b39fc]/10 border border-[#7b39fc]/20
                            flex items-center justify-center text-[#a78bfa] mb-5
                            group-hover:bg-[#7b39fc]/15 group-hover:border-[#7b39fc]/30
                            transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="font-manrope font-semibold text-white text-[18px] mb-2.5">
                {feature.title}
              </h3>
              <p className="font-inter text-white/40 text-[14px] leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
