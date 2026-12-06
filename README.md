# Una sorpresa para ti

Página estática de cumpleaños con cuenta regresiva y cinco momentos interactivos. No necesita instalar dependencias ni ejecutar una compilación.

Incluye una melodía original de piano sintetizado, inspirada en la música clásica romántica. Se activa o pausa con el botón «Activar música» y continúa entre las vistas. Los navegadores requieren una interacción antes de reproducir sonido.

Durante la cuenta regresiva, el botón «Descubre cómo fue pensado» muestra una breve historia del detalle. Al llegar la fecha, deja de aparecer junto con el contador.
Al terminar la cuenta regresiva se solicita el código que está en la caja de regalo antes de mostrar la sorpresa. Al recargar la página se vuelve a pedir.

## Personalización

- En `script.js`, cambia `birthday` por la fecha, hora y zona horaria deseadas. La fecha inicial es el 28 de diciembre de 2026 a medianoche en UTC-05:00. Al llegar ese instante se solicita el código.
- Actualiza el texto «28 de diciembre» en `index.html` para que coincida con la fecha elegida.
- Edita el código, el nombre de la destinataria, la historia del detalle, los títulos, párrafos y firma de la introducción y la carta en `textos.js`. Cambia únicamente el contenido entre las comillas invertidas (`). Puedes añadir o quitar párrafos: cada uno debe estar entre comillas invertidas y seguido de una coma. Evita usar comillas invertidas o `${` dentro del texto.
- Antes de la fecha, el botón «Probar la sorpresa» aparece en el contador al abrir la página desde un archivo local o desde localhost. Permite probar el formulario con el código sin cambiar el contador para otras visitas.
- También puedes revisar las etapas con `?preview=1` al final de la dirección, por ejemplo `https://tu-sitio.pages.dev/?preview=1`, e introducir el código. La cuenta regresiva y el código son parte de la experiencia visual, no mecanismos de seguridad: el código y el contenido son públicos en los archivos del sitio.

## Publicar en Cloudflare Pages

1. Sube estos archivos a un repositorio de GitHub o GitLab.
2. En Cloudflare, entra en **Workers & Pages**, crea una aplicación de **Pages** y conecta el repositorio.
3. Selecciona el framework **None**. Deja el comando de compilación vacío y establece el directorio de salida en `/` (raíz del repositorio).
4. Despliega. También puedes usar la carga directa de Pages subiendo todos los archivos y la carpeta `assets`.

La fotografía está incluida en `assets`, por lo que no depende de un servidor externo. Las fuentes se cargan desde Google Fonts; si no están disponibles se utilizan fuentes del dispositivo.

Fotografía floral: [Unsplash](https://images.unsplash.com/photo-1519378058457-4c29a0a2efac).
