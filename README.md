# BBVA Perú - Clone Vue 3 + Tailwind CSS

Proyecto completo de una interfaz bancaria BBVA Perú con Vue 3 (Composition API) y Tailwind CSS.

## ✨ Características

- **Vue 3 Composition API**: Código moderno y eficiente
- **Vue Router**: Navegación entre 3 vistas principales
- **Tailwind CSS**: Estilos completamente responsive
- **3 Vistas Funcionales**:
  - **Login** (`/`) - Formulario de acceso con navegación a Dashboard y Afiliación
  - **Afiliación** (`/afiliacion`) - Registro de nuevos clientes
  - **Dashboard** (`/dashboard`) - Panel principal con cuentas, beneficios y widgets

## 📁 Estructura del Proyecto

```
banco/
├── src/
│   ├── views/
│   │   ├── Login.vue           # Vista de login
│   │   ├── Afiliacion.vue      # Vista de afiliación
│   │   └── Dashboard.vue       # Panel de control
│   ├── router/
│   │   └── index.js            # Configuración de rutas
│   ├── App.vue                 # Componente raíz
│   ├── main.js                 # Punto de entrada
│   └── style.css               # Estilos globales
├── index.html                  # HTML principal
├── vite.config.js              # Configuración de Vite
├── tailwind.config.js          # Configuración de Tailwind
├── postcss.config.js           # Configuración de PostCSS
└── package.json                # Dependencias
```

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar servidor de desarrollo
```bash
npm run dev
```

El proyecto se abrirá automáticamente en `http://localhost:5173`

### 3. Build para producción
```bash
npm run build
```

## 🎯 Navegación

- **Login Page** (`/`): Punto de entrada
  - Botón "Ingresar" → Navega a `/dashboard`
  - Botón "Afíliate" → Navega a `/afiliacion`

- **Affiliation Page** (`/afiliacion`): Formulario de registro
  - Botón "Continuar" → Simula procesamiento

- **Dashboard** (`/dashboard`): Panel principal con:
  - Menú de navegación principal
  - Carrusel de beneficios (funcionando)
  - Toggle de importes
  - Tabla de cuentas
  - Acordeones interactivos
  - FAB de chat

## 🎨 Colores Corporativos

- **Azul Marino**: `#003366` (`bbva-dark`)
- **Azul Oscuro**: `#072146` (`bbva-navy`)
- **Azul Intenso**: `#0052cc` (`bbva-blue`)
- **Azul Clásico**: `#004481` (`bbva-light-blue`)
- **Teal**: `#17a2b8` (`teal-bbva`)

## 📱 Responsive Design

El proyecto es completamente responsive y se adapta a:
- Computadoras de escritorio (16:9)
- Tablets
- Dispositivos móviles

## 🔧 Tecnologías Utilizadas

- **Vue 3**: Framework progresivo JavaScript
- **Vue Router 4**: Enrutamiento de cliente
- **Tailwind CSS 3**: Framework CSS utilitario
- **Vite**: Build tool moderno y rápido
- **Font Awesome 6**: Iconos profesionales

## 📝 Notas

- Todos los formularios tienen validación básica de UX
- Los botones de navegación funcionan con `router.push()`
- Los componentes usan la Composition API de Vue 3
- Las clases de Tailwind replican exactamente el diseño de las imágenes

## 🎭 Componentes Interactivos

- ✅ Toggle de contraseña (mostrar/ocultar)
- ✅ Carrusel de beneficios con flechas
- ✅ Toggle de importes (ON/OFF)
- ✅ Acordeones expandibles
- ✅ Checkboxes personalizados
- ✅ Dropdowns funcionales

---

**Desarrollado con Vue 3 + Tailwind CSS** 🚀
