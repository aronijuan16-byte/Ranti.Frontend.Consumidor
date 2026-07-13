# Marketplace App — Frontend (Next.js)

Frontend funcional en **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4**, basado en las 3 pantallas de la plantilla: **Inicio**, **Búsqueda** y **Carrito**.

Es solo frontend: no tiene backend ni base de datos. El carrito de compra funciona en memoria (React Context) durante la sesión del navegador.

## Pantallas implementadas

- **Inicio** (`/`): header con notificaciones y carrito, buscador, banner promocional, categorías populares (scroll horizontal), productos destacados y sección "Venta Rápida" con temporizador.
- **Búsqueda** (`/busqueda`): input de búsqueda funcional (filtra la sección "Tendencias"), búsquedas recientes (se pueden borrar o reutilizar con un tap), categorías en grilla y tarjetas de tendencias con botón "Añadir".
- **Carrito** (`/carrito`): lista de productos con imagen, control de cantidad (+/-), eliminar producto, resumen (subtotal, envío, impuesto, total) y botón "Pasar por la caja". Muestra un estado vacío si no hay productos.
- **Perfil** (`/perfil`): pantalla placeholder para conectar autenticación más adelante.

El carrito es global: lo que añades desde Inicio o Búsqueda aparece de inmediato en Carrito, y el contador se refleja en el ícono del carrito en todas las pantallas y en la barra de navegación inferior.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- [lucide-react](https://lucide.dev/) para íconos
- Estado global del carrito con React Context (`src/context/CartContext.tsx`)

## Estructura del proyecto

```
src/
  app/
    page.tsx            # Inicio
    busqueda/page.tsx    # Búsqueda
    carrito/page.tsx     # Carrito
    perfil/page.tsx      # Perfil (placeholder)
    layout.tsx           # Layout raíz + CartProvider
    globals.css
  components/
    BottomNav.tsx        # Barra de navegación inferior
    ProductCard.tsx       # Tarjeta de producto reutilizable
  context/
    CartContext.tsx       # Estado global del carrito
  lib/
    data.ts               # Datos de ejemplo (mock data)
    types.ts              # Tipos compartidos
```

## Requisitos

- Node.js 18.18 o superior
- npm (o pnpm/yarn si prefieres)

## Instalación y uso local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

Para generar la build de producción:

```bash
npm run build
npm run start
```

## Personalización

- **Datos de productos y categorías**: edita `src/lib/data.ts`.
- **Colores**: los principales son `indigo-600` (marca/CTA) y `amber-600` (acento/ofertas); búscalos en los componentes o ajústalos en `src/app/globals.css` con variables de tema de Tailwind.
- **Conectar a una API real**: reemplaza los arreglos de `src/lib/data.ts` por llamadas `fetch`/`axios` a tu backend, y ajusta `CartContext.tsx` si necesitas persistir el carrito (por ejemplo, con `localStorage` o una API).

## Subir a GitHub

```bash
git init
git add .
git commit -m "Frontend inicial del marketplace (Next.js)"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
git push -u origin main
```

## Notas

- Las imágenes de productos usan URLs de Unsplash solo como placeholders visuales; reemplázalas por las tuyas cuando conectes datos reales.
- El proyecto no usa `next/font/google` (para evitar dependencias de red en tiempo de build); usa la fuente del sistema. Puedes volver a activar Google Fonts si tu entorno de build tiene acceso a internet.
