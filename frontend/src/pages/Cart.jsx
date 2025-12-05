import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, updateCartItem, removeFromCart, createOrder } from '../services/api';
import '../styles/Cart.css';

function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [shippingAddress, setShippingAddress] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const response = await getCart();
      setCart(response.data);
    } catch (error) {
      console.error('Error al cargar carrito:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await updateCartItem(itemId, { quantity: newQuantity });
      loadCart();
    } catch (error) {
      console.error('Error al actualizar cantidad:', error);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeFromCart(itemId);
      loadCart();
    } catch (error) {
      console.error('Error al eliminar item:', error);
    }
  };

  const handleCheckout = async () => {
    if (!shippingAddress.trim()) {
      alert('Por favor ingresa una dirección de envío');
      return;
    }

    try {
      await createOrder({ shipping_address: shippingAddress });
      alert('Orden creada exitosamente');
      navigate('/orders');
    } catch (error) {
      console.error('Error al crear orden:', error);
      alert(error.response?.data?.error || 'Error al crear orden');
    }
  };

  if (loading) {
    return <div className="loading">Cargando carrito...</div>;
  }

  return (
    <div className="cart-container">
      <header className="cart-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Volver a la tienda
        </button>
        <h1>Mi Carrito</h1>
      </header>

      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <p>Tu carrito está vacío</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Ir a comprar
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image_url} alt={item.name} />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>Talla: {item.size} | Color: {item.color}</p>
                  <p className="item-price">S/. {item.price.toFixed(2)}</p>
                </div>
                <div className="item-actions">
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                    >
                      +
                    </button>
                  </div>
                  <p className="item-subtotal">
                    Subtotal: S/. {(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="btn-remove"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Resumen del Pedido</h2>
            <div className="summary-line">
              <span>Subtotal:</span>
              <span>S/. {cart.total}</span>
            </div>
            <div className="summary-line">
              <span>Envío:</span>
              <span>Gratis</span>
            </div>
            <div className="summary-line total">
              <span>Total:</span>
              <span>S/. {cart.total}</span>
            </div>

            <div className="shipping-address">
              <label>Dirección de Envío:</label>
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Ingresa tu dirección completa..."
                rows="3"
              />
            </div>

            <button onClick={handleCheckout} className="btn-checkout">
              Finalizar Compra
            </button>

            <button onClick={() => navigate('/orders')} className="btn-secondary">
              Ver Mis Pedidos
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
