'use client';
import { useState, useEffect } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[#0B1220] border-b border-[#2A3554]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-1.5">
          <span
            className="font-serif font-bold text-xl text-[#E8ECF5]"
            style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
          >
            ColdPay
          </span>
          <span className="w-2 h-2 rounded-full bg-[#F7931A] inline-block" />
        </a>
        <div className="hidden md:flex items-center gap-8">
          {[
            ['How it works', '#how'],
            ['Integrate', '#integrate'],
            ['Trust', '#trust'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-[#B7C0D4] hover:text-[#E8ECF5] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-semibold bg-[#F7931A] text-[#0B1220] px-4 py-2 rounded-md hover:bg-[#e8841a] transition-colors"
          >
            Talk to us
          </a>
        </div>
        {/* Mobile CTA */}
        <a
          href="#contact"
          className="md:hidden text-sm font-semibold bg-[#F7931A] text-[#0B1220] px-4 py-2 rounded-md"
        >
          Talk to us
        </a>
      </div>
    </nav>
  );
}
