import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <span className="logo-emoji">🍔</span>
        <span className="logo-text">Swiggy</span>
      </Link>

      {user && (
        <div className="nav-right">
          <Link to="/" className="nav-link">Restaurants</Link>
          <Link to="/my-orders" className="nav-link">My Orders</Link>
          <span className="nav-user">👤 {user.username}</span>
          {cartCount > 0 && (
            <span className="cart-pill">🛒 {cartCount} item{cartCount > 1 ? 's' : ''}</span>
          )}
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}
