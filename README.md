# Portal Web Oficial - Ballet de la Universidad Católica Boliviana "San Pablo" (Ballet UCB)

Showcase de maquetación semántica, diseño adaptable y arquitectura web modular con **HTML5 nativo**, **CSS3 modular** y **JavaScript Vanilla**.

---

## 🩰 Descripción del Proyecto

El **Portal Web Oficial del Ballet UCB** es una plataforma universitaria diseñada para difundir la trayectoria, el repertorio, el elenco y las convocatorias de la compañía de danza. El sitio está estructurado en una **arquitectura multi-página** donde cada sección del menú de navegación cuenta con su propia página HTML independiente, manteniendo una estética visual teatral y uniforme.

---

## 🌐 Arquitectura de Páginas HTML (Estructura Multi-Página)

El portal está dividido en **9 archivos HTML** correspondientes al menú principal de navegación (`<nav>`):

| Página HTML | Sección del Menú | Descripción y Elementos Nativos Destacados |
| :--- | :--- | :--- |
| **`index.html`** | **Inicio** | Página principal de bienvenida con declaración institucional, cita textual (`<blockquote>`), cita bibliográfica (`<cite>`) y modal emergente nativo (`<dialog>`). |
| **`nosotros.html`** | **Sobre Nosotros** | Historia de la compañía (`<time>`), pilares fundamentales (`<ol type="I">`) y datos destacados del elenco en un panel lateral (`<aside>`). |
| **`repertorio.html`** | **Programación & Repertorio** | Cartelera de la Temporada 2026 en tabla responsiva (`<table>`), seguimiento de venta de entradas (`<progress>`) y medición de aforo (`<meter>`). |
| **`elenco.html`** | **Elenco Artístico** | Lista de directores, solistas y cuerpo de baile organizados mediante desplegables nativos acordeón (`<details>` y `<summary>`). |
| **`glosario.html`** | **Glosario de Danza** | Definiciones de términos técnicos del ballet clásico en listas explicativas (`<dl>`, `<dt>`, `<dd>`, `<dfn>`). |
| **`multimedia.html`** | **Galería Multimedia** | Galería de imágenes adaptables (`<picture>`, `<img>`, `<figure>`, `<figcaption>`), audio de ensayos (`<audio>`) y video promocional (`<video>`). |
| **`audiciones.html`** | **Audiciones & Registro** | Formulario completo de admisión (`<form>`) con agrupaciones (`<fieldset>`, `<legend>`), selectores de rango (`input[type="range"]`), color (`input[type="color"]`) y lista de sugerencias (`<datalist>`). |
| **`faq.html`** | **Preguntas Frecuentes** | Respuestas a dudas frecuentes sobre requisitos, costos y créditos universitarios en acordeones desplegables (`<details>`). |
| **`contacto.html`** | **Contacto** | Información de ubicación, líneas telefónicas y correo electrónico institucional con marcado de dirección (`<address>`). |

---

## 🎨 Arquitectura de Estilos CSS3 Modular (`/css/`)

El diseño visual está construido mediante una arquitectura modular en **Vanilla CSS3** dividida en 6 archivos:

- **`css/variables.css`**: Define los tokens de diseño y variables CSS (`:root` y `[data-theme="light"]`) para el esquema de colores de gala (Borgoña, Oro, Rosa Zapatillas, Grafito) y soporte para Modo Oscuro/Claro.
- **`css/base.css`**: Normalización CSS, reset global, barra de desplazamiento personalizada y tipografía base (Google Fonts *Cinzel* y *Plus Jakarta Sans*).
- **`css/layout.css`**: Cabecera fija (`position: sticky`), menú de navegación con resaltado automático de página activa (`aria-current="page"` / `.active`), diseño en grillas CSS Grid y puntos de interrupción `@media`.
- **`css/components.css`**: Estilizado de componentes nativos HTML5 (tablas, barras de progreso, acordeones, modales, formularios y elementos multimedia).
- **`css/animations.css`**: Keyframes de entrada y micro-interacciones (`@keyframes fadeIn`, `modalPop`, `pulseGlow`, `goldShimmer`).
- **`css/styles.css`**: Punto de entrada principal que importa todos los módulos via `@import`.

---

## ⚡ Lógica e Interactividad JavaScript (`/js/`)

Ubicado en `js/main.js`, el script frontend proporciona interactividad liviana sin dependencias externas:

1. **Conmutación de Modo Oscuro / Modo Claro**: Persistencia mediante `localStorage` ('`ballet_theme`') y lectura de preferencia del sistema (`prefers-color-scheme`).
2. **Actualización Dinámica de Controles**: Sincronización en vivo del valor numérico e indicador accesible en el slider de autoevaluación física (`input[type="range"]`).
3. **Manejo del Modal Nativo (`<dialog>`)**: Cierre mediante botón, tecla `Escape` o clic ambiental en el backdrop.
4. **Navegación Fluida**: Interacción coherente entre todas las páginas manteniendo el estado del tema de color seleccionado.

---

## 📁 Estructura del Repositorio

```text
web03/
├── index.html            # Página de Inicio
├── nosotros.html         # Sección Sobre Nosotros
├── repertorio.html       # Sección Programación & Repertorio
├── elenco.html           # Sección Elenco Artístico
├── glosario.html         # Sección Glosario de Danza
├── multimedia.html       # Sección Galería Multimedia
├── audiciones.html       # Sección Audiciones & Registro
├── faq.html              # Sección Preguntas Frecuentes
├── contacto.html         # Sección Contacto e Información
├── css/
│   ├── README.md         # Documentación técnica de CSS3
│   ├── styles.css        # Punto de entrada unificado
│   ├── variables.css     # Tokens de diseño y colores
│   ├── base.css          # Reset y tipografía global
│   ├── layout.css        # Cabecera, nav y grids responsivas
│   ├── components.css    # Estilos de componentes HTML5 nativos
│   └── animations.css    # Transiciones y keyframes
├── js/
│   ├── README.md         # Documentación de JavaScript
│   └── main.js           # Lógica frontend y persistencia del tema
├── assets/
│   ├── README.md         # Documentación de recursos multimedia
│   ├── audio/            # Archivos sonoros (.mp3, .ogg)
│   ├── images/           # Fotografía institucional (.jpg)
│   └── video/            # Trailers en video (.mp4, .webm, .vtt)
└── README.md             # Documentación principal del proyecto
```

---

## 🚀 Visualización Local

Para visualizar el portal en local:

1. Clonar o descargar este repositorio en su equipo.
2. Abrir cualquier archivo `.html` (por ejemplo, `index.html`) directamente en cualquier navegador moderno (Chrome, Edge, Firefox, Safari).
3. Para revisar el comportamiento del menú responsive con mejor fidelidad, se recomienda servir el proyecto con un servidor local:
   ```bash
   python -m http.server 8000
   ```
   Luego abre `http://localhost:8000` en tu navegador.
4. Alternativamente, puedes usar Live Server en VS Code.

---

## 📱 Menú Responsive y Navegación Móvil

La navegación principal del sitio fue ajustada para dispositivos móviles con un comportamiento más moderno y accesible:

- Se mantiene una estructura limpia en pantallas grandes.
- En resoluciones medianas y pequeñas aparece un botón de menú desplegable.
- El listado de enlaces se oculta o muestra según el estado del botón, conservando la semántica del `nav` y el marcado de la página activa.
- La experiencia se mantiene consistente en todas las páginas del portal del Ballet UCB.
