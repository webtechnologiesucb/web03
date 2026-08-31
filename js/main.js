/**
 * JS Lógica Frontend - Ballet UCB Showcase CSS3
 * Manejo de temas (Oscuro/Claro), interactividad de diálogo y sincronización de controles.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. GESTIÓN DE TEMA CLARO / OSCURO CON PERSISTENCIA
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeText = document.getElementById('theme-text');
  const htmlElement = document.documentElement;

  // Cargar tema previo guardado o preferido
  const savedTheme = localStorage.getItem('ballet_theme') || 
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      htmlElement.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Modo Claro';
    } else {
      htmlElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Modo Oscuro';
    }
    localStorage.setItem('ballet_theme', theme);
  }

  // 2. MENÚ RESPONSIVE PARA DISPOSITIVOS MÓVILES
  const header = document.querySelector('header[role="banner"]');
  const nav = document.querySelector('nav[aria-label="Navegación principal del sitio"]');

  if (header && nav) {
    let navToggleButton = header.querySelector('.nav-toggle');

    if (!navToggleButton) {
      navToggleButton = document.createElement('button');
      navToggleButton.type = 'button';
      navToggleButton.className = 'nav-toggle';
      navToggleButton.setAttribute('aria-expanded', 'false');
      navToggleButton.setAttribute('aria-controls', 'main-navigation');
      navToggleButton.setAttribute('aria-label', 'Abrir menú de navegación');
      navToggleButton.innerHTML = '<span></span><span></span><span></span>';
      nav.setAttribute('id', 'main-navigation');
      header.insertBefore(navToggleButton, nav);
    }

    navToggleButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggleButton.setAttribute('aria-expanded', String(isOpen));
      navToggleButton.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });
  }

  // 3. ACTUALIZACIÓN EN VIVO DEL INPUT RANGE (FLEXIBILIDAD)
  const rangeInput = document.getElementById('flexibilidad');
  const rangeLabel = document.getElementById('flexibilidad-label');

  if (rangeInput && rangeLabel) {
    const updateRangeOutput = () => {
      const val = rangeInput.value;
      rangeInput.setAttribute('aria-valuenow', val);
      rangeInput.setAttribute('aria-valuetext', `${val} de 10`);
      
      let badge = document.getElementById('flex-val-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.id = 'flex-val-badge';
        badge.style.cssText = 'margin-left: 10px; font-weight: bold; color: var(--color-gold);';
        rangeLabel.appendChild(badge);
      }
      badge.textContent = `: [ ${val} / 10 ]`;
    };

    rangeInput.addEventListener('input', updateRangeOutput);
    updateRangeOutput(); // Ejecución inicial
  }

  // 4. MANEJO NATIVO DE DIÁLOGO (<dialog>)
  const dialogModal = document.querySelector('dialog');
  if (dialogModal) {
    // Cerrar si hace clic fuera del contenido principal del modal
    dialogModal.addEventListener('click', (event) => {
      const rect = dialogModal.getBoundingClientRect();
      const isInDialog = (rect.top <= event.clientY && event.clientY <= rect.bottom &&
        rect.left <= event.clientX && event.clientX <= rect.right);
      if (!isInDialog) {
        dialogModal.close();
      }
    });
  }
});
