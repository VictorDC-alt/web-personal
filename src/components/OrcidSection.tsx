import { motion } from 'framer-motion';
import { FileText, ExternalLink, GraduationCap } from 'lucide-react';
import { orcid } from '@/data/portfolioData';

export default function OrcidSection() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-gold-500" />
        <h3 className="text-sm font-semibold text-zinc-200">Identidad Académica &amp; Investigación</h3>
      </div>

      <a
        href={orcid.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-gold-500/50 transition-colors group"
      >
        <span className="text-xs font-mono text-zinc-300 group-hover:text-gold-400 transition-colors">
          ORCID: {orcid.id}
        </span>
        <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-gold-500 transition-colors" />
      </a>

      <div className="space-y-2">
        {orcid.publications.map((pub, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-200 leading-snug">{pub.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-gold-500/15 text-gold-400 font-medium">
                    {pub.type}
                  </span>
                  <span className="text-[10px] text-zinc-500">{pub.year}</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">{pub.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
