# 🔐 HTTPS y Despliegue - Consultas Dr. Leyva

## 🌐 **Página Web Desplegada en Internet con HTTPS**

### **Opciones de Despliegue:**

#### **Opción 1: Netlify (Recomendado - GRATIS)**
```bash
# 1. Instalar Netlify CLI
npm install -g netlify-cli

# 2. Hacer login
netlify login

# 3. Desplegar desde la carpeta del proyecto
cd C:\Users\JOAQUIN\CascadeProjects\Consultas-Dr-Leyva
netlify deploy --prod --dir .
```

#### **Opción 2: Vercel (GRATIS)**
```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Desplegar
cd C:\Users\JOAQUIN\CascadeProjects\Consultas-Dr-Leyva
vercel --prod
```

#### **Opción 3: GitHub Pages (GRATIS)**
1. Crear repositorio en GitHub
2. Subir archivos del proyecto
3. Activar GitHub Pages en Settings
4. URL: `https://tu-usuario.github.io/consultas-dr-leyva`

---

## 🔐 **Servidor HTTPS Local**

### **Archivos Creados:**
- `https-server.js` - Servidor HTTPS con Node.js
- `start-https.bat` - Script para iniciar servidor
- `netlify.toml` - Configuración para despliegue
- `certificates/` - Certificados SSL auto-firmados

### **Comandos para HTTPS Local:**

#### **Opción 1: Usar Script Batch**
```bash
# Doble clic en:
start-https.bat
```

#### **Opción 2: Comando Directo**
```bash
cd C:\Users\JOAQUIN\CascadeProjects\Consultas-Dr-Leyva
node https-server.js
```

### **URLs Disponibles:**
- **HTTPS Local:** `https://localhost:8443`
- **HTTP Local:** `http://localhost:8080`

---

## 🚀 **Despliegue Rápido a Internet**

### **Pasos Simples:**

1. **Instalar Node.js** (si no está instalado)
   - Ir a: https://nodejs.org
   - Descargar versión LTS
   - Instalar y reiniciar terminal

2. **Instalar Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

3. **Hacer Login en Netlify**
   ```bash
   netlify login
   ```

4. **Desplegar la Página**
   ```bash
   cd C:\Users\JOAQUIN\CascadeProjects\Consultas-Dr-Leyva
   netlify deploy --prod --dir .
   ```

5. **¡Listo!** Netlify te dará una URL como:
   ```
   https://consultas-dr-leyva.netlify.app
   ```

---

## 🔒 **Características de Seguridad**

### **HTTPS Automático:**
- ✅ Certificado SSL gratuito (Let's Encrypt)
- ✅ Renovación automática
- ✅ Redirección HTTP → HTTPS
- ✅ Headers de seguridad configurados

### **Optimizaciones:**
- ✅ Compresión Gzip
- ✅ Cache de archivos estáticos
- ✅ CDN global
- ✅ Protección DDoS

---

## 📱 **Funcionalidades Incluidas**

### **Sistema Completo:**
- 🏥 **Página responsive** - Funciona en móviles
- 🔐 **Panel de administrador** - Solo para Dr. Leyva
- 📅 **Gestión de citas** - Agendar, confirmar, completar
- 💾 **Almacenamiento local** - Las citas se guardan
- 🎨 **Diseño moderno** - Verde, rojo, azul
- 📞 **Información de contacto** - +52 (55) 7443-0437

### **Credenciales de Admin:**
- **Usuario:** `drleyva`
- **Contraseña:** `admin2024`

---

## 🎯 **URLs Finales**

Una vez desplegado tendrás:

```
🌐 Página Web: https://consultas-dr-leyva.netlify.app
🔐 HTTPS Local: https://localhost:8443
📱 Móvil: La misma URL funciona perfectamente
```

**¡Tu página médica está lista para usar en internet con HTTPS seguro!** 🎉
