import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Coopérative Timoulay</h3>
            <p>Produits authentiques du Maroc</p>
          </div>
          <div className="footer-section">
            <h3>Liens utiles</h3>
            <ul>
              <li><Link to="/a-propos">À propos</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: contact@timoulay.coop</p>
            <p>Tél: +212 528789275</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Coopérative Timoulay. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;