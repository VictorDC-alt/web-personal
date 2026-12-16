# Portfolio — Data Analytics & Business Intelligence

Sitio web portafolio para profesionales de Análisis de Datos y BI, construido con React (Vite), Tailwind CSS, Lucide React y Framer Motion.

## Características

- **Diseño Bento Grid** en modo oscuro profesional
- **3 secciones navegables por pestañas:**
  1. **Identity Hub** — Perfil, ORCID, enlaces técnicos, stack de habilidades y contacto
  2. **Portafolio BI** — Tarjetas de proyectos con modales detallados y filtros
  3. **Sobre Mí** — Trayectoria académica y certificaciones con timeline
- **Animaciones suaves** con Framer Motion
- **Responsive** desde móvil hasta desktop
- **Glassmorphism** en tarjetas con efecto de vidrio


<!--
## Personalización

Todos los datos editables se encuentran en `src/data/portfolioData.ts`. Busca los comentarios `TODO:` para reemplazar:

- Tu nombre completo y título profesional
- Tu foto de perfil (`profile.photoUrl`)
- Tu CV en PDF (`profile.cvUrl`)
- Tu email y enlace de Calendly
- Tu ID de ORCID y publicaciones
- Enlaces de GitHub, LinkedIn, Tableau Public, NovyPro, Kaggle y Credly
- Detalles de los proyectos (problema, solución, impacto, métricas)
- Información académica y certificaciones

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

### Paso 1: Configurar el `base` en `vite.config.ts`

Edita `vite.config.ts` y añade el `base` con el nombre de tu repositorio:

```ts
export default defineConfig({
  base: '/nombre-de-tu-repositorio/',
  plugins: [react()],
  // ...
});
```

> Reemplaza `nombre-de-tu-repositorio` con el nombre real de tu repo en GitHub.

### Paso 2: Instalar `gh-pages`

```bash
npm install --save-dev gh-pages
```

### Paso 3: Añadir scripts de deploy en `package.json`

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Paso 4: Crear el repositorio en GitHub

```bash
git init
git remote add origin https://github.com/tu-usuario/nombre-de-tu-repositorio.git
git add .
git commit -m "Initial portfolio"
git push -u origin main
```

### Paso 5: Desplegar

```bash
npm run deploy
```

Esto crea una rama `gh-pages` con el build.

### Paso 6: Configurar GitHub Pages

1. Ve a tu repositorio en GitHub
2. **Settings** → **Pages**
3. En **Source**, selecciona la rama **gh-pages** y la carpeta **/ (root)**
4. Guarda. En 1-2 minutos tu sitio estará disponible en:
   `https://tu-usuario.github.io/nombre-de-tu-repositorio/`

### Actualizaciones futuras

Cada vez que cambies el código, simplemente ejecuta:

```bash
npm run deploy
```

Para actualizar el sitio publicado.
-->

## Stack

- [React 18](https://react.dev/) — Framework UI
- [Vite](https://vitejs.dev/) — Build tool
- [Tailwind CSS](https://tailwindcss.com/) — Estilos
- [Lucide React](https://lucide.dev/) — Íconos
- [Framer Motion](https://www.framer.com/motion/) — Animaciones
