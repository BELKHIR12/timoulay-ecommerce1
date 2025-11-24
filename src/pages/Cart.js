import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';

const Cart = ({ cartItems, onUpdateQuantity, onRemove, getTotalPrice }) => {
  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <h1>Mon Panier</h1>
          <p>Votre panier est vide</p>
          <Link to="/catalog" className="continue-shopping-btn">
            Continuer vos achats
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="cart">
      <div className="container">
        <h1>Mon Panier</h1>
        
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemove}
              />
            ))}
          </div>
          
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Sous-total:</span>
              <span>{getTotalPrice().toFixed(2)} DH</span>
            </div>
            <div className="summary-row">
              <span>Livraison:</span>
              <span>50,00 DH</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>{(getTotalPrice() + 5).toFixed(2)} DH</span>
            </div>
            <Link to="/checkout" className="continue-to-checkout-btn">
              Continue to checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;