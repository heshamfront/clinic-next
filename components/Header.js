'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaBars, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'الرئيسية' },
    { href: '/about', label: 'عن المستشفى' },
    { href: '/services', label: 'الخدمات' },
    { href: '/doctors', label: 'الأطباء' },
    { href: '/blog', label: 'المدونة' },
    { href: '/contact', label: 'اتصل بنا' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-primary text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex gap-6">
              <a href="tel:+201234567890" className="flex items-center gap-2 hover:underline">
                <FaPhone className="text-sm" />
                <span>+20 123 456 7890</span>
              </a>
              <a href="mailto:info@hospital.com" className="flex items-center gap-2 hover:underline">
                <FaEnvelope className="text-sm" />
                <span>info@hospital.com</span>
              </a>
            </div>
            <div className="hidden md:block">
              <span>ساعات العمل: 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-gradient bg-gradient-to-r from-primary-600 to-medical-teal bg-clip-text text-transparent">
            مستشفى الصحة
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 items-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/appointment"
                className="bg-gradient-primary text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-primary-500/50 transition-all"
              >
                حجز موعد
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-primary-600 transition-colors block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/appointment"
                  className="bg-gradient-primary text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-primary-500/50 transition-all inline-block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  حجز موعد
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

