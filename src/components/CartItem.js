const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="item-details">
        <h3>{item.name}</h3>
        <p>{item.price.toFixed(2)} DH</p>
      </div>
      <div className="item-quantity">
        <button 
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="quantity-btn"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button 
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="quantity-btn"
        >
          +
        </button>
      </div>
      <div className="item-total">
  {(item.price * item.quantity).toFixed(2)} DH
</div>
      <button 
        onClick={() => onRemove(item.id)}
        className="remove-btn"
      >
        Supprimer
      </button>
    </div>
  );
};

export default CartItem;