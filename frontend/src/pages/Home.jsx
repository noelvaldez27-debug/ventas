import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts, getCategories, addToCart } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [cartMessage, setCartMessage] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [selectedCategory, searchTerm]);

  const loadProducts = async () => {
    try {
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (searchTerm) params.search = searchTerm;

      const response = await getProducts(params);
      setProducts(response.data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await addToCart({
        product_id: product.id,
        quantity: 1,
        size: product.size,
        color: product.color,
      });
      setCartMessage(`${product.name} agregado al carrito`);
      setTimeout(() => setCartMessage(''), 3000);
    } catch (error) {
      console.error('Error al agregar al carrito:', error);
      alert('Error al agregar al carrito');
    }
  };

  return (
    <div className="home-container">
      <header className="header">
        <div className="header-content">
          <h1>Tienda de Ropa</h1>
          <nav className="nav">
            {user ? (
              <>
                <span>Hola, {user.full_name || user.username}</span>
                <button onClick={() => navigate('/cart')} className="btn-cart">
                  Carrito 🛒
                </button>
                <button onClick={logout} className="btn-logout">
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <button onClick={() => navigate('/login')} className="btn-login">
                Iniciar Sesión
              </button>
            )}
          </nav>
        </div>
      </header>

      {cartMessage && <div className="cart-notification">{cartMessage}</div>}

      <div className="main-content">
        <aside className="sidebar">
          <div className="filter-section">
            <h3>Categorías</h3>
            <button
              className={!selectedCategory ? 'category-btn active' : 'category-btn'}
              onClick={() => setSelectedCategory('')}
            >
              Todas
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? 'category-btn active' : 'category-btn'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </aside>

        <main className="products-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="loading">Cargando productos...</div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <img src={product.image_url} alt={product.name} />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-details">
                      <span className="product-size">Talla: {product.size}</span>
                      <span className="product-color">Color: {product.color}</span>
                    </div>
                    <div className="product-footer">
                      <span className="product-price">S/. {product.price.toFixed(2)}</span>
                      <span className="product-stock">Stock: {product.stock}</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn-add-to-cart"
                      disabled={product.stock === 0}
                    >
                      {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="no-products">No se encontraron productos</div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Home;
