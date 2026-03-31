import React, { useState } from 'react';
import { CheckIcon } from './Icons';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small properties getting started.',
    monthlyPrice: 29,
    yearlyPrice: 24,
    features: [
      'Up to 20 rooms',
      'Basic analytics dashboard',
      'Email support',
      '2 team members',
      'Standard booking widget',
      'Channel manager (2 channels)',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    description: 'For growing hotels that need advanced tools.',
    monthlyPrice: 79,
    yearlyPrice: 66,
    features: [
      'Up to 200 rooms',
      'Advanced analytics & reports',
      'Priority support (6h SLA)',
      '10 team members',
      'Custom booking engine',
      'Channel manager (unlimited)',
      'Revenue management AI',
      'Guest CRM & messaging',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For hotel chains and enterprise properties.',
    monthlyPrice: 199,
    yearlyPrice: 166,
    features: [
      'Unlimited rooms & properties',
      'Custom analytics & BI tools',
      'Dedicated account manager',
      'Unlimited team members',
      'White-label solution',
      'Advanced API access',
      'Revenue management AI',
      'SSO & advanced security',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const Pricing = () => {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative bg-[#0a0816] py-24 md:py-32 px-6 md:px-[120px]">
      {/* Glow effects */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#7b39fc]/[0.04] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-[#7b39fc]/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block font-cabin font-medium text-[13px] text-[#7b39fc] tracking-widest uppercase mb-4">
            Pricing
          </span>
          <h2 className="font-instrument text-white text-4xl md:text-[56px] leading-[1.1] mb-5">
            Simple, transparent{' '}
            <span style={{ fontStyle: 'italic' }}>pricing</span>
          </h2>
          <p className="font-inter text-white/50 text-[17px] max-w-[520px] mx-auto leading-relaxed mb-8">
            No hidden fees. No surprises. Choose the plan that works for your property.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className={`font-inter text-[14px] transition-colors ${!yearly ? 'text-white' : 'text-white/40'}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-[52px] h-[28px] rounded-full transition-colors duration-300 cursor-pointer
                ${yearly ? 'bg-[#7b39fc]' : 'bg-white/[0.12]'}`}
            >
              <div className={`absolute top-[3px] w-[22px] h-[22px] rounded-full bg-white transition-transform duration-300 shadow-md
                ${yearly ? 'translate-x-[27px]' : 'translate-x-[3px]'}`} />
            </button>
            <span className={`font-inter text-[14px] transition-colors ${yearly ? 'text-white' : 'text-white/40'}`}>
              Yearly
            </span>
            {yearly && (
              <span className="bg-emerald-500/15 text-emerald-400 text-[11px] font-inter font-medium px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-[1px] transition-all duration-300
                ${plan.popular
                  ? 'bg-gradient-to-b from-[#7b39fc]/60 via-[#7b39fc]/20 to-transparent md:scale-[1.03]'
                  : 'bg-white/[0.06]'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-[#7b39fc] text-white font-cabin font-medium text-[11px] px-4 py-1 rounded-full
                                   shadow-[0_4px_20px_rgba(123,57,252,0.5)]">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`rounded-2xl p-7 h-full
                ${plan.popular ? 'bg-[#100d1c]' : 'bg-[#0c0a14]'}`}>

                <h3 className="font-manrope font-semibold text-white text-[20px] mb-1">{plan.name}</h3>
                <p className="font-inter text-white/40 text-[13px] mb-6">{plan.description}</p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-manrope font-bold text-white text-[44px] leading-none">
                    ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="font-inter text-white/35 text-[14px]">/month</span>
                </div>

                <button
                  className={`w-full py-3 rounded-xl font-cabin font-medium text-[15px] transition-all duration-200 cursor-pointer mb-7
                    ${plan.popular
                      ? 'bg-[#7b39fc] text-white shadow-[0_6px_28px_rgba(123,57,252,0.4)] hover:bg-[#6a2ef0]'
                      : 'bg-white/[0.06] text-white border border-white/[0.08] hover:bg-white/[0.1]'}`}
                >
                  {plan.cta}
                </button>

                <div className="space-y-3">
                  <p className="font-inter text-white/25 text-[11px] uppercase tracking-wider font-medium">What's included</p>
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-[#7b39fc]/10 flex items-center justify-center shrink-0">
                        <CheckIcon />
                      </div>
                      <span className="font-inter text-white/60 text-[13px]">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
