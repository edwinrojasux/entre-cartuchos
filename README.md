# 🎮 Entre Cartuchos

Aplicación web para descubrir videojuegos clásicos y modernos,
explorar consolas y gestionar una colección personal de videojuegos.

Proyecto académico del curso de Desarrollo Full Stack Python de EBAC.

## Sitio publicado

[Visitar Entre Cartuchos](https://entre-cartuchos.netlify.app)

Aplicación desplegada en Netlify con integración continua
desde GitHub y Netlify Functions para consultar la API de RAWG.

## Funcionalidades

- Catálogo conectado a RAWG API.
- Búsqueda por nombre.
- Filtros por época, género, plataforma y año.
- Paginación de resultados.
- Exploración de consolas por generación.
- Detalles de videojuegos.
- Colección personal y favoritos.
- Estados: pendiente, jugando y completado.
- Estadísticas de la colección.
- Persistencia mediante localStorage.
- Diseño responsive.

## Tecnologías

- React
- Vite
- JavaScript
- Redux Toolkit
- React Redux
- React Router DOM
- Styled Components
- Axios
- Lucide React
- Jest
- React Testing Library
- ESLint
- RAWG API
- Netlify Functions

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/explorar` | Catálogo de videojuegos |
| `/consolas` | Consolas y plataformas |
| `/coleccion` | Colección personal |
| `/estadisticas` | Estadísticas |
| `/juego/:id` | Detalles del videojuego |

## Instalación local

Requisitos: Node.js 24 y npm.

Instalar dependencias:

```bash
npm ci
```

Crear un archivo `.env.local` en la raíz del proyecto
utilizando `.env.example` como referencia.

```env
RAWG_API_KEY=tu_clave_de_rawg
```

Obtener una clave en:

https://rawg.io/apidocs

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir http://localhost:5173

## Seguridad

Las solicitudes a RAWG se realizan mediante un proxy
compartido entre Vite y Netlify Functions.

La clave de API no se incluye en el código del frontend
ni en el repositorio.

El archivo `.env.local` está excluido mediante `.gitignore`.

El proxy valida las rutas y parámetros permitidos.
La función de Netlify incorpora un límite de solicitudes
por dirección IP y dominio.

## Pruebas automatizadas

Se incluyen pruebas unitarias y de integración para
componentes React, funciones auxiliares, Custom Hooks,
Redux Toolkit y servicios API.

```bash
npm test -- --runInBand
```

Generar el reporte de cobertura:

```bash
npm run test:coverage -- --runInBand
```

### Resultados de cobertura del frontend

| Métrica | Resultado |
|---|---:|
| Suites aprobadas | 14/14 |
| Pruebas aprobadas | 86/86 |
| Sentencias | 94.61% |
| Ramas | 82.23% |
| Funciones | 91.91% |
| Líneas | 95.69% |

## Calidad del código

```bash
npm run lint
```

Auditoría de dependencias de producción:

```bash
npm audit --omit=dev
```

Último resultado: 0 vulnerabilidades detectadas.

## Compilación

```bash
npm run build
```

Los archivos compilados del frontend se generan en `dist`.

## Despliegue en Netlify

El proyecto incluye el archivo `netlify.toml` para
configurar la compilación, publicación, rutas y funciones.

Se debe configurar RAWG_API_KEY como variable de entorno
privada del proyecto en Netlify.

## Estructura del proyecto

```text
entre-cartuchos/
├── netlify/
│   └── functions/
├── public/
├── server/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── redux/
│   ├── services/
│   ├── styles/
│   ├── tests/
│   └── utils/
├── .env.example
├── .nvmrc
├── jest.config.cjs
├── netlify.toml
├── package.json
└── vite.config.js
```

## Fuente de información

Los datos e imágenes del catálogo de videojuegos
son proporcionados por RAWG.

https://rawg.io/

## Autor

Edwin Emmanuel Rojas Morales

Diseñador UX/UI y desarrollador web.

Proyecto académico desarrollado para EBAC.