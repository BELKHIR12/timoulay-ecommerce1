import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0); // Pour suivre l'image sélectionnée
  
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    return (
      <div className="container">
        <h2>Produit non trouvé</h2>
        <Link to="/catalog">Retour au catalogue</Link>
      </div>
    );
  }
  
  // Créer un tableau d'images pour la galerie
  // On suppose que les images additionnelles sont nommées comme "nom-2.jpg", "nom-3.jpg", etc.
  const productImages = [
    product.image,
    `${product.image.split('.')[0]}-2.jpg`,
    `${product.image.split('.')[0]}-3.jpg`,
    `${product.image.split('.')[0]}-4.jpg`,
    `${product.image.split('.')[0]}-5.jpg`,
    `${product.image.split('.')[0]}-6.jpg`
  ];
  
  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    alert(`${quantity} ${product.name}(s) ajouté(s) au panier!`);
  };
  
  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-container">
          <div className="product-images">
            <div className="main-image">
              <img 
                src={productImages[selectedImage]} 
                alt={product.name} 
                onError={(e) => {
                  // Si l'image ne se charge pas, afficher une image par défaut
                  if (e.target.src !== product.image) {
                    e.target.onerror = null;
                    e.target.src = product.image;
                  }
                }}
              />
            </div>
            <div className="image-thumbnails">
              {productImages.map((image, index) => (
                <div 
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`}
                    onError={(e) => {
                      // Cacher les miniatures qui ne se chargent pas
                      e.target.style.display = 'none';
                      e.target.parentElement.style.display = 'none';
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="price">{product.price.toFixed(2).replace('.', ',')} DH</p>
            <div className="product-description">
              <p>{product.description}</p>
            </div>
            
            <div className="product-actions">
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="quantity-btn"
                >
                  -
                </button>
                <input 
                  type="number" 
                  value={quantity} 
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              
              <button onClick={handleAddToCart} className="add-to-cart-btn">
                Ajouter au panier
              </button>
            </div>
            
            <div className="product-details">
              <h3>Détails du produit</h3>
              <ul>
                <li>Catégorie: {product.category}</li>
                <li>Origine: Maroc</li>
                <li>Ingrédients: 100% naturels</li>
                <li>Certification: Biologique</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="related-products">
          <h2>Produits similaires</h2>
          <div className="products-grid">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 3)
              .map(relatedProduct => (
                <div key={relatedProduct.id} className="product-card">
                  <Link to={`/product/${relatedProduct.id}`}>
                    <div className="product-image-container">
                      <img src={relatedProduct.image} alt={relatedProduct.name} className="product-image" />
                    </div>
                    <div className="product-info">
                      <h3 className="product-name">{relatedProduct.name}</h3>
                      <p className="price">{product.price.toFixed(2)} DH</p>
                    </div>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;