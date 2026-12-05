# Tienda de Informática

Aplicación CRUD con **Next.js** y **ORM Prisma** (PostgreSQL) para gestionar productos, marcas y categorías de una tienda de informática.

- **Marcas ↔ Productos**: relación 1:N
- **Categorías ↔ Productos**: relación N:M (tabla intermedia `CategoriaProducto`)


## Diagrama ER

![diagrama-ER](public/diagrama-ER.png)


## Tecnologías

- Next.js 16 (`cacheComponents`, `'use cache'`, `cacheTag` / `updateTag`, React Compiler)
- Prisma 7 con `@prisma/adapter-pg`
- Tailwind CSS 4
- [SimpleUI](https://github.com/jamj2000/simpleui) (`src/components/simpleui`)
- Cloudinary para las imágenes
- `lucide-react`, `sonner`, `next-themes`


## Puesta en marcha

```bash
npm install
cp .env.example .env.local     # y rellenar las variables
npx prisma db push
npm run dev
```


## Scripts

| Script           | Descripción                                             |
|------------------|---------------------------------------------------------|
| `npm run dev`    | Servidor de desarrollo                                  |
| `npm run build`  | `prisma generate` + build de producción                 |
| `npm run lint`   | ESLint                                                  |
| `npm run export` | Exporta los datos de la BD a `prisma/*.json`            |
| `npm run seed`   | Carga en la BD los datos de `prisma/*.json`             |


## Estructura

```
src/
├── app/                  # Rutas: /, /productos, /marcas, /categorias y sus [id]
├── components/
│   ├── simpleui/         # Biblioteca de componentes
│   ├── productos.jsx     # Formularios, modales y tarjetas de cada entidad
│   ├── marcas.jsx
│   └── categorias.jsx
└── lib/
    ├── actions/          # Server actions (create / update / delete)
    ├── data/             # Consultas cacheadas (get...)
    ├── cloudinary.js
    ├── constants.js
    └── prisma.js
```
