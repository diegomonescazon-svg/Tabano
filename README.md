# TÁBANO · Sitio Web Oficial

Sitio web de [Asociación Civil Tábano](https://tabanocultura.org) — Cultura y Vida Cristiana.

Proyecto Next.js 14 + React 18, con arquitectura modular, componentes reutilizables y datos centralizados.

---

## 📋 Requisitos

- Node.js 18+ 
- npm o yarn
- Git (para versionado)

---

## 🚀 Instalación Rápida

### 1. Clona el repositorio

```bash
git clone https://github.com/tabano/sitio-web.git
cd tabano-web
```

### 2. Instala dependencias

```bash
npm install
```

### 3. Inicia el servidor de desarrollo

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

---

## 📁 Estructura del Proyecto

```
tabano-web/
├── app/
│   ├── layout.jsx              # Layout principal
│   ├── page.jsx                # Página principal
│   ├── page.module.css         # Estilos de página
│   └── globals.css             # Estilos globales + variables
│
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.module.css
│   ├── Hero/
│   │   ├── Hero.jsx
│   │   └── Hero.module.css
│   ├── Cards/
│   │   ├── TeamCard.jsx
│   │   ├── TeamCard.module.css
│   │   ├── EventCard.jsx
│   │   ├── EventCard.module.css
│   │   ├── PatronCard.jsx
│   │   └── PatronCard.module.css
│   └── Footer/
│       ├── Footer.jsx
│       └── Footer.module.css
│
├── data/
│   ├── team.js                 # Datos del equipo
│   ├── events.js               # Datos de eventos
│   ├── patronos.js             # Datos de patronos
│   └── recursos.js             # Datos de recursos
│
├── public/
│   ├── images/                 # Imágenes del sitio
│   │   ├── hero.jpg
│   │   ├── logo.svg
│   │   └── team/               # Fotos del equipo
│   └── favicon.ico
│
├── package.json
├── next.config.js
├── jsconfig.json
├── .gitignore
└── README.md
```

---

## ✏️ Editando Contenido

### Editar datos sin tocar código

Todos los datos están centralizados en archivos JSON en `/data/`:

**Equipo** (`data/team.js`)
```javascript
export const teamMembers = [
  {
    id: 1,
    nombre: "Dr. Ricardo Martínez",
    cargo: "Presidente",
    especialidad: "Filosofía Medieval",
    bio: "...",
    email: "email@tabanocultura.org",
    avatar: "RM",
    color: "rojo",
    // foto: "ricardo.jpg"  // Descomenta cuando tengas foto
  },
  // Agrega más miembros aquí
];
```

**Eventos** (`data/events.js`)
```javascript
export const events = [
  {
    id: 1,
    titulo: "Nombre del evento",
    estado: "proximo",  // "proximo", "en-curso", "archivado"
    fechaInicio: "2025-03-12",
    hora: "19:00 - 21:00",
    modalidad: "Presencial",
    lugar: "General Pacheco, Buenos Aires",
    facilitador: "Nombre del facilitador",
    descripcion: "Descripción del evento",
    duracion: "8 semanas",
    cupos: 20,
    precio: "ARS 3.000 / USD 150",
    inscripcion: "email@tabanocultura.org",
    tags: ["Artes Liberales", "Retórica"]
  },
  // Agrega más eventos aquí
];
```

**Patronos** (`data/patronos.js`)
```javascript
export const patronos = [
  {
    id: 1,
    nombre: "San Benito",
    advocacion: "Patriarca del monacato occidental",
    biografia: "Texto sobre el patrono",
    festividadDia: 11,
    festividadMes: "julio",
    simbolo: "🏛️",
    razonesPatronazgo: ["Razón 1", "Razón 2", "Razón 3"]
  },
  // Agrega más patronos aquí
];
```

**Recursos** (`data/recursos.js`)
```javascript
export const recursos = {
  lecturas: {
    titulo: "Lecturas Recomendadas",
    intro: "...",
    libros: [
      {
        id: 1,
        autor: "Nombre Autor",
        titulo: "Nombre Libro",
        year: 2020,
        tipo: "libro",
        url: "https://..."
      }
    ]
  },
  sitios: {
    // Estructura similar
  },
  documentosVaticanos: {
    // Estructura similar
  }
};
```

### Agregando fotos del equipo

1. Sube las imágenes a `/public/images/team/`
2. En `data/team.js`, descomenta la línea `foto: "nombre-archivo.jpg"`

Ejemplo:
```javascript
{
  nombre: "Dr. Ricardo Martínez",
  foto: "ricardo-martinez.jpg"  // <-- Descomenta esto
}
```

---

## 🎨 Personalización

### Colores

Los colores están definidos en `/app/globals.css` como variables CSS:

```css
:root {
  --color-tinta: #1A1A1A;
  --color-rojo-rubrica: #8B1E2D;
  --color-oro: #B8893E;
  --color-azul-lapis: #2C3E66;
  --color-pergamino: #F4EFE4;
  --color-piedra: #6B6358;
  --color-tinta-clara: #4A4441;
}
```

Edita estos valores si necesitas cambiar la paleta (respetando el Manual de Marca).

### Tipografías

Las tipografías se importan de Google Fonts en `/app/globals.css`:

- **Cinzel**: Titulares (H1)
- **Cormorant Garamond**: Subtítulos (H2, H3)
- **EB Garamond**: Texto principal
- **Inter**: Datos y UI

Están especificadas en el Manual de Marca v1.1 — no se recomienda cambiarlas.

---

## 📦 Build y Deployment

### Build local

```bash
npm run build
```

Genera una versión optimizada en `.next/`

### Deployar en Vercel (RECOMENDADO)

Vercel es la plataforma oficial para Next.js. Deployment automático desde Git.

1. Ve a [vercel.com](https://vercel.com)
2. Importa tu repositorio de GitHub
3. Vercel detectará automáticamente que es Next.js
4. Haz clic en "Deploy"
5. Tu sitio estará en vivo en ~60 segundos

**Alternativa: Deploy manual en Vercel**

```bash
npm i -g vercel
vercel
```

Sigue las instrucciones en pantalla.

### Otros hosts

**Netlify:**
```bash
npm run build
# Sube la carpeta `.next` a Netlify
```

**GitHub Pages (estático):**
```bash
npm run build
# Copia contenido a rama `gh-pages`
```

---

## 🔧 Desarrollo

### Agregar una sección nueva

1. Crea un componente en `/components/Sections/MiSeccion.jsx`
2. Importalo en `/app/page.jsx`
3. Agrégalo con `<MiSeccion id="mi-seccion" />`
4. Actualiza el Header navigation en `components/Header/Header.jsx`

### Agregar un componente reutilizable

1. Crea en `/components/MyComponent.jsx`
2. Crea estilos en `/components/MyComponent.module.css`
3. Usa en múltiples lugares con `<MyComponent prop={value} />`

### Debugging

```bash
# Inicia con logs detallados
npm run dev -- --debug

# En navegador, abre DevTools (F12) → Console
```

---

## 📱 Testing y Validación

### Responsividad

El sitio es mobile-first y responde a:
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

Prueba en diferentes dispositivos:
```bash
# En Firefox/Chrome DevTools: Ctrl+Shift+M (o Cmd+Shift+M en Mac)
```

### Accesibilidad (WCAG AA)

El sitio cumple con WCAG AA:
- Contraste suficiente de colores
- Navegación accesible por teclado
- Semántica HTML correcta
- Screen reader compatible

Prueba:
```bash
# Instala el analizador de accesibilidad
npm install --save-dev axe-core
```

### Lighthouse

Verifica performance, accessibility, SEO:

1. Abre el sitio en Chrome
2. F12 → Lighthouse
3. Haz clic en "Analyze"

Objetivo: 90+ en todas las categorías.

---

## 🚨 Errores Comunes

**"Module not found: Can't resolve '@/components/..."**
→ Verifica que `jsconfig.json` existe y tiene la ruta correcta

**"Image not found"**
→ Las imágenes deben estar en `/public/images/`

**"Estilos no se aplican"**
→ Verifica que importaste el `.module.css` correctamente

**"Evento no aparece en la página"**
→ Revisa que esté en `/data/events.js` y que `estado` sea "proximo"

---

## 📞 Contacto y Soporte

Para cambios en el sitio, contacta a:
- **Email:** info@tabanocultura.org
- **Instagram:** [@tabano.cultura](https://instagram.com/tabano.cultura)

---

## 📄 Licencia

Copyright © 2025 Asociación Civil Tábano  
Todos los derechos reservados.

---

## 📚 Documentación Adicional

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Vercel Deployment](https://vercel.com/docs)
- [Manual de Marca Tábano v1.1](./Manual_Marca_Tabano_final.docx)

---

**Última actualización:** Abril 2025  
**Versión del sitio:** 1.0  
**Sitio en vivo:** https://tabanocultura.org
