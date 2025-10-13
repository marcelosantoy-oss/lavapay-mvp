# 🔹 LavaPay Frontend (MVP Simulado)

Este es el **frontend** de LavaPay, la webapp mínima para simular el flujo de recarga de saldo, historial de transacciones y checkout.  
Este README está pensado para desarrolladores y para documentar la estructura y funcionamiento del frontend.

---

## 📂 Estructura de Archivos

frontend/
├── index.html # Página principal del frontend
├── style.css # Estilos y diseño visual
├── script.js # Lógica de interacción y comunicación con backend
└── README.md # Este archivo de documentación

yaml
Copiar código

---

## ⚡ Funcionalidades

1. **Visualización de saldo**
   - Muestra el saldo actual del usuario (simulado).  
2. **Recargar saldo**
   - Simula la recarga usando un flujo de checkout ficticio.  
   - En la versión MVP, el backend responde con éxito inmediato y un `txId` temporal.  
3. **Historial de transacciones**
   - Lista todas las recargas simuladas que el usuario ha hecho durante la sesión.  
4. **Simulación de checkout**
   - Permite probar el flujo de compra/recaudación sin dinero real.  

---

## 📝 Notas importantes

- Este **frontend solo interactúa con el backend simulado**.  
- No se conecta a sistemas reales de pago aún.  
- Se puede abrir directamente en el navegador usando `live-server` o cualquier servidor local.  
- El diseño está hecho para **aprendizaje y pruebas**, no para producción final.  

---

## 🚀 Cómo usar

1. Abrir la carpeta `frontend/`.  
2. Ejecutar un servidor local (recomendado: [Live Server de VS Code](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)).  
3. Abrir `index.html` en el navegador.  
4. Asegurarse que el backend esté corriendo en `http://localhost:3000` para que las funcionalidades simuladas funcionen.  

---

## 💻 Recomendaciones

- Usar un editor como **VS Code** para facilitar la edición de archivos HTML, CSS y JS.  
- Mantener la estructura de carpetas y nombres de archivos, para que el backend pueda interactuar correctamente con el frontend.  
- Markdown permite documentación con **notas, títulos, listas y enlaces**; este archivo es solo para referencia y no afecta la ejecución de la app.  

---

## 🔧 Próximos pasos (sugeridos)

1. Integrar el flujo de recarga real en fase 2 con Mercado Pago Sandbox.  
2. Mejorar diseño visual y responsive para móviles.  
3. Agregar validaciones y manejo de errores más robusto en el `script.js`.  
4. Documentar también el backend y flujo completo de la aplicación.  

---

> ✅ Este README es solo para referencia y guía del desarrollo del frontend.  
> No se utiliza directamente en la ejecución del código.