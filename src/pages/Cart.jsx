function Cart({ cart, setCart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          {/* Clear Button */}
          <button
            onClick={clearCart}
            style={{
              padding: "10px 20px",
              background: "red",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Clear Cart ❌
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;