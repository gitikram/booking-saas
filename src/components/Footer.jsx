import React from 'react';
import { LogoSVG, TwitterIcon, GithubIcon, LinkedinIcon } from './Icons';

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Documentation', 'API Reference'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Partners', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help Center', 'Community', 'Webinars', 'Case Studies', 'Templates', 'Status Page'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'],
  },
];

const Footer = () => (
  <footer className="relative bg-[#08060e] border-t border-white/[0.06]">
    {/* CTA Banner */}
    <div className="px-6 md:px-[120px] py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7b39fc]/20 via-[#0c0a14] to-[#7b39fc]/10
                        border border-[#7b39fc]/20 p-10 md:p-16 text-center">
          {/* Glow spots */}
          <div className="absolute top-0 left-1/4 w-[300px] h-[200px] bg-[#7b39fc]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[250px] h-[150px] bg-[#7b39fc]/8 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="font-instrument text-white text-3xl md:text-[48px] leading-[1.1] mb-4">
              Ready to transform your{' '}
              <span style={{ fontStyle: 'italic' }}>business</span>?
            </h2>
            <p className="font-inter text-white/50 text-[16px] max-w-[480px] mx-auto leading-relaxed mb-8">
              Join 2,000+ properties already using Datacore. Start your free trial today — no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="font-cabin font-medium text-[16px] text-white bg-[#7b39fc] rounded-xl
                               px-8 py-3.5 hover:bg-[#6a2ef0] transition-colors
                               shadow-[0_6px_28px_rgba(123,57,252,0.4)] cursor-pointer">
                Start Free Trial
              </button>
              <button className="font-cabin font-medium text-[16px] text-white/80 bg-white/[0.06] border border-white/[0.1]
                               rounded-xl px-8 py-3.5 hover:bg-white/[0.1] transition-colors cursor-pointer">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Footer Links */}
    <div className="px-6 md:px-[120px] pb-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-8 pb-12 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <LogoSVG color="#7b39fc" />
              <span className="font-manrope font-semibold text-white text-[18px] tracking-tight">Datacore</span>
            </div>
            <p className="font-inter text-white/35 text-[13px] leading-relaxed mb-6 max-w-[260px]">
              The modern hospitality platform for hotels, resorts, and vacation rentals. Powered by AI.
            </p>
            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3.5 py-2.5
                         font-inter text-[13px] text-white placeholder-white/25
                         focus:outline-none focus:border-[#7b39fc]/50 transition-colors"
              />
              <button className="bg-[#7b39fc] text-white font-cabin font-medium text-[13px] rounded-lg px-4 py-2.5
                               hover:bg-[#6a2ef0] transition-colors cursor-pointer shrink-0">
                Subscribe
              </button>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-manrope font-semibold text-white/60 text-[13px] uppercase tracking-wider mb-4">
                {group.title}
              </h4>
              <div className="space-y-2.5">
                {group.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block font-inter text-white/30 text-[13px] hover:text-white/60 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <p className="font-inter text-white/20 text-[12px]">
            © 2026 Datacore, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/20 hover:text-white/50 transition-colors" aria-label="Twitter">
              <TwitterIcon />
            </a>
            <a href="#" className="text-white/20 hover:text-white/50 transition-colors" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href="#" className="text-white/20 hover:text-white/50 transition-colors" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
