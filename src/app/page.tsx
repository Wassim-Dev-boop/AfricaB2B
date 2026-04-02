'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import AfricaGlobe from '@/components/globe/AfricaGlobe';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const stats = [
  { value: '2.5K+', label: 'Produits', sublabel: 'tunisiens' },
  { value: '500+', label: 'Exportateurs', sublabel: 'vérifiés' },
  { value: '48', label: 'Pays', sublabel: 'africains' },
  { value: '€180M', label: 'Volume', sublabel: 'annuel' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,168,76,0.12)_0%,transparent_50%),radial-gradient(ellipse_at_70%_80%,rgba(139,58,42,0.08)_0%,transparent_50%)]" />
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-32">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
              <motion.div variants={itemVariants}>
                <Badge variant="gold">Plateforme B2B Premium</Badge>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight">
                <span className="text-[#F5F0E8]">L'excellence</span>
                <br />
                <span className="text-[#C9A84C]">tunisienne</span>
                <br />
                <span className="text-[rgba(245,240,232,0.5)] text-[0.6em] font-normal italic">au cœur de l'Afrique</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-[#C4B8A8] text-lg md:text-xl max-w-lg leading-relaxed">
                Connectez-vous avec les meilleurs exportateurs tunisiens. Découvrez des produits authentiques pour vos marchés africains.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/produits"><Button size="lg" variant="primary">Explorer le catalogue</Button></Link>
                <Link href="/compte/inscription"><Button size="lg" variant="outline">Devenir exportateur</Button></Link>
              </motion.div>

              <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-[rgba(201,168,76,0.1)]">
                {stats.map((stat, index) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + index * 0.1, duration: 0.6 }}>
                    <div className="font-mono text-3xl md:text-4xl font-bold text-[#C9A84C]">{stat.value}</div>
                    <div className="text-[#C4B8A8] text-sm">{stat.label}</div>
                    <div className="font-mono text-xs text-[rgba(245,240,232,0.5)] uppercase tracking-wider">{stat.sublabel}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }} className="relative h-[50vh] lg:h-[70vh] w-full">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.1)_0%,transparent_70%)] blur-3xl" />
              <AfricaGlobe />
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.6 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-[#C4B8A8] uppercase tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-[1px] h-8 bg-gradient-to-b from-[#C9A84C] to-transparent" />
        </motion.div>
      </section>
    </div>
  );
}
