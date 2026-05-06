# 🚀 QUICK START - Guía Rápida de Inicio

Tienes el sitio web completo de Tábano. Aquí está cómo empezar en **5 minutos**.

---

## Paso 1: Instala Node.js

Si no lo tienes: https://nodejs.org/ (descarga LTS)

Verifica:
```bash
node --version
npm --version
```

---

## Paso 2: Abre terminal en la carpeta del proyecto

```bash
cd /ruta/a/tabano-web
```

---

## Paso 3: Instala dependencias

```bash
npm install
```

Esto crea una carpeta `node_modules/` (~350 MB). Toma ~2 minutos.

---

## Paso 4: Inicia el servidor local

```bash
npm run dev
```

Ves esto en terminal:
```
▲ Next.js 14.2.3
- Local:        http://localhost:3000
- Environments: .env.local
```

---

## Paso 5: Abre en tu navegador

Ve a: **http://localhost:3000**

✅ **¡El sitio está vivo localmente!**

---

## Editar Contenido (Lo más importante)

### 1. Cambiar datos del equipo
Abre: `/data/team.js`

Edita el array `teamMembers` con los datos reales:
```javascript
{
  id: 1,
  nombre: "Tu Nombre",
  cargo: "Tu Cargo",
  especialidad: "Tu Especialidad",
  bio: "Tu biografía",
  email: "tu@email.com",
  avatar: "XX",  // Tus iniciales
  color: "rojo",  // rojo, oro, azul, verde
}
```

**Guarda el archivo** → El sitio se actualiza automáticamente.

### 2. Agregar eventos
Abre: `/data/events.js`

Agrega un evento a la array `events`:
```javascript
{
  id: 2,
  titulo: "Mi Evento",
  estado: "proximo",  // proximo, en-curso, archivado
  fechaInicio: "2025-05-15",
  hora: "19:00 - 21:00",
  modalidad: "Presencial",
  lugar: "Donde sea",
  facilitador: "Nombre",
  descripcion: "Descripción del evento",
  duracion: "8 semanas",
  cupos: 20,
  precio: "ARS 3.000",
  inscripcion: "info@tabanocultura.org",
  tags: ["Tag1", "Tag2"]
}
```

**Guarda** → El sitio se actualiza.

### 3. Agregar fotos del equipo
1. Sube la imagen a `/public/images/team/nombre-apellido.jpg`
2. En `/data/team.js`, descomenta la línea `foto:`

Ejemplo:
```javascript
{
  nombre: "Dr. Ricardo Martínez",
  // foto: "ricardo-martinez.jpg"  ← Descomenta esto
}
```

Cambia a:
```javascript
{
  nombre: "Dr. Ricardo Martínez",
  foto: "ricardo-martinez.jpg"  ← Listo
}
```

---

## Deployar a Internet (VERCEL - 3 pasos)

Cuando el sitio esté listo, desplegalo en **Vercel** (oficial de Next.js, gratis).

### 1. Sube el código a GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tu-usuario/tabano-web.git
git branch -M main
git push -u origin main
```

### 2. Ve a https://vercel.com/new
- Haz login con GitHub
- Importa tu repositorio
- Vercel detecta automáticamente que es Next.js

### 3. Haz clic en "Deploy"
En ~60 segundos, tu sitio está en vivo.

**Tu URL será:** `tabano-web.vercel.app`

---

## Cambiar el dominio a tabanocultura.org

1. En Vercel, ve a Settings → Domains
2. Agrega `tabanocultura.org`
3. Sigue las instrucciones para actualizar tu DNS (en tu registrador)

(Esto toma ~30 minutos en propagar)

---

## Comandos Útiles

```bash
# Inicia el servidor local
npm run dev

# Build (optimización para producción)
npm run build

# Start (ejecuta la versión optimizada)
npm start

# Lint (verifica errores de código)
npm run lint
```

---

## Estructura de datos (Referencia rápida)

```
data/
├── team.js          → Array de personas: { id, nombre, cargo, ... }
├── events.js        → Array de eventos: { id, titulo, estado, ... }
├── patronos.js      → Array de patronos: { id, nombre, advocacion, ... }
└── recursos.js      → Objeto con lecturas, sitios, documentos vaticanos
```

Cada archivo es **importado automáticamente** en `/app/page.jsx`

---

## Si algo no funciona

1. Abre terminal donde corre `npm run dev`
2. **Ctrl+C** para parar
3. Elimina `node_modules` y `.next`:
   ```bash
   rm -rf node_modules .next
   npm install
   npm run dev
   ```

4. Si sigue fallando, revisa el navegador (F12 → Console) para errores

---

## Archivos que PUEDES editar (sin miedo)

✅ `/data/*.js` - Agregar/cambiar datos
✅ `/public/images/` - Agregar fotos
✅ `/app/globals.css` - Cambiar colores (respeta Manual)
✅ `/components/*.jsx` - Editar estructura HTML

## Archivos que NO deberías tocar

❌ `/app/page.jsx` - Estructura principal
❌ `/app/layout.jsx` - Layout
❌ `/next.config.js` - Configuración
❌ `/package.json` - Dependencias

---

## ¿Listo?

1. ✅ Instala Node.js
2. ✅ Corre `npm install`
3. ✅ Corre `npm run dev`
4. ✅ Edita `/data/*.js`
5. ✅ Ve a http://localhost:3000

**¡Hecho!** Tu sitio web está funcionando. 🎉

---

**Preguntas?** info@tabanocultura.org

**Documentación completa:** Lee `README.md`

**Manual de Marca:** `Manual_Marca_Tabano_final.docx` (en el proyecto)
