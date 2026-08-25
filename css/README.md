# Arquitectura de Hojas de Estilo CSS3 - Ballet UCB

Este directorio almacena la arquitectura **CSS3 modular y adaptable** desarrollada para el Portal Web Oficial del **Ballet de la Universidad Católica Boliviana "San Pablo"**. Todos los módulos de estilo son compartidos uniformemente por las 9 páginas HTML del sitio.

---

## 📂 Archivos y Módulos Implementados

| Archivo | Descripción / Responsabilidad Técnica |
| :--- | :--- |
| **`variables.css`** | **Tokens de diseño**: Define las Custom Properties CSS (`:root` y `[data-theme="light"]`) con los colores de gala (Borgoña, Oro, Rosa Zapatillas, Grafito), sombras, fuentes y tiempos de transición para el soporte de **Modo Oscuro / Modo Claro**. |
| **`base.css`** | **Reset & Tipografía Global**: Resets modernos, normalización de caja (`box-sizing`), personalización de la barra de desplazamiento (`::-webkit-scrollbar`), y estilizado de elementos semánticos (`<mark>`, `<abbr>`, `<blockquote>`, `<cite>`, `<time>`, `<address>`). |
| **`layout.css`** | **Estructura Responsiva & Grids Multi-página**: Cabecera fija pegajosa (`position: sticky`, `backdrop-filter`), menú de navegación con indicador de página activa (`aria-current="page"` y `.active`), maquetación **CSS Grid** para secciones complejas como *Sobre Nosotros* (`2fr 1fr`) y reglas adaptables `@media`. |
| **`components.css`** | **Componentes Nativos Estilizados**: Estilos avanzados para componentes HTML5 nativos compartidos:<br> • Tablas responsivas `.table-responsive` con filas alternadas (*repertorio.html*).<br> • Barras de progreso (`<progress>`) y aforo (`<meter>`) con gradientes dinámicos.<br> • Desplegables acordeón (`<details>` y `<summary>`) con indicador vectorial animado (`::after`) (*elenco.html* y *faq.html*).<br> • Diálogo modal nativo (`<dialog>`) con backdrop esmerilado (`::backdrop`) (*index.html*).<br> • Formulario completo con selector de rango (`input[type="range"]`), color picker (`input[type="color"]`) y botones (*audiciones.html*).<br> • Contenedores multimedia `<figure>`, `<picture>`, `<audio>` y `<video>` (*multimedia.html*). |
| **`animations.css`** | **Keyframes & Micro-interacciones**: Animaciones CSS3 (`@keyframes fadeIn`, `fadeInDown`, `modalPop`, `pulseGlow`, `goldShimmer`) y clases utilitarias para entradas de contenido suaves. |
| **`styles.css`** | **Punto de Entrada Unificado**: Archivo principal que importa secuencialmente todos los módulos mediante sentencias `@import`. Vinculado en las 9 páginas HTML. |

---

## 🎨 Paleta de Colores Teatral (Variables CSS)

- `--color-primary`: `#800020` (Borgoña / Crimson)
- `--color-gold`: `#d4af37` (Oro de Telón)
- `--color-rose`: `#e6b8c8` (Rosa Zapatillas)
- `--bg-body`: `#0a0d14` (Modo Oscuro) / `#f8fafc` (Modo Claro)
- `--font-title`: `'Cinzel', serif`
- `--font-body`: `'Plus Jakarta Sans', sans-serif`
