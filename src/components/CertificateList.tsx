import { useMemo, useState, type ComponentType } from 'react';
import { motion } from 'framer-motion';
import { Award, Eye, Download, FileText, Image as ImageIcon, Search, Inbox } from 'lucide-react';

/*
 * Certificados & Cursos — Carga automática
 * ------------------------------------------
 * Coloca tus archivos (PDF, JPG, JPEG, PNG) en:
 *   /src/assets/certificates/
 *
 * Vite los detecta automáticamente con import.meta.glob (sin registrar nada a mano).
 * El nombre visible se genera a partir del nombre del archivo:
 *   - Se elimina la ruta y la extensión.
 *   - Los guiones bajos "_" y guiones medios "-" se reemplazan por espacios.
 * Ejemplo de nomenclatura recomendada (usa guiones bajos, no espacios):
 *   Power_BI_Data_Analyst_Microsoft.pdf   ->  "Power BI Data Analyst Microsoft"
 *   SQL_para_Analisis_de_Datos.pdf        ->  "SQL para Analisis de Datos"
 *   Python_Data_Science_Bootcamp.png      ->  "Python Data Science Bootcamp"
 *
 * Para añadir un nuevo certificado, simplemente copia el archivo a la carpeta;
 * aparecerá en la lista al recargar. Para retirarlo, elimina el archivo.
 */

type LoadedModule = { default: string };

const certModules = import.meta.glob('/src/assets/certificates/*.{pdf,jpg,jpeg,png}', {
  eager: true,
}) as Record<string, LoadedModule>;

type CertEntry = {
  path: string;
  url: string;
  name: string;
  ext: string;
  format: 'PDF' | 'JPG' | 'JPEG' | 'PNG';
  isImage: boolean;
};

const IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png']);

function formatName(filename: string): string {
  const base = filename.replace(/\.[^/.]+$/, '');
  return base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function getFormat(ext: string): CertEntry['format'] {
  const up = ext.toUpperCase();
  if (up === 'JPG' || up === 'JPEG' || up === 'PNG') return up as CertEntry['format'];
  return 'PDF';
}

const iconForType: Record<CertEntry['format'], ComponentType<{ className?: string }>> = {
  PDF: FileText,
  JPG: ImageIcon,
  JPEG: ImageIcon,
  PNG: ImageIcon,
};

const formatBadgeColor: Record<CertEntry['format'], string> = {
  PDF: 'text-red-400 border-red-500/30 bg-red-500/10',
  JPG: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  JPEG: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  PNG: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
};

const PAGE_SIZE = 8;

export default function CertificateList() {
  const certificates = useMemo<CertEntry[]>(() => {
    return Object.entries(certModules)
      .map(([path, mod]) => {
        const filename = path.split('/').pop() ?? path;
        const ext = filename.split('.').pop()?.toLowerCase() ?? '';
        return {
          path,
          url: (mod as LoadedModule).default,
          name: formatName(filename),
          ext,
          format: getFormat(ext),
          isImage: IMAGE_EXTS.has(ext),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }));
  }, []);

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return certificates;
    return certificates.filter((c) => c.name.toLowerCase().includes(q));
  }, [certificates, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const visible = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const handleSearchChange = (v: string) => {
    setQuery(v);
    setPage(0);
  };

  return (
    <div>
      <div className="glass rounded-2xl p-5 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gold-500/15 border border-gold-500/25 flex items-center justify-center">
              <Award className="w-4 h-4 text-gold-500" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-200">Certificados &amp; Cursos</h3>
              <p className="text-[11px] text-zinc-500">
                {certificates.length > 0
                  ? `${certificates.length} certificado(s) detectado(s) automáticamente`
                  : 'Coloca tus archivos en /src/assets/certificates/ para listarlos'}
              </p>
            </div>
          </div>

          {/* Search box */}
          {certificates.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Buscar certificado..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900/70 border border-zinc-800 text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/30 transition-colors"
              />
            </div>
          )}
        </div>

        {/* List */}
        {visible.length > 0 ? (
          <div className="flex flex-col divide-y divide-zinc-800/80 rounded-xl border border-zinc-800/80 overflow-hidden">
            {visible.map((cert, idx) => {
              const Icon = iconForType[cert.format] ?? FileText;
              return (
                <motion.div
                  key={cert.path}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.05, 0.3) }}
                  className="group flex items-center gap-3 px-3 sm:px-4 py-3 bg-zinc-900/30 hover:bg-gold-500/10 hover:border-l-2 hover:border-l-gold-500 transition-colors"
                >
                  {/* Icon */}
                  <div className="w-9 h-9 shrink-0 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-gold-500/40 transition-colors">
                    <Icon className="w-4 h-4 text-gold-500" />
                  </div>

                  {/* Name + format badge */}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-zinc-200 truncate group-hover:text-white transition-colors">
                      {cert.name}
                    </p>
                    <span
                      className={`inline-block mt-1 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${formatBadgeColor[cert.format]}`}
                    >
                      {cert.format}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/30 text-gold-400 text-xs font-semibold hover:bg-gold-500/25 transition-colors"
                      title="Ver en nueva pestaña"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Ver</span>
                    </a>
                    <a
                      href={cert.url}
                      download
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold hover:border-gold-500/40 hover:text-white transition-colors"
                      title="Descargar archivo"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Descargar</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-3 py-12 text-center rounded-xl border border-dashed border-zinc-800">
            <Inbox className="w-10 h-10 text-zinc-600" />
            <p className="text-sm text-zinc-400">
              {query.trim()
                ? 'No se encontraron certificados que coincidan con la búsqueda.'
                : 'No hay certificados aún. Coloca tus archivos en /src/assets/certificates/.'}
            </p>
          </div>
        )}

        {/* Pagination */}
        {pageCount > 1 && (
          <div className="flex items-center justify-between mt-4">
            <p className="text-[11px] text-zinc-500">
              Mostrando {safePage * PAGE_SIZE + 1}–{Math.min((safePage + 1) * PAGE_SIZE, filtered.length)} de{' '}
              {filtered.length}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={safePage === 0}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 border border-zinc-700 text-zinc-300 hover:border-gold-500/40 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              <span className="text-[11px] text-zinc-400 font-mono px-1">
                {safePage + 1} / {pageCount}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                disabled={safePage >= pageCount - 1}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 border border-zinc-700 text-zinc-300 hover:border-gold-500/40 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
