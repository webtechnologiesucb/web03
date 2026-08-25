# Directorio JavaScript - Ballet UCB

Este directorio contiene la lógica frontend liviana en **JavaScript Vanilla** para dar soporte a la interactividad, accesibilidad, conmutación de temas y persistencia global en todas las páginas del portal del **Ballet UCB**.

---

## 📄 Módulos y Archivos Implementados

### `main.js`
Script principal de interacción del cliente sin dependencias externas, incluido de forma diferida (`defer`) en las 9 páginas HTML del sitio.

#### Funcionalidades Clave:

1. **Gestión de Tema Claro / Oscuro con Persistencia Multi-página**:
   - Detecta la preferencia del sistema operativo (`prefers-color-scheme`) o recupera el tema guardado en `localStorage` (`'ballet_theme'`).
   - Al presionar el botón `#theme-toggle`, conmuta el atributo `data-theme="light"` en `document.documentElement` (`<html>`), reasignando las Variables CSS de color.
   - Mantiene la preferencia elegida de forma consistente al navegar entre las distintas páginas del sitio (`index.html`, `nosotros.html`, `repertorio.html`, etc.).
   - Sincroniza dinámicamente el icono (☀️ / 🌙) y la etiqueta descriptiva del botón.

2. **Sincronización en Vivo del Control de Rango (`input[type="range"]`)**:
   - Escucha los eventos `input` en el slider de autoevaluación física (`#flexibilidad`) en la página de audiciones (`audiciones.html`).
   - Genera dinámicamente una insignia o badge dorada `: [ N / 10 ]` junto al label y actualiza las propiedades ARIA accesibles (`aria-valuenow` y `aria-valuetext`).

3. **Interactividad Accesible para el Modal Nativo (`<dialog>`)**:
   - Administra la apertura y cierre del elemento `<dialog>` en la página de inicio (`index.html`).
   - Permite cerrar la ventana modal al hacer clic en el backdrop ambiental (fuera del área del diálogo) o al pulsar la tecla `Escape`.

---

## 🛠️ Buenas Prácticas Aplicadas
- Ejecución diferida con el atributo `defer` en `<script src="js/main.js" defer></script>`.
- Inicialización envuelta en el evento `DOMContentLoaded`.
- Verificación segura de presencia de elementos en el DOM antes de adjuntar event listeners para funcionamiento transparente en páginas donde algunos componentes específicos no están presentes.
- Modificación directa del DOM mediante Selectores y Atributos Estándar sin librerías ni dependencias pesadas.
