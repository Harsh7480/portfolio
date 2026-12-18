"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ];

  const handleNavClick = (e, href, isMobile = false) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/' + href);
      }
      if (isMobile) toggleMenu();
    } else if (isMobile) {
      toggleMenu();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none animate-slide-down">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto px-4 sm:px-5 py-2 rounded-2xl transition-all duration-300 flex items-center justify-between ${
          isScrolled
            ? 'bg-zinc-950/90 backdrop-blur-xl shadow-lg shadow-black/30 border border-zinc-800'
            : 'bg-zinc-950/70 backdrop-blur-md border border-zinc-800/70'
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img
            src="/HARSH.png"
            alt="Harsh Jaiswal"
            className="w-28 h-10 object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Center Nav Pills */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-zinc-900/90 border border-zinc-800">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : !link.href.startsWith('#') && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href.startsWith('#') ? `/${link.href}` : link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <a
            href="/Harsh_Jaiswal.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 bg-white text-zinc-950 px-3.5 py-2 rounded-xl text-xs font-semibold hover:bg-zinc-200 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <button
            className="lg:hidden p-2 rounded-xl bg-zinc-900 text-zinc-300 border border-zinc-800"
            onClick={toggleMenu}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 shadow-xl px-4 py-4 space-y-1 text-sm font-medium animate-slide-down">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : !link.href.startsWith('#') && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href.startsWith('#') ? `/${link.href}` : link.href}
                className={`block px-3 py-2.5 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-400 hover:bg-zinc-900/70'
                }`}
                onClick={(e) => handleNavClick(e, link.href, true)}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="/Harsh_Jaiswal.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 bg-white text-zinc-950 px-4 py-2.5 rounded-xl font-semibold"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
