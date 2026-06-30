import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const RESTAURANT_IMAGES = [
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1544025162-d76538387798?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=220&fit=crop&auto=format',
];

const RATINGS    = [4.1, 4.3, 4.5, 3.9, 4.2, 4.6, 3.8, 4.4, 4.0, 4.7, 3.7, 4.3];
const DELIVERY   = ['20-25', '25-30', '30-35', '15-20', '35-40', '20-25', '25-30', '30-35', '20-25', '25-30', '35-40', '15-20'];
const CUISINES   = [
  ['Pizza', 'Italian'], ['Burgers', 'Fast Food'], ['Indian', 'Curry'], ['Japanese', 'Sushi'],
  ['Italian', 'Pasta'], ['BBQ', 'Grills'],        ['Biryani', 'Indian'], ['Healthy', 'Salads'],
  ['Pizza', 'Snacks'],  ['Chicken', 'Fried'],      ['Chinese', 'Asian'], ['South Indian', 'Dosa'],
];
const MIN_ORDER  = [99, 149, 199, 249, 299, 149, 199, 99, 249, 149, 299, 99];

// Hero banner slides
const HERO_SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&h=400&fit=crop&auto=format',
    title: 'Biryani 🍛', sub: 'Fragrant, flavourful — order the best biryani near you',
  },
  {
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&h=400&fit=crop&auto=format',
    title: 'Burgers 🍔', sub: 'Juicy, stacked, loaded — your burger craving ends here',
  },
  {
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=400&fit=crop&auto=format',
    title: 'Dine In Style 🍽️', sub: 'Explore top-rated restaurants around you',
  },
];

// Food category pills
const CATEGORIES = [
  { label: 'Biryani', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=80&h=80&fit=crop&auto=format' },
  { label: 'Pizza',   img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=80&h=80&fit=crop&auto=format' },
  { label: 'Burgers', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop&auto=format' },
  { label: 'Sushi',   img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=80&h=80&fit=crop&auto=format' },
  { label: 'Salads',  img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=80&h=80&fit=crop&auto=format' },
  { label: 'Chicken', img: 'https://images.unsplash.com/photo-1544025162-d76538387798?w=80&h=80&fit=crop&auto=format' },
  { label: 'Chinese', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=80&h=80&fit=crop&auto=format' },
  { label: 'Pasta',   img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=80&h=80&fit=crop&auto=format' },
];

export default function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [slide, setSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/restaurants')
      .then((res) => setRestaurants(res.data))
      .catch(() => setError('Failed to load restaurants. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  // Auto-advance hero slider
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 4000);
    return () => clearInterval(id);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Finding restaurants near you...</p>
      </div>
    );
  }

  const current = HERO_SLIDES[slide];

  return (
    <div className="home-page">

      {/* ─── Hero Slider ─── */}
      <div className="hero-slider" style={{ backgroundImage: `url(${current.img})` }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>{current.title}</h1>
          <p>{current.sub}</p>
          <div className="hero-tags">
            <span>🛵 Fast Delivery</span>
            <span>⭐ Top Rated</span>
            <span>🍽️ 500+ Restaurants</span>
          </div>
        </div>
        {/* Dot indicators */}
        <div className="hero-dots">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-dot${i === slide ? ' active' : ''}`}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </div>

      {/* ─── Category Strip ─── */}
      <div className="category-strip">
        {CATEGORIES.map((cat) => (
          <div key={cat.label} className="cat-pill">
            <img src={cat.img} alt={cat.label} className="cat-img" />
            <span className="cat-label">{cat.label}</span>
          </div>
        ))}
      </div>

      {/* ─── Filter Bar ─── */}
      <div className="filter-bar">
        <button className="filter-chip active">All</button>
        <button className="filter-chip">Fast Delivery</button>
        <button className="filter-chip">Ratings 4.0+</button>
        <button className="filter-chip">Pure Veg</button>
        <button className="filter-chip">Offers</button>
        <button className="filter-chip">New Arrivals</button>
      </div>

      {/* ─── Restaurants ─── */}
      <div className="section">
        <div className="section-header">
          <h2>Restaurants near you</h2>
          <span className="restaurant-count">{restaurants.length} places</span>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {restaurants.length === 0 && !error && (
          <div className="empty-state">
            <span className="empty-icon">🍽️</span>
            <p>No restaurants found. Add some from your backend!</p>
          </div>
        )}

        <div className="restaurant-grid">
          {restaurants.map((r, i) => {
            const idx      = i % RESTAURANT_IMAGES.length;
            const rating   = RATINGS[idx];
            const delivery = DELIVERY[idx];
            const cuisines = CUISINES[idx];
            const minOrder = MIN_ORDER[idx];
            return (
              <div
                key={r.id}
                className="restaurant-card"
                onClick={() => navigate(`/menu/${r.id}/${encodeURIComponent(r.name)}`)}
              >
                <div className="restaurant-img-wrap">
                  <img
                    src={RESTAURANT_IMAGES[idx]}
                    alt={r.name}
                    className="restaurant-cover-img"
                    loading="lazy"
                  />
                  {!r.active && <div className="closed-overlay">Currently Closed</div>}
                  <div className="img-badge-offer">20% OFF</div>
                </div>
                <div className="restaurant-info">
                  <h3 className="restaurant-name">{r.name}</h3>
                  <div className="restaurant-meta-row">
                    <span className="star-badge">★ {rating}</span>
                    <span className="dot-sep">·</span>
                    <span className="delivery-time">{delivery} mins</span>
                    <span className="dot-sep">·</span>
                    <span className="min-order">₹{minOrder} for one</span>
                  </div>
                  <p className="cuisine-tags">{cuisines.join(', ')}</p>
                  <p className="restaurant-address">📍 {r.city} — {r.address}</p>
                  <div className="restaurant-footer">
                    <span className={r.active ? 'badge-open' : 'badge-closed'}>
                      {r.active ? '● Open Now' : '● Closed'}
                    </span>
                    <span className="order-link">View Menu →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
