import { motion } from 'framer-motion';
import { User, GraduationCap, Sparkles, TrendingUp, BarChart3 } from 'lucide-react';
import { education } from '@/data/portfolioData';
import SectionWrapper from './SectionWrapper';
import CertificateList from './CertificateList';

export default function About() {
  return (
    <SectionWrapper className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/25 flex items-center justify-center">
          <User className="w-5 h-5 text-gold-500" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Sobre Mí &amp; Certificados</h2>
          <p className="text-xs text-zinc-400">El puente entre negocios y datos</p>
        </div>
      </div>

      {/* Bio cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        {/* Card: Quién soy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass glass-hover rounded-2xl p-5 lg:col-span-2"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <h3 className="text-sm font-semibold text-zinc-200">Mi perfil híbrido</h3>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Soy egresado de Administración y Negocios Internacionales. Mi formación
            me otorga una visión única: no solo sé limpiar y transformar datos, también sé
            <span className="text-gold-400 font-medium"> traducirlos en rentabilidad y decisiones estratégicas</span>.
            Combino el pensamiento analítico con el contexto empresarial para crear valor real.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <BarChart3 className="w-5 h-5 text-gold-500 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-zinc-200">Datos → Insights</p>
                <p className="text-[11px] text-zinc-400">Análisis cuantitativo aplicado a negocio</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <TrendingUp className="w-5 h-5 text-green-400 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-zinc-200">Insights → Rentabilidad</p>
                <p className="text-[11px] text-zinc-400">Decisiones estratégicas con impacto medible</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card: Enfoque */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
          className="glass glass-hover rounded-2xl p-5 flex flex-col"
        >
          <div className="flex items-center gap-2 mb-3">
            <GraduationCap className="w-4 h-4 text-gold-500" />
            <h3 className="text-sm font-semibold text-zinc-200">Formación actual</h3>
          </div>
          <div className="space-y-3 flex-1">
            <div>
              <p className="text-sm font-semibold text-white">10° ciclo en curso</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Administración y Negocios Internacionales
              </p>
            </div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full rounded-full bg-gold-500" style={{ width: '100%' }} />
            </div>
            <p className="text-[11px] text-zinc-500">
              10 de 10 ciclos completados
            </p>
          </div>
        </motion.div>
      </div>

      {/* Certificates & Courses section — auto-loaded from /src/assets/certificates/ */}
      <CertificateList />

      {/* Academic background */}
      <div className="glass rounded-2xl p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-zinc-200 mb-4">Formación Académica</h3>
        <div className="space-y-3">
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-3 pl-1"
            >
              <div className="w-8 h-8 rounded-lg bg-gold-500/15 border border-zinc-800 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4 text-gold-500" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    {item.year}
                  </span>
                  <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">{item.institution}</p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
