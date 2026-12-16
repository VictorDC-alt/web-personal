import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/Header';
import HeroBento from '@/components/HeroBento';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import Footer from '@/components/Footer';
import EasterEggModal from '@/components/EasterEggModal';

type TabId = 'hub' | 'portfolio' | 'about';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('hub');
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  useEffect(() => {
    const toggle = () => setEasterEggOpen((prev) => !prev);
    window.addEventListener('easter-egg:toggle', toggle);
    return () => window.removeEventListener('easter-egg:toggle', toggle);
  }, []);

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background glow — subtle gold */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <AnimatePresence mode="wait">
          {activeTab === 'hub' && (
            <motion.div
              key="hub"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <HeroBento />
            </motion.div>
          )}
          {activeTab === 'portfolio' && (
            <motion.div
              key="portfolio"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Portfolio />
            </motion.div>
          )}
          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <About />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />

      {/* Easter Egg — press Alt + V anywhere to open */}
      <EasterEggModal open={easterEggOpen} onClose={() => setEasterEggOpen(false)} />
    </div>
  );
}
