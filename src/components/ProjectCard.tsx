import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  FileCode2,
  BarChart3,
  LayoutDashboard,
  Target,
  Lightbulb,
  TrendingUp,
  X,
  FolderDown,
  Youtube,
  PlayCircle,
} from 'lucide-react';
import { useState } from 'react';
import type { Project } from '@/data/portfolioData';

const iconMap: Record<string, typeof Github> = {
  ExternalLink,
  Github,
  FileCode2,
  BarChart3,
  LayoutDashboard,
  FolderDown,
  Youtube,
  PlayCircle,
};

type Props = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.12 }}
        className="glass glass-hover rounded-2xl p-5 flex flex-col group cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        {/* Category */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400">
            {project.category}
          </span>
          <div className="flex gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 font-medium border border-zinc-800"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white leading-snug mb-3 group-hover:text-gold-400 transition-colors">
          {project.title}
        </h3>

        {/* Quick metrics */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="text-center p-2 rounded-lg bg-zinc-900/50 border border-zinc-800"
            >
              <p className="text-sm font-bold text-gold-500">{m.value}</p>
              <p className="text-[9px] text-zinc-500 leading-tight mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Brief */}
        <p className="text-xs text-zinc-400 leading-relaxed flex-1 line-clamp-3">
          {project.problem}
        </p>

        {/* Expand hint */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-800">
          <span className="text-xs text-zinc-500 group-hover:text-gold-500 transition-colors flex items-center gap-1">
            Ver detalles
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
          <div className="flex gap-1.5">
            {project.links.map((link) => {
              const Icon = iconMap[link.icon] ?? ExternalLink;
              return (
                <span
                  key={link.label}
                  className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400"
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
              );
            })}
          </div>
        </div>
      </motion.article>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', duration: 0.35 }}
            className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto scrollbar-hide glass rounded-2xl p-6 border border-zinc-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-300 font-medium border border-zinc-800"
                >
                  {tool}
                </span>
              ))}
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug pr-10">
              {project.title}
            </h2>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3 my-5">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="text-center p-3 rounded-xl bg-zinc-900/60 border border-zinc-800"
                >
                  <p className="text-xl font-bold text-gold-500">{m.value}</p>
                  <p className="text-[10px] text-zinc-400 leading-tight mt-1">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Problem */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-red-500/15 flex items-center justify-center">
                    <Target className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <h4 className="text-sm font-semibold text-red-300">El Problema</h4>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed pl-8">{project.problem}</p>
              </div>

              {/* Solution */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-gold-500/15 flex items-center justify-center">
                    <Lightbulb className="w-3.5 h-3.5 text-gold-500" />
                  </div>
                  <h4 className="text-sm font-semibold text-gold-400">La Solución</h4>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed pl-8">{project.solution}</p>
              </div>

              {/* Impact */}
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-lg bg-green-500/15 flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                  </div>
                  <h4 className="text-sm font-semibold text-green-300">Impacto</h4>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed pl-8">{project.impact}</p>
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-2.5 mt-6 pt-4 border-t border-zinc-800">
              {project.links.map((link) => {
                const Icon = iconMap[link.icon] ?? ExternalLink;
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-400 text-sm font-semibold hover:bg-gold-500/25 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
