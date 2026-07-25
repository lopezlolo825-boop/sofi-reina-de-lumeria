# Sofi y el Reino de las Diez Estrellas

Aventura móvil instalable creada para el 21.º cumpleaños de Sofi.

## Incluye

- Historia fantástica en ocho capítulos conectados.
- Ocho pruebas avanzadas y diez regalos.
- Nombres reales ocultos hasta abrir Google Maps.
- Guardado automático y copia de seguridad.
- Cámara integrada con disparador real al final de cada capítulo.
- Ocho fotografías guardadas solamente en el teléfono.
- Galería final y creación de un collage descargable.
- Sonidos creados por el navegador, sin archivos externos.
- Modo secreto del Guardián.
- Instalación como aplicación y funcionamiento sin conexión.
- Proyecto estático, sin cuentas ni recopilación de datos.

## Probar en ordenador

No abras `index.html` con doble clic. En la carpeta ejecuta:

```bash
python -m http.server 8000
```

Después abre `http://localhost:8000`.

## Publicar

Lee `docs/DEPLOYAR.md`.

## Personalizar

Lee `docs/PERSONALIZAR.md`.

## Modo del Guardián

Toca siete veces el sello dorado de la portada. Código: `2407`.


## Fotografías y privacidad

Al final de cada capítulo aparece una misión fotográfica distinta. La opción principal abre una cámara en directo dentro de la web y muestra un botón circular para disparar.

Las imágenes se guardan en el almacenamiento privado del navegador del teléfono. No se envían a Vercel, GitHub ni ningún servidor.

No borres los datos de Safari o Chrome antes de terminar la aventura. La copia de seguridad de texto no incluye las fotografías. Al final, usa **Guardar collage de la aventura** para conservarlas también fuera de la aplicación.

La cámara integrada necesita que la web esté publicada con HTTPS. Las direcciones de Vercel ya utilizan HTTPS.

## Cámara y galería

Lee `docs/FOTOS_Y_GALERIA.md`.
