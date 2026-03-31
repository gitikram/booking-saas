import React, { useState } from 'react';
import { LogoSVG, ChevronDown, MenuIcon, CloseIcon } from './Icons';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', hasDropdown: false },
    { label: 'Services', hasDropdown: true },
    { label: 'Reviews', hasDropdown: false },
    { label: 'Contact us', hasDropdown: false },
  ];

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between
                      px-6 md:px-[120px] py-[16px]">
        <div className="flex items-center gap-2 cursor-pointer select-none">
          <LogoSVG />
          <span className="font-manrope font-semibold text-white text-[17px] tracking-tight">Datacore</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button key={link.label}
              className="flex items-center gap-1 font-manrope font-medium text-[14px] text-white
                         hover:opacity-80 transition-opacity duration-200 cursor-pointer">
              {link.label}
              {link.hasDropdown && <ChevronDown />}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className="font-manrope font-semibold text-[14px] text-[#171717]
                       bg-white border border-[#d4d4d4] rounded-[8px]
                       px-4 py-2 hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
            Sign In
          </button>
          <button className="font-manrope font-semibold text-[14px] text-[#fafafa]
                       bg-[#7b39fc] rounded-[8px] px-4 py-2
                       shadow-[0_4px_24px_rgba(123,57,252,0.35)]
                       hover:bg-[#6a2ef0] transition-colors duration-200 cursor-pointer">
            Get Started
          </button>
        </div>

        <button className="md:hidden text-white cursor-pointer"
          onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <MenuIcon />
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-10 animate-fade-in">
          <button className="absolute top-5 right-6 text-white cursor-pointer"
            onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </button>
          {navLinks.map((link) => (
            <button key={link.label}
              className="flex items-center gap-2 font-manrope font-medium text-2xl text-white
                         hover:opacity-70 transition-opacity cursor-pointer"
              onClick={() => setMenuOpen(false)}>
              {link.label}
              {link.hasDropdown && <ChevronDown />}
            </button>
          ))}
          <div className="flex flex-col items-center gap-4 mt-4 w-full px-10">
            <button className="w-full font-manrope font-semibold text-[15px] text-[#171717]
                         bg-white border border-[#d4d4d4] rounded-[8px] py-3
                         hover:bg-gray-100 transition-colors" onClick={() => setMenuOpen(false)}>
              Sign In
            </button>
            <button className="w-full font-manrope font-semibold text-[15px] text-white
                         bg-[#7b39fc] rounded-[8px] py-3
                         shadow-[0_4px_24px_rgba(123,57,252,0.35)]
                         hover:bg-[#6a2ef0] transition-colors" onClick={() => setMenuOpen(false)}>
              Get Started
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
