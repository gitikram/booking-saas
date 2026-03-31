import React, { useState } from 'react';

const faqData = [
  {
    question: 'How long does it take to set up Datacore?',
    answer: 'Most properties are fully onboarded within 48 hours. Our dedicated onboarding team handles data migration from your existing system, configures your channels, and provides hands-on training for your staff — all at no extra cost.',
  },
  {
    question: 'Can I integrate Datacore with my existing PMS?',
    answer: 'Absolutely. Datacore integrates with 50+ popular PMS platforms including Opera, Mews, Cloudbeds, and more. Our open API also allows custom integrations. If your PMS isn\'t listed, our engineering team will build the integration for you.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes! We offer a 14-day free trial on all plans with full feature access — no credit card required. You\'ll also get a complimentary strategy session with our hospitality consultants to maximize your trial experience.',
  },
  {
    question: 'How does the AI revenue management work?',
    answer: 'Our AI engine analyzes historical booking data, market demand, competitor pricing, local events, and seasonal trends to automatically optimize your room rates in real-time. On average, properties see a 20-35% increase in RevPAR within the first quarter.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter plans include email support with 24h response time. Professional plans get priority support with a 6-hour SLA and live chat. Enterprise customers receive a dedicated account manager, phone support, and a 1-hour SLA for critical issues.',
  },
  {
    question: 'Can I switch plans or cancel anytime?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle. There are no long-term contracts — you can cancel anytime with 30 days notice. We also offer a 30-day money-back guarantee.',
  },
];

const FAQItem = ({ item, isOpen, onToggle }) => (
  <div
    className={`border rounded-xl transition-all duration-300
      ${isOpen ? 'border-[#7b39fc]/30 bg-white/[0.03]' : 'border-white/[0.06] bg-transparent hover:bg-white/[0.02]'}`}
  >
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between text-left px-6 py-5 cursor-pointer"
    >
      <span className="font-manrope font-semibold text-white text-[15px] md:text-[16px] pr-4">
        {item.question}
      </span>
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300
        ${isOpen ? 'bg-[#7b39fc] rotate-45' : 'bg-white/[0.06]'}`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </div>
    </button>
    <div
      className={`overflow-hidden transition-all duration-300 ease-out
        ${isOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}
    >
      <p className="px-6 pb-5 font-inter text-white/50 text-[14px] leading-relaxed">
        {item.answer}
      </p>
    </div>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative bg-[#0a0816] py-24 md:py-32 px-6 md:px-[120px]">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#7b39fc]/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[800px] mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block font-cabin font-medium text-[13px] text-[#7b39fc] tracking-widest uppercase mb-4">
            FAQ
          </span>
          <h2 className="font-instrument text-white text-4xl md:text-[56px] leading-[1.1] mb-5">
            Frequently asked{' '}
            <span style={{ fontStyle: 'italic' }}>questions</span>
          </h2>
          <p className="font-inter text-white/50 text-[17px] max-w-[480px] mx-auto leading-relaxed">
            Everything you need to know about Datacore. Can't find what you're looking for? Reach out to our team.
          </p>
        </div>

        <div className="space-y-3">
          {faqData.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="font-inter text-white/40 text-[14px] mb-4">Still have questions?</p>
          <button className="font-cabin font-medium text-[15px] text-white bg-[#7b39fc] rounded-xl
                           px-6 py-3 hover:bg-[#6a2ef0] transition-colors shadow-[0_6px_28px_rgba(123,57,252,0.35)]
                           cursor-pointer">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
