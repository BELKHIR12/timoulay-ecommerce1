import { Link } from 'react-router-dom';

const Header = ({ cartItemCount }) => {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          Coopérative Timoulay
        </Link>
        <nav className="nav">
          <Link to="/">Accueil</Link>
          <Link to="/catalog">Catalogue</Link>
          <Link to="/a-propos">À propos</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="header-actions">
          <div className="search-bar">
            <input type="text" placeholder="Rechercher..." />
            <button type="button">🔍</button>
          </div>
          <Link to="/cart" className="cart-link">
            Panier ({cartItemCount})
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;