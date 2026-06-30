import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const STATUS_CONFIG = {
  PLACED:     { color: '#FC8019', bg: '#fff4ec', label: '🕐 Placed' },
  CONFIRMED:  { color: '#60b246', bg: '#edfce5', label: '✅ Confirmed' },
  PREPARING:  { color: '#fc8019', bg: '#fff4ec', label: '👨‍🍳 Preparing' },
  ON_THE_WAY: { color: '#1a73e8', bg: '#e8f1fb', label: '🛵 On the way' },
  DELIVERED:  { color: '#60b246', bg: '#edfce5', label: '✅ Delivered' },
  CANCELLED:  { color: '#e02020', bg: '#fde8e8', label: '❌ Cancelled' },
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/orders/customer/1')
      .then((res) => setOrders(res.data))
      .catch(() => setError('Failed to load orders.'))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (dt) => {
    if (!dt) return '';
    try { return new Date(dt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }); }
    catch { return dt; }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h2>My Orders</h2>
        <p className="subtitle">{orders.length} order{orders.length !== 1 ? 's' : ''} found</p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {orders.length === 0 && !error && (
        <div className="empty-state big">
          <span className="empty-icon">🛒</span>
          <h3>No orders yet!</h3>
          <p>You haven&apos;t placed any orders.</p>
          <button className="btn-orange" onClick={() => navigate('/')}>
            Explore Restaurants
          </button>
        </div>
      )}

      <div className="orders-list">
        {orders.map((order) => {
          const status = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.PLACED;
          return (
            <div key={order.id} className="order-card">
              <div className="order-card-top">
                <div>
                  <span className="order-id">Order #{order.id}</span>
                  <p className="order-restaurant">🍽️ Restaurant #{order.restaurantId}</p>
                </div>
                <span
                  className="order-status-badge"
                  style={{ color: status.color, background: status.bg }}
                >
                  {status.label}
                </span>
              </div>

              <div className="order-card-body">
                <div className="order-detail">
                  <span className="order-label">Order Total</span>
                  <span className="order-value">₹{order.totalAmount?.toFixed(2)}</span>
                </div>
                {order.createdAt && (
                  <div className="order-detail">
                    <span className="order-label">Ordered on</span>
                    <span className="order-value">{formatDate(order.createdAt)}</span>
                  </div>
                )}
              </div>

              <div className="order-card-footer">
                <button className="btn-reorder" onClick={() => navigate('/')}>
                  Reorder
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
