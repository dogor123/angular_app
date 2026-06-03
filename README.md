# 📋 CRUD de Personas — Angular + Node.js + SQL Server

Aplicación web para gestionar personas (crear, ver, editar y eliminar) usando Angular en el frontend y Node.js con SQL Server en el backend.

---

## 🧰 Lo que necesitas instalar antes de empezar

### 1. Node.js
- Entra a https://nodejs.org
- Descarga la versión **LTS** (la que dice "Recomendado para la mayoría")
- Instálalo con todas las opciones por defecto
- Para verificar que quedó bien, abre una terminal y escribe:
  ```
  node --version
  ```
  Debe aparecer algo como `v20.x.x`

### 2. Angular CLI
- Con Node ya instalado, abre una terminal y ejecuta:
  ```
  npm install -g @angular/cli
  ```
- Para verificar:
  ```
  ng version
  ```

### 3. SQL Server
- Descarga **SQL Server Express** (gratis) desde:
  https://www.microsoft.com/es-es/sql-server/sql-server-downloads
- También instala **SQL Server Management Studio (SSMS)** desde:
  https://learn.microsoft.com/es-es/sql/ssms/download-sql-server-management-studio-ssms

---

## 🗄️ Configurar la base de datos

### Paso 1 — Abre SSMS y conéctate
- Abre **SQL Server Management Studio**
- En "Nombre del servidor" pon el nombre de tu PC seguido de `\SQLEXPRESS`, por ejemplo:
  ```
  MI-PC\SQLEXPRESS
  ```
- Autenticación: **Autenticación de Windows**
- Clic en **Conectar**

### Paso 2 — Ejecuta el script SQL
- En SSMS, haz clic en **Nueva consulta**
- Copia y pega todo el contenido del archivo `database.sql` que está en la carpeta `personas-api/`
- Presiona **F5** o el botón **Ejecutar**
- Debe aparecer el mensaje: *"Comando completado correctamente"*

---

## ⚙️ Configurar la API (Node.js)

### Paso 1 — Averigua el puerto de tu SQL Server
- En SSMS, abre **Nueva consulta** y ejecuta:
  ```sql
  EXEC xp_readerrorlog 0, 1, N'Server is listening on';
  ```
- Busca una línea que diga `ipv4` y anota el número del puerto (normalmente `1433`)

### Paso 2 — Configura el archivo .env
- Dentro de la carpeta `personas-api/` hay un archivo llamado `.env`
- Ábrelo con el Bloc de notas y edítalo así:
  ```
  PORT=3000
  DB_SERVER=localhost
  DB_PORT=1433
  DB_DATABASE=angular_bd
  DB_USER=personas_user
  DB_PASSWORD=123456
  ```
- Cambia `DB_PORT` por el número que encontraste en el paso anterior si es diferente

### Paso 3 — Instala las dependencias y arranca el servidor
- Abre una terminal **dentro de la carpeta `personas-api/`**

  > 💡 Tip: en el Explorador de Windows, entra a la carpeta, haz clic en la barra de direcciones, escribe `cmd` y presiona Enter

- Ejecuta:
  ```
  npm install
  node src/server.js
  ```
- Debe aparecer:
  ```
  Conectado a SQL Server
  Servidor corriendo en http://localhost:3000
  ```
- ⚠️ **Deja esta terminal abierta** — si la cierras, el servidor se apaga

---

## 🖥️ Configurar el Frontend (Angular)

- Abre **otra terminal** (sin cerrar la del servidor) dentro de la carpeta `angular-personas/`
- Ejecuta:
  ```
  npm install
  ng serve
  ```
- Debe aparecer:
  ```
  ➜  Local:   http://localhost:4200/
  ```
- ⚠️ **Deja esta terminal abierta también**

---

## 🚀 Usar la aplicación

- Abre tu navegador y entra a:
  ```
  http://localhost:4200
  ```
- Ya puedes crear, editar y eliminar personas

---

## 📁 Estructura del proyecto

```
personas-api/          ← Backend (Node.js)
├── src/
│   ├── app.js         ← Configuración Express y CORS
│   ├── server.js      ← Arranque del servidor
│   ├── config/
│   │   └── db.js      ← Conexión a SQL Server
│   ├── controllers/
│   │   └── persona.controller.js  ← Lógica CRUD
│   └── routes/
│       └── persona.routes.js      ← Rutas de la API
├── .env               ← Variables de entorno (NO subir a GitHub)
├── .env.example       ← Plantilla del .env
└── database.sql       ← Script para crear la BD

angular-personas/      ← Frontend (Angular)
└── src/app/
    ├── persona.service.ts     ← Conexión con la API
    ├── personas.page.ts       ← Lógica del componente
    └── personas.page.html     ← Interfaz visual
```

---

## ❗ Problemas frecuentes

**"Error conexión DB" al arrancar el servidor**
- Verifica que SQL Server esté corriendo: abre el **Administrador de tareas** → pestaña Servicios → busca `MSSQL$SQLEXPRESS` y que diga "En ejecución"
- Verifica que el puerto en el `.env` sea el correcto

**La página carga pero no muestra datos**
- Asegúrate de que la terminal del servidor Node esté abierta y sin errores
- Verifica que la URL del navegador sea exactamente `http://localhost:4200`

**"El nombre es requerido" al crear**
- El campo Nombre no puede estar vacío

**Los cambios no se guardan**
- Verifica que el servidor Node esté corriendo (terminal abierta)
- Revisa que ejecutaste el `database.sql` completo en SSMS

---

## 🔑 Credenciales por defecto

| Campo    | Valor         |
|----------|---------------|
| Usuario  | personas_user |
| Password | 123456        |
| BD       | angular_bd    |
| Puerto   | 1433          |

> ⚠️ Cambia la contraseña si vas a usar esto en un entorno real

Imagenes:

<img width="738" height="607" alt="image" src="https://github.com/user-attachments/assets/6dae34be-8dc1-40ba-9fcd-f69b91c2de90" />
