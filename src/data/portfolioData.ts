import fotoPerfil from '../assets/perfil/foto_perfil.jpeg';
import archivoCv from '../assets/cv/CV-Diaz_Cristobal_Emerson_Victor.pdf';

/* ============================================================
   PORTFOLIO DATA — Replace all placeholder values below
   with your real information (ORCID, URLs, photo, name, etc.)
   ============================================================ */

export type Project = {
  id: number;
  title: string;
  category: string;
  tools: string[];
  problem: string;
  solution: string;
  impact: string;
  metrics: { label: string; value: string }[];
  links: { label: string; url: string; icon: string }[];
};

export const profile = {
  // TODO: Replace with your full name
  name: 'Diaz Cristobal Emerson Victor',
  // TODO: Replace with your real title/tagline
  title: 'Administrador de Negocios Internacionales',
  // TODO: Replace with your current status
  badge: 'Buscando oportunidades en BI / Analytics',
  // TODO: Replace with a short bio about yourself
  bioShort:
    'Egresado de Administración y Negocios Internacionales con enfoque en Data Analytics y Business Intelligence.',
  bioHybrid:
    'Combino visión estratégica de negocios con análisis cuantitativo de datos para transformar información en decisiones rentables.',
  // TODO: Replace with your photo URL (upload to /public/profile.jpg or use a URL)
  photoUrl: fotoPerfil,
  // TODO: Replace with your CV PDF URL (upload to /public/cv.pdf or use a URL)
  cvUrl: archivoCv,
  // TODO: Replace with your real email
  email: 'diaz.c.e.victor@gmail.com',
  // TODO: Replace with your Calendly link
  calendlyUrl: 'https://calendly.com/',
};

export const orcid = {
  // TODO: Replace with your real ORCID ID
  id: '0009-0002-8234-3244',
  url: 'https://orcid.org/0009-0002-8234-3244',
  // TODO: Replace with your real research articles/theses
  publications: [
    {
      title: 'Influencia de la seguridad de datos en la intención de uso de plataformas de e-commerce en usuarios digitales de la generación Z, Cerro de Pasco - 2026',
      type: 'Tesis de investigación',
      year: '2026',
      description:
        'Estudio sobre seguridad de datos e intención de compra digital en la Generación Z.',
    },
    {
      title: 'Factores relacionados con el apalancamiento de la oferta exportable de textiles en el mercado asiático: una revisión sistemática narrativa',
      type: 'Revisión sistemática',
      year: '2025',
      description:
        'Estudio sistemático sobre la transición del sector textil asiático hacia la innovación.',
    },
  ],
};

/* ============================================================
   SOCIAL LINKS — Replace all URLs with your real profiles.
   Add or remove entries as needed. Icon names map to lucide-react icons.
   ============================================================ */
export const socialLinks = [
  // TODO: Replace all URLs with your real profiles
  { name: 'GitHub',         url: 'https://github.com/VictorDC-alt',           icon: 'Github',         color: 'hover:text-white' },
  { name: 'LinkedIn',       url: 'https://linkedin.com/in/victoredc/',      icon: 'Linkedin',       color: 'hover:text-blue-400' },
  { name: 'Tableau Public', url: 'https://public.tableau.com/',   icon: 'BarChart3',      color: 'hover:text-cyan-400' },
  { name: 'NovyPro',        url: 'https://novypro.com/',          icon: 'LayoutDashboard',color: 'hover:text-yellow-400' },
  { name: 'Kaggle',         url: 'https://kaggle.com/diazcristobalevictor',           icon: 'Database',       color: 'hover:text-teal-400' },
  // --- Social media ---
  { name: 'Instagram',      url: 'https://www.instagram.com/dc_victor_e',        icon: 'Instagram',      color: 'hover:text-pink-400' },
  { name: 'TikTok',         url: 'https://www.tiktok.com/@d.c.e.victor',           icon: 'Music2',         color: 'hover:text-white' },
  { name: 'Facebook',       url: 'https://www.facebook.com/profile.php?id=61584131261990',         icon: 'Facebook',       color: 'hover:text-blue-500' },
  { name: 'YouTube',        url: 'https://youtube.com/@Diaz_Cristobal_Emerson_Victor',          icon: 'Youtube',        color: 'hover:text-red-500' },
  { name: 'Twitter (X)',    url: 'https://x.com/E_Victor_DC',               icon: 'Twitter',        color: 'hover:text-white' },
];

export const skills = {
  dataBI: [
    { name: 'Power BI (DAX, Power Query)', level: 'Intermedio' },
    { name: 'Tableau', level: 'Intermedio' },
    { name: 'Excel Avanzado', level: 'Avanzado' },
  ],
  dbCode: [
    { name: 'SQL (PostgreSQL, MySQL)', level: 'Intermedio' },
    { name: 'Python (Pandas, NumPy)', level: 'Intermedio' },
    { name: 'Matplotlib / Seaborn', level: 'Intermedio' },
  ],
  business: [
    { name: 'KPIs Financieros', level: 'Avanzado' },
    { name: 'Logística Internacional', level: 'Avanzado' },
    { name: 'Gestión de Procesos (BPM)', level: 'Intermedio' },
    { name: 'E-commerce', level: 'Intermedio' },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'Dashboard de Optimización de Cadena de Suministro Internacional',
    category: 'Logística & Supply Chain',
    tools: ['Power BI', 'SQL', 'Excel'],
    problem:
      'Tiempos de despacho elevados en envíos de comercio exterior, generando costos operativos crecientes y insatisfacción de clientes internacionales.',
    solution:
      'Modelado de datos en esquema estrella con SQL, integrando fuentes logísticas múltiples. Dashboard dinámico en Power BI con KPIs de tiempos de tránsito, eficiencia de rutas y costos por envío.',
    impact:
      'Identificación de reducciones del 12% en tiempos muertos mediante optimización de rutas y priorización de envíos críticos.',
    metrics: [
      { label: 'Reducción de tiempos muertos', value: '12%' },
      { label: 'Rutas optimizadas', value: '24' },
      { label: 'Fuentes de datos integradas', value: '6' },
    ],
    links: [
      { label: 'Ver Dashboard Interactivo', url: '#', icon: 'ExternalLink' },
      { label: 'Ver Código/SQL en GitHub', url: '#', icon: 'Github' },
    ],
  },
  {
    id: 2,
    title: 'Análisis de Churn y Segmentación de Clientes E-Commerce',
    category: 'Customer Analytics',
    tools: ['Python', 'SQL', 'Tableau'],
    problem:
      'Pérdida recurrente de clientes en una tienda digital con tasa de churn mensual superior al 15%, afectando la rentabilidad y el LTV.',
    solution:
      'Análisis exploratorio de datos (EDA) en Python con Pandas y Seaborn. Clusterización RFM (Recency, Frequency, Monetary) para segmentar clientes y predecir riesgo de abandono. Visualización de resultados en Tableau.',
    impact:
      'Segmentación de 4 clústeres de clientes con identificación de segmentos de alto riesgo, habilitando campañas de retención focalizadas.',
    metrics: [
      { label: 'Tasa de churn inicial', value: '15%' },
      { label: 'Clústeres identificados', value: '4' },
      { label: 'Variables analizadas', value: '18' },
    ],
    links: [
      { label: 'Ver Notebook', url: '#', icon: 'FileCode2' },
      { label: 'Ver Reporte', url: '#', icon: 'BarChart3' },
    ],
  },
  {
    id: 3,
    title: 'Proyección Financiera y Dashboard de Ventas Multirregión',
    category: 'Financial Analytics',
    tools: ['Power BI', 'DAX Avanzado'],
    problem:
      'Necesidad de consolidar datos de ventas de múltiples regiones y generar proyecciones financieras para la toma de decisiones estratégicas.',
    solution:
      'Modelo de datos con DAX avanzado en Power BI. Cálculo de proyecciones con series temporales, comparativas interanuales y desglose por región, producto y canal de venta.',
    impact:
      'Tablero ejecutivo con proyecciones trimestrales que redujo el tiempo de reporte de 3 días a 2 horas.',
    metrics: [
      { label: 'Regiones consolidadas', value: '5' },
      { label: 'Tiempo de reporte reducido', value: '97%' },
      { label: 'Medidas DAX creadas', value: '32' },
    ],
    links: [
      { label: 'Ver Reporte NovyPro', url: '#', icon: 'LayoutDashboard' },
    ],
  },
];

/* ============================================================
   EDUCATION — Academic background (kept for About section bio)
   ============================================================ */
export const education = [
  {
    year: '2021 — 2026',
    title: 'Administración y Negocios Internacionales',
    institution: 'Universidad Privada del Norte (UPN)',
    description:
      'Carrera en 10° ciclo. Formación integral en gestión empresarial, comercio exterior, finanzas y cadenas de suministro internacionales.',
    type: 'education',
  },
];

/* ============================================================
   CERTIFICATES & COURSES — AUTO-LOADED
   — Drop your certificate files (PDF, JPG, JPEG, PNG) into
     /src/assets/certificates/ and they will be detected and
     listed automatically. No manual registration required.
   — Name files with underscores or hyphens instead of spaces
     (e.g. "Power_BI_PL-300.pdf"); underscores/hyphens are
     replaced with spaces for the displayed title.
   ============================================================ */
