# Consultas Dr. Leyva - Sistema de Citas Médicas

Una página web moderna para agendar citas médicas con el Dr. Leyva, diseñada con colores verde, rojo y azul, y completamente funcional para uso online.

## 🏥 Características

- **Diseño Moderno**: Interfaz limpia y profesional con gradientes y animaciones suaves
- **Esquema de Colores**: Verde, rojo y azul como colores principales
- **Responsive**: Compatible con dispositivos móviles y tablets
- **Formulario de Citas**: Sistema completo de agendamiento con validación
- **Secciones Completas**:
  - Hero section con información del doctor
  - Servicios médicos disponibles
  - Formulario de agendamiento de citas
  - Información de contacto
  - Footer con enlaces sociales

## 🚀 Cómo usar

### Opción 1: Abrir directamente
1. Navega a la carpeta del proyecto
2. Haz doble clic en `index.html`
3. Se abrirá en tu navegador predeterminado

### Opción 2: Servidor local (recomendado)
1. Ejecuta `start-server.bat`
2. Abre tu navegador en `http://localhost:8000`
3. Para detener el servidor, presiona `Ctrl+C` en la terminal

## 📁 Estructura del Proyecto

```
Consultas-Dr-Leyva/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
├── start-server.bat    # Script para iniciar servidor local
└── README.md          # Este archivo
```

## 🎨 Paleta de Colores

- **Verde Principal**: #2E7D32 (Primary Green)
- **Verde Claro**: #4CAF50 (Light Green)
- **Verde Oscuro**: #1B5E20 (Dark Green)
- **Rojo Acento**: #D32F2F (Accent Red)
- **Rojo Claro**: #F44336 (Light Red)
- **Azul Acento**: #1976D2 (Accent Blue)
- **Azul Claro**: #2196F3 (Light Blue)

## ✨ Funcionalidades

### Formulario de Citas
- Validación en tiempo real
- Prevención de citas en domingos
- Selección de fecha mínima (mañana)
- Guardado automático en localStorage
- Modal de confirmación

### Navegación
- Scroll suave entre secciones
- Menú móvil responsive
- Header con efecto de ocultación al hacer scroll

### Interactividad
- Animaciones al hacer scroll
- Efectos hover en botones y tarjetas
- Click en tarjetas de servicios pre-selecciona el servicio

## 🔧 Personalización

### Cambiar Información del Doctor
Edita las siguientes secciones en `index.html`:
- Nombre del doctor en el header y hero section
- Información de contacto en la sección de contacto
- Horarios de atención

### Modificar Servicios
En la sección `services`, puedes:
- Agregar nuevos servicios
- Cambiar iconos (usando Font Awesome)
- Actualizar descripciones

### Ajustar Colores
Modifica las variables CSS en `styles.css`:
```css
:root {
    --primary-green: #2E7D32;
    --accent-red: #D32F2F;
    --accent-blue: #1976D2;
    /* ... más colores */
}
```

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Dispositivos móviles (iOS/Android)
- ✅ Tablets
- ✅ Pantallas de escritorio

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript ES6+**: Funcionalidad interactiva
- **Font Awesome**: Iconos
- **Google Fonts**: Tipografía (Inter)

## 📞 Soporte

Para modificaciones o soporte técnico, contacta al desarrollador.

## 📄 Licencia

Este proyecto está diseñado específicamente para Consultas Dr. Leyva.

---

**¡Tu página web está lista para usar!** 🎉
