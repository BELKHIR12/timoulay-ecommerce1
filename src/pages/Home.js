import { Link } from 'react-router-dom';
import { products, testimonials } from '../data';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 3);
  
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Produits Authentiques du Maroc</h1>
          <p>Découvrez notre sélection de produits traditionnels fabriqués par la coopérative Timoulay</p>
          <Link to="/catalog" className="cta-button">Découvrir nos produits</Link>
        </div>
      </section>
      
      <section className="featured-products">
        <div className="container">
          <h2>Nos Produits</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/catalog" className="view-all-btn">Voir tous les produits</Link>
          </div>
        </div>
      </section>
      
      <section className="testimonials">
        <div className="container">
          <h2>Témoignages Clients</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p>"{testimonial.comment}"</p>
                <p className="testimonial-author">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="why-choose-us">
        <div className="container">
          <h2>Pourquoi nous choisir ?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <h3>Livraison rapide</h3>
              <p>Livraison en 48-72h partout au Maroc</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🌿</div>
              <h3>Produits biologiques</h3>
              <p>Tous nos produits sont certifiés biologiques</p>
            </div>
            <div className="feature">
              <div className="feature-icon">👩‍🌾</div>
              <h3>Coopérative féminine</h3>
              <p>Nous soutenons les femmes de la région</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💯</div>
              <h3>Qualité garantie</h3>
              <p>Produits artisanaux de haute qualité</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;