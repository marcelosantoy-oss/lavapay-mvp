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

read me 2.0

# LavaPay MVP 🧺

Proyecto mínimo viable de LavaPay con **flujo de recarga simulado**, checkout y historial de transacciones.

## Descripción
- **Frontend:** HTML, CSS, JS
- **Backend:** Node.js + Express (simulado)

## Estructura del proyecto
- `frontend/` → Interfaz web del usuario
- `backend/` → Servidor Node.js simulando endpoints
- `README.md` → Documentación de cada carpeta
- `.gitignore` → Archivos ignorados por Git

## Instrucciones rápidas
1. Correr el backend primero (`npm install` → `npm start` en `backend/`)
2. Abrir `index.html` en `frontend/` o usar `live-server`
3. Disfrutar del flujo simulado de recarga y checkout