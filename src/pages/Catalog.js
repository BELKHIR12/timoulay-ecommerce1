import { useState } from 'react';
import { products } from '../data';
import ProductCard from '../components/ProductCard';

const Catalog = () => {
  const [filter, setFilter] = useState('all');
  const [visibleProducts, setVisibleProducts] = useState(6); // Commence avec 6 produits visibles
  
  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);
  
  const categories = ['all', ...new Set(products.map(product => product.category))];
  
  const loadMoreProducts = () => {
    setVisibleProducts(prev => prev + 3); // Charge 3 produits supplémentaires
  };
  
  return (
    <div className="catalog">
      <div className="container">
        <h1>Notre Catalogue</h1>
        
        <div className="catalog-filters">
          <div className="filter-header">
            <h3>Filtres</h3>
          </div>
          <div className="filter-options">
            {categories.map(category => (
              <button 
                key={category}
                className={filter === category ? 'active' : ''}
                onClick={() => setFilter(category)}
              >
                {category === 'all' ? 'Tous les produits' : category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="products-grid">
          {filteredProducts.slice(0, visibleProducts).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {visibleProducts < filteredProducts.length && (
          <div className="load-more">
            <button className="load-more-btn" onClick={loadMoreProducts}>
              Load more products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;