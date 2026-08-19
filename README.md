# MF Search

Microfrontend de búsqueda y filtros para la tienda en línea.

## Descripción

Este microfrontend proporciona funcionalidad de búsqueda avanzada y filtros para encontrar productos específicos en el catálogo.

## Funcionalidades

- **Búsqueda por texto**: Búsqueda de productos por nombre y descripción
- **Filtros por categoría**: Selección de categorías específicas
- **Filtro por rango de precios**: Filtrado por precio mínimo y máximo
- **Resultados en tiempo real**: Visualización de resultados de búsqueda
- **Información detallada**: Muestra información completa de productos
- **Botón de carrito**: Integración con el carrito de compras
- **Limpiar filtros**: Función para resetear todos los filtros
- **Contador de resultados**: Muestra cantidad de productos encontrados

## Tecnologías

- React 19.2.8
- Webpack 5.109.2
- Webpack Dev Server 6.0.0
- Babel 8.0
- Module Federation

## Configuración

Este microfrontend se configura como un Module Federation remoto:

```javascript
new ModuleFederationPlugin({
  name: "mf_search",
  filename: "remoteEntry.js",
  exposes: {
    "./App": "./src/App",
  },
  shared: {
    react: { singleton: true, eager: true },
    "react-dom": { singleton: true, eager: true },
  },
})
```

## API Integration

El microfrontend se conecta al backend a través del API Gateway:

```javascript
// Búsqueda por término
fetch(`http://localhost:8080/api/products/search?term=${searchTerm}`)

// Filtrar por categoría
fetch(`http://localhost:8080/api/products/category/${category}`)

// Obtener todos los productos
fetch('http://localhost:8080/api/products')
```

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El microfrontend estará disponible en `http://localhost:3005`

## Scripts

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Crea versión de producción

## Requisitos previos

- API Gateway corriendo en puerto 8080
- Product Service corriendo y registrado en Eureka
- Node.js 18+ y npm 9+

## Uso

Este microfrontend es consumido por el shell mediante Module Federation:

```javascript
const Search = lazy(() => import('mf_search/App'));
```

## Estrategia de Búsqueda

El microfrontend implementa una estrategia de búsqueda multicriterio:
1. Búsqueda por texto busca en nombre y descripción
2. Filtros por categoría restringen a productos específicos
3. Rango de precios filtra por precio en el cliente
4. Los filtros pueden combinarse para búsquedas más precisas

## Optimizaciones Futuras

Para mejorar el rendimiento en producción:
- Implementar debounce en la búsqueda
- Cargar categorías desde el backend
- Implementar paginación de resultados
- Agregar sugerencias de búsqueda autocompletar
- Implementar cache de resultados
- Agregar filtros adicionales (marca, tamaño, color, etc.)