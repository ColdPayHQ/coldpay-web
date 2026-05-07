'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const links: [string, string][] = [
  ['How it works', '#how'],
  ['Integrate', '#integrate'],
  ["Don't trust, verify", '#trust'],
  ['FAQ', '#faq'],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? 'bg-[#0B1220] border-b border-[#2A3554]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-1.5" onClick={() => setMenuOpen(false)}>
          <span
            className="font-serif font-bold text-xl text-[#E8ECF5]"
            style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
          >
            ColdPay
          </span>
          <span className="w-2 h-2 rounded-full bg-[#F7931A] inline-block" />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-[#B7C0D4] hover:text-[#E8ECF5] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#B7C0D4] hover:text-[#E8ECF5] transition-colors p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#0B1220] border-t border-[#2A3554] px-6 py-4 flex flex-col gap-5">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-[#B7C0D4] hover:text-[#E8ECF5] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
