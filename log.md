# Notas del Proyecto - Telebachillerato Chichimantla Segundo

## Registro de Cambios y Tareas

- **2026-08-20**:
  - Se comentó temporalmente la funcionalidad de inicio de sesión (`login.php`) y su backend/callback (`callback.php`) para el servidor de Microsoft.
  - Se comentó el enlace de acceso ("Servicios Alumnos") en la página principal (`index.php`).
- **2026-08-21**:
  - Se implementó la configuración mediante `.env` y seguridad con `.htaccess` en el repositorio para desarrollo local.
  - **Decisión de Producción:** Los archivos `.env` y `.htaccess` fueron eliminados del servidor de producción (hosting) temporalmente para evitar errores 500 y porque no se requieren actualmente en producción. En el repositorio de GitHub y entorno de desarrollo se seguirán utilizando y actualizando de manera normal.
  - **Mejoras UI en Gobernanza IA:** Se agregó la galería de "Evidencias de Implementación y Herramientas Digitales". Se implementó un modal (Lightbox) en JS/CSS nativo para ampliar las imágenes de evidencia al hacer clic. Además, se añadió un enlace externo al programa Microsoft Innovative Educator Expert (MIEE).
- **2026-12-18**:
  - **Nueva sección institucional — Mundo Escolar Minecraft:** Se creó la página interactiva `mundominecraft.html` junto con `css/minecraft.css` y `js/minecraft.js`, con portada común y 3 vistas diferenciadas por audiencia (*Estudiantes*, *Padres y Tutores*, *Docentes*), acordeones *mobile-first* de comandos y FAQ, y botones de copiado rápido para los datos de conexión.
  - Se integró la sección `#mundo-minecraft` y los enlaces de navegación en `index.php`, y se actualizó `.env.example` con variables de ejemplo para despliegue FTP (manteniendo `.env` excluido de Git).
  - Se publicó la actualización en el servidor de producción (`tbchichimantlaseg.edu.mx`).
  - **Seguridad en Mundo Escolar Minecraft:** Se retiraron la dirección pública y el puerto del servidor de `mundominecraft.html` para evitar accesos externos no autorizados; ahora se indica a los estudiantes solicitar los datos de conexión vigentes directamente a su docente.
  - **Ejemplos de comandos en Vista Estudiantes:** Se añadieron reglas rápidas de sintaxis y ejemplos prácticos paso a paso en las 6 categorías de comandos de `mundominecraft.html` (con estilos en `css/minecraft.css`) para orientar el uso adecuado por parte del alumnado.
  - **Armonización visual institucional:** Se unificó `mundominecraft.html`, `css/minecraft.css`, `js/minecraft.js` y la sección `#mundo-minecraft` de `index.php` con la identidad gráfica oficial de `index.php` y `gobernanzaia.html` (header `.transparent-nav`, hero `.hero-area` con `home-background.jpg`, paleta `#374050` / `#FF6700` / `#0056b3`, fondo `#f4f7f6` y cierre CTA con `cta2-background.jpg`).
- **2026-12-19**:
  - **Auditoría y mejoras responsivas móviles en todo el sitio (`index.php`, `gobernanzaia.html`, `mundominecraft.html`, `css/style.css`, `css/minecraft.css`, `js/main.js`):**
    - Se corrigió el mapa de Google embebido de ancho fijo (`600px`) en `index.php` envolviéndolo en un contenedor responsivo `.map-responsive`, además de corregir ID duplicado y etiqueta de cierre extra.
    - Se mejoró el menú hamburguesa móvil en `css/style.css` y `js/main.js` (ícono visible sobre fondo oscuro, espaciado compacto de enlaces, cierre automático al tocar un enlace o fuera del menú, logo escalado a 64 px en celular y desactivación de `background-attachment: fixed` en móviles).
    - Se ajustaron paddings, tipografía, alineación y modal Lightbox para pantallas pequeñas en `gobernanzaia.html`.
    - Se optimizaron las cuadrículas (`minmax(min(..., 100%), 1fr)`), envoltorio de comandos largos y tablas apiladas en tarjetas móviles sin scroll horizontal en `css/minecraft.css`.
  - **Tabla curricular MCCEMS (1.° a 6.° semestre) en Vista Docentes:** Se agregó en `mundominecraft.html` una tabla completa por semestre (1.er a 6.° semestre del bachillerato en México bajo el MCCEMS) con las UAC oficiales y su relación pedagógica con Mundo Escolar Minecraft, totalmente responsiva en tarjetas apiladas con etiquetas en móvil (`css/minecraft.css`).
