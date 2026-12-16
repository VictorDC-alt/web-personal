import { motion } from 'framer-motion';
import { Database, Code2, Briefcase } from 'lucide-react';
import { skills } from '@/data/portfolioData';

const skillGroups = [
  { label: 'Data & BI', icon: Database, items: skills.dataBI, color: 'gold' },
  { label: 'Bases de Datos & Código', icon: Code2, items: skills.dbCode, color: 'gold' },
  { label: 'Negocio & Comercio', icon: Briefcase, items: skills.business, color: 'gold' },
];

// Individual skill colors are kept neutral with gold accent to maintain the
// black + gold aesthetic while keeping each group visually consistent.
const colorMap: Record<string, { badge: string; text: string }> = {
  gold: { badge: 'bg-gold-500/15 text-gold-400', text: 'text-gold-500' },
};

export default function SkillsGrid() {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-zinc-200">Stack Tecnológico Principal</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {skillGroups.map((group, gi) => {
          const Icon = group.icon;
          const c = colorMap[group.color];
          return (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.12 }}
              className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <Icon className={`w-4 h-4 ${c.text}`} />
                <span className="text-xs font-semibold text-zinc-300">{group.label}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item, i) => (
                  <span
                    key={i}
                    className={`text-[10px] px-2 py-1 rounded-md ${c.badge} font-medium leading-tight`}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
