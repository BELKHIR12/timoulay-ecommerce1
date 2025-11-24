import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';

const Checkout = ({ cartItems, getTotalPrice, onClearCart }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: ''
    // 'country' et 'postalCode' ont été supprimés
  });
  
  const [errors, setErrors] = useState({});
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'Le prénom est requis';
    if (!formData.lastName.trim()) newErrors.lastName = 'Le nom est requis';
    if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'L\'email est invalide';
    if (!formData.phone.trim()) newErrors.phone = 'Le téléphone est requis';
    if (!formData.address.trim()) newErrors.address = 'L\'adresse est requise';
    if (!formData.city.trim()) newErrors.city = 'La ville est requise';
    
    // La validation pour 'postalCode' a été supprimée
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      alert('Commande confirmée! Merci pour votre achat.');
      onClearCart();
      navigate('/');
    }
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <div className="container">
          <h1>Finaliser ma commande</h1>
          <p>Votre panier est vide</p>
          <Link to="/catalog" className="continue-shopping-btn">
            Continuer vos achats
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="checkout">
      <div className="container">
        <h1>Finaliser ma commande</h1>
        
        <div className="checkout-container">
          <div className="checkout-form">
            {/* Le titre "Informations de livraison" a été supprimé */}
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">Prénom</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={errors.firstName ? 'error' : ''}
                  />
                  {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="lastName">Nom</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={errors.lastName ? 'error' : ''}
                  />
                  {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="address">Adresse</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={errors.address ? 'error' : ''}
                />
                {errors.address && <span className="error-message">{errors.address}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="city">Ville</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
              
              {/* Les champs "Pays" et "Code postal" ont été supprimés */}
              
              {/* La section "Méthode de paiement" a été simplifiée */}
              <h2>Méthode de paiement</h2>
              <div className="payment-methods">
                <div className="payment-option">
                  <input
                    type="radio"
                    id="cash-on-delivery"
                    name="paymentMethod"
                    value="cash-on-delivery"
                    checked={true} // Toujours coché
                    readOnly // L'utilisateur ne peut pas le décocher
                  />
                  <label htmlFor="cash-on-delivery">Paiement à la livraison</label>
                </div>
              </div>
              
              <button type="submit" className="confirm-order-btn">
                Confirmer ma commande
              </button>
            </form>
          </div>
          
          <div className="order-summary">
            <h2>Récapitulatif de la commande</h2>
            
            <div className="order-items">
              {cartItems.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Quantité: {item.quantity}</p>
                  </div>
                  <div className="item-price">
                    {(item.price * item.quantity).toFixed(2).replace('.', ',')} DH
                  </div>
                </div>
              ))}
            </div>
            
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;