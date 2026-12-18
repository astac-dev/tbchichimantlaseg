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
