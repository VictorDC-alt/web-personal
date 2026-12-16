import { motion } from 'framer-motion';
import { LayoutGrid, FolderKanban, User } from 'lucide-react';

type TabId = 'hub' | 'portfolio' | 'about';

type Props = {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
};

const tabs: { id: TabId; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'hub', label: 'Identity Hub', icon: LayoutGrid },
  { id: 'portfolio', label: 'Portafolio', icon: FolderKanban },
  { id: 'about', label: 'Sobre Mí', icon: User },
];

export default function Header({ activeTab, onTabChange }: Props) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center">
              <span className="text-black font-bold text-sm">VD</span>
            </div>
            <span className="text-zinc-300 font-semibold text-sm hidden sm:block">
              Victor<span className="text-gold-500">Diaz</span>
            </span>
          </div>

          {/* Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2 bg-black/60 rounded-xl p-1 border border-zinc-800">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    isActive ? 'text-gold-400' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gold-500/10 rounded-lg border border-gold-500/30"
                      transition={{ type: 'spring', duration: 0.4 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10 hidden sm:block">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Status dot */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span>Disponible</span>
          </div>
        </div>
      </div>
    </header>
  );
}
