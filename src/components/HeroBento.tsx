import { motion } from 'framer-motion';
import {
  Download,
  Mail,
  Calendar,
  Github,
  Linkedin,
  BarChart3,
  LayoutDashboard,
  Database,
  BadgeCheck,
  Instagram,
  Music2,
  Facebook,
  Youtube,
  Twitter,
  User,
  Sparkles,
} from 'lucide-react';
import { profile, socialLinks } from '@/data/portfolioData';
import OrcidSection from './OrcidSection';
import SkillsGrid from './SkillsGrid';

// Map icon string names to lucide-react components.
// TODO: To add a new social link icon, add its lucide-react component here
// and use the matching `icon` string in portfolioData.ts socialLinks array.
const iconMap: Record<string, typeof Github> = {
  Github,
  Linkedin,
  BarChart3,
  LayoutDashboard,
  Database,
  BadgeCheck,
  Instagram,
  Music2,
  Facebook,
  Youtube,
  Twitter,
};

const linkColors: Record<string, string> = {
  GitHub: 'hover:border-zinc-500 hover:text-white',
  LinkedIn: 'hover:border-blue-500/60 hover:text-blue-400',
  'Tableau Public': 'hover:border-cyan-500/60 hover:text-cyan-400',
  NovyPro: 'hover:border-yellow-500/60 hover:text-yellow-400',
  Kaggle: 'hover:border-teal-500/60 hover:text-teal-400',
  Instagram: 'hover:border-pink-500/60 hover:text-pink-400',
  TikTok: 'hover:border-zinc-400 hover:text-white',
  Facebook: 'hover:border-blue-600/60 hover:text-blue-500',
  YouTube: 'hover:border-red-500/60 hover:text-red-500',
  'Twitter (X)': 'hover:border-zinc-400 hover:text-white',
};

export default function HeroBento() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-min">
      {/* ===== Card 1: Profile (spans 2 cols, 2 rows) ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="md:col-span-2 lg:col-span-2 lg:row-span-2 glass glass-hover rounded-2xl p-5 sm:p-6 flex flex-col"
      >
        {/* Photo */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative shrink-0">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-gold-500/40"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-zinc-900 border-2 border-gold-500/30 flex items-center justify-center">
                {/* TODO: Replace with your real photo URL in src/data/portfolioData.ts (profile.photoUrl) */}
                <User className="w-8 h-8 text-gold-500" />
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-black" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-white leading-tight">{profile.name}</h1>
            <p className="text-sm text-zinc-400 mt-0.5 leading-snug">{profile.title}</p>
            <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-[11px] font-medium text-gold-400">
              <Sparkles className="w-3 h-3" />
              {profile.badge}
            </span>
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2.5 mb-5 flex-1">
          <p className="text-sm text-zinc-300 leading-relaxed">{profile.bioShort}</p>
          <p className="text-sm text-zinc-400 leading-relaxed">{profile.bioHybrid}</p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <a
            href={profile.cvUrl}
            download
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 text-black text-sm font-bold hover:bg-gold-400 transition-colors"
          >
            <Download className="w-4 h-4" />
            Descargar CV (PDF)
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 text-sm font-semibold hover:border-gold-500/40 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Contacto Directo
          </a>
        </div>
      </motion.div>

      {/* ===== Card 2: ORCID (1 col, 2 rows) ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="lg:row-span-2 glass glass-hover rounded-2xl p-4 sm:p-5"
      >
        <OrcidSection />
      </motion.div>

      {/* ===== Card 3: Social Links Hub (1 col, 2 rows on lg) ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="lg:row-span-2 glass glass-hover rounded-2xl p-4 sm:p-5"
      >
        <h3 className="text-sm font-semibold text-zinc-200 mb-3">Hub de Enlaces Técnicos</h3>
        {/* TODO: Add/remove social links in src/data/portfolioData.ts → socialLinks array */}
        <div className="grid grid-cols-2 gap-2">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon] ?? Github;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-zinc-400 transition-all ${linkColors[link.name] ?? ''}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[9px] font-medium text-center leading-tight">{link.name}</span>
              </a>
            );
          })}
        </div>
      </motion.div>

      {/* ===== Card 4: Skills Stack (spans 2 cols) ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="md:col-span-2 lg:col-span-2 glass glass-hover rounded-2xl p-4 sm:p-5"
      >
        <SkillsGrid />
      </motion.div>

      {/* ===== Card 5: Availability / Contact (spans 2 cols) ===== */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        className="md:col-span-2 lg:col-span-2 glass glass-hover rounded-2xl p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/25 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-gold-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-200">Disponible para nuevos proyectos</p>
              <p className="text-xs text-zinc-400 mt-0.5">Agenda una llamada de 15 min o escríbeme directo</p>
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <a
              href={profile.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gold-500/15 border border-gold-500/30 text-gold-400 text-xs font-semibold hover:bg-gold-500/25 transition-colors flex-1 sm:flex-none"
            >
              <Calendar className="w-3.5 h-3.5" />
              Agendar
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-semibold hover:border-gold-500/40 transition-colors flex-1 sm:flex-none"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
