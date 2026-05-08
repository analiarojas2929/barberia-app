# 🪒 BarberStyle - Aplicación Web de Barbería

Aplicación web moderna para gestión de reservas de barbería, desarrollada con Next.js 16, React, TypeScript y Tailwind CSS.

## ✨ Características

- 🎨 **Diseño moderno** con animaciones fluidas usando Framer Motion
- 🎨 **Paleta naranja personalizada** (primary-500: #f97316)
- 📅 **Sistema de reservas online** con selección de:
  - Servicios
  - Barberos
  - Fecha y hora
  - Datos de contacto
- 📱 **Diseño responsive** para todos los dispositivos
- 🌙 **Tema oscuro** por defecto
- 🖼️ **Galería de trabajos** con efectos hover
- ⚡ **Navegación suave** con indicadores de progreso
- 💈 **Servicios detallados** con precios y duraciones
- 📍 **Información de contacto** y ubicación

## 🚀 Instalación y Uso

### Requisitos Previos

- Node.js 18 o superior
- npm o yarn

### Instalación

```bash
# Instalación de dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

### Producción

```bash
# Crear build de producción
npm run build

# Iniciar servidor de producción
npm start
```

## 📁 Estructura del Proyecto

```
barberia-app/
├── app/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.tsx       # Barra de navegación
│   │   ├── Hero.tsx         # Sección hero principal
│   │   ├── ServiciosGrid.tsx # Grid de servicios
│   │   ├── Galeria.tsx      # Galería de trabajos
│   │   └── Footer.tsx       # Pie de página
│   ├── data/
│   │   └── servicios.ts     # Datos de servicios y barberos
│   ├── types/
│   │   └── index.ts         # Definiciones TypeScript
│   ├── servicios/
│   │   └── page.tsx         # Página de servicios
│   ├── reservas/
│   │   └── page.tsx         # Página de reservas
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Página de inicio
│   └── globals.css          # Estilos globales
├── tailwind.config.ts       # Configuración de Tailwind
└── package.json
```

## 🎨 Paleta de Colores

La aplicación utiliza una paleta naranja personalizada:

- **Primary 500**: `#f97316` (naranja principal)
- **Primary 600**: `#ea580c` (naranja hover)
- **Background**: `#0a0a0a` (negro)
- **Foreground**: `#ededed` (blanco)

## 📦 Tecnologías Utilizadas

- **Next.js 16** - Framework de React
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **date-fns** - Manejo de fechas

## 🧩 Componentes Principales

### Navbar
Barra de navegación fija con menú responsive y animaciones.

### Hero
Sección principal con llamada a la acción y características destacadas.

### ServiciosGrid
Grid de servicios con información detallada, precios y botones de reserva.

### Galeria
Galería de trabajos realizados con efectos hover.

### Footer
Pie de página con enlaces, horarios y contacto.

### Página de Reservas
Sistema de reservas en 4 pasos:
1. Selección de servicio
2. Selección de barbero
3. Fecha y hora
4. Datos personales y confirmación

## 🎯 Servicios Disponibles

1. **Corte Clásico** - €15 (30 min)
2. **Corte y Barba** - €25 (45 min)
3. **Afeitado Clásico** - €20 (30 min)
4. **Corte Premium** - €30 (60 min)
5. **Diseño de Barba** - €18 (30 min)
6. **Corte Niños** - €12 (25 min)

## 👨‍💼 Barberos

- **Carlos Martínez** - Cortes clásicos y barba
- **Miguel Rodríguez** - Estilos modernos
- **Antonio López** - Afeitado tradicional

## 📞 Contacto

- **Dirección**: Calle Principal 123, 28001 Madrid, España
- **Teléfono**: +34 912 345 678
- **Email**: info@barberstyle.com
- **Horario**: Lun-Vie 9:00-20:00, Sáb 9:00-18:00

## 🌐 Redes Sociales

- Instagram: @barberstyle_oficial
- Facebook: /barberstyle
- Twitter: @barberstyle

## 📝 Notas de Desarrollo

- La aplicación está completamente en español
- Utiliza componentes cliente (`'use client'`) para interactividad
- Las animaciones están optimizadas para rendimiento
- El diseño es mobile-first y completamente responsive
- Los datos de servicios y barberos son estáticos (pueden conectarse a una API)

## 🚀 Próximas Mejoras

- [ ] Integración con backend para reservas reales
- [ ] Panel de administración
- [ ] Sistema de notificaciones por email/SMS
- [ ] Pasarela de pago
- [ ] Sistema de valoraciones y reseñas
- [ ] Chat en vivo
- [ ] Historial de clientes
- [ ] Imágenes reales de trabajos

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

Desarrollado con ❤️ y ☕
