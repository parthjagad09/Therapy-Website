'use client';

import { useState } from 'react';
import Button from './Button';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Office', href: '#office' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-19">

          <a href="/" className="text-2xl text-[#c4a7e7] font-bold">
            Dr. Maya Reynolds
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-[#c4a7e7] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button
              variant=""
              size="sm"
              href="#contact"
              className="border border-neutral-900 px-6 py-2 rounded-full hover:bg-neutral-900 hover:text-white transition-all duration-300 font-medium"
            >
              Book Appointment
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-full h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-3 text-gray-700 hover:text-[#c4a7e7]"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button
              variant=""
              size="sm"
              href="#contact"
              className="w-full mt-4 border border-neutral-900 py-3 rounded-full hover:bg-neutral-900 hover:text-white transition-all duration-300 font-medium text-center block"
            >
              Book Appointment
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}