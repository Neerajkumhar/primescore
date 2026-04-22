import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Our Story', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className="fixed top-0 w-full z-[100] transition-all duration-300"
      style={{
        background: scrolled || isMobileMenuOpen ? 'rgba(28,42,120,0.98)' : 'rgba(28,42,120,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: '#4ADE80' }}>
              <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
                <path d="M9 2L15 6V12L9 16L3 12V6L9 2Z" fill="#1c2a78" />
              </svg>
            </div>
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">Primescore</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-blue-100 hover:text-white transition-all text-sm font-semibold tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <button
              className="hidden sm:block text-xs md:text-sm font-bold text-white border border-white/20 rounded-full px-6 py-2.5 hover:bg-white/10 transition-all"
            >
              Talk to an Expert
            </button>
            <button
              className="text-xs md:text-sm font-bold rounded-full px-6 py-2.5 transition-all shadow-lg hover:scale-105 active:scale-95"
              style={{ background: '#4ADE80', color: '#1c2a78' }}
            >
              Get Started
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-white p-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#1c2a78] border-t border-white/10 animate-in fade-in slide-in-from-top duration-300">
          <div className="px-4 py-8 space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-xl font-bold text-blue-50 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6 border-t border-white/10">
              <button className="w-full text-center py-4 bg-white/5 rounded-2xl text-white font-bold mb-4">
                Talk to an Expert
              </button>
              <button 
                className="w-full text-center py-4 rounded-2xl font-black"
                style={{ background: '#4ADE80', color: '#1c2a78' }}
              >
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
