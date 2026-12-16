import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Egg, X, Lightbulb, Lock, Sparkles, ExternalLink, Eye, EyeOff } from 'lucide-react';
import confetti from 'canvas-confetti';

const PASSWORD = 'ylfwru';
const REWARD_URL = 'https://www.tiktok.com/@tanuki_dc';

const hints = [
  'La contraseña es mi nombre',
  '«Vine, vi y vencí» - Julio César',
  'Nací en el año de la cabra (2003), pero para abrir mi puerta necesitarás la fuerza del tigre.',
];

/* Hobbies — reemplaza estos placeholders con tus hobbies reales. */
const hobbies: string[] = [
  'TODO: Añade aquí tu hobby 1 (ej. Fotografía urbana)',
  'TODO: Añade aquí tu hobby 2 (ej. Cocina internacional)',
  'TODO: Añade aquí tu hobby 3 (ej. Videojuegos / anime)',
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function EasterEggModal({ open, onClose }: Props) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [revealedHints, setRevealedHints] = useState<boolean[]>([false, false, false]);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const errorTimerRef = useRef<number | null>(null);

  // Global Alt+V shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        // We can't toggle from here directly without lifting state, so dispatch a custom event.
        window.dispatchEvent(new CustomEvent('easter-egg:toggle'));
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Focus input + reset when opening
  useEffect(() => {
    if (open) {
      setInput('');
      setError(false);
      setUnlocked(false);
      setRevealedHints([false, false, false]);
      setShowPassword(false);
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
    // cleanup shake timer on unmount/close
    if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current);
  }, [open]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const fireFireworks = () => {
    const colors = ['#eab308', '#fbbf24', '#ffffff', '#f59e0b', '#fde68a'];
    const burst = (originX: number, originY: number) => {
      confetti({
        particleCount: 90,
        spread: 70,
        startVelocity: 45,
        origin: { x: originX, y: originY },
        colors,
        scalar: 1.1,
        ticks: 220,
      });
    };
    burst(0.5, 0.45);
    setTimeout(() => burst(0.25, 0.55), 220);
    setTimeout(() => burst(0.75, 0.5), 360);
    setTimeout(() => burst(0.4, 0.35), 520);
    setTimeout(() => burst(0.6, 0.6), 680);
    // confetti rain
    setTimeout(() => {
      confetti({
        particleCount: 140,
        spread: 120,
        startVelocity: 30,
        origin: { x: 0.5, y: 0 },
        colors,
        gravity: 0.9,
        scalar: 0.9,
        ticks: 260,
      });
    }, 200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = input.trim().toLowerCase();
    if (value === PASSWORD) {
      setError(false);
      setUnlocked(true);
      fireFireworks();
      // a couple of extra bursts for a richer effect
      setTimeout(fireFireworks, 900);
    } else {
      setError(true);
      if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = window.setTimeout(() => setError(false), 700);
    }
  };

  const toggleHint = (i: number) => {
    setRevealedHints((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Sección secreta — Easter Egg"
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto glass rounded-2xl border border-gold-500/25 p-5 sm:p-6"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-zinc-900/80 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-gold-500/50 transition-colors z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ============ Tarjeta 1: Intro & Hobbies ============ */}
              <div className="glass rounded-xl p-5 flex flex-col border border-zinc-800">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/15 border border-gold-500/30 flex items-center justify-center">
                    <Egg className="w-5 h-5 text-gold-500" />
                  </div>
                  <h3 className="text-sm font-bold text-white">¡Encontraste un Easter Egg!</h3>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed mb-3">
                  Esta sección secreta está dedicada a mi lado más personal, lejos del mundo de los
                  datos y los negocios. Aquí comparto un poco de lo que disfruto cuando no estoy
                  analizando métricas ni proyectando escenarios financieros.
                </p>

                <div className="space-y-2 mt-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-500/80">
                    Mis hobbies
                  </p>
                  <ul className="space-y-1.5">
                    {hobbies.map((hobby, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-zinc-300 px-3 py-2 rounded-lg bg-zinc-900/50 border border-zinc-800"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                        <span>{hobby}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ============ Tarjeta 2: Acertijo & Contraseña ============ */}
              <div className="glass rounded-xl p-5 flex flex-col border border-zinc-800">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-gold-500/15 border border-gold-500/30 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-gold-500" />
                    </div>
                    <h3 className="text-sm font-bold text-white">Acceso secreto</h3>
                  </div>
                  {/* Pistas — 3 focos */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {hints.map((hint, i) => (
                      <div key={i} className="relative">
                        <button
                          onClick={() => toggleHint(i)}
                          aria-label={`Mostrar pista ${i + 1}`}
                          className={`w-7 h-7 rounded-md flex items-center justify-center border transition-colors ${
                            revealedHints[i]
                              ? 'bg-gold-500/20 border-gold-500/50 text-gold-400'
                              : 'bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-gold-400 hover:border-gold-500/40'
                          }`}
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                        </button>
                        <AnimatePresence>
                          {revealedHints[i] && (
                            <motion.div
                              initial={{ opacity: 0, y: -6, scale: 0.9 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -6, scale: 0.9 }}
                              transition={{ duration: 0.18 }}
                              className="absolute top-full right-0 mt-2 w-52 z-20"
                            >
                              <div className="rounded-lg bg-zinc-900 border border-gold-500/30 px-3 py-2 text-[11px] text-zinc-200 shadow-lg shadow-black/50 leading-relaxed">
                                <span className="text-gold-500 font-semibold">Pista {i + 1}: </span>
                                {hint}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Body: locked / unlocked */}
                <div className="flex-1 flex flex-col">
                  <AnimatePresence mode="wait">
                    {!unlocked ? (
                      <motion.form
                        key="locked"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        className={`flex flex-col gap-3 ${error ? 'animate-easter-egg-shake' : ''}`}
                      >
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Introduce la contraseña para desbloquear algo especial. Usa las pistas si
                          necesitas ayuda.
                        </p>

                        <div className="relative">
                          <input
                            ref={inputRef}
                            type={showPassword ? 'text' : 'password'}
                            value={input}
                            onChange={(e) => {
                              setInput(e.target.value);
                              if (error) setError(false);
                            }}
                            placeholder="Escribe la contraseña..."
                            autoComplete="off"
                            className="w-full px-3 py-2.5 pr-10 rounded-lg bg-zinc-900/70 border border-zinc-700 text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30 transition-colors"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((s) => !s)}
                            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-gold-400 transition-colors"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>

                        <button
                          type="submit"
                          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gold-500 text-black text-sm font-bold hover:bg-gold-400 transition-colors"
                        >
                          <Lock className="w-4 h-4" />
                          Desbloquear
                        </button>

                        <AnimatePresence>
                          {error && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="text-xs text-red-400 font-medium"
                            >
                              Contraseña incorrecta, revisa las pistas.
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="unlocked"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="flex flex-col items-center text-center gap-3 py-2"
                      >
                        <div className="w-12 h-12 rounded-full bg-gold-500/15 border border-gold-500/40 flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-gold-500" />
                        </div>
                        <p className="text-sm font-bold text-gold-400">¡Acceso concedido!</p>
                        <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
                          Has descubierto mi lado creativo. Te invito a conocer otra faceta de mí.
                        </p>
                        <a
                          href={REWARD_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gold-500 text-black text-sm font-bold hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Descubrir mi lado creativo
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
