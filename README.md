# Curriculum-Jacobo

Sitio del currículum de Adrián Jacobo, hecho con React, Vite y TypeScript.

- `npm install` y `npm run dev`: desarrollo local.
- `npm run build`: comprueba tipos y genera `dist/`.
- `docker compose up -d --build`: compila y sirve el sitio con nginx en el puerto 80 del contenedor.

Los textos, empleos, proyectos y reseñas están en `src/content.ts`. El PDF está en `public/resources/`;
si cambia de nombre, actualiza `contact.cv` en `src/content.ts`, el atributo `download` en `src/App.tsx`
y el enlace de `index.html`.
