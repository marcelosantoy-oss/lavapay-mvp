# LavaPay-MVP (Demo Simulado)
Proyecto base para el MVP de LavaPay (versión simulada).
Incluye frontend mínimo (recarga simulada) y backend Express sencillo.

## Estructura
- frontend/: WebApp mínima (index.html, script.js, style.css)
- backend/: Servidor Express con endpoints simulados

## Cómo ejecutar localmente
1. Clona el repo
2. Frontend: Abre `frontend/index.html` en tu navegador.
3. Backend:
   - Ve a `backend/`
   - `npm install`
   - `node index.js`
   - El backend por defecto corre en `http://localhost:3000`

## Despliegue (Vercel)
- Puedes desplegar el frontend como un proyecto estático en Vercel (carpeta frontend).
- El backend también se puede desplegar en Vercel como servidor Node (carpeta backend).

## Notas
- La recarga es simulada (usa localStorage).
- Fase 2: integraremos pasarelas reales como Mercado Pago / OXXO.
