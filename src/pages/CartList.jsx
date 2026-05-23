import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartList = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, checkout } =
    useContext(CartContext);

  return (
    <div>
      <h1>Cart List</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            marginBottom: "20px",
            padding: "20px",
          }}
        >
          <img src={item.thumbnail} width="150" />

          <h3>{item.title}</h3>

          <h4>${item.price.toFixed(2)}</h4>

          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, e.target.value)}
          />

          <button onClick={() => removeFromCart(item.id)}>
            Remove From Cart
          </button>
        </div>
      ))}

      <h2>Total Price: ${totalPrice.toFixed(2)}</h2>

      <button onClick={checkout}>Checkout</button>
    </div>
  );
};

export default CartList;
