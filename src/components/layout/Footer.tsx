'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = {
    produits: [
      { label: 'Agroalimentaire', href: '/categories/agroalimentaire' },
      { label: 'Textile', href: '/categories/textile' },
      { label: 'Artisanat', href: '/categories/artisanat' },
      { label: 'Cosmétiques', href: '/categories/cosmetiques' },
    ],
    entreprise: [
      { label: 'À propos', href: '/a-propos' },
      { label: 'Carrière', href: '/carriere' },
      { label: 'Presse', href: '/presse' },
      { label: 'Partenaires', href: '/partenaires' },
    ],
    ressources: [
      { label: 'Guide Export', href: '/guide' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Documentation', href: '/docs' },
      { label: 'API', href: '/api' },
    ],
  };

  return (
    <footer className="relative border-t border-[rgba(201,168,76,0.1)] bg-[#0A0A0F]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-display text-3xl font-bold text-[#F5F0E8]">Tunisia</span>
              <span className="font-display text-3xl font-bold text-[#C9A84C]">Export</span>
            </Link>
            <p className="text-[#C4B8A8] font-body text-sm max-w-sm">Votre passerelle vers l'excellence tunisienne.</p>
            <div className="pt-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C9A84C] mb-4">Newsletter</p>
              <div className="flex gap-2">
                <input type="email" placeholder="votre@email.com" className="flex-1 px-4 py-3 bg-[#1A1A24] border border-[rgba(245,240,232,0.1)] text-[#F5F0E8] placeholder-[#C4B8A8] text-sm focus:outline-none focus:border-[#C9A84C]" />
                <button className="px-6 py-3 bg-[#C9A84C] text-[#0A0A0F] font-semibold text-sm tracking-wide">S'inscrire</button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerSections).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#C9A84C] mb-6">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link, index) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-[#C4B8A8] hover:text-[#C9A84C] font-body text-sm transition-colors">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[rgba(245,240,232,0.05)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#C4B8A8] font-body text-sm">© {currentYear} TunisiaExport</p>
            <div className="flex items-center gap-8">
              {['Confidentialité', 'Conditions', 'Cookies'].map((item) => (
                <Link key={item} href={`/${item.toLowerCase()}`} className="text-[#C4B8A8] hover:text-[#C9A84C] font-body text-sm transition-colors">{item}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
