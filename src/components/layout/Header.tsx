'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/produits', label: 'Produits' },
    { href: '/categories', label: 'Catégories' },
    { href: '/exportateurs', label: 'Exportateurs' },
    { href: '/marches', label: 'Marchés' },
  ];

  return (
    <>
      <header className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-500 \${isScrolled ? 'bg-[#0A0A0F]/90 backdrop-blur-md border-b border-[rgba(201,168,76,0.1)]' : 'bg-transparent'}\`}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="group relative">
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                <span className="font-display text-2xl lg:text-3xl font-bold text-[#F5F0E8] tracking-tight">Tunisia</span>
                <span className="font-display text-2xl lg:text-3xl font-bold text-[#C9A84C] tracking-tight">Export</span>
              </motion.div>
              <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#C9A84C] group-hover:w-full transition-all duration-500" />
            </Link>

            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link, index) => (
                <motion.div key={link.href} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={link.href} className="relative text-[rgba(245,240,232,0.5)] hover:text-[#F5F0E8] transition-colors duration-200 font-body text-sm tracking-wide uppercase">
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C9A84C] hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center gap-6">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="hidden md:flex items-center gap-4">
                <Link href="/compte/connexion" className="text-[#C4B8A8] hover:text-[#F5F0E8] font-body text-sm tracking-wide transition-colors">Connexion</Link>
                <Link href="/compte/inscription" className="px-5 py-2 bg-[#C9A84C] text-[#0A0A0F] font-display font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300">Rejoindre</Link>
              </motion.div>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-[#F5F0E8] p-2" aria-label="Toggle menu">
                <div className="w-6 h-5 relative flex flex-col justify-between">
                  <span className={\`w-full h-[2px] bg-current transform transition-all duration-300 \${isMenuOpen ? 'rotate-45 translate-y-[9px]' : ''}\`} />
                  <span className={\`w-full h-[2px] bg-current transition-all duration-300 \${isMenuOpen ? 'opacity-0' : ''}\`} />
                  <span className={\`w-full h-[2px] bg-current transform transition-all duration-300 \${isMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''}\`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-[#0A0A0F]/98 backdrop-blur-xl" onClick={() => setIsMenuOpen(false)} />
            <motion.nav initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="relative flex flex-col items-center justify-center min-h-screen gap-8">
              {navLinks.map((link, index) => (
                <motion.div key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}>
                  <Link href={link.href} onClick={() => setIsMenuOpen(false)} className="font-display text-4xl md:text-5xl text-[#F5F0E8] hover:text-[#C9A84C] transition-colors">{link.label}</Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }} className="mt-8 flex flex-col gap-4">
                <Link href="/compte/connexion" onClick={() => setIsMenuOpen(false)} className="text-[#C4B8A8] font-body text-lg hover:text-[#C9A84C] transition-colors">Connexion</Link>
                <Link href="/compte/inscription" onClick={() => setIsMenuOpen(false)} className="px-8 py-3 bg-[#C9A84C] text-[#0A0A0F] font-display font-semibold tracking-wide">Rejoindre</Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
