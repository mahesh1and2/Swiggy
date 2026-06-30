import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

// ── Keyword → Unsplash food image mapping ──
const FOOD_IMAGES = [
  // Biryani / rice
  { keys: ['biryani', 'dum biryani', 'hyderabadi', 'pulao', 'fried rice', 'rice'],
    img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=120&h=120&fit=crop&auto=format' },
  // Burger
  { keys: ['burger', 'cheeseburger', 'veggie burger', 'double patty'],
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&h=120&fit=crop&auto=format' },
  // Pizza
  { keys: ['pizza', 'margherita', 'pepperoni', 'calzone'],
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=120&h=120&fit=crop&auto=format' },
  // Sushi / Japanese
  { keys: ['sushi', 'maki', 'nigiri', 'sashimi', 'ramen', 'udon', 'tempura'],
    img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=120&h=120&fit=crop&auto=format' },
  // Pasta / Italian
  { keys: ['pasta', 'spaghetti', 'fettuccine', 'lasagne', 'penne', 'risotto', 'gnocchi'],
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=120&h=120&fit=crop&auto=format' },
  // Grills / BBQ / Chicken
  { keys: ['grill', 'bbq', 'barbecue', 'tandoori', 'kebab', 'tikka', 'chicken', 'wings'],
    img: 'https://images.unsplash.com/photo-1544025162-d76538387798?w=120&h=120&fit=crop&auto=format' },
  // Salad / healthy
  { keys: ['salad', 'caesar', 'green salad', 'healthy', 'bowl', 'wrap', 'sandwich'],
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=120&h=120&fit=crop&auto=format' },
  // Dosa / South Indian
  { keys: ['dosa', 'idli', 'vada', 'sambar', 'uttapam', 'south indian'],
    img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=120&h=120&fit=crop&auto=format' },
  // Chinese / noodles
  { keys: ['noodles', 'chow mein', 'hakka', 'manchurian', 'dim sum', 'spring roll', 'chinese'],
    img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=120&h=120&fit=crop&auto=format' },
  // Dessert / sweets
  { keys: ['cake', 'brownie', 'ice cream', 'dessert', 'gulab', 'kheer', 'halwa', 'pudding', 'sweet'],
    img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=120&h=120&fit=crop&auto=format' },
  // Paneer / Indian veg
  { keys: ['paneer', 'palak', 'butter masala', 'dal', 'curry', 'sabzi', 'korma', 'masala', 'indian'],
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=120&h=120&fit=crop&auto=format' },
  // Drinks / beverages
  { keys: ['lassi', 'chai', 'coffee', 'juice', 'smoothie', 'mocktail', 'drink', 'beverage', 'shake'],
    img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=120&h=120&fit=crop&auto=format' },
];

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=120&h=120&fit=crop&auto=format';

function getItemImage(itemName) {
  const lower = itemName.toLowerCase();
  for (const entry of FOOD_IMAGES) {
    if (entry.keys.some((k) => lower.includes(k))) return entry.img;
  }
  return FALLBACK_IMG;
}

export default function MenuPage() {
  const { restaurantId, restaurantName } = useParams();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const { cart, restaurantId: cartRestId, addToCart, removeFromCart, clearCart, total, cartCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/menu/${restaurantId}`)
      .then((res) => setMenu(res.data))
      .catch(() => setError('Failed to load menu.'))
      .finally(() => setLoading(false));
  }, [restaurantId]);

  const getQty = (itemId) => cart.find((i) => i.menuItemId === itemId)?.quantity || 0;

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    setPlacing(true);
    setError('');
    try {
      await api.post('/orders', {
        customerId: 1,
        restaurantId: Number(restaurantId),
        items: cart.map((i) => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
      });
      clearCart();
      setSuccess('🎉 Order placed successfully! Redirecting...');
      setTimeout(() => navigate('/my-orders'), 2000);
    } catch {
      setError('Failed to place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading menu...</p>
      </div>
    );
  }

  const isThisRestaurantInCart = cartRestId === null || Number(cartRestId) === Number(restaurantId);

  return (
    <div className="menu-page">
      {/* Left: Menu */}
      <div className="menu-main">
        <button className="btn-back" onClick={() => navigate('/')}>← All Restaurants</button>

        <div className="menu-header">
          <h2>{decodeURIComponent(restaurantName)}</h2>
          <p className="subtitle">Choose your items below</p>
        </div>

        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success}</div>}

        <div className="menu-list">
          {menu.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">🍽️</span>
              <p>No menu items available.</p>
            </div>
          )}

          {menu.map((item) => (
            <div key={item.id} className="menu-item-card">
              {/* Real food image */}
              <img
                src={getItemImage(item.itemName)}
                alt={item.itemName}
                className="menu-item-img"
                loading="lazy"
              />
              <div className="menu-item-details">
                <div className="menu-item-top">
                  <span className="veg-dot">🟢</span>
                  <h4 className="item-name">{item.itemName}</h4>
                </div>
                <p className="item-price">₹{item.price?.toFixed(2)}</p>
                {!item.available && <span className="badge-unavailable">Unavailable</span>}
              </div>

              <div className="add-control">
                {getQty(item.id) === 0 ? (
                  <button
                    className="btn-add"
                    onClick={() => addToCart(item, Number(restaurantId))}
                    disabled={!item.available}
                  >
                    ADD
                  </button>
                ) : (
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => removeFromCart(item.id)}>−</button>
                    <span className="qty-val">{getQty(item.id)}</span>
                    <button className="qty-btn" onClick={() => addToCart(item, Number(restaurantId))}>+</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Cart Panel */}
      {cart.length > 0 && isThisRestaurantInCart && (
        <div className="cart-panel">
          <h3 className="cart-title">🛒 Your Cart</h3>
          <div className="cart-restaurant">
            {decodeURIComponent(restaurantName)}
          </div>

          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.menuItemId} className="cart-row">
                <span className="cart-item-name">{item.itemName}</span>
                <div className="cart-item-right">
                  <div className="qty-row small">
                    <button className="qty-btn" onClick={() => removeFromCart(item.menuItemId)}>−</button>
                    <span className="qty-val">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => addToCart({ id: item.menuItemId, itemName: item.itemName, price: item.price }, Number(restaurantId))}>+</button>
                  </div>
                  <span className="cart-item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-divider"></div>

          <div className="cart-total-row">
            <span>Subtotal</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="cart-total-row">
            <span>Delivery fee</span>
            <span className="free-delivery">FREE</span>
          </div>
          <div className="cart-total-row total-bold">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <button
            className="btn-place-order"
            onClick={handlePlaceOrder}
            disabled={placing}
          >
            {placing ? 'Placing Order...' : `Place Order · ₹${total.toFixed(2)}`}
          </button>
        </div>
      )}
    </div>
  );
}
