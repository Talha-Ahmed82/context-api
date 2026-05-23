import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Products = () => {
 const { products, addToCart, cart, removeFromCart } =
  useContext(CartContext);

  return (
    <div>
      <h1>Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => {
          const checkItem = cart.find((item) => item.id === product.id);

          return (
            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                padding: "20px",
              }}
            >
              <img src={product.thumbnail} width="200" />

              <h3>{product.title}</h3>

             <h4>${product.price.toFixed(2)}</h4>

              {checkItem ? (
                <button style={{backgroundColor:"red"}} onClick={() => removeFromCart(product.id)}>
                  Remove From Cart
                </button>
              ) : (
                <button onClick={() => addToCart(product)}>Add To Cart</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
