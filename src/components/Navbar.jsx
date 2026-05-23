import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <div
      style={{
        padding: "20px",
        background: "black",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Link to="/" style={{ color: "white" }}>
        Products
      </Link>

      <Link to="/cart" style={{ color: "white" }}>
        Cart ({cart.length})
      </Link>
    </div>
  );
};

export default Navbar;