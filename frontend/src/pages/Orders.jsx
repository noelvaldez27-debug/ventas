import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOrders } from '../services/api';
import '../styles/Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pendiente: '#ffa500',
      procesando: '#2196f3',
      enviado: '#9c27b0',
      entregado: '#4caf50',
      cancelado: '#f44336',
    };
    return colors[status] || '#666';
  };

  if (loading) {
    return <div className="loading">Cargando pedidos...</div>;
  }

  return (
    <div className="orders-container">
      <header className="orders-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Volver a la tienda
        </button>
        <h1>Mis Pedidos</h1>
      </header>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No tienes pedidos aún</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Ir a comprar
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Pedido #{order.id}</h3>
                  <p className="order-date">
                    {new Date(order.created_at).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="order-status" style={{ backgroundColor: getStatusColor(order.status) }}>
                  {order.status.toUpperCase()}
                </div>
              </div>
              <div className="order-details">
                <p><strong>Total:</strong> S/. {parseFloat(order.total).toFixed(2)}</p>
                <p><strong>Items:</strong> {order.item_count}</p>
                <p><strong>Dirección:</strong> {order.shipping_address}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
