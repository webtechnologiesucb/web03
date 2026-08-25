# Directorio de Recursos Multimedia (Assets) - Ballet UCB

Este directorio almacena los recursos visuales, sonoros y audiovisuales integrados en la maquetación responsiva y el showcase de elementos nativos HTML5 del **Ballet de la Universidad Católica Boliviana "San Pablo"**.

---

## 📂 Organización y Subdirectorios

### 1. `assets/images/`
Contiene la fotografía institucional y de repertorio integrada principalmente en la página `multimedia.html` y como póster promocional en elementos de video:
- **`elenco-grande.jpg`**: Fotografía principal del elenco en el saludo final de la obra *"Giselle"* en el Teatro Municipal Alberto Saavedra Pérez.
- *Uso en HTML*: Imagen adaptable responsiva (`<picture>` con `source (min-width)` y `loading="lazy"` para optimización de carga en `multimedia.html`).

### 2. `assets/audio/`
Pistas sonoras de entrenamiento y acompañamiento de ensayos integradas en `multimedia.html`:
- **Formatos soportados**: MP3 (`.mp3`) y Ogg (`.ogg`) para garantizar máxima compatibilidad entre navegadores web.
- *Ejemplo en HTML*: Pieza de piano para ejercicios de *Adagio* en barra con reproductor nativo `<audio controls>`.

### 3. `assets/video/`
Tráileres y registros audiovisuales de las funciones del elenco integrados en `multimedia.html`:
- **Formatos soportados**: MP4 (`.mp4`) y WebM (`.webm`) para la etiqueta nativa `<video controls poster="...">`.
- **Subtítulos y Accesibilidad**: Archivos VTT (`.vtt`) vinculados mediante la etiqueta `<track kind="subtitles">`.

---

## 💡 Buenas Prácticas de Optimización Aplicadas
- **Carga Diferida (`loading="lazy"`)**: Aplicada en elementos de imagen para mejorar el rendimiento de renderizado inicial.
- **Fallbacks Múltiples**: Uso de múltiples fuentes `<source>` en elementos `<picture>`, `<audio>` y `<video>` para compatibilidad multiplataforma.
- **Accesibilidad**: Descripciones detalladas mediante atributos `alt`, etiquetas `<figcaption>` y atributos descriptivos `aria-label`.
