# 🔹 LavaPay Backend (MVP Simulado)

Este es el **backend** de LavaPay, encargado de simular el flujo de recarga, checkout y consultas de saldo/historial.  
Este README está pensado para desarrolladores y documentación interna del proyecto.

---

## 📂 Estructura de Archivos

backend/
├── index.js # Archivo principal del servidor Node.js
├── package.json # Dependencias y scripts del proyecto
├── package-lock.json # Lockfile generado por npm
├── node_modules/ # Librerías instaladas por npm
├── .env.example # Variables de entorno de ejemplo
└── README.md # Este archivo de documentación

yaml
Copiar código

---

## ⚡ Funcionalidades del Backend

1. **Servidor Express**
   - Servidor Node.js con Express corriendo en el puerto definido en `.env` o por defecto `3000`.  
2. **Endpoints simulados**
   - `GET /` → Verifica que el servidor está activo. Retorna mensaje de estado.  
   - `POST /checkout` → Simula un checkout y devuelve un `txId` ficticio junto con `userId` y `amount`.  
   - Se puede extender fácilmente con endpoints para saldo, historial, etc.  

---

## 📝 Notas importantes

- Este backend **solo es de prueba y simulación**.  
- No procesa pagos reales; toda transacción es ficticia y generada por el servidor.  
- Se comunica con el frontend vía **HTTP** (CORS habilitado si se necesita).  
- Se usa **ES Modules** (`import`) en lugar de `require`.  

---

## 💻 Cómo usar

1. Instalar dependencias:
```bash
npm install
Crear archivo de entorno .env basado en .env.example:

ini
Copiar código
PORT=3000
Ejecutar servidor:

bash
Copiar código
npm start
Verificar que funciona abriendo el navegador o Postman en:

arduino
Copiar código
http://localhost:3000/
Debe responder: ✅ Backend LavaPay (simulado) activo.

🔧 Variables de Entorno
PORT → Puerto donde corre el servidor.

Más adelante se pueden agregar: API keys, credenciales de servicios de pago, base de datos, etc.

🛠 Scripts disponibles
npm start → Inicia el servidor en modo producción simulada.

npm run dev → (Opcional) iniciar con nodemon para desarrollo con live reload.

📌 Notas para desarrolladores
Para agregar nuevos endpoints, editar index.js y definir rutas Express.

Para pruebas con frontend, asegurarse que la URL del backend coincida con fetch en script.js.

Este README es solo de referencia, no afecta la ejecución del código.