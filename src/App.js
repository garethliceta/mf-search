import React, { useState, useEffect } from 'react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/products');
      if (!response.ok) {
        throw new Error('Error al cargar categorías');
      }
      const data = await response.json();
      const uniqueCategories = [...new Set(data.map(product => product.category))];
      setCategories(uniqueCategories);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let url = 'http://localhost:8080/api/products';
      
      if (searchTerm) {
        url += `/search?term=${encodeURIComponent(searchTerm)}`;
      } else if (category !== 'all') {
        url += `/category/${encodeURIComponent(category)}`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Error en la búsqueda');
      }

      const data = await response.json();
      
      // Filtrar por rango de precios
      const filteredResults = data.filter(product => {
        const price = parseFloat(product.price);
        return price >= priceRange.min && price <= priceRange.max;
      });

      setResults(filteredResults);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchTerm('');
    setCategory('all');
    setPriceRange({ min: 0, max: 1000 });
    setResults([]);
  };

  return (
    <div className="search-container">
      <h2>Buscar Productos</h2>
      
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>Categoría:</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">Todas las categorías</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Rango de Precio:</label>
            <div className="price-range">
              <input
                type="number"
                placeholder="Mín"
                value={priceRange.min}
                onChange={(e) => setPriceRange({...priceRange, min: parseFloat(e.target.value) || 0})}
                className="price-input"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Máx"
                value={priceRange.max}
                onChange={(e) => setPriceRange({...priceRange, max: parseFloat(e.target.value) || 1000})}
                className="price-input"
              />
            </div>
          </div>

          <button type="button" onClick={handleReset} className="reset-btn">
            Limpiar Filtros
          </button>
        </div>
      </form>

      <div className="search-results">
        {results.length === 0 && !loading && searchTerm === '' && category === 'all' ? (
          <p className="no-results">Ingresa un término de búsqueda o selecciona filtros</p>
        ) : results.length === 0 && !loading ? (
          <p className="no-results">No se encontraron resultados</p>
        ) : (
          <div className="results-grid">
            {results.map(product => (
              <div key={product.id} className="result-card">
                {product.imageUrl && (
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="result-image"
                  />
                )}
                <h3 className="result-name">{product.name}</h3>
                <p className="result-description">{product.description}</p>
                <div className="result-meta">
                  <p className="result-price">${product.price}</p>
                  <p className="result-category">{product.category}</p>
                  <p className="result-stock">Stock: {product.stock}</p>
                </div>
                <button className="add-to-cart-btn">Agregar al Carrito</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {results.length > 0 && (
        <div className="results-summary">
          <p>Se encontraron {results.length} productos</p>
        </div>
      )}
    </div>
  );
}

export default App;