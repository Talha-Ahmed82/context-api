import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  // PRODUCTS STATE
  const [products, setProducts] = useState([]);

  // CART STATE
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem("cart");

    return storedCart ? JSON.parse(storedCart) : [];
  });

  // FETCH PRODUCTS
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  // SAVE CART IN LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ADD TO CART
  const addToCart = (product) => {
    const checkItem = cart.find((item) => item.id === product.id);

    if (checkItem) {
      alert("Item already exists");
      return;
    }

    setCart([...cart, { ...product, quantity: 1 }]);
  };


  // REMOVE FROM CART
  const removeFromCart = (id) => {
    const filteredItems = cart.filter((item) => item.id !== id);

    setCart(filteredItems);
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, quantity) => {
    const updatedCart = cart.map((item) => {
      return item.id === id
        ? { ...item, quantity: Number(quantity) }
        : item;
    });

    setCart(updatedCart);
  };

  // TOTAL PRICE
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  // CHECKOUT
  const checkout = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalPrice,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;