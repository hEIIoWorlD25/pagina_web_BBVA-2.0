# 📊 Guía de Configuración - BBVA Perú con MySQL

## 🎯 Requisitos Previos

✅ Node.js (v16+) instalado
✅ MySQL Server corriendo localmente
✅ Cliente MySQL (MySQL Workbench o similar)

---

## 📁 PASO 1: Crear la Base de Datos

### Opción A: Usando MySQL Workbench

1. Abre **MySQL Workbench**
2. Conéctate a tu servidor local (Host: localhost, Puerto: 3306, Usuario: root, Contraseña: 290665)
3. Abre un nuevo tab de Query
4. **Copia y pega el contenido completo del archivo:** `database/schema.sql`
5. **Ejecuta** (Ctrl+Shift+Enter o el botón de Execute)

### Opción B: Usando línea de comandos

```bash
mysql -h localhost -u root -p290665 < database/schema.sql
```

### Verificar que la BD se creó correctamente

```sql
USE BancoDB;
SHOW TABLES;
```

Deberías ver 4 tablas:
- usuarios
- afiliaciones
- cuentas
- transacciones

---

## 📦 PASO 2: Instalar Dependencias

En la carpeta raíz del proyecto:

```bash
npm install
```

Esto instalará:
- Express (servidor web)
- mysql2 (conector MySQL)
- bcryptjs (encriptación de contraseñas)
- cors (permisos de origen cruzado)
- dotenv (variables de entorno)
- jsonwebtoken (autenticación)
- nodemon (desarrollo con auto-reload)

---

## 🔐 PASO 3: Configurar Variables de Entorno

El archivo `.env` ya está configurado con tus credenciales:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=290665
DB_NAME=BancoDB
PORT=5000
JWT_SECRET=tu_clave_secreta_super_segura_2024_bbva_banco
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

⚠️ En producción, **CAMBIA** `JWT_SECRET` a algo más seguro.

---

## 🚀 PASO 4: Ejecutar el Servidor Backend

En la carpeta raíz:

```bash
npm run server
```

O con auto-reload durante desarrollo:

```bash
npm run server-dev
```

Verás en la consola:

```
=====================================
🚀 BBVA API Server iniciado
📍 http://localhost:5000
📊 Salud: http://localhost:5000/api/health
=====================================
```

---

## 🎨 PASO 5: Ejecutar el Frontend (en otra terminal)

```bash
npm run dev
```

Accede a: `http://localhost:5174/`

---

## 📡 ENDPOINTS DISPONIBLES

### Autenticación
- **POST** `/api/auth/login` - Iniciar sesión
- **POST** `/api/auth/verify` - Verificar token

### Afiliación
- **POST** `/api/afiliacion/registrar` - Registrar nuevo usuario
- **GET** `/api/afiliacion/estado/:numero_documento` - Obtener estado
- **GET** `/api/afiliacion/listar` - Listar todas las afiliaciones

### Usuarios
- **GET** `/api/users/perfil` - Obtener perfil del usuario
- **GET** `/api/users/cuentas` - Obtener cuentas
- **GET** `/api/users/cuentas/:cuenta_id` - Detalles de cuenta
- **POST** `/api/users/transacciones` - Crear transacción

---

## 🧪 PRUEBA LOS ENDPOINTS

### 1. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "tipo_documento": "DNI",
    "numero_documento": "12345678",
    "contraseña": "123456789"
  }'
```

**Respuesta esperada:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": {
    "id": 1,
    "tipo_documento": "DNI",
    "numero_documento": "12345678",
    "cuentas": [...]
  }
}
```

### 2. Registrar Afiliación
```bash
curl -X POST http://localhost:5000/api/afiliacion/registrar \
  -H "Content-Type: application/json" \
  -d '{
    "tipo_documento": "DNI",
    "numero_documento": "98765432",
    "nombre_completo": "Juan García López",
    "tipo_cuenta": "CORRIENTE",
    "email": "juan@example.com",
    "telefono": "912345678",
    "contraseña": "MiPassword123",
    "confirmar_contraseña": "MiPassword123",
    "acepta_terminos": true
  }'
```

### 3. Health Check
```bash
curl http://localhost:5000/api/health
```

---

## 🗂️ ESTRUCTURA DEL PROYECTO

```
banco/
├── config/
│   └── database.js          # Conexión a MySQL
├── routes/
│   ├── auth.js             # Login y autenticación
│   ├── afiliacion.js       # Registro de usuarios
│   └── users.js            # Perfiles y cuentas
├── database/
│   └── schema.sql          # Script de BD
├── src/
│   ├── services/
│   │   └── api.js          # Cliente API (frontend)
│   ├── views/
│   │   ├── Login.vue
│   │   ├── Afiliacion.vue
│   │   └── Dashboard.vue
│   └── ...
├── server.js               # Servidor Express
├── .env                    # Variables de entorno
└── package.json
```

---

## 🔍 VERIFICAR DATOS EN MySQL

Para ver los datos guardados:

```sql
USE BancoDB;

-- Ver usuarios
SELECT * FROM usuarios;

-- Ver afiliaciones
SELECT * FROM afiliaciones;

-- Ver cuentas
SELECT * FROM cuentas;

-- Ver transacciones
SELECT * FROM transacciones;
```

---

## ⚠️ SOLUCIONAR PROBLEMAS

### Error: "ECONNREFUSED" - MySQL no responde
- Verifica que MySQL está corriendo
- Comprueba las credenciales en `.env`
- Abre MySQL Workbench y conecta manualmente

### Error: "Faltan campos requeridos"
- Asegúrate de enviar todos los campos en el POST
- Revisa la consola del backend para más detalles

### Token expirado
- Los tokens expiran en 7 días (configurable en `.env`)
- Haz login nuevamente

---

## 🎓 SIGUIENTES PASOS

1. ✅ Base de datos creada
2. ✅ Backend funcionando
3. ✅ Endpoints probados
4. ⏳ Integrar API Service en Vue 3
5. ⏳ Mostrar datos desde BD en Dashboard

¡Todo listo! 🚀
