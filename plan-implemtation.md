Plan de Implementación — Web de Casamiento Fer & Guada (Save the Date)
Goal Description

Crear la primera versión (Save the Date / Próximamente) de la web de casamiento para Fer y Guada utilizando Astro + TypeScript, con estética Editorial Orgánico inspirada en la imagen de referencia adjuntada (fotografía a pantalla completa, tipografía serif delicada, tonos crema/lino, verde oliva y acentos dorados cálidos).

Esta versión inicial se enfoca en:

Portada full-bleed con subtítulo (¡Nos casamos!), nombres (Fer y Guada) y fecha formateada (16 . 10 . 27).
Contador de cuenta atrás en vivo (Días, Horas, Minutos, Segundos) integrado dentro de la portada debajo de la fecha, actualizado cada segundo en el cliente con soporte correcto de zona horaria (-03:00).
Barra superior editorial minimalista sobre la foto, con el monograma + fecha resumida (F&G 16.10.27), indicador discreto de próximas secciones y botón blanco "Guardar fecha" que descarga un evento .ics para agregar el casamiento a Google Calendar / Apple Calendar / Outlook.
Configuración centralizada en un único archivo (src/config/wedding.ts) para modificar nombres, fecha/hora exacta, textos e imagen de portada sin tocar componentes, y arquitectura modular en Astro lista para incorporar futuras secciones (Nuestra historia, Viaje y estadía, Registro, Confirmación de asistencia / RSVP).
User Review Required

IMPORTANT

Datos de ejemplo configurables: Como la fecha y la fotografía definitivas están pendientes, se utilizará la fecha de ejemplo 16 de octubre de 2027 a las 18:00 (GMT-3) (2027-10-16T18:00:00-03:00) y una imagen editorial generada temporalmente en public/images/hero.png. Ambos valores quedarán centralizados para que puedas reemplazarlos en segundos.

NOTE

Botón "Guardar fecha": En lugar de un botón muerto de "Confirmación de asistencia" mientras aún no hay formulario RSVP, el CTA blanco superior dirá "Guardar fecha" y descargará automáticamente un archivo fer-y-guada.ics compatible con calendarios móviles y de escritorio, además de mostrar un aviso sutil de que próximamente se habilitarán las demás secciones.

Proposed Changes
Arquitectura de archivos
casamiento-ferguada-web/
├── package.json
├── astro.config.mjs
├── tsconfig.json
├── public/
│   ├── favicon.svg
│   └── images/
│       └── hero.png                # Imagen editorial temporal (paisaje natural con luz cálida)
└── src/
    ├── config/
    │   └── wedding.ts              # Configuración única de pareja, fecha, textos y metadatos
    ├── styles/
    │   ├── tokens.css              # Paleta Editorial Orgánico, tipografías y espaciados
    │   └── global.css              # Reset mínimo, fuentes y utilidades base
    ├── utils/
    │   ├── countdown.ts            # Lógica pura de cálculo de cuenta atrás (días/hs/min/seg)
    │   └── calendar.ts             # Generación del archivo .ics para "Guardar fecha"
    ├── layouts/
    │   └── BaseLayout.astro        # HTML base, Google Fonts y meta OpenGraph (WhatsApp preview)
    ├── components/
    │   ├── Header.astro            # Barra superior editorial transparente sobre el hero
    │   └── HeroCountdown.astro     # Portada full-bleed + contador en vivo + nota "Próximamente"
    └── pages/
        └── index.astro             # Página principal ensamblando el Save the Date
Configuración base del proyecto Astro
[NEW] package.json

Inicializar proyecto Astro minimal con TypeScript estricto (astro, @astrojs/check, typescript).

[NEW] astro.config.mjs

Configuración de Astro en modo estático (output: 'static') listo para Vercel, Netlify o GitHub Pages.

[NEW] tsconfig.json

Extiende astro/tsconfigs/strict.

Configuración centralizada del casamiento
[NEW] wedding.ts

Fuente única de verdad para todos los datos editables:

ts
export interface WeddingConfig {
  couple: {
    names: string;
    monogram: string;
  };
  event: {
    /** ISO 8601 con zona horaria, ej. Argentina -03:00 */
    targetIsoDate: string;
    shortDate: string;
    spacedDate: string;
    locationSummary: string;
    calendarTitle: string;
    calendarDescription: string;
  };
  hero: {
    eyebrow: string;
    imageSrc: string;
    imageAlt: string;
    comingSoonNote: string;
  };
  navigation: {
    ctaLabel: string;
    upcomingItems: string[];
  };
  seo: {
    title: string;
    description: string;
  };
}
Sistema de diseño (Editorial Orgánico)
[NEW] tokens.css

Variables CSS con la paleta acordada:

Fondos de respaldo y futuras secciones: crema/lino --color-linen: #F7F4EF, arena suave --color-sand: #EAE3D7.
Acentos orgánicos: verde oliva profundo --color-olive-900: #2A3327, verde oliva --color-olive-600: #55634B, dorado cálido --color-gold: #C9A96E.
Sobre fotografía: blanco cálido --color-ivory: #FAF8F4 con contraste controlado mediante scrim suave (rgba(20, 25, 18, 0.24) arriba para el header y centro-abajo para el texto).
Tipografía:
Display / Editorial: 'Cormorant Garamond', Georgia, serif (pesos 400 y 500, tracking cuidado).
UI / Etiquetas sutiles: 'DM Sans', system-ui, sans-serif (pesos 400 y 500).
[NEW] global.css

Estilos base, suavizado tipográfico y reglas de accesibilidad (prefers-reduced-motion).

Lógica de Cuenta Atrás y Calendario
[NEW] countdown.ts

Función pura getTimeRemaining(targetIsoDate: string, nowMs?: number) que devuelve { days, hours, minutes, seconds, isFinished } asegurando valores no negativos y formateo a 2 dígitos (padUnit) para horas, minutos y segundos.

[NEW] calendar.ts

Genera el contenido RFC 5545 (.ics) y dispara su descarga en el navegador cuando el usuario hace clic en "Guardar fecha".

Layouts, Componentes y Activo Visual
[NEW] hero.png

Generar una fotografía editorial de paisaje natural (bosque verdoso, espejo de agua/lago y luz dorada cálida de tarde, con espacio limpio en el tercio superior/central para la tipografía blanca) como imagen temporal de alta calidad.

[NEW] BaseLayout.astro

Incluye <head> en español (lang="es"), carga de Cormorant Garamond y DM Sans desde Google Fonts, favicon con monograma F&G, y metadatos OpenGraph/Twitter para que al compartir el link por WhatsApp se vea el título, descripción y la foto de portada.

[NEW] Header.astro

Barra superior transparente posicionada sobre el hero:

Izquierda (desktop): enlaces discretos en estado próximamente (Nuestra historia, Viaje y estadía, Registro) con estilo sutil/tooltip "Próximamente" para mantener el equilibrio visual de la imagen de referencia sin generar enlaces rotos.
Centro: monograma y fecha resumida (F&G 16.10.27).
Derecha: botón blanco rectangular crisp (Guardar fecha) con tipografía oscura oliva (#2A3327), fiel a la referencia visual.
[NEW] HeroCountdown.astro

Sección principal 100svh (adaptada tanto a desktop como a pantallas móviles sin cortes):

Imagen de fondo a pantalla completa (object-cover) con gradiente sutil que preserva la luminosidad natural del paisaje y garantiza legibilidad WCAG del texto blanco.
Bloque central superior:
Eyebrow: ¡Nos casamos!
Título display: Fer y Guada
Fecha espaciada: 16 . 10 . 27
Contador de cuenta atrás en vivo: fila horizontal limpia separada por divisores finos en tono dorado/marfil translúcido (Días, Horas, Minutos, Segundos) con números tabulares en serif elegante y etiquetas en minúscula/versales sutiles.
Pie discreto dentro del hero: "Próximamente compartiremos todos los detalles".
[NEW] index.astro

Ensambla BaseLayout, Header y HeroCountdown leyendo de weddingConfig.

Verification Plan
Automated Tests
Validación de tipos y plantillas Astro:
powershell
npx astro check
Build de producción estático:
powershell
npm run build
Pruebas unitarias de la lógica de cuenta atrás y .ics (usando el test runner nativo de Node node --test sobre countdown.ts / calendar.ts para verificar cálculo exacto de días/horas/minutos/segundos, manejo de fecha pasada en 0, y formato válido .ics):
powershell
node --experimental-strip-types --test src/utils/*.test.ts
Manual Verification
Levantar el servidor de desarrollo (npm run dev) y abrir http://localhost:4321 usando el subagente browser para validar visualmente:
Fidelidad estética respecto a la imagen de referencia (jerarquía tipográfica, barra superior, botón blanco crisp, equilibrio visual sobre la fotografía).
Que el contador de cuenta atrás decrementa segundo a segundo en vivo.
Que el botón "Guardar fecha" responde correctamente sin errores de consola.
Diseño responsivo en viewport Desktop (1440×900) y Mobile (390×844) sin desbordamientos horizontales ni solapamientos de texto.