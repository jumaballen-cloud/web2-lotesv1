# Control de calidad de lotes

Supabase Auth gestiona el registro y el inicio de sesión. El servidor de Node.js verifica la identidad y guarda los lotes e inspecciones en SQLite, separados por el identificador de cada usuario. Las contraseñas no se guardan en SQLite.

## Abrir en Windows

1. Detén el servidor anterior con Ctrl+C y descomprime el ZIP en una carpeta nueva.
2. Con Node.js 22.11 o 24 instalado, haz doble clic en **Iniciar.cmd**. El primer inicio instala las dependencias.
3. Usa el correo y contraseña que ya registraste en Supabase. Si es una cuenta nueva, pulsa **Crear cuenta** y confirma tu correo si el servicio lo solicita.
4. Pulsa **Nuevo lote**. La base local comienza vacía.

Si prefieres PowerShell, abre una terminal en la carpeta que contiene package.json y ejecuta en orden los siguientes comandos.

```powershell
npm.cmd install
npm.cmd run dev
```

En otras terminales usa npm install y npm run dev. Abre la dirección indicada junto a Local, normalmente http://127.0.0.1:5173/. Mantén abierta la terminal.

## Almacenamiento

- El archivo .env incluye la URL y clave publicable del proyecto. Se necesita internet para autenticar, verificar y renovar la sesión.
- No se requieren tablas de lotes en Supabase ni ejecutar SQL a mano.
- El archivo backend/lotes.sqlite incluye las tablas locales y se inicializa automáticamente si hace falta. La aplicación no importa ni sincroniza registros de otras versiones o equipos.
- Para guardar una copia de respaldo, cierra el servidor y copia backend/lotes.sqlite. El archivo contiene los datos de todas las cuentas del equipo y debe mantenerse privado.

## Uso

En **Inspeccionar** se registran fecha, cantidades y observaciones. Las revisadas deben estar entre uno y la cantidad del lote. Las defectuosas deben estar entre cero y las revisadas. En **Detalle** puedes aprobar el lote cuando la última inspección registrada tenga cero defectos. Cada nueva inspección deja el lote pendiente de decisión.

## Código

- src/components/Acceso.jsx y src/services/api.js gestionan la sesión y las solicitudes de React.
- backend/acceso.js verifica el token con Supabase Auth y reutiliza la verificación hasta el vencimiento.
- backend/api.js y backend/sqlite.sql gestionan los registros locales.
- src/reglas.js contiene las validaciones comunes.
- npm test prueba la API con un servicio de autenticación simulado y bases temporales.
- npm run build compila la interfaz. npm run preview la sirve junto con la API local.
