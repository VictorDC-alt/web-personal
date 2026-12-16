import { motion } from 'framer-motion';
import { FolderKanban } from 'lucide-react';
import { projects } from '@/data/portfolioData';
import ProjectCard from './ProjectCard';
import SectionWrapper from './SectionWrapper';
import { useState, useMemo } from 'react';

const categories = ['Todos', 'Logística & Supply Chain', 'Customer Analytics', 'Financial Analytics'];

export default function Portfolio() {
  const [filter, setFilter] = useState('Todos');

  const filteredProjects = useMemo(() => {
    if (filter === 'Todos') return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <SectionWrapper className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/25 flex items-center justify-center">
            <FolderKanban className="w-5 h-5 text-gold-500" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Portafolio de Proyectos</h2>
            <p className="text-xs text-zinc-400">Impacto de negocio a través de análisis de datos</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                filter === cat
                  ? 'bg-gold-500/15 border border-gold-500/40 text-gold-400'
                  : 'bg-zinc-900/50 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </SectionWrapper>
  );
}
