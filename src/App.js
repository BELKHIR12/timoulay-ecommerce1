import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importation de tous les composants nécessaires
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';

// Importation du CSS global
import './App.css';

function App() {
  // STATE du panier : C'est ici qu'on stocke les produits ajoutés
  const [cartItems, setCartItems] = useState([]);
  
  // Fonction pour ajouter un produit au panier
  const addToCart = (product, quantity) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      // Si le produit est déjà dans le panier, on met à jour la quantité
      setCartItems(
        cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      // Sinon, on ajoute le nouveau produit au panier
      setCartItems([...cartItems, { ...product, quantity }]);
    }
  };
  
  // Fonction pour supprimer un produit du panier
  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };
  
  // Fonction pour mettre à jour la quantité d'un produit
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(
        cartItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };
  
  // Fonction pour vider complètement le panier (après une commande)
  const clearCart = () => {
    setCartItems([]);
  };
  
  // Fonctions de calcul pour le panier
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Le composant principal qui rend toute l'application
  return (
    <Router>
      <div className="App">
        {/* Header : On lui passe le nombre d'articles dans le panier */}
        <Header cartItemCount={getTotalItems()} />
        
        <main>
          {/* Routes : Définit quelle page afficher en fonction de l'URL */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route 
              path="/product/:id" 
              element={<ProductDetail onAddToCart={addToCart} />} 
            />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cartItems={cartItems}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                  getTotalPrice={getTotalPrice}
                />
              } 
            />
            <Route 
              path="/checkout" 
              element={
                <Checkout 
                  cartItems={cartItems}
                  getTotalPrice={getTotalPrice}
                  onClearCart={clearCart}
                />
              } 
            />
            <Route path="/a-propos" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        {/* Footer : Il est affiché sur toutes les pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;